# AGENTS.md — AprovaLucaoFogao

## Arquitetura
- **Frontend:** `index.html` único (HTML/CSS/JS puro, zero dependências externas, PWA via `manifest.json` e `icon.svg`).
- **Sync na Nuvem:** `api/state.js` (Vercel Serverless Function em CommonJS, Node 18+ com `fetch` nativo, zero pacotes `npm`) gravando 1 único JSON leve (~5 KB) no **Upstash Redis** via REST API.
- **Local-First:** `safeStorage` (`localStorage` + fallback em memória) com debounce de 600ms para envio em segundo plano ao `/api/state`.

## Guardrails Obrigatórios
- Nunca exponha `UPSTASH_REDIS_REST_TOKEN`, `KV_REST_API_TOKEN` ou `PANEL_PIN` no frontend ou em commits.
- Mantenha `font-size: 16px` nos inputs mobile (anti-zoom iOS), `env(safe-area-inset-bottom)` na Bottom Navigation/Bottom Sheets e `font-variant-numeric: tabular-nums` em números.
- Nunca use `alert()`, `confirm()` ou `prompt()`.
- Preserve a chave `painel_concursos_ti_v2` ou forneça migração automática ao evoluir o schema.
