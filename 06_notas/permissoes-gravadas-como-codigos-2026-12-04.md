# Permissões gravadas como códigos de letra (04/12/2026)

No painel do banco, o perfil de uma pessoa real (administração) tem `acoes` e `pontos` como lista de números em texto ("91","34",...), que é o texto da lista original letra por letra. O sistema não reconhece nenhuma ação, o que explica o "sem acesso" em Compras. Causa provável (não comprovada): a migration 0049 converteu em texto uma lista de bytes que não veio como número. Reparo proposto ao dono: decodificar de volta, sem conceder ação nova. A conta de teste é hoje a única vista com `administrar_usuarios`.

## Reparo (04/12, Skip v0.0.253, ref 29ad801)

Autorizado pelo dono. A migration 0054 (aplicada em produção) decodifica de volta `acoes` e `pontos` gravados como códigos, sem conceder ação nova (`administrar_usuarios` nunca é devolvida por ela). Causa encontrada no código: `get()` de campo json devolve os bytes do texto, não a lista; a tela /usuarios lia assim (mostraria números e recusaria o administrador) e passou a usar `getString`. Simulador local da migration: 7 de 7. Testes do projeto não rodaram. **Não conferido:** quantos perfis mudaram (o registro do servidor não mostrou a contagem) e o resultado na tela.

## Segunda correção (04/12, Skip v0.0.254, ref 6cb509c)

A 0054 não alterou o perfil afetado (conferido no painel pelo dono: continuava com códigos). Causa agora comprovada no código: a 0028 (21/10) leu o campo com `get()` e acrescentou nomes ao fim dos bytes; a 0049 transformou os bytes em texto, gerando lista mista. A 0055 decodifica os códigos e mantém os nomes já gravados, sem `administrar_usuarios`. Simulador local: 7 de 7. Falta conferir no painel.

## Conferência (04/12)

O dono mandou a tabela do painel (backend de preview): a linha afetada foi atualizada em 04/12 09:42, com `acoes` e `pontos` em nomes. As demais linhas não mudaram. Não conferido: o painel de produção e o acesso pela tela. Duas contas têm `administrar_usuarios`: a de teste e um perfil criado em 15/10 sem marca de teste.
