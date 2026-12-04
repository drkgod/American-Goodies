# Leituras reais do Omie (SPEC-4-007, VF-00)

Nenhuma chamada ao Omie foi feita antes do aviso do dono. Aviso de liberação: 30/11/2026 (`06_notas/omie-chave-trocada-2026-11-30.md`).

| Ordem | Leitura | Quando | Resultado |
|---|---|---|---|
| 0 | Consulta leve de um produto (M011001), disparada pelo dono no Catálogo | 30/11/2026 15:32 (horário de Brasília) | O Omie respondeu: MISTURA P/COOKIE TRADICIONAL CX C/100 CONGELADO, unidade CX. Sem bloqueio. Evidência: captura enviada pelo dono na conversa (tela do preview, v0.0.238). |
| 1 | Catálogo em lotes de 20, disparado pelo dono no Catálogo | 30/11/2026 até 17:52 (horário de Brasília) | Parcial: 1051 de 1057 códigos. Parou por uma falha do Omie no código seguinte, que a tela da v0.0.239 não identificava; nenhuma mensagem de bloqueio. O catálogo novo ainda não está em uso. Evidência: captura enviada pelo dono na conversa. A v0.0.242 passa a mostrar o código e a resposta quando a leitura parar. |
| 1 | Mesma leitura, mais um clique do dono | 30/11/2026 18:14 | Parou no mesmo ponto (1051 de 1057): o Omie respondeu HTTP 500 "Código do Produto não cadastrado" para PRD615769012845751. Não é bloqueio. A v0.0.243 conta essa resposta como produto sem cadastro (lista do que falta) e segue. |
| 1 | Mesma leitura, clique final do dono | 30/11/2026 18:19 | Leitura completa dos 1057 códigos da posição de estoque; o catálogo novo está em uso. Sem bloqueio. Evidência: captura enviada pelo dono. Falta conferir 3 produtos e a lista do que falta cadastrar (SPEC-3-001, CA-3-01 e CA-3-02). |

## Leitura 2 (90 dias) — preparação, 30/11/2026

Construída e publicada (v0.0.244, ref 37b7cfd); nenhuma chamada feita ainda. Cartão "Ler os últimos 90 dias no Omie" na tela de Sugestões. Parâmetros e campos pela descrição oficial pública dos serviços (lida sem chave). Prova em simulador local, sem rede: `leitura90-simulador.txt` (16 de 16; para repetir, rodar `simulador-leitura90.js` com o `jsc` numa pasta que tenha o `pcp_leitura90.js`). A confirmar na primeira chamada real: formato das respostas, filtro por data de faturamento e total de páginas. Depois: ligar o lote lido às sugestões (CA-3-04).

## Leitura 2 (90 dias) — feita pelo dono, 30/11/2026, entre 18:55 e 19:06 (horário de Brasília)

| Tipo | Resultado | O que foi visto na tela |
|---|---|---|
| Vendas | Completa | 8 páginas. Na 1ª: 100 pedidos, 1031 itens, nenhum sem dado |
| Produção | Completa | 26 páginas. Nas páginas 2 a 6: 250 ordens concluídas antes do período, nenhuma guardada. A mensagem final não foi enviada: o total de ordens do período está por conferir |
| Compras a chegar | Completa | 30 páginas. No último clique: 154 pedidos, 220 itens, nenhum sem dado |

Sem bloqueio. Nada gravado no Omie. Evidência: capturas enviadas pelo dono na conversa. Ainda não conferido: números contra o Omie (CA-3-03) e sugestões com estes dados (CA-3-04).

**Correção (30/11, v0.0.245, ref 2d1b6c0):** a leitura de compras trouxe também pedidos recebidos, cancelados e encerrados, sem campo para separar, e por isso não serve para "a chegar". O filtro oficial passou a pedir só os em aberto; **compras precisam ser lidas de novo**. Na tela de Sugestões entrou o quadro "Números reais dos últimos 90 dias" (vendido, média por dia, produzido, ordens abertas e compras a chegar), com a sugestão pendente. Simulador local: 24 de 24, agora também com `pcp_numeros90.js` na mesma pasta.

## Leitura 2 — números vistos no quadro (captura enviada pelo dono em 01/12/2026)

- Vendas (lidas em 30/11 18:58): 767 pedidos, 8499 itens somados, 0 sem confirmação.
- Produção: 392 ordens concluídas no período, 3 em aberto (a mais antiga prevista para 19/11/2026), 0 sem dado.
- Compras a chegar, relidas só em aberto: 8 pedidos, 12 itens, 0 sem dado.
- 166 produtos com movimento. M011001: vendido 1.449 CX, média 16,1 CX por dia, produzido 1.683,44.
- A conferir no Omie (CA-3-03): 3 produtos; no M011001, também a quantidade produzida com fração.

## Leitura 3 (fornecedores) — preparação, 01/12/2026

Publicada (v0.0.246, ref 5b5b530); nenhuma chamada feita ainda. Botão "Ler fornecedores" no Catálogo (mesma rota dos 90 dias, `ListarClientes` filtrando a marca Fornecedor; campos pela descrição oficial pública). Guarda só código, razão social, nome fantasia, CNPJ de empresa e se está ativo: sem contato, endereço, banco ou CPF. A tela de Fornecedores mostra a lista com prazo e contatos do sistema. Simulador local: 27 de 27. A confirmar na primeira chamada: se a conta usa a marca "Fornecedor" no cadastro.

## Conferência dos 3 produtos contra o Omie — feita pela empresa, 01/12/2026 (02/09 a 30/11/2026)

| Produto | Produzido (OPs concluídas) | Vendido no Omie (faturado, não cancelado, CFOP de venda) |
|---|---|---|
| M011001 | 1.683,44 | 1.418 (o quadro do sistema mostra 1.449) |
| M011002 | 1.017,2 | 875 (valor do quadro ainda não informado) |
| M011003 | 848,71 | 735 (valor do quadro ainda não informado) |

- A produção do M011001 confere com o quadro (1.683,44). A fração é esperada: as ordens são lançadas com fração.
- Vendas do M011001: diferença de 31 CX. A empresa encontrou 10 CX em CFOP de simples remessa; **21 CX sem explicação**.
- O mapa aprovado em 21/10 (`07-sistemas/pcp/contratos-fase-2.md`) seleciona pedidos pela situação (faturado, autorizado, parcial; fora cancelado, denegado, devolvido) e não olha o CFOP. Contar só CFOP de venda muda o mapa: depende de decisão e de adendo, e a lista de CFOPs não pode ser inventada.
- CA-3-03 segue aberto para vendas.

## Vendas por CFOP e situação — preparação, 01/12/2026

Publicada (v0.0.247, ref ae690fa). A leitura de vendas passa a guardar o CFOP do item; o quadro de Sugestões abre o vendido de cada produto por CFOP e situação, sem mudar o total nem a regra aprovada. Como o lote atual não tem CFOP, a próxima leitura de vendas repete o mesmo período (02/09 a 30/11), para a conferência continuar valendo. Simulador local: 34 de 34. Nenhuma chamada real ainda.

## Vendas relidas com CFOP — feita pelo dono, 01/12/2026

- Pelos registros do servidor, as vendas foram lidas por completo duas vezes (entre 12:38 e 12:42 e entre 12:42 e 12:47, horário de Brasília), sem bloqueio.
- Pela regra publicada, a primeira repetiu o período 02/09 a 30/11; a segunda, já com CFOP guardado, usou 03/09 a 01/12 e substituiu a primeira. O lote substituído continua no banco.
- Quadro após a segunda (captura do dono): 777 pedidos, 8734 itens somados, 0 sem confirmação. M011001: 1.524 CX; M011002: 924 CX; M011003 não aparece na captura.
- Esses totais não se comparam com a conferência feita para 02/09 a 30/11.

**Reativação (01/12, autorizada pelo dono):** migration 0053 (v0.0.248, ref bc845d4), aplicada em produção, volta a usar a leitura de 02/09 a 30/11 com CFOP. Nada apagado, nenhuma chamada ao Omie. Teste local: 6 de 6 (`reativa-vendas-0053-teste.txt`). A confirmar na tela: período na linha "Vendas".

## Abertura por CFOP — vista pelo dono, 01/12/2026 (02/09 a 30/11)

Reativação confirmada na tela: 767 pedidos, 8499 itens, M011001 1.449 CX, M011002 892 CX (Omie: 875, diferença de 17).

| M011001 | Faturado (no total) | Cancelado (fora do total) |
|---|---|---|
| CFOP 5.101 | 929 | 15 |
| CFOP 6.101 | 482 | 9 |
| CFOP 6.109 | 28 | 10 |
| CFOP 5.949 | 10 | — |
| Soma | 1.449 | 34 |

Sem o 5.949 (as 10 de remessa que a empresa apontou) ficam 1.439 contra 1.418 no Omie: **21 CX seguem sem explicação**. Nenhum item apareceu só autorizado. Falta o total do Omie por CFOP para achar onde está a diferença.


## Total do Omie por CFOP — enviado pela empresa, 01/12/2026 (M011001, 02/09 a 30/11, faturado, não cancelado)

| CFOP | Omie (CX) | Pedidos no Omie | Sistema (CX) | Sistema a mais |
|---|---|---|---|---|
| 5.101 | 922 | 395 | 929 | 7 |
| 6.101 | 468 | 139 | 482 | 14 |
| 6.109 | 28 | 4 | 28 | 0 |
| 5.949 | 10 | 2 | 10 | 0 |
| Soma | 1.428 | 540 | 1.449 | 21 |

- Venda de produção própria (5.101, 6.101, 6.109): 1.418 no Omie. O 5.949 não é venda.
- Dos 31 entre o quadro e o Omie, 10 são o 5.949, que o sistema soma pelo mapa aprovado. Os **21 sem explicação estão no 5.101 (7) e no 6.101 (14)**; 6.109 e 5.949 batem.
- Conferido no código: o pedido é guardado uma vez só por lote (chave do pedido), então página repetida não soma em dobro.
- Ainda não informado: relatório usado, se filtra pela data do faturamento ou da emissão da nota, e se abate devolução.

## Fornecedores — primeira página, 01/12/2026

Pela captura do dono: página 1 de 18, 50 fornecedores, nenhum sem dado, nenhum sem a marca Fornecedor. Leitura ainda não completa. Na mesma hora foi iniciada sem querer uma nova leitura do catálogo (20 de 1057); o catálogo lido em 30/11 continua em uso.

## Pedidos e meses por CFOP — publicado em 01/12/2026

v0.0.249 (ref c1085f9). Em "Ver o vendido por CFOP e situação", cada linha mostra o número de pedidos e o total por mês do faturamento, para comparar com o Omie (395 pedidos no 5.101 e 139 no 6.101). Usa os dados já lidos, sem chamada ao Omie; total e regra não mudaram. Simulador local: 36 de 36. A ver na tela.

## M011001 por CFOP, pedidos e mês — vistos pelo dono no quadro, 01/12/2026 (02/09 a 30/11)

| CFOP (faturado) | Sistema: CX / pedidos | Omie: CX / pedidos | Diferença |
|---|---|---|---|
| 5.101 | 929 / 399 | 922 / 395 | 7 CX / 4 pedidos |
| 6.101 | 482 / 144 | 468 / 139 | 14 CX / 5 pedidos |
| 6.109 | 28 / 4 | 28 / 4 | 0 |
| 5.949 | 10 / 2 | 10 / 2 | 0 |

- Por mês no sistema (CX / pedidos): 5.101 = set 356/146, out 300/135, nov 273/118; 6.101 = set 156/47, out 148/46, nov 178/51; 6.109 = out 18/3, nov 10/1; 5.949 = set 6/1, nov 4/1.
- Cancelados (fora do total): 5.101 = 15 CX/5 pedidos; 6.101 = 9 CX/3; 6.109 = 10 CX/1.
- A diferença são **9 pedidos inteiros** (4 no 5.101, 5 no 6.101; 21 CX) que o sistema soma e o relatório do Omie não. Quantidade por pedido não explica.
- Próximo: o Omie por mês nos dois CFOPs, para achar o mês; depois a lista desses pedidos. O sistema não guarda o número do pedido; ver-lo exigiria nova leitura de vendas.

## M011001 mês a mês no Omie — enviado pela empresa, recebido em 03/12/2026

Relatório de **01/09** a 30/11 (o quadro é de 02/09 a 30/11), faturado e não cancelado (CX / pedidos):

| Mês | 5.101 Omie | 5.101 sistema | 6.101 Omie | 6.101 sistema |
|---|---|---|---|---|
| set | 382 / 156 | 356 / 146 | 170 / 49 | 156 / 47 |
| out | 300 / 135 | 300 / 135 | 148 / 46 | 148 / 46 |
| nov | 266 / 114 | 273 / 118 | 164 / 46 | 178 / 51 |

- Outubro bate.
- Setembro: o relatório inclui o dia 01/09. Descontando dele o total anterior do Omie de 02/09 a 30/11 (922 e 468), o 01/09 fica com 26 CX/10 pedidos e 14 CX/2 pedidos, e o resto de setembro dá igual ao sistema. É conta a partir dos dois relatórios, não visto no Omie dia a dia.
- **Novembro tem toda a diferença:** o sistema soma 9 pedidos a mais (5.101: 4 pedidos, 7 CX; 6.101: 5 pedidos, 14 CX). Causa ainda não identificada.

## Dia a dia por CFOP — publicado em 03/12/2026

v0.0.250 (ref 3c34cad). Em cada linha de CFOP, "Dia a dia" mostra quantidade e pedidos por data de faturamento. Sem chamada ao Omie; total e regra sem mudança. Simulador local: 37 de 37. A ver na tela.

## M011001: diferença explicada pelo dia 30/11 — quadro visto pelo dono, 03/12/2026

| 30/11, faturado | Sistema | Sobra no sistema contra o Omie em novembro |
|---|---|---|
| 5.101 | 7 CX / 4 pedidos | 7 CX / 4 pedidos |
| 6.101 | 14 CX / 5 pedidos | 14 CX / 5 pedidos |

- Os 9 pedidos e as 21 CX são exatamente o dia 30/11. Sem ele, novembro dá igual ao Omie nos dois CFOPs.
- Conclusão: o relatório da empresa não trouxe o dia 30/11. **Falta a empresa confirmar no Omie** esse dia.
- Dos 31 entre o quadro (1.449) e o primeiro número da empresa (1.418): 21 são o dia 30/11 e 10 são o CFOP 5.949 (remessa), que o sistema soma pela regra aprovada (decisão com o consultor).

## M011001 conferido — confirmação da empresa no Omie, recebida em 03/12/2026

30/11: 5.101 = 7 CX em 4 pedidos; 6.101 = 14 CX em 5 pedidos, iguais ao sistema. O relatório anterior da empresa tinha deixado o dia 30 fora pelo filtro de data. **As vendas do M011001 no sistema conferem com o Omie.** Resta só a decisão sobre o 5.949 (10 CX de remessa que o sistema soma como venda). M011002 e M011003 ainda a fechar nas vendas.

## Leitura 3, fornecedores — completa, 03/12/2026 18:30 (disparada pelo dono)

Pela captura: página 18 de 18, sem bloqueio; no último clique, 88 fornecedores, nenhum sem dado e nenhum sem a marca Fornecedor. Falta conferir um fornecedor contra o Omie (a tela de Fornecedores depende da matriz de acesso).

## M011002 — quadro visto pelo dono, 03/12/2026 (02/09 a 30/11)

892 CX = 5.101 618 + 6.101 242 + 6.109 23 + 5.949 9. Venda sem o 5.949: 883. Dia 30/11: 5.101 4 CX + 6.101 4 CX = 8. 883 − 8 = **875, o número da empresa** (que não trazia o dia 30). Fecha pela conta; o dia 30 do M011002 não foi visto no Omie. M011003: quadro 751, empresa 735 (diferença 16), falta abrir por CFOP.

## Leitura 4, pedidos de compra — preparação, 03/12/2026

Publicada (v0.0.251, ref d26f225), botão no Catálogo. Pede todos os pedidos menos os cancelados; ao terminar a última página, preenche o histórico de preços e as entregas (serve também à leitura 5). Campos conferidos na descrição pública do serviço; a primeira página serve de amostra (linhas sem preço aparecem na mensagem). Simulador local: 44 de 44. Nenhuma chamada real ainda.

Limites: pedido cancelado não é trazido (a marca de cancelado da SPEC-3-004 fica pendente); numa releitura, pedido cancelado depois continua nas entregas; o fornecedor entra pela razão social do cadastro lido.

## M011002 confirmado no Omie — recebido em 03/12/2026

30/11: 5.101 = 4 CX/4 pedidos; 6.101 = 4 CX/4 pedidos. Novembro inteiro: 5.101 = 178/103; 6.101 = 97/46. Tudo igual ao sistema. **Vendas do M011002 conferem com o Omie**; fica só o 5.949 (9 CX), a mesma decisão do M011001.

## Leitura 4, pedidos de compra — completa, 04/12/2026 09:18 (disparada pelo dono)

Página 30 de 30, sem bloqueio; nenhuma linha sem preço, quantidade ou produto nas mensagens vistas (primeiro e último cliques). Histórico de preços e entregas preenchidos ao fim. Falta conferir contra o Omie (também cobre a leitura 5). Em 03/12 um clique com a leitura ainda rodando foi recusado pela trava (sem chamada ao Omie).

## Botão para baixar o vendido por CFOP — 04/12/2026

v0.0.252 (ref 5155306): CSV com produto, CFOP, situação, unidade, quantidade e pedidos, para comparar com o relatório da empresa (recebido em planilha, 328 linhas). Aviso de leitura em andamento corrigido. Sem chamada ao Omie.

## Vendas dos 90 dias conferidas para todos os produtos — 04/12/2026

Planilha da empresa (02/09 a 30/11) contra o arquivo baixado do sistema, só o que entra no total, por produto, CFOP e unidade:

- 328 linhas de cada lado, 146 produtos; total 15.978 dos dois lados (unidades somadas apenas para o fechamento).
- **300 linhas idênticas em quantidade e número de pedidos; nenhuma diferença de valor.**
- 28 linhas (10 produtos) só diferem no código: o sistema mostra o id do Omie porque o produto não está no catálogo lido. Quantidade, pedidos e CFOP batem aos pares (casamento feito pelos números).

| Código no relatório | Id que o sistema mostra |
|---|---|
| A07308700 | 9929919648 |
| M02300100 | 9929908099 |
| M02300300 | 9929725049 |
| M02300500 | 9929906200 |
| M02300600 | 9929905066 |
| M02300800 | 9929904088 |
| M02301000 | 9929920560 |
| M02301100 | 9929921056 |
| M02301200 | 9929906928 |
| M043131 | 9932837949 |

Os dois lados incluem o 5.949, que segue para decisão do consultor.

## Produção do M011002 conferida — captura do dono, 04/12/2026

O quadro mostra produzido 1.017,2 (igual ao apurado pela empresa no Omie em 01/12) e vendido 892 CX com o mesmo detalhamento por CFOP já conferido. Falta ver a produção do M011003 (esperado 848,71).

## Produção do M011003 conferida — captura do dono, 04/12/2026

Produzido 848,71 no quadro, igual ao apurado no Omie. Vendido 751 CX (5.101 511, 6.101 221, 6.109 10, 5.949 9), já coberto pela conferência da planilha de todos os produtos. Com isso, vendas e produção dos 3 produtos conferem; compras a chegar seguem a conferir, e o 5.949 com o consultor.

## Dez produtos vendidos incluídos no catálogo — 04/12/2026 10:13 (disparada pelo dono)

Pela captura: 10 incluídos, sem cadastro 0, faltam 0, sem bloqueio. Os códigos são os mesmos 10 apontados na conferência com a planilha. Falta ver se aparecem como ativos e com o código no quadro de Sugestões.

## 04/12/2026 — preparo das leituras 6, 7 e 8 (Skip v0.0.257)

- Leitura 6 (clientes): botão no Catálogo; clientes sem unidade aparecem na tela Unidades. Prova no simulador (46/46).
- Leitura 7 (fontes dos alertas): não consulta o Omie; usa os dados gravados e depende dos parâmetros aprovados.
- Leitura 8 (vendas por mês): botão em /historico-vendas; para em bloqueio ou falha. Prova no simulador (7/7).
- Nenhuma das leituras foi executada.

## 04/12/2026 10:19–10:21 — leitura 6 (clientes)

- Página 1 de 31 conferida (49 com CNPJ, 1 sem) e leitura completa às 10:21 (último clique: 207 com CNPJ, 22 sem; nenhum sem dado). Sem bloqueio.
- A tela da conclusão é do endereço de **preview**; falta confirmar se a lista existe na produção. Falta conferir contra o Omie.
- No mesmo momento o Catálogo mostrou "ConsultarProduto status 500" no produto de conferência (ver nota).

## 04/12/2026 — clientes na tela Unidades

- Com conta com acesso a faturamento, a tela mostra "Clientes do Omie sem unidade (1346)" (ativos, sem unidade). O endereço não aparecia na captura.
- Há razões sociais de microempresa que trazem no nome um número de pessoa; capturas desta tela na evidência precisam cobrir os nomes.
- Falta conferir contra o Omie.

## 04/12/2026 10:30 — leitura 8 (vendas por mês)

- Novembro de 2026: a tela informou "lido por inteiro", sem bloqueio nem falha. Quantidade de páginas e totais não aparecem na mensagem.
- Falta conferir um produto contra o Omie e ler os demais meses.
- Comparativo na tela: M011001 em 2026-11 = 465. Anos 2021 a 2025 ainda não lidos; "histórico insuficiente" porque a regra de suficiência do PCP não foi aprovada. Os 465 aguardam conferência no Omie.

## 04/12/2026 — conferências no Omie

Resultado em `conferencias-omie.md`. Diferença aberta: fornecedores (890 no Omie, 888 no sistema).
