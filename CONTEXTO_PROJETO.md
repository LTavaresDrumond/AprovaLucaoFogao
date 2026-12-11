# Contexto do Projeto — AprovaLucaoFogao (Painel de Concursos TI)

## 1. Visão Geral
- **Repositório GitHub:** https://github.com/LTavaresDrumond/AprovaLucaoFogao.git
- **Hospedagem:** Vercel (estático + 1 Serverless Function em `api/state.js`).
- **Sync entre dispositivos:** 1 único objeto JSON (~5 KB a 15 KB) salvo localmente no `localStorage` (resposta imediata) e sincronizado em segundo plano com Upstash Redis via `/api/state`, protegido por `X-Panel-Pin` contra `process.env.PANEL_PIN`.

## 2. Concurso Inicial — BANESTES 2027
- **Cargo:** Cód. 04 – Analista de TI (Desenvolvimento de Sistemas)
- **Banca:** FCC | **Data:** 21/02/2027 (manhã) | **Duração:** 4h
- **Formato:** Etapa única, 80 questões (5 alternativas), sem discursiva/títulos
- **Critério:** Média ponderada >= 6,00 (sem eliminação por zerar disciplina) + cláusula de barreira nos 242 primeiros (Ampla Concorrência)
- **Fórmula da nota:** `acertosGerais * (10/30) * (1/3) + acertosEspecificos * (10/50) * (2/3)`
- **Expansão prevista:** abas adicionais para novos concursos (ex.: SARAH 2027 e CONFEF 2027).

### Distribuição Semanal (Meta: 200 a 250 questões/semana, fora simulado)
- Programação, Desenv. Web e Mobile (Específicos): 40 a 50 (20%)
- Processo de Desenv. e Arquitetura de Sistemas (Específicos): 30 a 38 (15%)
- Banco de Dados (Específicos): 20 a 25 (10%)
- Redes, Nuvem + DevOps, DevSecOps e SO (combo, Específicos): 20 a 25 (10%)
- Segurança da Informação (Específicos): 20 a 25 (10%)
- Língua Portuguesa (Gerais): 20 a 25 (10%)
- Raciocínio Lógico e Estatística (Gerais): 20 a 25 (10%)
- Ética/ESG + Atualidades Merc. Fin. + Gestão/Gov. TI (combo, Misto): 30 a 37 (15%)
- Nota: Fora do plano diário — Inglês Técnico e Inéditas PMBOK 8.

### Cronograma Padrão (Drag-and-Drop no desktop + Bottom Sheet no mobile)
- Segunda: Prog/Web/Mobile (20–25q) + Língua Portuguesa (20–25q)
- Terça: Processo/Arquitetura (20–25q) + RLM e Estatística (20–25q)
- Quarta: Banco de Dados (20–25q) + Combo Ética/Atualidades/Gestão TI (20–25q)
- Quinta: Combo Redes/Nuvem + DevOps/SO (20–25q) + Segurança da Informação (20–25q)
- Sexta: Prog/Web/Mobile (20–25q) + Processo/Arquitetura (10–13q) + Combo Ética/Atualidades/Gestão TI (10–12q)
- Sábado: Simulado FCC (prova 2023–2026 Desenv./TI) (~50–60q) + Correção e revisão dos erros
- Domingo: Folga total (0q)
