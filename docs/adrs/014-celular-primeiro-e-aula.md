# ADR-014: Celular primeiro, câmera na diagonal e aula jogável

**Data:** 2026-12-25
**Status:** Aceita

## Contexto

No celular, a câmera reta escondia o bruxo (em "Duas frentes" ele começava fora da tela), o mapa tinha sete caminhos na mesma tela, e quem pegou o jogo na fase 4 não soube o que fazer. No iPhone, as duas músicas tocavam juntas.

## Decisão

- **Câmera:** cada fase testa doze ângulos na diagonal e fica com o que mostra o campo maior, de preferência com a torre-mãe perto de quem joga. O bruxo espera sempre entre a torre-mãe e a câmera.
- **Mapa:** um botão grande, Jogar. Tocar no mago abre mago e runas juntos. O resto fica nas opções. Dupla e magos só aparecem depois da primeira vitória.
- **Capa:** "Jogar em dupla" já aparece ali, para o amigo convidado não cair na aula.
- **Aula:** a primeira partida vai direto para a fase 1. A cena para, um furo de luz mostra onde tocar e só segue quando a pessoa faz (`aula.js`). "Ensinar alguém a jogar", nas opções, repete a aula sem apagar o progresso.
- **Fora da aula:** quem demora a erguer ou nunca saltou recebe uma seta, em qualquer fase, sem parar o jogo.
- **Música:** `som.js` decide a troca pelo próprio nível, nunca por `audio.volume`, que é fixo em 1 no iPhone. Os arquivos já saem no volume certo.

## Consequências

- `e2e/tests/jogo3d.spec.js` joga a aula com toques e confere enquadramento das 24 fases, tamanho e sobreposição dos botões, música (também imitando o iPhone) e dupla.
- Chromium imitando iPhone não é Safari. Som e desempenho ainda pedem um aparelho de verdade.
