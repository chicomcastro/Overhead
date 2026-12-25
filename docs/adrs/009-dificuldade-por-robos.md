# ADR-009: Dificuldade calibrada por robôs, sem inimigo esponja

**Data:** 2026-12-25
**Status:** Aceita

## Contexto

A primeira calibragem só mexia na vida dos inimigos e chegou a multiplicá-la por 5, que é a sensação que queríamos evitar.

## Decisão

Um robô mediano, que pensa devagar e às vezes hesita, joga cada fase. A calibragem ajusta quantidade e vida até ele terminar com poucas vidas perdidas no Reino e mais no Oceano. A economia é fixa por onda, então mais inimigos não rendem mais almas. O ritmo de caminhada foi encurtado para haver um salto a cada 6 a 8 segundos.

## Atualização (0.3)

O mediano joga melhor que gente: perdia 1 vida na fase 3, onde uma pessoa de verdade quase perdeu. Entrou o robô **novato**, que demora o dobro, perde metade das chances de saltar e quase não usa o poder. Na fase 3 ele terminava com 2 vidas, como a pessoa.

- O alvo de cada fase mistura os dois: só novato no começo, quase só mediano no fim. A fase depois de um chefe respira.
- A dupla enfrenta 35% mais cavaleiros, e cada par de magos tem sua própria tabela. A média escondia que Ígnea com Boreal nunca vencia "A forja".
- O calor do Senhor das Chamas alcançava mais longe que as torres, então ninguém o derrubava. Caiu de 5,5 para 3,6.

## Consequências

- `node tools/3d/relata.mjs` mostra vitórias, vidas, duração e saltos por fase, sozinho e em dupla.
- Robô mede dificuldade e travamento, não diversão. O ajuste fino depende de gente jogando.
- A vida ainda cresce em algumas fases (veja `web/3d/dif.js`). Se alguma parecer arrastada, reduza ali primeiro.
