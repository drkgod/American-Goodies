# AP-2026-12-05-0444 — campo `json` do PocketBase: `get()` devolve bytes, `getString()` devolve o texto

- Status: candidato
- Escopo: projeto do cliente
- Task/SPEC: SPEC-4-003 (tela de Usuários) e SPEC-4-007; migrations 0028, 0049, 0054 e 0055
  de `pcp_perfis`; `06_notas/permissoes-gravadas-como-codigos-2026-12-04.md`
- Sinal: no painel, `acoes` e `pontos` de um perfil apareceram como lista de números
  ("91","34",…) — o código de cada letra da lista original. Duas migrations de reparo (0054 e
  0055) foram necessárias: a primeira não alcançou a lista que misturava códigos e nomes.
- Causa (comprovada no código): em migration/hook goja, `record.get(campo)` num campo `json`
  devolve os **bytes** do texto, não a lista. A 0028 (21/10) fez
  `(perfil.get('acoes') || []).concat(['conferir_expedicao'])` — acrescentou nomes ao fim dos
  bytes; a 0049 transformou os bytes em texto e gravou a lista mista; a tela `/usuarios` também
  lia com `get()` (mostraria números e recusaria o administrador) e passou a usar `getString`.
- Evidência: 0028, 0049, 0054 e 0055 em `07-sistemas/pcp/codigo/`; o dono conferiu no painel de
  **preview** em 04/12 (linha atualizada às 09:42, com nomes). Não conferido: o painel de
  produção, a contagem de perfis reparados (o `console.log` da migration é a única prova) e o
  acesso pela tela.
- Regra reutilizável: em PocketBase/goja, campo `json` lê-se com
  `JSON.parse(record.getString(campo))`; `record.get(campo)` serve para texto, número, bool e
  relação, não para json. Ao acrescentar item a uma lista guardada assim, normalizar antes
  (`Array.isArray` + `JSON.parse`), nunca `concat` direto no retorno de `get()`.
- Quando aplicar: toda migration ou hook que leia, some ou altere listas em campo `json`
  (permissões, áreas, pontos, payloads). Também ao auditar permissão: lista de códigos numéricos
  de 2–3 dígitos é campo json corrompido, não permissão desconhecida — decodificar
  (`String.fromCharCode`) antes de concluir que o acesso sumiu.
- Quando não aplicar: campo `text`, `select` ou `relation`, onde `get()` devolve o valor como
  está gravado.
- Confiança: alta na causa (está no código das quatro migrations); média no alcance do reparo
  (preview conferido, produção e tela não).
- Privacidade: sem segredo, e-mail ou dado pessoal.
