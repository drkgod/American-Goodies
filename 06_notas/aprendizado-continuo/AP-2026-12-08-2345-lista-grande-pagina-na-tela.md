# AP-2026-12-08-2345 — lista com milhares de registros desenhada de uma vez trava a tela

- Status: candidato
- Escopo: projeto do cliente
- Task/SPEC: SPEC-4-006 (CA-4-24 e CA-4-25); telas de lista das fases 3 e 4
- Sinal: a Preparação de pedidos montava os 5.393 pedidos lidos do servidor de uma vez — cerca de
  137 mil elementos — e a tela demorava a carregar, com risco maior no celular. Em páginas de 50
  com busca pelo número do pedido, cada página ficou com cerca de 1.300 elementos, a página 2 abre
  e a busca por um número traz um cartão só.
- Evidência: `05_entregas/fase-4/spec-4-006/medicao-largura-2026-12-07.md` (achado 3 e bloco de
  correções de 08/12/2026), Skip v0.0.263 (ref f61919e) publicado e conferido no ar com a sessão do
  usuário de teste.
- Regra reutilizável: tela que lista registros lidos do servidor pagina (50 por página) e oferece
  busca pelo identificador; nunca desenha a coleção inteira de uma vez.
- Quando aplicar: catálogo (1.057 códigos), fornecedores (888), entregas e histórico de preços
  (2.225 linhas cada), preparação de pedidos (5.393) e qualquer lista que cresça com o Omie.
- Quando não aplicar: lista curta (tela de parâmetros, punhado de linhas) ou número já agregado no
  servidor. Paginar a tela não substitui a consulta paginada do servidor quando a coleção passa de
  milhares: na Preparação a leitura no servidor continua levando mais de 10 segundos.
- Confiança: alta — medido no ar antes e depois, mesma sessão e mesmas três larguras.
- Privacidade: sem segredo, dado pessoal ou conteúdo bruto.
