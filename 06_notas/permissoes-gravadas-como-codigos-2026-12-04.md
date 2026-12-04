# Permissões gravadas como códigos de letra (04/12/2026)

No painel do banco, o perfil de uma pessoa real (administração) tem `acoes` e `pontos` como lista de números em texto ("91","34",...), que é o texto da lista original letra por letra. O sistema não reconhece nenhuma ação, o que explica o "sem acesso" em Compras. Causa provável (não comprovada): a migration 0049 converteu em texto uma lista de bytes que não veio como número. Reparo proposto ao dono: decodificar de volta, sem conceder ação nova. A conta de teste é hoje a única vista com `administrar_usuarios`.
