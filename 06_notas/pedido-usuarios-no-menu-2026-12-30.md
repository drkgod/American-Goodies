# Pedido do dono: acesso fácil à gestão de usuários no menu (30/12/2026)

O dono pediu "colocar a gestão no menu para fácil acesso". Hoje a tela de Usuários (`/usuarios`) não está no menu; o grupo "Gestão" (Alertas, Relatórios, Assistente, Exportação) só aparece para quem tem a área Painel.

Por que não foi feito: a SPEC-4-003 fixa o menu lateral em 25 entradas com textos fixos, e o acabamento (4-002 a 4-006) não muda permissão nem rota. Acrescentar "Usuários" ao menu muda o aceite. Vai para o consultor decidir (por exemplo, uma entrada "Usuários" em Gestão, visível só com a ação "Administrar usuários").

Enquanto isso: o acesso é pelo endereço /usuarios.
