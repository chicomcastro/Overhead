# ADR-009: Dificuldade calibrada por robôs, sem inimigo esponja

**Data:** 2026-12-25
**Status:** Aceita

## Contexto

A primeira calibragem só mexia na vida dos inimigos e chegou a multiplicá-la por 5, que é a sensação que queríamos evitar.

## Decisão

Um robô mediano, que pensa devagar e às vezes hesita, joga cada fase. A calibragem ajusta quantidade e vida até ele terminar com poucas vidas perdidas no Reino e mais no Oceano. A economia é fixa por onda, então mais inimigos não rendem mais almas. O ritmo de caminhada foi encurtado para haver um salto a cada 6 a 8 segundos.

## Consequências

- `node tools/3d/relata.mjs` mostra vitórias, vidas, duração e saltos por fase, sozinho e em dupla.
- Robô mede dificuldade e travamento, não diversão. O ajuste fino depende de gente jogando.
- A vida ainda cresce em algumas fases (veja `web/3d/dif.js`). Se alguma parecer arrastada, reduza ali primeiro.
