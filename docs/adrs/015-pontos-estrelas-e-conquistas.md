# ADR-015: Pontos, estrelas por meta e conquistas

**Data:** 2026-12-25
**Status:** Aceita. Substitui a regra de estrelas por vidas.

## Contexto

Estrela por vida dizia só se a pessoa sobreviveu. Três estrelas eram o normal, e não havia motivo para repetir uma fase. Quem começou agora passou pela aula e por duas fases sem dificuldade. As fases duravam de 3 a quase 9 minutos.

## Referências

- **Overcooked:** valor fixo por pedido, gorjeta pela rapidez, combo que multiplica e quebra no erro. As metas de cada estrela aparecem antes da fase e mudam com o número de jogadores. As primeiras cozinhas duram de 2min20 a 4min10.
- **Kingdom Rush:** três estrelas com 18 de 20 vidas, e bônus para quem chama a onda antes da hora.

## Decisão

- **Pontos:** cavaleiro (mais gorjeta por cair cedo), BUM a partir de 4 cavaleiros, rapidez, vidas e almas que sobraram. O combo vai até ×4, multiplica gorjeta e BUM, dura 8 segundos e quebra se alguém invade.
- **Chamar antes:** dá para chamar a próxima onda assim que a atual terminou de entrar, com gente em campo. É o risco que rende.
- **Estrelas:** uma é terminar. Duas é a mediana do robô mediano. Três é a mediana do robô craque. As metas ficam em `metas.js`, com tabela própria para cada par.
- **Duração:** menos ondas, pausa menor e passo mais rápido. Nenhuma fase pode passar de 5 minutos em média, e o CI cobra isso.
- **Conquistas:** cada uma pede um jeito diferente de jogar (`conquistas.js`). O CI confirma com robôs que as restritivas são possíveis.
- **Aula:** ficou separada da fase 1, ensina a evoluir a torre e termina numa tela própria.
- **Ajuda:** na terceira tentativa seguida da mesma fase, começam 20 almas a mais.

## Consequências

- Mudou regra, onda ou `dif.js`: rode `calibra`, depois `metas`, depois `relata`, nessa ordem.
- Progresso antigo: as fases vencidas continuam abertas, com uma estrela.
- As metas vêm de robôs. Falta ver se combinam com gente.
