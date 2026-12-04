// Simulador do banco e do Omie para rodar o hook fora do Skip (jsc). Nenhuma rede.
let handler, respostas = [], enviados = [], banco, seq = 0
var routerAdd = (m, p, h) => { handler = h }
var $apis = { requireAuth: () => null }
var sleep = () => {}
var $secrets = { get: (k) => (k === 'OMIE_APP_KEY' ? 'CHAVE_X' : 'SEGREDO_Y') }
var $http = { send: (o) => { enviados.push(JSON.parse(o.body)); const r = respostas.shift(); if (!r) throw new Error('sem resposta'); return r } }
class Record {
  constructor(c) { this.c = c; this.d = {}; this.id = '' }
  set(k, v) { this.d[k] = v }
  get(k) { return this.d[k] }
  getString(k) { return this.d[k] === undefined ? '' : String(this.d[k]) }
  getBool(k) { return !!this.d[k] }
}
const casa = (r, filtro, p) => filtro.split('&&').every((t) => {
  const m = /^\s*(\w+)\s*=\s*(?:'([^']*)'|\{:(\w+)\})\s*$/.exec(t)
  return r.getString(m[1]) === (m[2] !== undefined ? m[2] : String(p[m[3]]))
})
var $app = {
  findCollectionByNameOrId: (n) => n,
  save: (r) => { if (!r.id) { r.id = 'id' + ++seq; (banco[r.c] = banco[r.c] || []).push(r) } },
  findFirstRecordByFilter: (c, f, p) => { const r = (banco[c] || []).find((x) => casa(x, f, p)); if (!r) throw new Error('nada'); return r },
  findRecordsByFilter: (c, f, s, l, o, p) => (banco[c] || []).filter((x) => casa(x, f, p)),
  findRecordById: (c, id) => (banco[c] || []).find((x) => x.id === id),
  runInTransaction: (fn) => fn($app),
}
load('pcp_leitura90.js')
const novoBanco = (permitido) => { banco = {}; const p = new Record('pcp_perfis'); p.set('usuario', 'u1'); p.set('ativo', true); p.set('pode_atualizar_fontes', permitido); $app.save(p) }
const chamar = (recurso) => { let saida; handler({ auth: { id: 'u1' }, requestInfo: () => ({ body: { recurso } }), json: (s, o) => (saida = { s, o }), forbiddenError: (m) => (saida = { s: 403, o: m }), badRequestError: (m) => (saida = { s: 400, o: m }), unauthorizedError: (m) => (saida = { s: 401, o: m }) }); return saida }
let falhas = 0, total = 0
const ok = (cond, nome) => { total++; if (!cond) { falhas++; print('FALHOU ' + nome) } else print('ok ' + nome) }
const lotes = (r) => (banco.pcp_lotes || []).filter((l) => l.getString('recurso') === r)
const venda = (id) => ({ cabecalho: { codigo_pedido: id }, infoCadastro: { faturado: 'S', dFat: '10/11/2026' }, det: [{ ide: { codigo_item: 1 }, produto: { codigo_produto: 7, quantidade: 2, unidade: 'UN', valor_total: 99 } }] })
const pag = (lista, chave, total, campoTotal) => ({ statusCode: 200, json: { [chave]: lista, [campoTotal || 'total_de_paginas']: total } })

novoBanco(false)
ok(chamar('vendas_90d').s === 403 && enviados.length === 0, 'sem permissao nega sem chamar o Omie')

novoBanco(true); enviados = []
ok(chamar('estoque').s === 400 && enviados.length === 0, 'recurso desconhecido recusado')

respostas = [pag([venda(1)], 'pedido_venda_produto', 3)]
let r = chamar('vendas_90d').o
ok(r.parou === 'fim_do_sublote' && r.pagina === 1 && enviados.length === 1 && r.documentos === 1, 'primeira chamada le uma pagina')
ok(enviados[0].call === 'ListarPedidos' && /^\d\d\/\d\d\/\d{4}$/.test(enviados[0].param[0].data_faturamento_de), 'filtro por data de faturamento')
ok((Date.parse(r.ate) - Date.parse(r.de)) / 86400000 === 89, 'janela de 90 datas')
ok(JSON.stringify(banco.pcp_dados.map((d) => d.getString('conteudo'))).indexOf('valor_total') < 0, 'valor nao e guardado')
ok(lotes('vendas_90d')[0].getString('estado') === 'staging', 'lote incompleto nao ativa')

enviados = []; respostas = [pag([venda(2)], 'pedido_venda_produto', 3), pag([venda(2), venda(3)], 'pedido_venda_produto', 3)]
r = chamar('vendas_90d').o
ok(r.parou === 'fim_da_lista' && r.pagina === 3 && enviados.map((x) => x.param[0].pagina).join() === '2,3', 'retoma da pagina 2 ate o fim')
ok(banco.pcp_dados.length === 3 && lotes('vendas_90d')[0].getString('estado') === 'completo', 'sem duplicar e lote ativo')

respostas = [{ statusCode: 425, json: { faultstring: 'bloqueado' } }]; enviados = []
r = chamar('producao_90d').o
ok(r.parou === 'bloqueio_omie' && enviados.length === 1, '425 para na hora')
enviados = []
ok(chamar('producao_90d').o.parou === 'aguardando_guarda' && enviados.length === 0, 'guarda de 12 h sem chamada')

respostas = [{ statusCode: 500, json: { faultstring: 'ERROR: algo com CHAVE_X e SEGREDO_Y' } }]; enviados = []
r = chamar('compras_receber').o
ok(r.parou === 'erro' && r.falha.motivo === 'http_500' && r.falha.texto.indexOf('CHAVE_X') < 0 && r.falha.texto.indexOf('SEGREDO_Y') < 0, 'erro mostra a resposta sem a chave')
enviados = []
ok(chamar('compras_receber').o.parou === 'aguardando_repeticao' && enviados.length === 0, 'nao repete antes de 60 s')

novoBanco(true); respostas = [pag([{ cabecalho_consulta: { nCodPed: 5, cEtapa: '20', dDtPrevisao: '20/11/2026', nCodFor: 1 }, produtos_consulta: [{ nCodItem: 1, nCodProd: 2, cUnidade: 'KG', nQtde: 3 }] }], 'pedidos_pesquisa', 1, 'nTotalPaginas')]
r = chamar('compras_receber').o
ok(r.parou === 'fim_da_lista' && r.incompletas === 1 && banco.pcp_dados[0].getString('conteudo').indexOf('nCodFor') < 0, 'compra: conta linha sem quantidade recebida e nao guarda fornecedor')

const op = (id, c, d) => ({ identificacao: { nCodOP: id, nCodProduto: 1, nQtde: 4 }, outrasInf: { cConcluida: c, dConclusao: d } })
respostas = [pag([op(1, 'S', '01/01/2020'), op(2, 'N', ''), op(3, 'S', '')], 'cadastros', 1)]
r = chamar('producao_90d').o
ok(r.documentos === 2 && r.fora_da_janela === 1, 'producao: antiga concluida fica fora')

novoBanco(true); respostas = [{ statusCode: 200, json: { pedido_venda_produto: [venda(1)] } }]
r = chamar('vendas_90d').o
ok(r.parou === 'sem_total_de_paginas' && lotes('vendas_90d')[0].getString('estado') === 'staging', 'sem total de paginas nao ativa')

const leitura = handler
var $apis = { requireAuth: () => null }
load('pcp_numeros90.js')
const numeros = handler
Record.prototype.getStringSlice = function (k) { return this.d[k] || [] }
const ver = (areas) => { banco.pcp_perfis[0].set('areas', areas); let s; numeros({ auth: { id: 'u1' }, json: (c, o) => (s = { s: c, o }), forbiddenError: (m) => (s = { s: 403, o: m }), unauthorizedError: (m) => (s = { s: 401, o: m }) }); return s }
const gravar = (recurso, itens) => { const l = new Record('pcp_lotes'); $app.save(l); const f = new Record('pcp_fontes'); f.set('fonte', 'omie'); f.set('recurso', recurso); f.set('aplicativo_ref', 'app1'); f.set('lote_ativo', l.id); $app.save(f); for (const i of itens) { const d = new Record('pcp_dados'); d.set('lote', l.id); d.set('conteudo', JSON.stringify(i)); $app.save(d) } }
const pv = (info, q, u) => ({ infoCadastro: info, det: [{ produto: { codigo_produto: '7', quantidade: q, unidade: u } }] })
novoBanco(true)
ok(ver([]).s === 403, 'numeros: sem a area do painel nega')
ok(ver(['painel']).o.produtos.length === 0, 'numeros: sem leitura nao inventa produto')
gravar('vendas_90d', [pv({ faturado: 'S' }, 90, 'UN'), pv({ autorizado: 'S' }, 90, 'UN'), pv({ faturado: 'S', cancelado: 'S' }, 500, 'UN'), pv({ faturado: 'S', devolvido_parcial: 'S' }, 7, 'UN'), pv({ faturado: 'S' }, 3, 'CX')])
gravar('producao_90d', [{ identificacao: { nCodProduto: '7', nQtde: 10 }, outrasInf: { cConcluida: 'S', dConclusao: '01/11/2026' } }, { identificacao: { nCodProduto: '7', nQtde: 4, dDtPrevisao: '05/01/2026' }, outrasInf: { cConcluida: 'N' } }])
gravar('compras_receber', [{ somente_abertos: true, produtos_consulta: [{ nCodProd: '7', cUnidade: 'KG', nQtde: 10, nQtdeRec: 4 }, { nCodProd: '7', cUnidade: 'KG', nQtde: 2, nQtdeRec: 5 }] }])
gravar('produtos', [{ produto_id: '7', codigo: 'P7', descricao: 'Produto sete', unidade: 'UN' }])
let n = ver(['painel']).o
const p7 = n.produtos[0]
ok(p7.codigo === 'P7' && JSON.stringify(p7.vendido) === '[{"unidade":"CX","quantidade":3},{"unidade":"UN","quantidade":180}]', 'numeros: soma por unidade, sem cancelado e sem devolucao parcial')
ok(p7.media_dia[1].quantidade === 2 && n.leituras.vendas.itens_nao_somados === 1, 'numeros: media por dia e item nao somado contado')
ok(p7.produzido === 10 && p7.em_aberto === 4 && n.leituras.producao.previsao_aberta_mais_antiga === '2026-01-05', 'numeros: produzido separado do que esta em aberto')
ok(p7.a_chegar[0].quantidade === 6 && n.leituras.compras.itens_nao_somados === 1, 'numeros: a chegar e saldo inconsistente fora')
novoBanco(true)
gravar('compras_receber', [{ produtos_consulta: [{ nCodProd: '7', cUnidade: 'KG', nQtde: 10, nQtdeRec: 0 }] }])
n = ver(['painel']).o
ok(n.leituras.compras.precisa_reler === true && n.produtos.length === 0, 'numeros: leitura antiga de compras nao entra na conta')
handler = leitura
respostas = [pag([{ cabecalho_consulta: { nCodPed: 9 }, produtos_consulta: [] }], 'pedidos_pesquisa', 1, 'nTotalPaginas')]; enviados = []
novoBanco(true); chamar('compras_receber')
ok(enviados[0].param[0].lExibirPedidosCancelados === 'F' && enviados[0].param[0].lExibirPedidosPendentes === 'T' && banco.pcp_dados[0].getString('conteudo').indexOf('somente_abertos') >= 0, 'compras: le so em aberto e marca')

novoBanco(true); enviados = []
const cad = (id, tag, doc) => ({ codigo_cliente_omie: id, razao_social: 'Empresa ' + id, cnpj_cpf: doc, email: 'x@y.z', telefone1_numero: '999', tags: tag ? [{ tag: tag }] : [], inativo: 'N' })
respostas = [pag([cad(1, 'Fornecedor', '00.000.000/0001-00'), cad(2, 'Cliente', ''), cad(3, 'Fornecedor', '000.000.000-00')], 'clientes_cadastro', 1)]
r = chamar('fornecedores').o
const guardado = banco.pcp_dados.map((d) => d.getString('conteudo')).join()
ok(enviados[0].call === 'ListarClientes' && enviados[0].param[0].clientesFiltro.tags[0].tag === 'Fornecedor', 'fornecedores: pede so a marca Fornecedor')
ok(r.documentos === 2 && r.fora_da_janela === 1 && r.parou === 'fim_da_lista', 'fornecedores: quem nao tem a marca nao e guardado')
ok(guardado.indexOf('x@y.z') < 0 && guardado.indexOf('999') < 0 && guardado.indexOf('000.000.000-00') < 0 && guardado.indexOf('00.000.000/0001-00') >= 0, 'fornecedores: sem contato e sem CPF')

// CFOP: guardado, aberto por situação e relido no mesmo período
handler = leitura
novoBanco(true); enviados = []
const comCfop = (info, q, cfop) => ({ cabecalho: { codigo_pedido: ++seq }, infoCadastro: info, det: [{ ide: { codigo_item: 1 }, produto: { codigo_produto: '7', quantidade: q, unidade: 'CX', cfop: cfop } }] })
respostas = [pag([comCfop({ faturado: 'S' }, 20, '5.101'), comCfop({ faturado: 'S' }, 10, '5.949'), comCfop({ autorizado: 'S' }, 4, '5.101'), comCfop({ cancelado: 'S' }, 9, '5.101')], 'pedido_venda_produto', 1)]
chamar('vendas_90d')
ok(banco.pcp_dados[0].getString('conteudo').indexOf('"cfop":"5.101"') >= 0, 'vendas: guarda o CFOP do item')
n = ver(['painel']).o
const c = n.produtos[0].por_cfop
ok(n.leituras.vendas.com_cfop === true && c.length === 4 && n.produtos[0].vendido[0].quantidade === 34, 'cfop: separa sem mudar o total')
ok(c.filter((x) => x.entra).reduce((s, x) => s + x.quantidade, 0) === 34 && c.some((x) => x.situacao === 'autorizado sem faturar') && c.some((x) => x.situacao === 'cancelado' && !x.entra), 'cfop: situacao e o que fica fora')
ok(c.every((x) => x.pedidos >= 1 && x.meses.reduce((t, m) => t + m.pedidos, 0) === x.pedidos && Math.abs(x.meses.reduce((t, m) => t + m.quantidade, 0) - x.quantidade) < 0.001), 'cfop: pedidos e meses fecham com o total da linha')
ok(n.leituras.vendas.periodo && /^\d{4}-/.test(n.leituras.vendas.periodo.de), 'vendas: mostra o periodo lido')
const execAntiga = banco.pcp_execucoes.find((x) => x.getString('recurso') === 'leitura90_vendas_90d')
execAntiga.set('cursor', '2026-01-01|2026-03-31')
for (const d of banco.pcp_dados) d.set('conteudo', d.getString('conteudo').replace('"com_cfop":true,', ''))
ok(ver(['painel']).o.produtos[0].por_cfop.length === 0, 'cfop: lote antigo nao abre por CFOP')
handler = leitura; respostas = [pag([comCfop({ faturado: 'S' }, 1, '5.101')], 'pedido_venda_produto', 1)]
r = chamar('vendas_90d').o
ok(r.de === '2026-01-01' && r.ate === '2026-03-31', 'vendas sem CFOP: rele o mesmo periodo')
respostas = [pag([comCfop({ faturado: 'S' }, 1, '5.101')], 'pedido_venda_produto', 1)]
r = chamar('vendas_90d').o
ok(r.de !== '2026-01-01', 'vendas ja com CFOP: periodo volta a ser o de hoje')

// meses por CFOP, com um lote montado à mão (no fim, para não mexer nos casos de releitura)
handler = leitura; novoBanco(true)
gravar('vendas_90d', [
  { com_cfop: true, infoCadastro: { faturado: 'S', dFat: '30/09/2026' }, det: [{ produto: { codigo_produto: '7', quantidade: 2, unidade: 'CX', cfop: '5.101' } }, { produto: { codigo_produto: '7', quantidade: 3, unidade: 'CX', cfop: '5.101' } }] },
  { com_cfop: true, infoCadastro: { faturado: 'S', dFat: '01/10/2026' }, det: [{ produto: { codigo_produto: '7', quantidade: 4, unidade: 'CX', cfop: '5.101' } }] },
  { com_cfop: true, infoCadastro: { faturado: 'S' }, det: [{ produto: { codigo_produto: '7', quantidade: 1, unidade: 'CX', cfop: '5.101' } }] },
])
banco.pcp_fontes = banco.pcp_fontes.filter((x) => x.getString('recurso') !== 'vendas_90d').concat(banco.pcp_fontes.filter((x) => x.getString('recurso') === 'vendas_90d').slice(-1))
const m = ver(['painel']).o.produtos[0].por_cfop[0]
ok(m.pedidos === 3 && m.quantidade === 10 && JSON.stringify(m.meses.map((x) => [x.mes, x.quantidade, x.pedidos])) === '[["2026-09",5,1],["2026-10",4,1],["sem data",1,1]]', 'cfop: mes do faturamento, pedido contado uma vez')
ok(JSON.stringify(m.meses.map((x) => x.dias.map((d) => [d.dia, d.quantidade, d.pedidos]))) === '[[["2026-09-30",5,1]],[["2026-10-01",4,1]],[["sem data",1,1]]]', 'cfop: dia a dia fecha com o mês')

// leitura 4: pedidos de compra preenchem preços e entregas só no fim
handler = leitura; novoBanco(true); enviados = []
gravar('fornecedores', [{ codigo: '55', razao_social: 'Fornecedor Teste' }])
gravar('produtos', [{ produto_id: '7', codigo: 'INS7' }])
const ped = (id, preco) => ({ cabecalho_consulta: { nCodPed: id, cNumero: 'N' + id, nCodFor: '55', dIncData: '10/11/2026', dDtPrevisao: '20/11/2026', cEtapa: '20' }, produtos_consulta: [{ nCodItem: 1, nCodProd: 7, cProduto: 'X', cUnidade: 'KG', nQtde: 10, nQtdeRec: 4, nValUnit: preco, nValTot: preco === null ? null : preco * 10 }] })
respostas = [pag([ped(1, 3)], 'pedidos_pesquisa', 2, 'nTotalPaginas'), pag([ped(2, null)], 'pedidos_pesquisa', 2, 'nTotalPaginas')]
chamar('pedidos_compra')
ok(enviados[0].param[0].lExibirPedidosRecebidos === 'T' && enviados[0].param[0].lExibirPedidosCancelados === 'F', 'pedidos: traz recebidos, sem cancelados')
ok((banco.pcp_precos_compra || []).length === 0, 'pedidos: nada derivado antes do fim')
r = chamar('pedidos_compra').o
ok(r.parou === 'fim_da_lista' && r.incompletas === 1 && banco.pcp_precos_compra.length === 2 && banco.pcp_entregas_compra.length === 2, 'pedidos: preenche no fim e conta linha sem preco')
const pr = banco.pcp_precos_compra[0]
ok(pr.getString('produto_id') === 'INS7' && pr.getString('fornecedor') === 'Fornecedor Teste' && pr.get('preco_unitario') === 3 && pr.getString('data') === '2026-11-10', 'pedidos: codigo, fornecedor, preco e data')
ok(banco.pcp_precos_compra[1].get('preco_unitario') === null, 'pedidos: preco ausente fica vazio, nunca zero')
ok(banco.pcp_entregas_compra[0].get('quantidade_recebida') === 4 && banco.pcp_entregas_compra[0].getString('numero') === 'N1', 'pedidos: entregas')
pr.set('classificacao_compras', 'insumo')
respostas = [pag([ped(1, 5)], 'pedidos_pesquisa', 1, 'nTotalPaginas')]
chamar('pedidos_compra')
ok(banco.pcp_precos_compra.length === 2 && pr.get('preco_unitario') === 5 && pr.getString('classificacao_compras') === 'insumo', 'pedidos: releitura atualiza sem duplicar e mantem a classificacao')


// leitura 6: clientes, só empresa
handler = leitura; novoBanco(true); enviados = []
respostas = [pag([{ codigo_cliente_omie: 1, razao_social: 'Empresa', cnpj_cpf: '00.000.000/0001-00', email: 'x', tags: [] }, { codigo_cliente_omie: 2, razao_social: 'Pessoa', cnpj_cpf: '000.000.000-00' }], 'clientes_cadastro', 1)]
r = chamar('clientes').o
ok(enviados[0].call === 'ListarClientes' && !enviados[0].param[0].clientesFiltro, 'clientes: sem filtro de marca')
const cl = banco.pcp_dados.map((x) => x.getString('conteudo')).join()
ok(r.documentos === 1 && r.fora_da_janela === 1 && cl.indexOf('Pessoa') < 0 && cl.indexOf('email') < 0, 'clientes: pessoa fisica e contato nao sao guardados')

print(total - falhas + '/' + total)
