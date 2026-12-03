# Refatoração Clean Code — RPG de Tanques

- `RegrasCombate.ts` concentra custos, valores iniciais compartilhados e cálculo da chance de acerto. O menu e a orientação do capitão usam os mesmos parâmetros.
- `ExibidorBatalha.ts` formata o status, o resultado dos disparos e as falas.
- `EstrategiaInimigo.ts` decide as ações do adversário e consulta o tanque para verificar se uma ação está disponível.
- `Batalha.ts` coordena o combate e produz um resultado estruturado para cada disparo.
- `Tanque.ts` inicializa o estado comum e concentra as validações de ações. A culatra é booleana internamente e o getter numérico segue disponível por compatibilidade.
- `GeradorFalas.ts` usa a interface `ContextoReparo` e o modelo padrão `gemini-3.5-flash-lite`.
- `Main.ts` organiza a abertura, a seleção e o laço da partida em funções. O status aparece no início da batalha e pode ser consultado pela opção 3.

## Executar

1. `npm install`
2. Copie `.env.example` para `.env` e informe sua `GEMINI_API_KEY` (não compartilhe a chave).
3. `npm start`
4. Para validar: `npm run typecheck` e `npm test`.

Sem chave válida, o jogo usa falas alternativas. Ative `GEMINI_DEBUG=1` para diagnosticar falhas sem exibir a chave.

A integração Gemini depende de conexão, permissões, cotas e disponibilidade do modelo. Não foi testada contra a API real neste pacote.
