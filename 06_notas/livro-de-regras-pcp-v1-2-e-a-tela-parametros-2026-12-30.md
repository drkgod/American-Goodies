# Livro de regras do PCP v1.2 (30/12/2026) x tela Parâmetros

Recebido do dono em 30/12/2026 (PDF, 8 páginas). Substitui a folha de 04/12 onde divergem (dias de cookie e de cinnamon). Nada foi digitado nem aprovado no sistema; a aprovação é do PCP/dono.

## O que a tabela da seção 1 traz (valores do livro, situação entre parênteses)
- Cookies: massas, 40 por dia (máx. eventual 50), seg/qua/sex, parte 100% (premissa).
- Exclusivos: massas, 20 por dia dentro do teto dos cookies, ter e qui, parte 100% (premissa).
- Pão de queijo: massas, 17, ter, 100% (observada).
- Cinnamon: massas, 8, qui, 100% (observada).
- Café torrado: kg, 150, ter, 100% (confirmada a capacidade; dia observado).
- Lote padrão da tela: 1 massa (café 10 kg, se a tela aceitar lote por recurso). Horizonte: 5 dias (já recebido).

## O que a tela Parâmetros aceita hoje (Parametros.tsx)
- Capacidade padrão por dia: UM número só. Não há capacidade por recurso.
- Lote/múltiplo: UM número só (não por recurso nem por produto).
- Horizonte em dias.
- Por recurso: nome, unidade, parte da capacidade (fração) e dias de produção.

## Lacunas para o consultor (não mudar a tela sem ele)
1. Capacidade por recurso (40/20/17/8/150) — a tela tem uma só.
2. Capacidade compartilhada entre cookies e exclusivos (regra 2.3).
3. Lote mínimo e múltiplo por produto e por recurso (seção 6 e melhoria da seção 11).
4. Etapas de D-1/D-2 ligadas à produção (seção 5) e bloqueio sem a etapa.
5. Calendário de feriados e dia extra por recurso.
6. Margem de 15% (regra 3.2) e média de 13 semanas (3.1): conferir se o cálculo atual bate (teste do livro: Tradicional 111,5 com saldo 60 = 68 cx = 17 massas).
7. Histórico de quem mudou parâmetro (já há versão/aprovador/hora na aprovação).

## Pendências do livro (seção 10, P1 a P13)
Premissas a validar pela fábrica; não bloqueiam publicar a primeira programação, mas os valores marcados "Premissa" precisam do aceite do dono ao aprovar.

## Decisão do dono (30/12/2026)
Capacidade padrão/dia na tela Parâmetros: 49 (o livro traz teto de 50 e 40 programado). Lote 1, horizonte 5. Rascunho para digitar; a aprovação é do PCP/dono.

## Aprovação dos parâmetros: erro e correção (30/12/2026)
O dono aprovou os parâmetros às 20:21 (servidor respondeu 200, versão 1 gravada). A leitura da versão mais recente usava a ordem 'versao DESC', que o servidor não aceita (o certo é '-versao'); por isso a tela continuou "sem aprovação" e uma nova aprovação tentava gravar a versão 1 de novo e falhava com "versao: Value must be unique". Corrigido nos dois hooks (pcp_parametros_aprovar e pcp_parametros_estado), Skip v0.0.303. Falta publicar para a produção.
