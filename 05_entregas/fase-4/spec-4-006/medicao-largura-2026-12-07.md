# Medição no ar — 07/12/2026

Produção (Skip v0.0.261), sessão do usuário de teste, navegador do app. Só navegação; nenhum botão de gravação ou leitura do Omie foi acionado.

## CA-4-26 (rolagem para o lado)

30 telas em 360, 768 e 1280 px, cada uma medida depois de terminar de carregar: em nenhuma o `scrollWidth` passou da largura da janela. O login foi medido em 04/12 (`spec-4-002/capturas/`).

Início, painel, catálogo, sugestões, histórico de vendas, planejamento, parâmetros, parâmetros de alerta, apontamentos, conferências, consolidações, qualidade, envio ao Omie, fornecedores, conversões, requisições, histórico de preços, entregas, recebimentos, unidades, preparação de pedidos, pedidos manuais, alertas, relatórios, assistente, exportação, os dois loops, usuários (só a mensagem de acesso restrito) e trocar senha.

## CA-4-24 e CA-4-25 (quatro telas do chão de fábrica)

| Tela | O que se viu em 360 px |
|---|---|
| Apontamentos e Conferências | Sem programação publicada: cartões, botão fixo, filtros e campos **não puderam ser conferidos** |
| Recebimentos | Botão "Registrar recebimento" fixo (48 px); campos numéricos com `decimal` e 16 px |
| Preparação de pedidos | Cartões; campo "Volumes contados" com `inputmode="numeric"` (o critério pede `decimal`); sem painel "Filtros"; nenhum pedido apto, então "Liberar para faturar" não apareceu |

Capturas em `capturas/` (quatro telas, três larguras).

## Achados

1. O selo "Criado com o Skip" cobre o botão fixo "Registrar recebimento" em 360 px.
2. Em 768 px, o texto do botão "Registrar parcela" aparece cortado.
3. Preparação de pedidos desenha os 5.393 pedidos de uma vez (cerca de 137 mil elementos): lenta para carregar, risco no celular.
4. Preparação de pedidos informa última leitura em 08/10/2026.
