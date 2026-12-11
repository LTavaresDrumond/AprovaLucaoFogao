// Vercel Serverless Function — Sync JSON leve via Upstash Redis REST API (zero pacotes npm)
const crypto = require('crypto');

const REDIS_KEY = 'aprova_lucao_fogao:state:v2';

function timingSafeEqualStr(a, b) {
  const bufA = Buffer.from(String(a || ''), 'utf8');
  const bufB = Buffer.from(String(b || ''), 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function getConfig() {
  const url = (process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || '').replace(/\/+$/, '');
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || '';
  const pin = process.env.PANEL_PIN || '';
  return { url, token, pin };
}

async function redisCommand(url, token, commandArray) {
  const r = await fetch(url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(commandArray)
  });
  const text = await r.text();
  if (!r.ok) throw new Error(`Upstash HTTP ${r.status}: ${text}`);
  return JSON.parse(text);
}

module.exports = async function handler(req, res) {
  const { url, token, pin } = getConfig();

  if (!url || !token || !pin) {
    return res.status(503).json({
      configured: false,
      error: 'Configure UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN e PANEL_PIN na Vercel.'
    });
  }

  const clientPin = req.headers['x-panel-pin'] || '';
  if (!timingSafeEqualStr(clientPin, pin)) {
    return res.status(401).json({ configured: true, error: 'PIN inválido ou ausente.' });
  }

  try {
    if (req.method === 'GET') {
      const resp = await redisCommand(url, token, ['GET', REDIS_KEY]);
      if (!resp || !resp.result) {
        return res.status(200).json({ configured: true, exists: false, data: null, updatedAt: null });
      }
      const parsed = typeof resp.result === 'string' ? JSON.parse(resp.result) : resp.result;
      return res.status(200).json({
        configured: true,
        exists: true,
        data: parsed.data || parsed,
        updatedAt: parsed.updatedAt || (parsed.data && parsed.data.updatedAt) || null
      });
    }

    if (req.method === 'POST' || req.method === 'PUT') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
      const stateData = body.data;
      if (!stateData || !Array.isArray(stateData.contests) || !stateData.contests.length) {
        return res.status(400).json({ error: 'Payload inválido: esperado { data: { contests: [...] } }.' });
      }
      const nowIso = new Date().toISOString();
      stateData.updatedAt = nowIso;
      const record = JSON.stringify({ updatedAt: nowIso, data: stateData });
      if (Buffer.byteLength(record, 'utf8') > 512 * 1024) {
        return res.status(413).json({ error: 'Estado excedeu o limite máximo de 512 KB.' });
      }
      await redisCommand(url, token, ['SET', REDIS_KEY, record]);
      return res.status(200).json({ ok: true, updatedAt: nowIso, bytes: Buffer.byteLength(record, 'utf8') });
    }

    res.setHeader('Allow', 'GET, POST, PUT');
    return res.status(405).json({ error: 'Método não permitido.' });
  } catch (err) {
    return res.status(500).json({ error: 'Falha ao sincronizar JSON na nuvem.', message: err.message });
  }
};
