# AP-2026-12-31-0325 — ordenação inválida em findRecordsByFilter: o `catch` vazio esconde o "vigente"

**Bloco:** 30/12/2026 (sessão do dono + consultor) · **Sistema:** Skip v0.0.283 a v0.0.304 · sem task aberta.

## Sintoma
Na tela Parâmetros, o dono aprovou os parâmetros do PCP às 20:21Z: o servidor respondeu 200 e gravou a
versão 1. A tela continuou mostrando "sem aprovação", e cada nova tentativa de aprovar falhava com
`versao: Value must be unique.` (10 entradas de nível 8 em `skip_cloud_list_logs`, entre 20:24 e 20:25Z,
todas com `status: 0` no log de requisição).

## Causa
Os dois hooks da função liam a versão vigente assim:

```js
try {
  const lista = tx.findRecordsByFilter('pcp_parametros', '', 'versao DESC', 1, 0)
  if (lista.length > 0) atual = lista[0]
} catch (_) {}
```

No PocketBase a ordenação é o nome do campo com `-` para decrescente (`-versao`). `'versao DESC'` é
filtro inválido; o erro subia, era descartado pelo `catch (_) {}`, a lista vinha vazia e o código
concluía "não existe nenhuma versão". Resultado: gravava `versao = 1` de novo e batia no índice único.

Efeito colateral silencioso desde 19/10 (task d2a44349): nesse caminho de leitura o **replay idempotente**
e o **409 de payload divergente** nunca funcionaram — todo POST era tratado como "primeira aprovação" —
e a rota `GET /backend/v1/pcp/parametros` sempre devolveu `aprovacao: null` para quem a chamava pelo hook.

## Correção
Skip v0.0.303 (`a132b3c8`): `'-versao'` nos dois hooks (`pcp_parametros_aprovar.js` e
`pcp_parametros_estado.js`). A versão 1 aprovada em 20:21 passou a ser lida (conferido ao vivo em
31/12 06:29Z pelo resumo de parâmetros do sistema).

## Regras que ficam
1. `sort` em `findRecordsByFilter`/`findAllRecords` do PocketBase é `-campo` (desc) e `campo` (asc);
   `'campo DESC'` é inválido e **não** é traduzido.
2. `try { ... } catch (_) {}` em volta da leitura do "registro vigente" transforma erro de filtro em
   ausência de dado. Quando o "vazio" habilita uma escrita (aqui: gravar a versão 1), o erro precisa
   subir ou ser logado — engolir erro de leitura é o que produziu a versão duplicada.
3. Hook que lança exceção aparece no log do Skip com `status: 0` e a mensagem do banco no campo `error`;
   o status HTTP visto pelo navegador não mostra a constraint. Diagnosticar por `skip_cloud_list_logs`
   com `level >= 4`.
4. Corrige o registro de 19/10 (d2a44349), que anotou `sort 'versao DESC'` como uso correto: o parâmetro
   estava sendo recusado desde então, e o "vigente" nunca foi lido por essa via.

## O que este bloco também mostrou (não é causa raiz nova)
- Parâmetros aprovados (versão 1) com `capacidade_padrao = 50` e os 5 recursos com dias 1 a 5: diverge da
  decisão do dono de 30/12 (49) e do livro de regras v1.2 (dias por recurso). É decisão do PCP/dono
  conferir antes de a fábrica usar a programação — ficou registrado no estado, não é aprendizado técnico.
- Publicação da programação (versão 1, 30/12 20:28Z) passou a funcionar depois dos parâmetros aprovados:
  era a mesma dependência já declarada (CL-PEND-001), sem padrão novo.
