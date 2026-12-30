# Status operacional — fase 4: produção no servidor, acabamento e validação final

**03/11/2026 — fase 4 liberada pelo consultor (P6).**

- **Pacote:** 7 SPECs e 21 tarefas em `04_fase-atual/`, com o checklist do cliente.
  - SPEC-4-001: teste e demonstração separados do real, produção gravando no servidor, guarda por área e remoção dos diagnósticos com token.
  - SPECs 4-002 a 4-006: acabamento (identidade, menu e início, linguagem, componentes e avisos, celular e tablet).
  - SPEC-4-007: leituras reais do Omie, rotas provadas no servidor e sessão de validação final.
- **Fase 3:**
  - Guardada em `05_entregas/fase-3/` (`fase.md` e `specs/`).
  - As 46 tarefas em andamento continuam e fecham quando a entrada de cada uma chegar; as que ficarem abertas são registradas na sessão final.
  - As 2 tarefas da sessão final passaram para a SPEC-4-007.
- **Patch de 02/11:** aplicado em 03/11 (Skip v0.0.197, commit `8485139`). O que ele deixou de fora entrou na SPEC-4-001: as telas ainda em demonstração, a guarda por área, os hooks de diagnóstico e a separação do que é teste.
- **Único ponto de aprovação antes da sessão final:** o dono escolhe uma das 3 propostas de visual (CL-008). Ela depende do logo e das cores (CL-PEND-015).
- **Bloqueios localizados:**
  - chave do Omie bloqueada desde 22/10 (CL-PEND-006); nada chama o Omie até o aviso do dono;
  - usuário de teste ainda não criado (CL-PEND-016);
  - notas de entrada em revisão (CL-PEND-007).
- **Gravações no Omie:** todas desligadas; só ligam com a autorização do dono, uma por vez.
- **Andamento da SPEC-4-001 (09/11):** marca de demonstração (fechada), diagnósticos apagados, Planejamento, Apontamentos, Conferências/aprovação e Consolidações ligados ao servidor; as tarefas ficam em andamento até a prova no servidor com o usuário de teste (SPEC-4-007).
- **Andamento da SPEC-4-003 e 4-004 (09/11):** menu e tela inicial no ar (v0.0.207); textos da operação no ar (v0.0.208): módulo `textos.ts`, "Como funciona" fechado, mensagens de erro e estados em português simples nas 31 telas, varredura de termos técnicos limpa. Tarefas em andamento até as capturas (sessão com usuário de teste).
- **Ambiente:** projeto Skip 62774; última versão v0.0.208 (ref 02ed133).

- **SPEC-4-002 (11/11):** o dono escolheu a proposta A e ela está no ar (Skip v0.0.218): tema nas cores do Mr. Cheney, logo oficial (v0.0.219), ícone, título e login. Faltam as capturas (usuário de teste).
- **Ambiente atual:** projeto Skip 62774; última versão v0.0.265 (ref f30134a): correções de celular e tablet (08/12) e de rótulos, selos e cores (15/12). Testes rodados em 15/12: 414 de 426 passam, as 12 falhas restantes não são da obra de acabamento. Parâmetros do PCP (CL-PEND-001) adiados pelo dono em 10/12: o PCP ainda não os tem. Botões das leituras de clientes e de vendas por mês publicados em 04/12, ainda sem uso; os alertas não consultam o Omie e dependem dos parâmetros. Reparo das permissões conferido no painel de preview em 04/12, falta conferir pela tela. Pedidos de compra lidos por completo em 04/12, falta conferir. Vendas dos 90 dias conferidas para todos os produtos (os 10 produtos que faltavam no catálogo foram incluídos em 04/12). Quadro com as vendas de 02/09 a 30/11. No M011001, 21 CX sem explicação (5.101: 7; 6.101: 14), confirmada no Omie como os pedidos de 30/11 (sistema certo); restam 10 CX do CFOP 5.949 para decisão do consultor. Leitura de fornecedores completa em 03/12 (18 páginas), falta conferir. Catálogo real lido por completo em 30/11 (1057 códigos). Falta conferir 3 produtos e a lista de faltantes. Os 90 dias (vendas, produção e compras) foram lidos por completo em 30/11; os números reais por produto estão na tela de Sugestões. As compras foram relidas só em aberto (01/12). Falta conferir 3 produtos contra o Omie e receber os parâmetros do PCP (CL-PEND-001); as sugestões seguem em demonstração.

- **Visual novo (30/12/2026):** o dono aprovou em chat um visual novo da operação (chocolate #3C2615, menu #24160C, caramelo, fonte condensada, logo claro) e pediu para seguir o projeto todo. No ar (Skip v0.0.289): tema do sistema todo, menu, entrada, cozinha (Apontamentos), painel, Conferências, Planejamento, Consolidações, Envio ao Omie e Entregas com layout novo; cartões, botões e títulos novos em todas as outras telas. Testes 239 de 255, as mesmas 16 falhas de antes. Dois testes antigos (CA-4-07 e CA-4-09) foram atualizados no espelho; o consultor revisa o texto desses critérios. Não visto com dados reais (sem programação publicada e sem sessão de teste). Pedidos novos do dono (indicadores, endpoint da TV, peso por produto) estão em `06_notas/pedido-visual-cozinha-e-indicadores-2026-12-30.md`.
- **Falta para fechar a fase 4:** capturas e conferência das telas e rotas com o usuário de teste (CL-PEND-016), leituras reais do Omie (CL-PEND-006, aguardam o aviso do dono) e a sessão de validação final (SPEC-4-007). Nenhuma tarefa de acabamento foi marcada como pronta sem essas provas.

Próxima ação: SPEC-4-007 (depende dos usuários de teste e do aviso do Omie).

## Histórico da fase 3


26/10/2026: o consultor fechou a fase 2 e juntou na fase 3 tudo o que faltava do projeto (AC-26-01). A fase 3 é a última e tem 18 SPECs e 48 tarefas, com a sessão de validação final com a equipe sem data marcada (o dono marca ao fim da construção). As fases 4 e 5 ficam sem tarefas.

- **Fase 2:** 29 de 29 fechadas. As três abertas (catálogo real, sugestões com dados reais e envio ao Omie) passaram para a fase 3 como tarefas novas (SPECs 3-001 e 3-002); a validação final da fase 2 entra na sessão final da fase 3. Tarefas, SPECs e evidências da fase 2 em `05_entregas/fase-2/`.
- **Construção:** em sequência, sem teste no meio; cada tarefa fecha pelas provas automáticas. O único teste é a sessão final (SPEC-3-018).
- **Gravações no Omie:** construídas com a chave desligada e provadas no simulador; só ligam com a autorização do dono, uma por vez, com a condição do checklist cumprida.
- **Bloqueios localizados:** chave do Omie bloqueada por excesso de consultas desde 23/10 (CL-PEND-006); origem das notas de entrada em revisão (CL-PEND-007). Os dois deixam pendente só a parte afetada.
- **Ambiente:** projeto Skip 62774 (MCP do Skip e Skip Cloud); última versão registrada v0.0.197 (ref 32917f0).

**Andamento da fase 3 (28/10/2026):** SPEC-3-001 construída até onde o Omie permite — catálogo produto a produto, lista do que falta cadastrar e conversão dos 90 dias estão no ar (Skip v0.0.173, ref 94f5590). As 5 tarefas da SPEC seguem em andamento (`[/]`): a leitura real, a conferência de 3 produtos e o cálculo real das sugestões esperam o dono desbloquear a chave do Omie (CL-PEND-006). Detalhe: `06_notas/bloqueio-omie-leitura-real-2026-10-28.md`.

**SPEC-3-002 (28/10):** envio da produção com a chave desligada, simulador, autorização do dono e conferência no ar (Skip v0.0.175); falta só uma ordem real para autorizar, que depende das conferências reais.

**SPEC-3-003 (28/10):** ações de compras e recebimento, complemento de fornecedores, item fora do cadastro e conversões de unidade no ar (Skip v0.0.177); a lista de fornecedores do Omie espera a chave e nenhuma conta real recebeu ação nova (matriz CL-003).

**SPEC-3-004 (28/10):** histórico de preços por insumo e fornecedor, com classificação e tela, no ar (Skip v0.0.178); a carga dos pedidos reais espera a chave do Omie (os campos de preço ainda não foram conferidos numa amostra).

**SPEC-3-005 (28/10):** requisição por fornecedor, cotações com comparação ao histórico e aprovação por alçada no ar (Skip v0.0.179); a aprovação real fica parada até o dono informar as alçadas (CL-PEND-008) e a tolerância (CL-PEND-001).

**SPEC-3-006 (28/10):** entregas de compra, ligação do pedido pelo número e lançamento atrás da chave desligada (com simulador) no ar (Skip v0.0.180); a lista espera a leitura real do Omie e a primeira gravação só com o dono presente (CL-PEND-011).

**SPEC-3-007 (28/10):** recebimento conferido contra o pedido (várias ligações por linha), parcelas com aviso de compra já paga, exceção de item sem cadastro e pré-conferência só com nota de demonstração no ar (Skip v0.0.182); leitura de nota real e escrita do recebimento seguem em revisão (CL-PEND-007).

**SPEC-3-008 (28/10):** ações de faturamento e expedição, unidades com versões, nomes de canal a revisar, tabela de preço, subtotal recalculado e origem do pedido no ar (Skip v0.0.183); a leitura de clientes do Omie espera a chave, e nenhuma conta real recebeu ação nova (matriz CL-003).

**SPEC-3-009 (28/10):** frete por pedido, volumes da expedição, fila apto/bloqueado com liberação, pedido manual com checagem de duplicata e gravação no Omie atrás da chave desligada (com simulador) no ar (Skip v0.0.185); a primeira gravação real só com o dono presente (CL-PEND-011) e nenhuma conta real recebeu ação nova (matriz CL-003).

**SPEC-3-010 (28/10):** parâmetros de alerta por produto e família, seis regras de alerta com os números usados e rodada sem repetição no ar (Skip v0.0.186); estoque, produção, divergência e intenção da Nuvemshop reais esperam fonte (leitura do Omie, CL-PEND-006) e os parâmetros reais esperam o PCP (CL-PEND-001).

**SPEC-3-011 (29/10):** ciclo de tratamento dos alertas (aberto, em análise, tratado) com ação obrigatória, histórico só de inclusão, reabertura ligada ao anterior, alertas por área agrupados, contador no menu e regra desligável no ar (Skip v0.0.187); nenhuma conta real recebeu a ação nova (matriz CL-003).

**SPEC-3-012 (29/10):** vendas por mês com cobertura, comparação com anos anteriores, regra de suficiência do PCP e sugestão explicada de antecipar a compra no ar (Skip v0.0.188); sem a leitura do Omie (CL-PEND-006) e sem a regra do PCP (CL-PEND-001), a tela mostra 'histórico insuficiente'.

**SPEC-3-013 (29/10):** medida do LOOP-01 por ciclo (críticos tratados com ação ÷ gerados, com 'não aplicável'), tela, veredito do validador e recusa de ligar sem as condições no ar (Skip v0.0.190); loop desligado, ficha em `07-sistemas/pcp/loops.md`; cadastro no Maestro e as condições do cliente (CL-PEND-005) pendentes.

**SPEC-3-014 (29/10):** relatórios comparativos com período, fonte, hora, lacunas e acesso por bloco no ar (Skip v0.0.191): compras e pedidos com dados do sistema; produção, consumo e perdas só têm as regras provadas, pois os apontamentos não são guardados no servidor; entregas do Omie esperam a leitura (CL-PEND-006).

**SPEC-3-015 (29/10):** assistente de consulta somente leitura com a IA nativa do Skip, fonte e período em cada resposta, 'sem acesso' sem pistas, recusa de pedido de ação e registro das perguntas no ar (Skip v0.0.192); a IA real ainda não foi exercitada e nenhuma conta real recebeu a ação (matriz CL-003).

**SPEC-3-016 (29/10):** exportação dos dados complementares em pacote com resumo de contagens e sem segredo no ar (Skip v0.0.194); a restauração de um pacote de demonstração num projeto de teste separado (nº 70908, autorizado pelo dono) bateu 38 de 38 coleções e 61 de 61 registros; a conferência com os dados reais fica para a sessão final.

**SPEC-3-017 (30/10):** medida do LOOP-02 (prioritárias aceitas com fonte e período ÷ feitas, com 'não aplicável'), cadastro das prioritárias, ligação por escolha, revisão e veredito do validador no ar (Skip v0.0.195); loop desligado, ficha em `07-sistemas/pcp/loops.md`; cadastro no Maestro e as condições do cliente (CL-PEND-005) pendentes.

**Construção encerrada (30/10):** as SPECs 3-001 a 3-017 estão construídas até onde os dados reais, a matriz e o Omie permitem. Falta marcar a sessão de validação final (SPEC-3-018).

**Preparação da sessão final (30/10):** roteiro por área, condições cumpridas e pendentes por escrita e loop, e o estado das provas (VF-01/VF-04) em `05_entregas/fase-3/spec-3-018/preparacao-validacao-final.md`. Faltam: data da sessão (CL-007), conta de teste, reexecução das provas na véspera e as entradas do cliente.

Próxima ação: sessão de validação final (SPEC-3-018). Só o consultor encerra o projeto.

Publicação documental; sem alteração do código, do Skip, das integrações ou do portal.

---

## Histórico anterior (não é o estado atual)

Fase atual: 2 — Programação e apontamento com conferência.

**Estado (21/10/2026): 24/29 concluídas** — 51356fad (matriz v1.2), 49327a88 (21 contas reais), 3def6d06 + 45dc0e7d + 69ffd20a (duplicatas CA-A4 3/3), e57df8ff (visão de qualidade), a6bf06fb (adendos D5 — SPEC-2-001 100% no recorte do executor), 3cd404e5 (calendário e OP digital), be180fc1 (tela de apontamentos), 556da315 (duas telas de conferência), 0baec76e (sugestões com memória de cálculo), c44c11da (fila de envio com simulação), 8bb4ef77 (sugestão somente para rascunho), 4e9a1d0e (provas de recuperação antes do envio real), 87e4af63 (reprogramar sem perder os apontamentos), 30118f65 (revisar divergências e invalidar aprovações antigas), 16b8a592 (publicar a programação por área), d2a44349 (confirmar parâmetros e dias de produção — CL-006) e **bloco de 20/10 aceito em 21/10: 5d8793fb (reconciliar catálogo/unidades/fichas — piloto real M011001), a2a4ccf1 (contrato de produção no Omie — leitura provada, guarda CA-O1) e 64ac4f85 (registrar e encerrar produção por ponto — incrementos, hash de encerramento, 409 estado_congelado)** e **9318a299 (comprovar leituras CA-D3 — sondas provadas: ListarPedidos 5.501, PesquisarPedCompra pedido 1514, ListarNFe 0; contrato sintético pedidos-firmes.ts TDD 6/6; mapas em contratos-fase-2.md)** e **e6aa4afa (importação 90 dias — lote atômico com replay, página falha preserva lote anterior, restante a receber pedida−recebida com bloqueio de desconhecido; TDD 7/7; uso real pendente do mapa PCP + cadastro Omie)**. Produção: v0.0.143 (ref 7084d96, 21/10 15:22 UTC).

**Ambiente:** projeto Skip 62774, MCP do Skip e Skip Cloud; fonte oficial Omie e complemento Nuvemshop. Produção: https://mcc-automacao-fabrica-98125.goskip.app — v0.0.143 (ref 7084d96).

**Emenda de 26/10/2026:** testes humanos retirados da fase 2 — as tasks fecham pela prova automática. d77447ab fechada (TDD 3/3, v0.0.169) e 0d876150 dispensada. Restam 3: 4e0fcf1c (catálogo real do Omie), 2ea1e7ab (sugestões com dados reais) e 6e38e5a3 (envio real ao Omie, que segue exigindo a autorização do dono por gravar no ERP).

## Transição e pendências

Fase 1 encerrada no recorte homologado: 18 entregas, aceite explícito do owner em 08/10 às 18:23. Transferidos ainda abertos: cadastro de produtos no ERP (4e0fcf1c — ação do cliente). Pontos da Keoma (2c4a9b7e): FECHADO 21/10 — matriz v2 (pontos produto_acabado + expedicao).

## Execução da fase

Ler 04_fase-atual/specs/00-INDICE.md e selecionar task elegível em 04_fase-atual/fase.md. Fundamento sintético com fixtures antes de dados reais. Uso real: programação→apontamentos→conferência→envio autorizado.

**Contratos reais provados (20/10, sondas de leitura):** ListarOrdemProducao (1.114 OPs/112 páginas) e ConsultarOrdemProducao (OP 9858633368 do piloto M011001 completa, 14 componentes batendo com a ficha); produto teste do Omie existe por consulta dirigida, mas a listagem do cadastro segue vazia (4e0fcf1c).

Restantes (5), por bloqueio:

- **Ação do cliente (Omie)**: 4e0fcf1c povoar a listagem do cadastro de produtos — desbloqueia a cadeia de dados reais da e6aa4afa (importar 90 dias).
- **Aprovação do PCP**: mapa REAL em 07-sistemas/pcp/contratos-fase-2.md (status elegíveis + campo de data) — destrava o USO REAL da e6aa4afa (recorte sintético ✅). d77447ab (conferências reais — exige etapas encerradas e pontos definidos).
- **Autorização/decisão**: 6e38e5a3 (envio real ao Omie — caso expressamente autorizado). 2ea1e7ab: método baseline90-v1 APROVADO 21/10 (em_espera por dados reais). 2c4a9b7e: FECHADA 21/10 (matriz v2).
- **Fim da fase**: 0d876150 (validar o fluxo completo com a equipe — exige SPECs anteriores aceitas + caso transacional autorizado).

**Próxima ação:** ciclo sem task elegível — as 5 restantes exigem teste real com equipe (d77447ab), autorização do owner (6e38e5a3, 2ea1e7ab), fechamento de fase (0d876150); o USO REAL da e6aa4afa aguarda mapa PCP + cadastro Omie.

## Revisão documental — 13/10/2026

As sete SPECs e 29 tasks foram revisadas, com contratos/TDD/roteiros embutidos. IDs e critérios preservados. Seguir o índice e a SPEC da task elegível, respeitando os gates de dados e acesso (aceite humano retirado em 26/10).

**Patch do consultor (02/11, no ar em 03/11, v0.0.197):** hook temporário do catálogo apagado; sincronização do catálogo respeita o bloqueio, trata erro de acesso como erro, espera 60 s e roda uma vez por vez; saldo firme bloqueia só a linha; pedidos autorizados mudados depois da autorização são recusados; quantidade conferida na ligação do pedido de compra; programação, apontamentos, conferências e aprovação guardados no servidor, com a ordem preparada (sem envio). Telas ainda não ligadas às rotas novas e rotas sem prova contra o servidor (sem usuário de teste). Detalhe: `05_entregas/fase-3/patch-2026-11-02/evidencia-patch.md`.
