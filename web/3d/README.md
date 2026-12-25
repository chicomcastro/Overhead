# Overhead 3D

O Overhead de 2017 refeito para o navegador. Rode com `python3 -m http.server` dentro de `web/` e abra `/3d/`.

| Arquivo | O que faz |
|---|---|
| `sim.js`, `duelo.js` | Regras, sem desenho nem acaso |
| `fases.js`, `mapas.js`, `dif.js` | Campanha em dados |
| `cena.js`, `mapa.js` | Desenho: palco, personagens, efeitos, mapa da campanha |
| `controles.js`, `rede.js`, `som.js` | Teclado e controles, sala remota, som |
| `jogo.js` | Fluxo e interface |

Testes: `node tools/3d/teste.mjs`. Medir a dificuldade: `node tools/3d/relata.mjs`. Recalibrar: `node tools/3d/calibra.mjs`, com os números das fases (0 a 23) para ajustar só algumas.

Decisões: `docs/adrs/007` a `013`. Backlog: planilha "Overhead: backlog", com cópia em `docs/BACKLOG-3D.md`.
