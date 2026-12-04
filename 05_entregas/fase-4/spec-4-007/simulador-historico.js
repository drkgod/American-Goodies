// Simulador da rota /vendas/carregar (sem Omie): guardas de bloqueio e espera.
var rota, db, chamadas, resposta, seq = 0
var routerAdd = (m, p, fn) => { rota = fn }
var $apis = { requireAuth: () => null }
var $secrets = { get: () => 'S' }
function Rec(c, d) { this.c = c; this.id = 'r' + ++seq; this.d = d || {} }
Rec.prototype.set = function (k, v) { this.d[k] = v }
Rec.prototype.get = function (k) { return this.d[k] }
Rec.prototype.getString = function (k) { return String(this.d[k] === undefined ? '' : this.d[k]) }
Rec.prototype.getBool = function (k) { return !!this.d[k] }
var Record = function (c) { return new Rec(c) }
var casa = (r, f, p) => f.split('&&').every((t) => { const m = /(\w+) = (?:'([^']*)'|\{:(\w+)\})/.exec(t); return !m || r.getString(m[1]) === String(m[2] !== undefined ? m[2] : p[m[3]]) })
var $app = {
  findFirstRecordByFilter: (c, f, p) => { const r = db.find((x) => x.c === c && casa(x, f, p || {})); if (!r) throw 1; return r },
  findRecordsByFilter: (c, f, s, l, o, p) => db.filter((x) => x.c === c && casa(x, f, p || {})),
  findCollectionByNameOrId: (c) => c,
  save: (r) => { if (db.indexOf(r) === -1) db.push(r) },
  delete: (r) => db.splice(db.indexOf(r), 1),
  runInTransaction: (fn) => fn($app),
}
var $http = { send: () => { chamadas++; return resposta() } }
load('pcp_vendas_carregar.js')
const montar = () => { db = [new Rec('pcp_perfis', { usuario: 'u', ativo: true, acoes: '["editar_parametros"]' })]; chamadas = 0 }
const ler = (m) => rota({ auth: { id: 'u' }, requestInfo: () => ({ body: { periodo: m || '2025-11' } }), json: (s, b) => ({ s, b }), badRequestError: () => ({ s: 400 }), forbiddenError: () => ({ s: 403 }), unauthorizedError: () => ({ s: 401 }) })
const pg = (t) => () => ({ statusCode: 200, json: { total_de_paginas: t, pedido_venda_produto: [{ infoCadastro: { faturado: 'S', dFat: '10/11/2025' }, det: [{ produto: { codigo: 'a1', quantidade: 2 } }] }] } })
let f = 0, t = 0
const ok = (c, n) => { t++; if (!c) f++; print((c ? 'ok ' : 'FALHOU ') + n) }
montar(); resposta = pg(2); let r = ler(); ok(r.b.pagina === 1 && !r.b.completo, 'primeira pagina')
r = ler(); ok(r.b.pagina === 2 && r.b.completo, 'segunda completa o mes')
r = ler(); ok(chamadas === 2 && r.b.completo, 'mes completo nao consulta de novo')
montar(); resposta = () => ({ statusCode: 500, json: { faultstring: 'MISUSE_API_PROCESS' } }); r = ler()
ok(r.b.bloqueado, 'misuse_api_process e bloqueio')
r = ler(); ok(r.s === 423 && chamadas === 1, 'espera apos bloqueio')
montar(); resposta = () => ({ statusCode: 500, json: {} }); ler(); r = ler()
ok(r.s === 423 && chamadas === 1, 'espera 60 s apos falha')
montar(); db.push(new Rec('pcp_fontes', { fonte: 'omie', estado_tecnico: 'bloqueado_omie', ultima_tentativa: new Date().toISOString() })); r = ler()
ok(r.s === 423 && chamadas === 0, 'bloqueio de outra leitura vale aqui')
print(t - f + '/' + t)
