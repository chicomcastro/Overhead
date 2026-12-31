# ADR-017: O cerco online usa a sala do artefato, com um jogador de anfitrião

**Data:** 2026-12-30
**Status:** Aceita

## Contexto

O Chico quer testar partidas com cada um na sua tela, sem montar servidor agora. O artefato do Claude tem a capacidade `room`: quem está com a página aberta troca estado em tempo real, com até 4 KB por pessoa e cerca de 30 envios por segundo. Mensagem pode se perder.

## Decisão

- Quem cria a sala é o anfitrião: roda `cerco-sim.js` e manda o estado inteiro 12 vezes por segundo. Não dependemos de os aparelhos calcularem igual (Safari e Chrome divergem em conta com vírgula).
- Quem visita controla o próprio bruxo na hora e escolhe o alvo do tiro na própria tela. O anfitrião confere e aplica o dano.
- Tudo vai por presença, e não por evento: funciona para quem só tem permissão de ver, e o último estado vale mais que o caminho até ele. Momentos (golpe, BUM, tiro) vão repetidos por cerca de um segundo, numerados.
- Até 4 jogadores. Quem sai deixa a vaga aberta, e quem chega no meio da partida ocupa.

## Consequências

- Só entra quem tem conta no Claude e acesso ao artefato. Link público abre o jogo, mas sem o Online.
- Se o anfitrião fecha a página, a partida acaba para todos. Em outra aba do PC, ela continua.
- `cerco-rede.js` só pede uma sala com `presence`, `peers`, `onPeers` e `leave`. Um servidor próprio pode entrar no lugar sem mexer no jogo.
