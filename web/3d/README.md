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

## Protótipo em primeira pessoa

`pessoa.html` mostra a batalha pelos olhos do bruxo. É um teste, com três fases do Reino, e não aparece no menu do jogo.

- `pessoa-sim.js`: o que muda nas regras. O bruxo anda, mira, ergue a torre onde está e apanha de quem encosta. As almas caem no chão: quem busca leva tudo, quem deixa recebe metade depois. O resto vem de `sim.js`, sem alteração.
- `pessoa.js`: câmera, controles (toque, teclado e mouse, controle), aula e interface.
- `node tools/3d/pessoa_robo.mjs 40`: robôs que andam e miram. A dificuldade das três fases está em `DIFP`.
- Na capa dá para escolher **De torre em torre** (o bruxo só fica em pedestais e torres, dificuldade em `DIFA`) ou **Andando solto**.

## O cerco

`cerco.html` é outro teste: defesa do castelo em primeira pessoa, com três fases de sete ondas (`FASES` em `cerco-sim.js`): A muralha, As escadas e O aríete. Cada fase traz uma mecânica e três estrelas: vencer, a meta da fase e os pontos. Também fica fora do menu do jogo.

- `cerco-sim.js`: regras próprias. Os cavaleiros arrombam três portões, entram e atacam o bruxo ou a porta da torre onde a princesa está presa; se a porta cai, acaba. As aves estão desligadas.
- Os três portões têm cor (amarelo, verde e rosa). De cima de um pedestal vizinho dá para consertar o portão, gastando almas. O BUM é uma habilidade: sai quando o jogador quer, de cima de uma torre com pelo menos meia carga. Dá para trocar uma torre por outra e receber 70% de volta. Torres só em pedestais; carregam sem o bruxo e explodem quando ele salta nelas. Muralha tapa a visão e o tiro.
- `castelo.js`: desenho do castelo e da tropa. `cerco.js`: câmera, controles, aula e interface.
- `node tools/3d/cerco_robo.mjs 40`: robôs do cerco.
- Dupla: `novo(fase, true)` cria dois bruxos (`g.hs`) que dividem almas e torres. Troque quem age com `vez(g, i)` e passe uma lista de comandos para `passo`.
- Tela da dupla: dividida ao meio, só no computador (dois controles, ou um controle e teclado com mouse). Em `cerco.js`, `vira(i)` troca o jogador da vez: interface, câmera e estado são de cada um. Acontecimento com `quem` aparece só para o dono; sem `quem`, para os dois.
- Online (`cerco-rede.js`): usa a capacidade `room` do artefato, então só funciona dentro do Claude, para quem tem acesso à página. Quem cria a sala roda as regras (`Anfitriao`) e manda o estado por presença, 12 vezes por segundo, em até 4 KB. Quem entra (`Visita`) anda e atira na hora, na própria tela, e manda posição e ações. No GitHub Pages o botão Online não aparece.
- Teste da rede sem navegador: `node tools/3d/cerco_rede_teste.mjs`.
- Na dupla (`DUPLA` em `cerco-sim.js`) vem mais gente, com mais vida, e um portão a mais é atacado ao mesmo tempo. No máximo 60 inimigos ficam na tela; o resto espera na vila. Quem fica 4 s sem mexer em nada não serve de isca.
- `telemetria.js`: registra cada partida, onda por onda, sem nome. No artefato grava em `partidas/<id>`; quem abre o artefato logado também pode ler. Onde não há banco (Pages ou link público), a tela de fim tem "Copiar resumo".
