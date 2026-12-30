import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { lerEstadoProducao, type EstadoProducao } from '@/services/pcp-producao'
import {
  obterPainel,
  type RespostaPainel,
  type BlocoEstoque,
  type BlocoPedidos,
} from '@/services/pcp-painel'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import ComoFunciona from '@/components/ComoFunciona'
import { mensagemDeErro, semInformacao, textoSeguro } from '@/lib/pcp/textos'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Skeleton } from '@/components/ui/skeleton'
import Aviso from '@/components/Aviso'
import { dataEHora } from '@/lib/pcp/formato'

const fmtData = (iso: string | null | undefined) => (iso ? dataEHora(iso) : '—')

function MetaFonte({
  meta,
}: {
  meta: {
    fonte?: string
    recurso?: string
    lote?: string
    ultimo_sucesso?: string | null
    estado_tecnico?: string
  }
}) {
  return (
    <p className="text-xs text-muted-foreground mt-1">
      Fonte: {meta.fonte ?? '—'} · {meta.recurso ?? '—'} · última leitura:{' '}
      {fmtData(meta.ultimo_sucesso)}
    </p>
  )
}

function Pendencias({ lista }: { lista?: string[] }) {
  if (!lista || lista.length === 0) return null
  return (
    <ul className="mt-2 list-disc list-inside text-sm text-warning">
      {lista.map((p, i) => (
        <li key={i}>{textoSeguro(p, 'Há uma pendência neste bloco.')}</li>
      ))}
    </ul>
  )
}

function BlocoIndisponivel({
  titulo,
  bloco,
}: {
  titulo: string
  bloco: { autorizado: boolean; disponivel?: boolean; motivo?: string; pendencias?: string[] }
}) {
  if (!bloco.autorizado) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-base">{titulo}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">Sem permissão para esta área.</p>
        </CardContent>
      </Card>
    )
  }
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{titulo}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-warning bg-warning/10 border border-warning/30 rounded-md px-3 py-2">
          Bloco indisponível —{' '}
          {bloco.motivo === 'fonte_nao_integrada_na_fase_1'
            ? 'esta fonte ainda não está ligada ao sistema.'
            : bloco.motivo === 'sem_lote_ativo'
              ? 'ainda não há leitura carregada.'
              : textoSeguro(bloco.motivo, 'indisponível.')}
        </p>
        <Pendencias lista={bloco.pendencias} />
      </CardContent>
    </Card>
  )
}

const Painel = () => {
  const [resposta, setResposta] = useState<RespostaPainel | null>(null)
  const [erro, setErro] = useState('')
  const [carregando, setCarregando] = useState(true)
  const [item, setItem] = useState('')
  const [status, setStatus] = useState('')
  const [local, setLocal] = useState('')
  const [filtrosAplicados, setFiltrosAplicados] = useState<{
    item?: string
    status?: string
    local?: string
  }>({})

  const carregar = (f: { item?: string; status?: string; local?: string }) => {
    setCarregando(true)
    setErro('')
    obterPainel(f)
      .then((r) => {
        setResposta(r)
        setCarregando(false)
      })
      .catch((err: any) => {
        setErro(mensagemDeErro(err))
        setCarregando(false)
      })
  }

  useEffect(() => {
    carregar(filtrosAplicados)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtrosAplicados])

  // Resumo do dia (leitura da produção, a mesma da cozinha). Sem acesso à produção, os números ficam
  // escondidos: não muda permissão nem mostra zero no lugar de "sem informação".
  const [producao, setProducao] = useState<EstadoProducao | null>(null)
  const [detalhes, setDetalhes] = useState(false)
  useEffect(() => {
    let vivo = true
    const ler = () =>
      lerEstadoProducao()
        .then((e) => vivo && setProducao(e))
        .catch(() => vivo && setProducao(null))
    ler()
    const timer = window.setInterval(ler, 60000)
    return () => {
      vivo = false
      window.clearInterval(timer)
    }
  }, [])

  const hojeISO = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Sao_Paulo' })
  const opsHoje = (producao?.programacao?.ops ?? []).filter((o) => String(o.data).slice(0, 10) === hojeISO)
  const produtoDaOp = new Map(opsHoje.map((o) => [o.op_id, o.produto]))
  const eventosHoje = (producao?.eventos ?? []).filter((e) => produtoDaOp.has(e.op_id))
  const programado = opsHoje.reduce((a, o) => a + o.quantidade, 0)
  const produzido = eventosHoje
    .filter((e) => e.tipo === 'realizado')
    .reduce((a, e) => a + e.quantidade, 0)
  const perdido = eventosHoje
    .filter(
      (e) => e.tipo === 'perda' && e.unidade === 'UN' && e.item === produtoDaOp.get(e.op_id),
    )
    .reduce((a, e) => a + e.quantidade, 0)
  const semApontamento = opsHoje.filter((o) => !eventosHoje.some((e) => e.op_id === o.op_id)).length
  const pct = programado > 0 ? Math.min(produzido / programado, 1) : 0
  const numero = (n: number) => n.toLocaleString('pt-BR', { maximumFractionDigits: 1 })

  const blocos = resposta?.blocos
  const estoque: BlocoEstoque | undefined = blocos?.estoque
  const pedidos: BlocoPedidos | undefined = blocos?.pedidos

  // Só o que pede uma ação: ordens sem apontamento e as pendências que o próprio painel já informa.
  const decisoes: { chave: string; titulo: string; texto: string; destaque: boolean; para?: string }[] =
    []
  if (semApontamento > 0)
    decisoes.push({
      chave: 'sem-apontamento',
      titulo: `${semApontamento} ${semApontamento === 1 ? 'ordem sem apontamento' : 'ordens sem apontamento'} hoje`,
      texto: 'Cozinha e encaixotamento ainda não registraram.',
      destaque: true,
      para: '/apontamentos',
    })
  ;[
    ['Estoque', estoque?.pendencias],
    ['Pedidos', pedidos?.pendencias],
    // Produção e Compras sem leitura já aparecem na linha "Ainda sem leitura"; não repetem como decisão.
    ['Produção', blocos?.producao?.disponivel === false ? undefined : blocos?.producao?.pendencias],
    ['Compras', blocos?.compras?.disponivel === false ? undefined : blocos?.compras?.pendencias],
  ].forEach(([area, lista]) =>
    ((lista as string[] | undefined) ?? []).forEach((p, i) =>
      decisoes.push({
        chave: `${area}-${i}`,
        titulo: `${area}: pendência`,
        texto: textoSeguro(p, 'Há uma pendência neste bloco.'),
        destaque: false,
      }),
    ),
  )
  const indisponiveis = [
    ['Produção', blocos?.producao],
    ['Compras', blocos?.compras],
  ]
    .filter(([, b]) => b && (b as { disponivel?: boolean }).disponivel === false)
    .map(([n]) => n as string)

  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="font-cozinha text-4xl font-bold mb-1">Hoje na fábrica</h1>
      <p className="text-sm text-muted-foreground mb-3" data-subtitulo>
        O que foi produzido hoje e o que precisa de decisão. Estoque, compras e pedidos ficam em
        "Ver detalhes".
      </p>
      <ComoFunciona>
        <p>
          Linhas e totais usam sempre a mesma leitura do Omie. O saldo nunca soma unidades
          diferentes. Onde não há informação, a tela diz que não há, em vez de mostrar zero.
        </p>
      </ComoFunciona>
      {resposta?.gerado_em && (
        <p className="text-xs text-muted-foreground mb-4">
          Gerado em {dataEHora(resposta.gerado_em)}
        </p>
      )}

      <div className="mx-auto mb-6 max-w-3xl space-y-3">
        {producao && opsHoje.length > 0 && (
          <>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-2xl bg-card p-3 shadow-elevation">
                <p className="font-cozinha text-4xl font-bold leading-none">{numero(programado)}</p>
                <p className="mt-1 text-xs text-muted-foreground">Programado</p>
              </div>
              <div className="rounded-2xl bg-card p-3 shadow-elevation">
                <p className="font-cozinha text-4xl font-bold leading-none text-success">
                  {numero(produzido)}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">Produzido</p>
              </div>
              <div className="rounded-2xl bg-card p-3 shadow-elevation">
                <p className="font-cozinha text-4xl font-bold leading-none text-destructive">
                  {numero(perdido)}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">Perdido</p>
              </div>
            </div>
            <div className="rounded-2xl bg-card p-4 shadow-elevation">
              <div className="flex justify-between text-sm font-semibold">
                <span>{Math.round(pct * 100)}% do programado</span>
                <span>faltam {numero(Math.max(programado - produzido, 0))}</span>
              </div>
              <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-muted">
                <div className="h-full rounded-full bg-primary" style={{ width: `${pct * 100}%` }} />
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                {semApontamento} de {opsHoje.length}{' '}
                {opsHoje.length === 1 ? 'ordem' : 'ordens'} ainda sem apontamento hoje
              </p>
            </div>
          </>
        )}
        {producao && opsHoje.length === 0 && (
          <p className="rounded-2xl bg-card p-4 text-sm text-muted-foreground shadow-subtle">
            Não há ordens programadas para hoje.
          </p>
        )}
        <h2 className="font-cozinha text-lg font-bold uppercase tracking-wide text-muted-foreground">
          Precisa de decisão
        </h2>
        {decisoes.length === 0 && (
          <p className="rounded-2xl bg-card p-4 text-sm text-muted-foreground shadow-subtle">
            Nada precisa de decisão agora.
          </p>
        )}
        {decisoes.map((d) => (
          <div
            key={d.chave}
            className="flex items-center gap-3 rounded-2xl bg-card p-3 shadow-subtle"
          >
            <span
              className={`h-10 w-2.5 shrink-0 rounded-full ${d.destaque ? 'bg-primary' : 'bg-warning'}`}
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1">
              <p className="font-semibold leading-tight">{d.titulo}</p>
              <p className="break-words text-sm text-muted-foreground">{d.texto}</p>
            </div>
            {d.para && (
              <Button asChild variant="outline" size="sm" className="h-10 shrink-0">
                <Link to={d.para}>Ver</Link>
              </Button>
            )}
          </div>
        ))}
      </div>

      <details
        className="mb-4 rounded-2xl border bg-card p-3"
        open={detalhes || !!erro || (!!resposta && !resposta.disponivel)}
        onToggle={(e) => setDetalhes((e.currentTarget as HTMLDetailsElement).open)}
      >
        <summary className="cursor-pointer text-base font-semibold">
          Ver detalhes: estoque, compras e pedidos
        </summary>
        <div className="mt-3">
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-base">Filtros</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            <Input
              className="max-w-[220px]"
              placeholder="Item (código/descrição/№)"
              value={item}
              onChange={(e) => setItem(e.target.value)}
            />
            <Input
              className="max-w-[160px]"
              placeholder="Status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            />
            <Input
              className="max-w-[140px]"
              placeholder="Local (estoque)"
              value={local}
              onChange={(e) => setLocal(e.target.value)}
            />
            <Button
              onClick={() =>
                setFiltrosAplicados({
                  item: item.trim(),
                  status: status.trim(),
                  local: local.trim(),
                })
              }
            >
              Aplicar
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setItem('')
                setStatus('')
                setLocal('')
                setFiltrosAplicados({})
              }}
            >
              Limpar
            </Button>
          </div>
        </CardContent>
      </Card>

      {erro && (
        <Aviso nivel="bloqueio" topo>
          {erro}
        </Aviso>
      )}

      {carregando && <Skeleton className="h-24 w-full" aria-label="Carregando" />}

      {!carregando && resposta && !resposta.disponivel && (
        <Aviso nivel="atencao">
          Painel indisponível — {textoSeguro(resposta.motivo, 'sem dados autorizados')}
        </Aviso>
      )}

      {!carregando && resposta?.disponivel && blocos && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 [&>*]:min-w-0">
          {/* ESTOQUE */}
          {estoque && !estoque.autorizado && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Estoque</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Sem permissão para esta área.</p>
              </CardContent>
            </Card>
          )}
          {estoque && estoque.autorizado && !estoque.disponivel && (
            <BlocoIndisponivel titulo="Estoque" bloco={estoque} />
          )}
          {estoque && estoque.autorizado && estoque.disponivel && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Estoque — {estoque.total} linha(s)</CardTitle>
                <MetaFonte meta={estoque} />
              </CardHeader>
              <CardContent>
                {estoque.resumo_por_unidade &&
                  Object.keys(estoque.resumo_por_unidade).length > 0 && (
                    <p className="text-sm mb-2">
                      Linhas de estoque por unidade (não é quantidade; nunca soma unidades
                      distintas):{' '}
                      {Object.entries(estoque.resumo_por_unidade)
                        .map(([u, n]) => `${n} linha(s) em ${u}`)
                        .join(' · ')}
                    </p>
                  )}
                <Table className="w-full text-sm">
                  <TableHeader>
                    <TableRow className="text-left text-muted-foreground">
                      <TableHead className="pb-2">Código</TableHead>
                      <TableHead className="pb-2">Descrição</TableHead>
                      <TableHead className="pb-2">Local</TableHead>
                      <TableHead className="pb-2 text-right">Saldo</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {(estoque.itens || []).map((l) => (
                      <TableRow key={`${l.produto_id}-${l.local_id}-${l.unidade}`}>
                        <TableCell className="py-1 font-mono text-xs">{l.codigo}</TableCell>
                        <TableCell>{l.descricao}</TableCell>
                        <TableCell className="font-mono text-xs">{l.local_id}</TableCell>
                        <TableCell className="text-right">
                          {l.saldo === null || l.saldo === undefined ? (
                            <span className="text-warning">{semInformacao('saldo')}</span>
                          ) : (
                            `${l.saldo} ${l.unidade}`
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                <Pendencias lista={estoque.pendencias} />
                {estoque.nota && (
                  <p className="text-xs text-muted-foreground mt-2">
                    {textoSeguro(estoque.nota, '')}
                  </p>
                )}
              </CardContent>
            </Card>
          )}

          {/* PRODUÇÃO E COMPRAS: bloco vazio não aparece; uma linha diz o que ainda não está ligado */}
          {indisponiveis.length > 0 && (
            <p className="text-sm text-muted-foreground md:col-span-2">
              Ainda sem leitura: {indisponiveis.join(' e ')}.
            </p>
          )}

          {/* PEDIDOS */}
          {pedidos && !pedidos.autorizado && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Pedidos</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Sem permissão para esta área.</p>
              </CardContent>
            </Card>
          )}
          {pedidos && pedidos.autorizado && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  Pedidos — oficiais (Omie) e complementares (canal)
                </CardTitle>
              </CardHeader>
              <CardContent>
                {pedidos.oficiais && (
                  <div className="mb-3">
                    <p className="text-sm font-medium">
                      Oficiais (Omie):{' '}
                      {pedidos.oficiais.disponivel
                        ? `${pedidos.oficiais.total_por_id_unico} pedido(s), sem repetição`
                        : `indisponível — ${textoSeguro(pedidos.oficiais.motivo, 'sem informação')}`}
                    </p>
                    <MetaFonte meta={pedidos.oficiais} />
                    {pedidos.oficiais.disponivel && pedidos.oficiais.por_etapa && (
                      <p className="text-xs text-muted-foreground mt-1">
                        Por etapa (original):{' '}
                        {Object.entries(pedidos.oficiais.por_etapa)
                          .map(([k, v]) => `${String(k).replace(/_/g, ' ')}: ${v}`)
                          .join(' · ')}
                      </p>
                    )}
                    {pedidos.oficiais.nota && (
                      <p className="text-xs text-muted-foreground">
                        {textoSeguro(pedidos.oficiais.nota, '')}
                      </p>
                    )}
                  </div>
                )}
                {pedidos.complementares && (
                  <div>
                    <p className="text-sm font-medium">
                      Complementares (Nuvemshop):{' '}
                      {pedidos.complementares.disponivel
                        ? 'classificados pela ordem de prioridade combinada'
                        : `indisponível — ${textoSeguro(pedidos.complementares.motivo, 'sem informação')}`}
                    </p>
                    <MetaFonte meta={pedidos.complementares} />
                    {pedidos.complementares.disponivel && pedidos.complementares.contagem && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {Object.entries(pedidos.complementares.contagem).map(([k, v]) => (
                          <Badge key={k} variant="outline">
                            {String(k).replace(/_/g, ' ')}: {v}
                          </Badge>
                        ))}
                      </div>
                    )}
                    {pedidos.complementares.aviso && (
                      <p className="text-xs text-muted-foreground mt-1">
                        {textoSeguro(pedidos.complementares.aviso, '')}
                      </p>
                    )}
                  </div>
                )}
                <Pendencias lista={pedidos.pendencias} />
              </CardContent>
            </Card>
          )}
        </div>
      )}
        </div>
      </details>
    </div>
  )
}

export default Painel
