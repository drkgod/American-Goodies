# Tela de Usuários sem entrada no sistema (04/12/2026)

**Pedido do dono:** que a tela de Usuários apareça no sistema. Hoje `/usuarios` só abre pelo endereço digitado.

**Por que não foi feito:** a SPEC-4-003 fixa o menu lateral em 25 itens e o menu da pessoa com nome, "Trocar senha" e "Sair". Qualquer entrada nova muda o que a SPEC fecha. Decisão do consultor.

**Sugestão para o consultor:** link "Usuários" no menu da pessoa, visível só para quem tem `administrar_usuarios`. Não altera os 25 itens do menu lateral, nem rota ou permissão.
