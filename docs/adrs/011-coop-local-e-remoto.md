# ADR-011: Co-op com anfitrião conduzindo a partida

**Data:** 2026-12-25
**Status:** Aceita

## Contexto

Queremos dois jogadores no mesmo PC, com dois controles, e em PCs diferentes, com backend no futuro.

## Decisão

As regras (`sim.js`, `duelo.js`) não desenham, não usam acaso e só mudam por comando (jogador, ação). No remoto, o anfitrião roda a partida e manda um retrato compacto cerca de seis vezes por segundo. O convidado manda comandos e simula entre um retrato e outro. O transporte fica isolado em `rede.js` e hoje usa a sala do artefato no Claude.

## Consequências

- Trocar por WebSocket é reescrever só `rede.js`. O mesmo `sim.js` roda no servidor em Node.
- Um retrato perdido é corrigido pelo seguinte.
- O anfitrião é a autoridade: serve para jogar com amigos, não para competição.
- Na sala do Claude, só manda comando quem tem permissão de interagir no artefato. Quem abre um link público apenas para ver não consegue jogar em dupla à distância.
- No GitHub Pages o remoto não funciona até existir o backend. O local funciona.
