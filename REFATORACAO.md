# Refatoração Clean Code — RPG de Tanques

- `RegrasCombate.ts`: custos e regras numéricas centralizados.
- `ExibidorBatalha.ts`: apresentação do status no terminal.
- `EstrategiaInimigo.ts`: decisões do adversário isoladas.
- `Batalha.ts`: coordena o jogo, delegando exibição e decisões.
- `Tanque.ts`: estado da culatra é booleano internamente; getter numérico preservado por compatibilidade.
- `GeradorFalas.ts`: interface `ContextoReparo` padronizada; modelo padrão configurado como `gemini-2.5-flash`.

## Executar

1. `npm install`
2. Copie `.env.example` para `.env` e informe sua `GEMINI_API_KEY` (não compartilhe a chave).
3. `npm start`
4. Para validar: `npm run typecheck` e `npm test`.

Sem chave válida, o jogo usa falas alternativas. Ative `GEMINI_DEBUG=1` para diagnosticar falhas sem exibir a chave.

A integração Gemini depende de conexão, permissões, cotas e disponibilidade do modelo. Não foi testada contra a API real neste pacote.
