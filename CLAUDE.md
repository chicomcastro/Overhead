# Overhead — Web Tower Defense

## Projeto

Tower defense originalmente feito em Unity, com remasterização web standalone em `web/`.
O jogo roda abrindo `web/index.html` no browser (ou servindo a pasta, ex: `cd web && python3 -m http.server`).
Deploy automático no GitHub Pages (branch `master`, workflow `.github/workflows/pages.yml`).

## Estrutura

```
web/
  game.js          # toda a lógica do jogo (~2900 linhas, vanilla JS)
  index.html       # shell HTML + modais
  style.css        # estilos (~1060 linhas)
  icon.svg         # ícone PWA
  service-worker.js
  manifest.webmanifest
web/3d/            # versão 3D (three.js, sem build), ver web/3d/README.md
tools/3d/          # robôs, calibragem e conversão de modelos do 3D
e2e/               # testes Playwright (desktop + mobile)
docs/
  BACKLOG.md       # fonte de verdade do backlog (sem issues no GH)
  design-territorios.md  # design doc dos 4 territórios
  adrs/            # Architecture Decision Records
unity/             # projeto Unity original (legado, não usado pela versão web)
```

## Convenções

- **Linguagem dos commits/PRs:** português.
- **Branch:** tudo direto na `master`, squash-merge via PR.
- **Um único arquivo JS** (`game.js`) — sem bundler, sem framework.
- **Sem dependências de runtime** — Web Audio API para sons, canvas 2D para render.
- **PWA** — service worker cacheia o app shell; atualizar `CACHE_VERSION` ao mudar assets.
- **API de debug** — `window.__OVERHEAD` expõe hooks para os testes e2e.

## Versão 3D

- Código em `web/3d/`, em módulos ES sem build. three.js vem de CDN pelo importmap.
- O merge na `master` publica no Pages (`/Overhead/3d/`). O artefato no Claude é publicado à mão, com os arquivos de `web/3d/`.
- `sim.js` e `duelo.js` não desenham nem usam acaso (ADR-011). Mudou regra ou fase, rode `node tools/3d/teste.mjs`. Se mexeu na dificuldade, refaça também as metas de estrelas com `node tools/3d/metas.mjs` (ADR-015).
- Telas, aula, câmera e música: `cd e2e && npx playwright test jogo3d` (ADR-014). Pense primeiro no celular em pé.
- Pouco texto na tela: retrato e ícone antes de frase, e nada de ponto final no fim da frase (ADR-013).
- Backlog em `docs/BACKLOG-3D.md`, cópia da planilha.

## Testes

```bash
cd e2e && npm ci && npx playwright test   # desktop + mobile
```

## Dev workflow

1. Editar arquivos em `web/`.
2. Abrir `web/index.html` no browser para testar (ou `python3 -m http.server` na pasta `web/`).
3. PR squash-merge na `master` → deploy automático no Pages.
