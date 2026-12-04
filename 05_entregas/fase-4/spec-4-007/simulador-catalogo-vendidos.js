// Simulador da rota /catalogo/vendidos (sem Omie). Rodar com jsc numa pasta com o hook.
var rota, db, http, chamadas, resposta
var routerAdd = (m, p, fn) => { rota = fn }
var $apis = { requireAuth: () => null }
var $secrets = { get: () => 'SEGREDO' }
var sleep = () => {}
var seq = 0
function Rec(c, d) { this.c = c; this.id = 'r' + ++seq; this.d = d || {} }
Rec.prototype.set = function (k, v) { this.d[k] = v }
Rec.prototype.getString = function (k) { return String(this.d[k] === undefined ? '' : this.d[k]) }
Rec.prototype.getBool = function (k) { return !!this.d[k] }
var Record = function (c) { return new Rec(c) }
var casa = (r, f, p) => f.split('&&').every((t) => {
  const m = /(\w+) = (?:'([^']*)'|\{:(\w+)\})/.exec(t)
  return !m || r.getString(m[1]) === String(m[2] !== undefined ? m[2] : p[m[3]])
})
var $app = {
  findFirstRecordByFilter: (c, f, p) => { const r = db.find((x) => x.c === c && casa(x, f, p || {})); if (!r) throw 1; return r },
  findRecordsByFilter: (c, f, s, l, o, p) => db.filter((x) => x.c === c && casa(x, f, p || {})),
  findRecordById: (c, id) => db.find((x) => x.id === id),
  findCollectionByNameOrId: (c) => c,
  save: (r) => { if (db.indexOf(r) === -1) db.push(r) },
  runInTransaction: (fn) => fn($app),
}
var $http = { send: (o) => { const b = JSON.parse(o.body); chamadas.push(b.param[0].codigo_produto); return resposta(b.param[0].codigo_produto) } }
load('pcp_catalogo_vendidos.js')
const novo = (c, d) => { const r = new Rec(c, d); db.push(r); return r }
const venda = (ids, info) => novo('pcp_dados', { lote: 'LV', conteudo: JSON.stringify({ infoCadastro: info || { faturado: 'S' }, det: ids.map((i) => ({ produto: { codigo_produto: i } })) }) })
const montar = () => {
  db = []; chamadas = []
  novo('pcp_perfis', { usuario: 'u', ativo: true, pode_atualizar_fontes: true })
  novo('pcp_fontes', { fonte: 'omie', recurso: 'produtos', aplicativo_ref: 'app1', lote_ativo: 'LP' })
  novo('pcp_fontes', { fonte: 'omie', recurso: 'vendas_90d', aplicativo_ref: 'app1', lote_ativo: 'LV' })
  const l = novo('pcp_lotes', {}); l.id = 'LP'
  novo('pcp_dados', { lote: 'LP', conteudo: JSON.stringify({ produto_id: '1', codigo: 'A1' }) })
  venda(['1', '2', '3']); venda(['4'], { faturado: 'S', cancelado: 'S' })
}
const e = { auth: { id: 'u' }, json: (s, b) => ({ s, b }), badRequestError: (m) => ({ s: 400, m }), forbiddenError: (m) => ({ s: 403, m }), unauthorizedError: (m) => ({ s: 401, m }) }
const achou = (id) => ({ statusCode: 200, json: { codigo: 'm' + id, codigo_produto: id, descricao: 'P', unidade: 'CX' } })
const dados = () => db.filter((x) => x.c === 'pcp_dados' && x.getString('lote') === 'LP').map((x) => JSON.parse(x.d.conteudo))
let f = 0, t = 0
const ok = (c, n) => { t++; if (!c) f++; print((c ? 'ok ' : 'FALHOU ') + n) }
montar(); resposta = achou; let r = rota(e)
ok(chamadas.join() === '2,3', 'consulta so os vendidos fora do catalogo, sem os cancelados')
ok(r.b.incluidos.join() === 'M2,M3' && r.b.restantes === 0 && dados().length === 3, 'inclui no catalogo em uso')
ok(dados()[0].codigo === 'A1', 'o que ja existia nao muda')
chamadas = []; r = rota(e); ok(chamadas.length === 0 && r.b.consultados === 0, 'segundo clique nao repete consulta')
montar(); resposta = (id) => (id === 2 ? { statusCode: 500, json: { faultstring: 'ERROR: Produto não cadastrado para o Código [2]' } } : achou(id))
r = rota(e); chamadas = []; rota(e)
ok(r.b.sem_cadastro === 1 && chamadas.length === 0, 'sem cadastro nao e consultado de novo')
montar(); resposta = () => ({ statusCode: 425, json: {} }); r = rota(e)
ok(r.b.parou === 'bloqueio_omie' && chamadas.length === 1, 'bloqueio para na primeira')
chamadas = []; r = rota(e); ok(r.b.parou === 'aguardando_guarda' && chamadas.length === 0, 'guarda de bloqueio sem chamada')
montar(); resposta = () => ({ statusCode: 500, json: { faultstring: 'falha SEGREDO' } }); r = rota(e)
ok(r.b.parou === 'erro' && chamadas.length === 1 && r.b.falha.texto.indexOf('SEGREDO') === -1, 'erro para e nao mostra a chave')
chamadas = []; r = rota(e); ok(r.b.parou === 'aguardando_repeticao' && chamadas.length === 0, 'espera 60 s depois de erro')
montar(); resposta = (id) => ({ statusCode: 200, json: { codigo: 'A1', codigo_produto: id, descricao: 'x' } }); r = rota(e)
ok(r.b.conflitos.length === 2 && dados().length === 1, 'codigo repetido nao sobrescreve')
montar(); db.find((x) => x.c === 'pcp_perfis').d.pode_atualizar_fontes = false
ok(rota(e).s === 403, 'sem permissao tecnica')
print(t - f + '/' + t)
