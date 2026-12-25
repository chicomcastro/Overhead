# ADR-007: Versão 3D na web com os modelos do jogo original

**Data:** 2026-12-25
**Status:** Aceita

## Contexto

A versão 2D não tem o bruxo em jogo, que era a mecânica premiada em 2017. O projeto Unity é pesado para o navegador.

## Decisão

Refazer em three.js, sem build, em `web/3d/`. Os FBX originais viram um único `modelos.json`: posição em 16 bits e número do material por vértice. Normais e cores são montadas na carga. Os triângulos foram reduzidos com meshoptimizer, preservando as fronteiras de cor. Tropas, árvores e pedras usam `InstancedMesh`, a sombra atualiza quadro sim, quadro não, e a resolução cai sozinha se o aparelho não acompanhar.

## Consequências

- Os modelos somam 230 KB, e a cena caiu de cerca de 427 mil para 130 mil triângulos por quadro.
- Trocar a cor de um modelo é trocar a paleta, sem arquivo novo. Os retratos da interface saem dos mesmos modelos.
- three.js vem de CDN, com versão fixa. O modo offline do 2D ainda não cobre o 3D.
- A fluidez em aparelho real ainda precisa ser medida.
