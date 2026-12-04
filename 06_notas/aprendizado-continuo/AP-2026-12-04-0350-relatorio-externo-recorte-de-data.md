# AP-2026-12-04-0350 — diferença contra número externo era o recorte de data do relatório

- Status: candidato
- Escopo: projeto do cliente
- Task/SPEC: SPEC-4-007 (CA-4-27, conferência das vendas); `05_entregas/fase-4/spec-4-007/leituras.md`
- Sinal: o quadro de vendas do M011001 somava 21 CX (9 pedidos) a mais que o relatório que a
  empresa mandou, todos em novembro; a investigação passou por abertura por CFOP, mês a mês, dia a
  dia e duas publicações novas no Skip (v0.0.249 e v0.0.250). A causa era o filtro do próprio
  relatório: a data final excluía o dia 30/11. Confirmado pela empresa no Omie (5.101 = 7 CX em 4
  pedidos, 6.101 = 14 CX em 5 pedidos), exatamente o que o sistema tinha. O mesmo padrão se repetiu
  na conferência do M011002 (8 CX no dia 30/11, conta fechando por fora).
- Evidência: `05_entregas/fase-4/spec-4-007/leituras.md` (seções "M011001 mês a mês no Omie",
  "M011001: diferença explicada pelo dia 30/11", "M011001 conferido", "M011002 confirmado no Omie");
  `changelog.md` de 03/12; commits f15afdf7, 1137b343, c717a666, 6e4a6249, 77a5ed15.
- Regra reutilizável: antes de tratar uma diferença contra número de terceiro como erro de
  cálculo, ler a janela que a fonte declara ter usado (data inicial e final, o que fica de fora:
  cancelados, CFOP de remessa, devoluções) e pedir o número na MESMA janela. Um relatório que
  "não fecha" costuma fechar quando o recorte é igual dos dois lados — e a abertura por dia mostra
  isso em uma rodada, antes de qualquer mudança de código.
- Quando aplicar: conferência de qualquer total contra relatório do ERP, do cliente ou de planilha
  feita por outra pessoa; relatórios com filtro de data, de status (cancelado) ou de natureza
  (CFOP, tipo de operação).
- Quando não aplicar: quando as duas partes leem a mesma base com o mesmo recorte — aí a diferença é
  de regra e precisa de decisão de negócio (caso do CFOP 5.949: 9 CX do M011002 e 10 CX do M011001
  de remessa que o sistema soma como venda, decisão do consultor).
- Confiança: alta — a empresa confirmou o dia 30/11 no Omie e o sistema estava certo nos dois
  produtos; o número bateu por dois caminhos independentes (mês a mês e dia a dia por CFOP).
- Privacidade: sem segredo, dado pessoal ou conteúdo bruto.
