# Cozinha: antes e depois (proposta, 30/12/2026)

Tela de demonstração (HTML solto, dados fictícios marcados). **Não está no sistema no ar** e não muda nada nele. Abra `cozinha.html` no navegador; a imagem é `cozinha-antes-e-depois-360.jpg`.

- **Antes:** a tela Apontamentos como é hoje, com uma ordem de exemplo.
- **Depois:** produto em destaque, "faltam" em número grande, dois botões grandes ("Produzi" e "Perdi") e o resto em "Mais opções". Cores chocolate, caramelo e verde/vermelho só para situação; fonte Barlow Condensed nos títulos e números (embutida na página).
- Os botões, no sistema real, gravariam o mesmo registro de hoje (realizado e perda declarada). Sem mudança de regra.
- Pontos a decidir: o texto branco sobre caramelo `#C67A35` tem contraste de cerca de 3,3:1 (aceitável só para texto grande e em negrito, como o do botão); o logo precisa de fundo claro no menu escuro, porque o arquivo atual é escuro (o dono falou de SVGs anexos que não chegaram).

## Versão 2 (30/12/2026)

A pedido do dono: cores mais harmoniosas (tons quentes de chocolate, creme e caramelo), layout mais cuidado (cartão do produto com anel de progresso, três números do dia, próxima ordem, botões grandes) e logo em tom claro sobre o menu escuro (aplicado por filtro de cor na página; no sistema real vale um SVG claro do logo).

## Aplicado no sistema (30/12/2026, Skip v0.0.282, ref 3fe4b68, publicado)

O dono aprovou o desenho (com o ajuste: a caixa branca não cobre mais o menu marrom e os blocos ficaram com o mesmo espaço).

- `Apontamentos` agora abre com o cartão da ordem (`CozinhaOrdem`), os números programado, produzido e perdido, e dois botões grandes fixos no rodapé do celular: **Produzi** e **Perdi**.
- **Produzi** grava um *realizado* e **Perdi** uma *perda declarada* do produto da ordem, em UN, pelo mesmo caminho e pelas mesmas validações do formulário completo (mesmo reenvio sem duplicar). Retirada, devolução, histórico e insumos ficaram em "Mais opções". Nenhuma regra, rota, permissão ou gravação no Omie mudou.
- Fonte Barlow Condensed só nos números e títulos da cozinha (`font-cozinha`); cores pelo tema existente (sem cor fixa).
- Provas: spec-4-004 (13), spec-4-005 (12) e spec-4-006 (5) passam. Suíte inteira: 239 de 255; as 16 falhas são as 12 já registradas mais 4 testes de ícones do aplicativo (`public/icons`), que não são desta mudança.
- Não conferido nas telas: não há programação publicada e a sessão de teste expirou. O pacote publicado foi conferido (textos e fonte presentes).
- Limitação conhecida: o dado ainda não separa perda de produto de perda de insumo; aqui a perda do produto é a perda declarada cujo item é o próprio produto da ordem (vai ao consultor junto com os indicadores).

## Painel da fábrica: antes e depois (proposta, 30/12/2026)

`painel.html` e `painel-antes-e-depois-360.jpg`. Dados fictícios, nada no sistema no ar.

- **Depois:** "Hoje na fábrica", com programado, produzido e perdido no topo, a barra de quanto do programado foi feito, e só o que precisa de decisão (conferência com divergência, programação aguardando aprovação, ordens sem apontamento). Estoque, compras e pedidos ficam numa linha "Ver detalhes". Blocos vazios não aparecem.
- **Depende de decisão:** programado, produzido e perdido do dia vêm das mesmas leituras da cozinha (programação publicada e apontamentos). Quem tem a área Painel mas não a de produção não pode ler isso hoje, e não mudo permissão: nesse caso os três números ficam escondidos. "Ordens sem apontamento" é indicador novo (fase 2 do pedido do dono, vai ao consultor). Os itens "precisa de decisão" mostrados são exemplos; só entram os que o sistema já calcula.

## Painel aplicado no sistema (30/12/2026, Skip v0.0.283, ref 16e1f18, publicado)

O dono aprovou o desenho do painel.

- A tela `Painel` agora abre em "Hoje na fábrica": programado, produzido e perdido do dia (da mesma leitura da cozinha, só as ordens com a data de hoje, horário de São Paulo), barra do programado, "X de Y ordens sem apontamento", e "Precisa de decisão" só com o que o sistema já informa (ordens sem apontamento e as pendências que o painel já trazia). Sem nada a decidir, aparece "Nada precisa de decisão agora."
- Filtros, estoque, pedidos e pendências foram para "Ver detalhes" (abre sozinho se houver erro). Produção e Compras indisponíveis viraram uma linha: "Ainda sem leitura: Produção e Compras."
- Quem não tem acesso à leitura da produção não vê os três números (sem mudança de permissão nem rota).
- Sem regra, cálculo, permissão, rota ou gravação no Omie alterados. O texto "Painel diário" saiu do título; o item de menu continua "Painel".
- Provas: suíte inteira 239 de 255, as mesmas 16 falhas de antes (não são do painel). Código publicado conferido no pacote do site. Não conferido nas telas (sem programação publicada e sessão de teste expirada).
- Dúvida para o consultor: o exemplo "conferência com divergência" e "programação aguardando aprovação" do desenho não entraram, porque o painel ainda não calcula esses itens.

## Conferências, Planejamento e Consolidações aplicados (30/12/2026, Skip v0.0.284, ref 8a62875, publicado)

O dono aprovou os três desenhos ("Aprovo os três").

- **Conferências:** título e cartões com a fonte do kit, cartão com a ordem e o produto, campo grande para a quantidade conferida. Botões, fila, revisão do PCP e registros ficam como eram. O título da tela continua "Dupla conferência".
- **Planejamento:** títulos e cartões no mesmo visual; a programação publicada aparece como cartões no celular (produto, quantidade, recurso, dia) e como tabela em tela larga. O nome continua "Planejamento" no menu e no título, porque o menu tem texto fechado pela SPEC-4-003. Trocar para "Programação" fica para o consultor decidir.
- **Consolidações:** cada ordem vira cartão com o produto em destaque, a ordem e a situação com cor.
- **Fora do desenho, por falta de dado na tela:** faixa de dias da semana, barra de capacidade do dia, "final aprovada contra programada" e diferença com botão Revisar. Registrado para o consultor, não inventei.
- Sem mudança de regra, cálculo, permissão, rota ou gravação no Omie.
- Provas: suíte inteira 239 de 255, as mesmas 16 falhas de antes. Textos novos conferidos no pacote publicado. Telas não vistas com dados reais (sem programação publicada e sessão de teste expirada).

## Menu, entrada e cores do sistema todo (30/12/2026, Skip v0.0.285, ref 97c098d, publicado)

O dono aprovou o desenho do menu e da entrada ("Aprovo").

- **Tema (main.css):** fundo #FBFAF9, texto #3C2615, texto secundário #6B5A4E, linhas #DDD6D0, botão #A9611F (o caramelo #C67A35 puro não passa em 4,5:1 com branco; fica em `--brand` para destaques), verde #2E7044 e vermelho #B3341F para estado, menu #24160C. Vale para todas as telas.
- **Menu:** itens e grupos com a fonte condensada, item aberto com fundo chocolate e barra caramelo, cabeçalho com o logo claro. Os 25 itens e os textos não mudaram.
- **Entrada:** topo escuro com o logo claro e o nome, cartão com cantos redondos por cima, campos e botão ENTRAR maiores.
- **Testes:** os pares de contraste (CA-4-07) seguem passando. Dois testes antigos exigiam o visual da proposta A (cor exata #4F260C e login centralizado); atualizei os dois para o visual aprovado, só no espelho (os testes de acabamento não estão no projeto do Skip). O consultor deve revisar o texto desses dois critérios.
- Suíte inteira: 239 de 255, as mesmas 16 falhas de antes.
- Conferido no site publicado: tela de entrada vista no celular, igual ao desenho; menu conferido pelo pacote (sem sessão de teste para abri-lo).
- Sem mudança de regra, cálculo, permissão, rota ou gravação no Omie.

## Envio ao Omie e Entregas aplicados (30/12/2026, Skip v0.0.286, ref 722ef94, publicado)

O dono aprovou os dois desenhos ("Aprovo os dois").

- **Envio da produção ao Omie:** cartão por ordem com o produto em destaque, ordem e situação, quantidade e local grandes, botões maiores (largura toda no celular). O cartão do estado do envio ganhou o mesmo estilo. Confirmação antes de autorizar, chave e regras não mudaram. O título continua "Envio da produção ao Omie" (texto fechado pela SPEC-4-003; trocar para "Envio ao Omie" fica para o consultor).
- **Entregas de compra:** no celular, cada linha vira cartão (item, pedido, previsto, pedida, recebida, barra do recebido, restante, selos de atraso/emergencial/recebido/cancelado); em tela larga continua a tabela.
- Sem mudança de regra, cálculo, permissão, rota ou gravação no Omie. A chave de escrita continua desligada.
- Provas: suíte inteira 239 de 255, as mesmas 16 falhas de antes. Código publicado conferido. Telas não vistas com dados reais (sem sessão de teste e sem leitura de compras liberada).

## Resto do sistema (30/12/2026, Skip v0.0.287 e v0.0.288, ref 45923b8, publicado)

O dono pediu para seguir todo o projeto de uma vez ("pode seguir todo o projeto de uma vez"). Em vez de redesenhar tela por tela, o visual entrou nos componentes comuns:

- **Cartões** (cantos redondos, sombra suave, título na fonte condensada), **botões** (cantos redondos, texto mais firme, tamanho grande maior) e **títulos de página** (fonte condensada e maior) valem para todas as telas.
- Os 22 títulos restantes foram para o tamanho do kit novo. Sem mudança de texto, regra, cálculo, permissão, rota ou gravação no Omie.
- As telas sem layout próprio (Catálogo, Sugestões, Requisições, Recebimentos, Relatórios, Parâmetros, Usuários e outras) ficam com o visual novo por esses componentes; tabelas largas continuam como estavam. Se o dono quiser cartões no celular em alguma delas, é mais um passo.
- Provas: suíte inteira 239 de 255, as mesmas 16 falhas de antes. Cartão, títulos e fonte conferidos no pacote publicado.
- No espelho `07-sistemas/pcp/codigo/telas/` faltam `Agentes.tsx` e `Propostas.tsx` (telas novas que nunca foram espelhadas); só o título delas mudou no Skip.

## Conferido no ar com sessão aberta (30/12/2026, Skip v0.0.290, ref 7626d09)

Com a sessão do dono aberta no navegador, só leitura, nada gravado:

- **Início, menu, Painel, Conferências, Consolidações, Envio ao Omie e Entregas** abriram no visual novo (menu escuro com item aberto destacado, títulos condensados, cartões). Painel mostra "Não há ordens programadas para hoje" e "Nada precisa de decisão agora" (sem programação publicada). Conferências e Consolidações mostram "Ainda não há programação publicada". Envio ao Omie mostra "desligado" e "Nenhuma ordem pronta para autorizar".
- **Entregas com dado real** (leitura de 04/12, 62 linhas em aberto): no celular (375 px) os cartões aparecem com item, pedido, previsto, pedida, recebida, barra e selo de atraso. Em tela larga, o selo de atraso quebrava em várias linhas; corrigido (v0.0.290).
- **Painel:** Produção e Compras sem leitura apareciam duas vezes ("pendência" e "Ainda sem leitura"); agora só a linha de "Ainda sem leitura" (v0.0.290).
- **Não conferidos:** Apontamentos e Planejamento (a conta aberta não tem essas áreas no menu), a cozinha com programação, os números do painel com dados do dia. Dependem de uma conta com essas áreas e de uma programação publicada.
- **Achado fora do escopo:** na tela inicial a data aparece como "Quarta-Feira, 30 De Dezembro De 2026" (maiúsculas em "Feira" e "De"). Pertence à SPEC-4-004 (linguagem); registrado para o consultor.
- Capturas de tela não guardadas no repositório: mostram nomes de fornecedor.

## Proposta: Catálogo, Requisições e Recebimentos (30/12/2026, ainda não aplicada)

Demonstração antes e depois, com dados fictícios, em `catalogo-requisicoes-recebimentos.html` e `catalogo-requisicoes-recebimentos-antes-e-depois-360.png`. Esperando o ok do dono.
- **Catálogo:** busca no topo, cartão por produto (nome, código, família, unidade, selo) e as leituras do Omie recolhidas em "Atualizar dados do Omie". A parte das leituras já está no Skip v0.0.291 (só no preview, não publicada).
- **Requisições:** botão "Nova requisição" e um cartão por pedido, com a etapa em selo.
- **Recebimentos:** cartão por item esperado, com quantidade grande e o botão "Registrar chegada".
- **Atenção:** as telas de Requisições e Recebimentos são esboço do desenho; os campos e as regras reais não mudam.

## Aplicado: Catálogo, Requisições e Recebimentos (30/12/2026, Skip v0.0.292, ref 6ee326a)

O dono aprovou ("Aprovo") e foi publicado. **Catálogo:** busca no topo, produtos em cartões no celular (tabela só em tela larga), leituras do Omie recolhidas em "Atualizar dados do Omie". **Requisições e Recebimentos:** títulos e quantidades maiores, diferença em selo (vermelho/verde); campos e regras sem mudança. Conferido no ar o Catálogo no celular (1066 produtos, cartões). Requisições e Recebimentos não conferidos no ar (a conta aberta pode não ter acesso). Testes 239/255, mesmas 16 falhas.

## Proposta: Sugestões (30/12/2026, ainda não aplicada)

`sugestoes.html` e `sugestoes-antes-e-depois-360.png`, dados fictícios. A tela já usa cartões; a proposta põe a quantidade sugerida em destaque, deixa "Ver a conta" como link e recolhe as leituras e os números dos 90 dias. Nenhuma regra, cálculo ou rota muda. Esperando o ok do dono.

## Aplicado: Sugestões (30/12/2026, Skip v0.0.293, ref aa6556f)

Aprovado pelo dono e publicado: "Números dos 90 dias" e a leitura de vendas recolhidos em seções fechadas; quantidade sugerida em destaque no cartão. Regras, cálculos e rotas sem mudança. Testes 239/255, mesmas 16 falhas. Ainda não conferido no ar com a conta aberta.

## Proposta: Preparação de pedidos e Fornecedores (30/12/2026, ainda não aplicada)

`pedidos-fornecedores.html` e `pedidos-fornecedores-antes-e-depois-360.png`, dados fictícios, sem contato real. Pedidos: totais em três quadros (pedidos, aptos, bloqueados), cartão com número do pedido e um único selo de estado, revisão em faixa, subtotal grande. Fornecedores: botão "Novo complemento", prazo em destaque, contato em linha. Regras, campos e rotas sem mudança. Esperando o ok do dono.

## Aplicado: Preparação de pedidos e Fornecedores (30/12/2026, Skip v0.0.294, ref b07694e)

Aprovado pelo dono e publicado. Pedidos: três quadros de totais (pedidos, aptos, bloqueados), número do pedido e item em fonte condensada, revisão em faixa, subtotal em destaque; o texto completo dos totais e os avisos seguem como antes. Fornecedores: título e prazo de entrega em destaque. Regras, campos e rotas sem mudança. Testes 239/255, mesmas 16 falhas. Não conferido no ar com conta aberta (sem acesso a essas áreas).

## Proposta: Histórico de preços e Qualidade dos dados (30/12/2026, ainda não aplicada)

`historico-qualidade.html` e `historico-qualidade-antes-e-depois-360.png`, dados fictícios. Histórico: quatro quadros grandes (último, média, menor, maior) e cada pedido em cartão no celular. Qualidade: quadros de prontos e bloqueados, cartão por produto com as faltas em faixa, lista do que falta cadastrar recolhida. Os quadros de "prontos" e "com bloqueio" somam dados que a tela já tem; nenhuma regra muda. Esperando o ok do dono.

## Aplicado: Histórico de preços e Qualidade dos dados (30/12/2026, Skip v0.0.295, ref 4a198ff)

Aprovado pelo dono e publicado. Histórico: quadros grandes (último, média, menor, maior), cada pedido em cartão no celular (tabela só em tela larga). Qualidade: quadros de prontos e com bloqueio (contagem dos produtos já mostrados), título do produto maior, "O que falta cadastrar no Omie" recolhido. Regras, campos e rotas sem mudança. Testes 239/255, mesmas 16 falhas. Não conferido no ar com conta aberta.

## Proposta: Parâmetros de produção e Usuários (30/12/2026, ainda não aplicada)

`parametros-usuarios.html` e `parametros-usuarios-antes-e-depois-360.png`, dados fictícios, sem e-mail real. Parâmetros: campos em coluna, um por linha, com nome acima e botão largo (hoje os três ficam espremidos lado a lado no celular, e o selo de "sem acesso" sobrepõe os rótulos). Usuários: botão "+ Cadastrar uma pessoa" e um cartão por pessoa (nome, estado, áreas, ações, senha), em vez da tabela larga. Nenhuma regra, permissão ou rota muda; nada concede acesso. Esperando o ok do dono.

## Aplicado: Parâmetros de produção e Usuários (30/12/2026, Skip v0.0.296, ref 277e784)

Aprovado pelo dono e publicado. Parâmetros: título do cartão maior e selo de "sem acesso" que quebra linha (os campos já ficavam em coluna no celular). Usuários: no celular, cada pessoa em cartão (nome, e-mail, estado, áreas, o que pode, senha) com botão "Alterar acesso" que abre o editor que já existia; tabela só em tela larga; títulos maiores. Nenhuma regra, permissão, rota ou concessão de acesso mudou. Testes 239/255, mesmas 16 falhas. Não conferido no ar com conta aberta.

## Proposta: Início, Alertas, Unidades e Conversão de unidades (30/12/2026, ainda não aplicada)

`inicio-alertas-unidades-conversoes.html` e `inicio-alertas-unidades-conversoes-antes-e-depois-360.png`, dados fictícios. Início: faixa de alertas com o número grande, atalhos em dois blocos por área, data com só a primeira letra maiúscula (hoje sai "Quarta-Feira, 30 De Dezembro De 2026"). Alertas: cartão com faixa de cor da gravidade e o número em destaque. Unidades e Conversão: botão "+ Nova unidade"/"+ Confirmar um fator" e um cartão por registro no celular. Os atalhos do início seguem os 25 itens do menu e os textos fixos; nada de regra, permissão ou rota muda. Esperando o ok do dono.

## Aplicado: Início, Alertas, Unidades e Conversão de unidades (30/12/2026, Skip v0.0.297, ref 12b9b23)

Aprovado pelo dono e publicado. Início: título maior, faixa de alertas com número grande e borda caramelo, atalhos em cartões com fonte condensada, data com só a primeira letra maiúscula. Alertas: faixa de cor da gravidade em cada alerta, valores em destaque, item sem fonte de código. Unidades e Conversão: cartões no celular (tabela só em tela larga); "Alterar" em Unidades preenche o formulário que já existia. A faixa do botão "+ Nova unidade"/"+ Confirmar um fator" da demonstração não foi feita: os formulários já ficam no topo. Regras, permissões e rotas sem mudança. Testes 239/255, mesmas 16 falhas. Não conferido no ar.

## Proposta: Relatórios, Histórico de vendas, Exportação e Pedidos manuais (30/12/2026, ainda não aplicada)

`relatorios-vendas-exportacao-manuais.html` e `relatorios-vendas-exportacao-manuais-antes-e-depois-360.png`, dados fictícios. Mudança comum: campos grandes (um por linha, nome em cima), botão largo, números em destaque nos blocos. Relatórios e Histórico: bloco com o número grande; Exportação: "Baixar o pacote" como botão principal e o aviso de cuidado com os dados em faixa; Pedidos manuais: formulário em coluna. Nenhuma regra, campo, rota ou permissão muda. Esperando o ok do dono.

## Aplicado: Relatórios, Histórico de vendas, Exportação e Pedidos manuais (30/12/2026, Skip v0.0.298, ref 7792c83)

Aprovado pelo dono e publicado. No celular: campos grandes (um por linha, 48 px de altura), botões largos, título dos blocos maior; Exportação com "Baixar o pacote" no topo; Histórico de vendas com a quantidade em fonte condensada grande. Em tela larga nada muda. O quadro com números ao lado de cada bloco do relatório e a faixa do aviso de cuidado da Exportação (da demonstração) não foram feitos: dependem de remodelar blocos que mostram dados reais ainda não vistos. Regras, campos, rotas e permissões sem mudança. Testes 239/255, mesmas 16 falhas. Não conferido no ar.

## Proposta: Assistente, Parâmetros de alerta e ciclos de revisão (30/12/2026, ainda não aplicada)

`assistente-parametros-alerta-ciclos.html` e `assistente-parametros-alerta-ciclos-antes-e-depois-360.png`, dados fictícios. Mesma linha das telas anteriores: campos grandes em coluna, botão principal largo e secundário abaixo, títulos condensados. Assistente: pergunta e botão grandes, resposta com o número em destaque e a fonte em linha menor. Parâmetros de alerta: gravidade por tipo com selos. Alertas críticos tratados (e Perguntas respondidas com fonte, mesmo padrão): formulário em coluna. Nenhuma regra, campo, rota ou permissão muda. Esperando o ok do dono.

## Aplicado: Assistente, Parâmetros de alerta e ciclos de revisão (30/12/2026, Skip v0.0.299, ref 0055d2e)

Aprovado pelo dono e publicado. No celular: campos grandes (48 px), botão principal largo no Assistente, títulos dos cartões maiores em Parâmetros de alerta, Alertas críticos tratados e Perguntas respondidas com fonte. Não feitos: selos coloridos de gravidade e o balão de pergunta/resposta da demonstração (mexem na estrutura dos blocos com dados reais). Regras, campos, rotas e permissões sem mudança. Testes 239/255, mesmas 16 falhas. Não conferido no ar. Com isto, todas as telas do menu passaram pelo visual novo.

## Aplicado: Sugestões, números dos 90 dias (30/12/2026, Skip v0.0.300, ref 929a472)

Pedido do dono: leitura difícil e sem explicação de uso. Cada produto virou um cartão com nome grande e três quadros (vendido, média por dia, produzido); em ordens abertas e compras a chegar em linha menor. Frase curta "Para que serve / Já dá para usar?" no topo. Os exemplos de demonstração (cookie etc.) ficaram numa seção recolhida "Exemplos de demonstração (não são produtos reais)", no fim da tela. Regras, cálculo e rotas sem mudança. Testes 239/255, mesmas 16 falhas.

Para começar a usar na segunda-feira (04/01/2027), ver `06_notas/prontidao-para-uso-2026-12-30.md`.

## Aplicado: "Para que serve / Já dá para usar?" (30/12/2026, Skip v0.0.301, ref 0779913)

Componente novo `UsoDaTela` (duas linhas curtas, no topo, abaixo do subtítulo) em Catálogo, Fornecedores, Conversão de unidades, Histórico de preços, Histórico de vendas e Entregas. Textos de até 140 caracteres; o detalhe continua no "Como funciona". Só texto de apoio: nenhuma regra, rota ou permissão muda. Testes 239/255, mesmas 16 falhas. Não conferido no ar. Sugestões já tinha o texto (v0.0.300). Telas ainda sem essas linhas: Requisições, Recebimentos, Pedidos, Qualidade, Relatórios, Exportação, Planejamento, Apontamentos e demais.

## Aplicado: "Para que serve / Já dá para usar?" nas telas restantes (30/12/2026, Skip v0.0.302, ref 1b1e9a2)

Requisições, Recebimentos, Pedidos (preparação), Qualidade, Relatórios, Exportação, Planejamento e Apontamentos. Planejamento e Apontamentos dizem "Ainda não" (parâmetros do PCP e usuários, CL-PEND-001 e CL-PEND-016). Textos de apoio, sem mudança de regra, rota ou permissão. Testes 239/255, mesmas 16 falhas. Não conferido no ar. Fora dessas linhas: telas de ciclo de revisão, Alertas, Unidades, Parâmetros, Usuários e Assistente.
