# ADR-008: A torre carrega longe do bruxo e explode na chegada

**Data:** 2026-12-25
**Status:** Aceita

## Contexto

O jogo ficava massante: depois de certo ponto, virava persistência. No original, saltar não custava nem rendia nada pelo momento escolhido.

## Decisão

Cada torre acumula carga enquanto o bruxo está fora e explode quando ele chega. Escudos barram 80% do dano das torres e só a chegada os quebra. Neblina, erupção, maré, sereia e chefes têm a mesma resposta: estar na torre certa.

## Consequências

- Com o mesmo plano de construção, o robô que não salta perde nas 24 fases.
- Toda mecânica nova deve responder à pergunta "o que muda em para onde eu salto?".
