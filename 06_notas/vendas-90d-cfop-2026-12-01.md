# Vendas dos 90 dias: o mapa aprovado não olha o CFOP (01/12/2026)

**Para o consultor** — SPEC-3-001 (CA-3-03) e mapa de pedidos firmes de 21/10.

- Na conferência de 01/12, o produzido do M011001 bateu com o Omie. O vendido não: o quadro mostra 1.449 CX e a empresa apurou 1.418 CX (faturado, não cancelado, CFOP de venda).
- Diferença: 31 CX. A empresa identificou 10 CX em CFOP de simples remessa; faltam 21 CX.
- O sistema segue o mapa aprovado: situação do pedido, sem filtro de CFOP.
- Decidir: a venda dos 90 dias deve contar só CFOP de venda? Se sim, quais CFOPs, e o mapa ganha um adendo datado.
- Para achar as 21 CX: separar o vendido por CFOP e por situação (faturado / só autorizado). O item do pedido tem o campo `cfop` na descrição pública do serviço; a leitura atual não o guarda, então as vendas precisam ser lidas de novo.
