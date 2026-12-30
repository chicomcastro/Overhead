# ADR-016: O cerco em dupla começa na mesma tela, no computador

**Data:** 2026-12-30
**Status:** Aceita

## Contexto

O multiplayer é o diferencial do jogo. No cerco, em primeira pessoa, dava para começar com tela dividida ou com cada um no seu aparelho.

## Decisão

Começar com os dois no mesmo computador, tela dividida ao meio, jogando com controle. No toque, metade da tela é pouco para mirar, então ali o jogo continua para um só. Vale também um controle e teclado com mouse.

## Consequências

- Não depende de backend e funciona no GitHub Pages.
- As regras já aceitam dois bruxos por comando (ADR-011), e servem para o remoto depois.
- O desenho é feito duas vezes por quadro. A nitidez adaptativa segura o ritmo em máquina fraca.
- Dificuldade e metas de estrela da dupla são próprias, medidas por robôs.
