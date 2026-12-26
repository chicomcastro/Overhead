# Overhead 3D

O Overhead de 2017 refeito para o navegador. Jogue no [GitHub Pages](https://chicomcastro.github.io/Overhead/3d/) ou no [Claude](https://claude.ai/artifact/EzNMANBtAWwFt1VX2b4cYP).

![Mapa da campanha](../../docs/imagens/3d-mapa.jpg)

Rode com `python3 -m http.server` dentro de `web/` e abra `/3d/`.

| Arquivo | O que faz |
|---|---|
| `sim.js`, `duelo.js` | Regras, sem desenho nem acaso |
| `fases.js`, `mapas.js`, `dif.js` | Campanha em dados |
| `cena.js`, `mapa.js` | Desenho: palco, personagens, efeitos, mapa da campanha |
| `controles.js`, `rede.js`, `som.js` | Teclado e controles, sala remota, som |
| `jogo.js` | Fluxo e interface |
| `aula.js` | A aula, separada da fase 1 |
| `metas.js` | Pontos para duas e três estrelas, gerado por `tools/3d/metas.mjs` |
| `conquistas.js` | Conquistas e o que cada uma pede |

Testes das regras: `node tools/3d/teste.mjs`. Testes de tela: `cd e2e && npx playwright test jogo3d`. Medir dificuldade, duração e estrelas: `node tools/3d/relata.mjs` (última medição em [BALANCEAMENTO-3D](../../docs/BALANCEAMENTO-3D.md)). Refazer as metas de estrelas: `node tools/3d/metas.mjs`. Recalibrar: `node tools/3d/calibra.mjs`, com os números das fases (0 a 23) para ajustar só algumas.

Decisões: `docs/adrs/007` a `013`. Backlog: planilha "Overhead: backlog", com cópia em `docs/BACKLOG-3D.md`.

## Duas publicações, o mesmo código

| | GitHub Pages | Artefato no Claude |
|---|---|---|
| Atualização | Sozinha, a cada merge na `master` | À mão, publicando os arquivos desta pasta |
| Dois no mesmo PC | Sim | Sim |
| Dois PCs | Não, falta o backend | Experimental, para quem tem permissão de interagir no artefato |

Autores do Overhead: Francisco Castro, Carlos Matheus e Luiz Henrique. Músicas de Francisco Castro.
