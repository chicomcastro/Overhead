# ADR-013: Mostrar em vez de escrever

**Data:** 2026-12-25
**Status:** Aceita

## Decisão

Retratos dos modelos, ícones e efeitos no lugar de descrições. Texto só quando ensina algo novo ou diverte: uma frase de humor e uma dica curta por fase. Em jogo, o mundo fala por balões curtos ("zzz", "glub", "×6"). A primeira fase ensina com uma seta, sem texto de passo a passo.

## Consequências

- Todo botão só com ícone precisa de `aria-label`.
- Antes de escrever uma dica, tente resolver com cor, movimento ou retrato.

## Atualização

Frase na tela não termina em ponto final: soa duro e pouco natural. Ponto entre duas frases, `?` e `!` continuam. `tools/3d/teste.mjs` confere os textos das fases, runas e conquistas.
