# Planejamento, Parâmetros e Apontamentos não podem ser liberados a ninguém (04/12/2026)

- As telas exigem as áreas `planejamento` e `apontar_producao`; Conferências aceita `conferir_expedicao` ou `painel` (SPEC-4-001).
- No banco de produção, o campo `pcp_perfis.areas` só aceita: catalogo, estoque, producao, compras, pedidos, painel, recebimento e faturamento. A tela de Usuários e a rota `pcp_usuarios` usam a mesma lista.
- Efeito: ninguém consegue entrar em /planejamento, /parametros, /parametros/alertas e /apontamentos. Trava o registro dos parâmetros do PCP (CL-PEND-001) e as provas dessas telas.
- Corrigido em 04/12 com o aval do dono (Skip v0.0.260, publicado; as 11 opções conferidas no banco de produção). Nenhum acesso foi concedido. Proposta aprovada: acrescentar as três áreas às opções (migration 0056, hook e rótulos), sem conceder acesso a ninguém.

## Conta de teste com acesso amplo

- Em 04/12 o dono marcou no usuário de teste PCP todas as áreas, ações e pontos, inclusive "Administrar usuários". Recomendado desmarcar essa ação.
- A marca de demonstração vale para produção, compras e faturamento; não cobre, por exemplo, parâmetros, unidades ou acessos. Reduzir os acessos da conta depois das provas.

- Conferido em 04/12, depois de o dono marcar as novas áreas: as telas abrem para o usuário de teste. A tela de Usuários ainda abria com a edição de acesso para essa conta, ou seja, "Administrar usuários" continuava ativo.
- Mais tarde em 04/12 o dono desmarcou "Administrar usuários". Conferido: /usuarios responde "Seu acesso não permite administrar usuários" para a conta de teste. As demais permissões amplas continuam até o fim das provas.
