# AprovaLucaoFogao — Painel de Concursos TI

Painel estático mobile-first e PWA (`index.html` único, sem dependências externas) com sync automático de JSON leve (~5 KB) entre PC e celular via Vercel Serverless Function (`/api/state`) + Upstash Redis.

## Como publicar e sincronizar
1. Suba esta pasta para https://github.com/LTavaresDrumond/AprovaLucaoFogao.git
2. Na Vercel: Add New > Project > importe `AprovaLucaoFogao` (Framework Preset: Other, sem comando de build) > Deploy.
3. No projeto da Vercel: Storage > Create Database > Upstash (Redis) (plano gratuito) e conecte ao projeto.
4. Em Settings > Environment Variables, adicione `PANEL_PIN` (sua senha pessoal) e clique em Redeploy.
5. Abra o link no PC e no celular, clique em Local no topo direito, digite o `PANEL_PIN` e clique em Salvar e Sincronizar.
