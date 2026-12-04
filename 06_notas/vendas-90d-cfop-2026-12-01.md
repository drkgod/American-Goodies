# Vendas dos 90 dias: o mapa aprovado não olha o CFOP (01/12/2026)

**Para o consultor** — SPEC-3-001 (CA-3-03) e mapa de pedidos firmes de 21/10.

- Na conferência de 01/12, o produzido do M011001 bateu com o Omie. O vendido não: o quadro mostra 1.449 CX e a empresa apurou 1.418 CX (faturado, não cancelado, CFOP de venda).
- Diferença: 31 CX. A empresa identificou 10 CX em CFOP de simples remessa; faltam 21 CX.
- O sistema segue o mapa aprovado: situação do pedido, sem filtro de CFOP.
- Decidir: a venda dos 90 dias deve contar só CFOP de venda? Se sim, quais CFOPs, e o mapa ganha um adendo datado.
- Para achar as 21 CX: separar o vendido por CFOP e por situação (faturado / só autorizado). O item do pedido tem o campo `cfop` na descrição pública do serviço; a leitura atual não o guarda, então as vendas precisam ser lidas de novo.

## Atualização (01/12, depois da separação por CFOP)

M011001 no sistema: 5.101 = 929, 6.101 = 482, 6.109 = 28, 5.949 = 10 (total 1.449), nenhum só autorizado. Tirando o 5.949 ficam 1.439 contra 1.418: o CFOP não explica as 21 CX restantes. Próximo passo: comparar com o total do Omie por CFOP.


## Total do Omie por CFOP (01/12)

Omie: 5.101 = 922, 6.101 = 468, 6.109 = 28, 5.949 = 10. O sistema tem 7 a mais no 5.101 e 14 a mais no 6.101 (21); os outros dois batem. Causa ainda não identificada. A decisão sobre contar o 5.949 (10 CX) continua com o consultor.

## Atualização (03/12)

As 21 CX são exatamente os pedidos de 30/11 (5.101: 7 CX/4 pedidos; 6.101: 14 CX/5), que o relatório da empresa não trouxe (a confirmar no Omie). Fica para decisão só o 5.949: 10 CX de remessa que o sistema soma como venda.

## Confirmado (03/12)

A empresa confirmou o 30/11 no Omie: o sistema está certo e as 21 CX eram do relatório. Para o consultor fica só a pergunta: o 5.949 (remessa) deve sair da venda dos 90 dias? No M011001 são 10 CX de 1.449.

## Novembro de 2026 (04/12)

Os 465 do M011001 em novembro, iguais no sistema e no Omie, incluem 4 CX do CFOP 5.949 (remessa). A decisão sobre o 5.949 vale também para as vendas por mês.
