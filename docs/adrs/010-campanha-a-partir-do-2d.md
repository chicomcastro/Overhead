# ADR-010: Campanha de 24 fases, com os mapas distintos do 2D

**Data:** 2026-12-25
**Status:** Aceita

## Contexto

O 2D tem 40 mapas, mas vários repetem o mesmo desenho com outro nome.

## Decisão

Quatro mundos com seis fases, só com mapas distintos, gerados por `tools/3d/mapas.mjs`. Quase toda fase apresenta uma novidade. As tropas de todos os mundos usam o cavaleiro original com outras cores e tamanhos, em vez dos bichos do 2D, para manter a direção de arte.

## Consequências

- Uma fase nova é uma linha em `fases.js`.
- 16 mapas do 2D ficaram de fora e podem voltar em um modo livre.
