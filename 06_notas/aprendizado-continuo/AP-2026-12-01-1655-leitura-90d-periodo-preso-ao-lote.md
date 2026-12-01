# AP-2026-12-01-1655 — leitura de 90 dias reaproveita o período do lote ativo

- Status: candidato
- Escopo: projeto do cliente
- Task/SPEC: SPEC-4-007 (leitura 2, CA-4-27); pcp_leitura90.js; migration 0053
- Sinal: com a cobertura por CFOP adicionada à leitura de vendas, o código passou a reusar o período
  do lote ativo anterior (`cursor` da execução ligada a `pcp_fontes.lote_ativo`), em vez de recalcular
  a janela de 90 datas. O dono disparou a leitura duas vezes no mesmo dia: a segunda já com CFOP e,
  sem ninguém pedir, gravou o período 03/09–01/12 por cima do período conferido no Omie
  (02/09–30/11). As duas leituras apareceram como sucesso; nenhuma mensagem avisou da troca de
  janela. Só foi detectado porque os números do quadro pararam de bater com a conferência da empresa.
- Evidência: `05_entregas/fase-4/spec-4-007/leituras.md` (seções "Vendas relidas com CFOP" e
  "Reativação"), `07-sistemas/pcp/codigo/pcp_leitura90.js` (bloco `recurso === 'vendas_90d'` dentro de
  `if (!exec)`), `07-sistemas/pcp/codigo/0053_reativa_vendas_periodo_conferido.js`; migrations de
  produção conferidas ao vivo em 01/12 (`skip_cloud_list_migrations`): a 0053 está `applied`.
  Não conferi o conteúdo das coleções `pcp_fontes`/`pcp_dados` — o que os dois arquivos publicados
  mostram é a condição `indexOf('com_cfop') === -1` decidindo o reuso de período, e a mesma marca
  achando o lote do período conferido na 0053.
- Regra reutilizável: quando uma leitura periódica pode ser reexecutada no mesmo dia, a janela tem de
  ser DERIVADA da data da execução e gravada no próprio registro da execução; nunca inferida do estado
  do lote anterior. Mudança de formato do lote (campo novo) pode forçar releitura — essa releitura
  deve manter o período que estava em uso, não recalcular, e a tela tem de dizer qual período está
  gravando antes de substituir um lote.
- Quando aplicar: leituras incrementais/periódicas com "refazer a última janela" (leitura diária,
  90 dias, fechamento mensal), principalmente quando o resultado substitui o anterior.
- Quando não aplicar: leitura de lote único e descartável, sem conferência externa amarrada a um
  recorte de datas; ou quando o período faz parte da chave da fonte e não pode ser reusado.
- Confiança: alta — o sintoma apareceu no dado real (líquido mudou de período sem aviso) e a causa
  está no código publicado; a reativação por migration 0053 resolve o caso, mas o comportamento
  continua no hook `pcp_leitura90.js`.
- Privacidade: sem segredo, dado pessoal ou conteúdo bruto.
