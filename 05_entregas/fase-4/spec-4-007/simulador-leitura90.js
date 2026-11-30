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

print(total - falhas + '/' + total)
