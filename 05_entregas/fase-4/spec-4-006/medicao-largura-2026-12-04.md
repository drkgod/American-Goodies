# Medição de largura no ar (CA-4-26) — 04/12/2026

Produção, sessão do usuário de teste, navegador do app, larguras 360, 768 e 1280 px. Medido: largura da página e elementos além da borda (fora de tabelas com rolagem própria).

## Telas com conteúdo medido

Início, Painel, Catálogo, Sugestões, Sazonalidade, Conferências*, Consolidações*, Qualidade, Relatórios, Assistente, Exportação, Alertas.
\* mostraram só a mensagem de falha ao carregar; o conteúdo não foi medido.

## Achados e correção (Skip v0.0.259, ref f8218b1, publicado)

- Painel em 360 px: os quadros iam a 516 px de largura e ficavam cortados (a página não rolava, o conteúdo sumia). Depois da correção, terminam em 344 px.
- Sugestões em 768 px: o botão "Aceitar" ia a 775 px. Depois da correção, o botão mais à direita termina em 741 px.
- Nas demais telas medidas não apareceu rolagem lateral nem corte. As duas corrigidas foram medidas de novo só na largura do defeito.

## Fora da medição

- Sem acesso para este usuário: Envio ao Omie, Fornecedores, Conversões, Histórico de preços, Requisições, Entregas.
- Fora do menu deste usuário (não medidas): entre outras, Planejamento, Apontamentos, Recebimentos, Unidades, Preparação de pedidos, Pedidos manuais.
- Capturas não foram salvas na evidência.

## Segunda medição, com as áreas do usuário de teste ampliadas

- Conferências, Consolidações, Envio ao Omie, Fornecedores, Conversões, Histórico de preços, Requisições, Entregas, Recebimentos, Unidades, Preparação de pedidos e Pedidos manuais: em 360, 768 e 1280 px, abriram sem falha e sem elemento além da borda (fora de tabelas com rolagem própria).
- Planejamento, Parâmetros e Apontamentos: acesso restrito, não medidas (ver nota sobre as áreas). Parâmetros de alertas e Usuários: não medidas.

## Terceira medição, depois das novas áreas

- Planejamento, Parâmetros, Parâmetros de alertas, Apontamentos e Conferências: em 360, 768 e 1280 px, abriram sem falha e sem elemento além da borda (fora de tabelas com rolagem própria).
- O menu do usuário de teste mostra o Início e mais 24 itens.
- Continuam faltando: capturas, estados com dados lançados e os comportamentos de celular das quatro telas (CA-4-24 e CA-4-25). A tela de Usuários não foi medida.
