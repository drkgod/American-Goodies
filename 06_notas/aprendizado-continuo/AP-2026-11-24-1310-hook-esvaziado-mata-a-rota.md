# AP-2026-11-24-1310 — esvaziar o arquivo do hook é o que remove a rota; e `''` no PocketBase é ABERTO

- **Quando:** 24/11/2026, recuperação das 13:14Z (triagem do bloco 13–23/11, a última
  triagem era de 12/11 04:40Z).
- **Origem:** conferência ao vivo da produção (projeto 62774, v0.0.237 ref 557f954), do
  working tree e dos logs, depois de o driver de sync ter morrido com 404 na rota
  `/backend/v1/pcp/catalogo/lote`.

## 1. Hook "apagado" não sai do servidor: esvaziar o arquivo é o que mata a rota

O Skip não retira do servidor um hook cujo arquivo foi apagado do working tree — a rota
continua publicada. O que remove a rota é **substituir o conteúdo do arquivo por um
comentário** e publicar.

Prova observada no log de produção:

| quando | pedido | resposta |
|---|---|---|
| 23/11 20:04:11Z | `POST /backend/v1/pcp/catalogo/lote` | **401** "Token ausente ou invalido." (a rota existia e cobrava token) |
| 23/11 20:07:07Z | `POST /backend/v1/pcp/catalogo/lote` | **404** "The requested resource wasn't found." (a rota não existe mais) |
| 24/11 06:29Z–06:30Z | `POST /backend/v1/pcp/catalogo/lote` | **404** em todas as tentativas do driver |

Regra de operação:

1. Para **desativar** um hook, gravar um arquivo só com comentário (`// DESATIVADO em ...`)
   e publicar — não apagar o arquivo e supor que a rota caiu.
2. Para **provar** que a rota caiu, comparar `401` (existe, exige login) com `404` (não
   existe) no log de produção, ou no backend interno. `401` sozinho não prova remoção.
3. Antes de apagar qualquer arquivo de hook, procurar quem chama a rota (cron, script,
   tela): foi exatamente o que quebrou o driver de sync às 06:29Z de 24/11.

## 2. Em PocketBase, regra `''` é ABERTA; `null` é fechada

As regras de API vazias (`listRule = ''`, `createRule = ''`) significam **acesso livre, sem
login** — não "fechado". A migration `0052_fecha_regras_e_auditoria` (23/11 19:51Z) fechou
assim duas portas que estavam abertas em produção:

- `pcp_parametros`: as cinco regras estavam `''` (qualquer um lia e escrevia os parâmetros
  oficiais por `/api/collections/pcp_parametros/records`); passaram a `null` — só o servidor,
  pelas rotas `/backend/v1/pcp/parametros*`.
- `users`: `createRule = ''` permitia **cadastro público** de conta pela API; passou a `null`
  — conta nasce pela tela Usuários (hook `pcp_usuarios`) ou por migration.

Conferido ao vivo hoje (produção): `pcp_parametros` com as cinco regras `null` e `users` com
`createRule = null`, `updateRule = id = @request.auth.id && @request.body.primeira_senha_trocada:changed = false`.

Regra de operação: ao revisar segurança de coleção, `''` nunca é "sem regra" — é "sem
proteção". Auditar `''` em coleção que guarda dado de negócio é achar vazamento.

## Limite declarado

Esta rodada não reconstruiu o conteúdo das versões v0.0.227–v0.0.237 (11 versões publicadas
entre 13/11 e 23/11 sem registro no GitHub): a lista de versões do Skip não devolve diff. O
que se sabe ao vivo é o estado atual (v0.0.237, migrations até 0052, três hooks de
diagnóstico esvaziados, `PCP_DIAG_TOKEN` fora do cofre) e o que os logs mostram. A
conciliação desse intervalo é tarefa do próximo ciclo de construção, não da recuperação.
