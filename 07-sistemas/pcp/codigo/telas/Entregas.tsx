import { useEffect, useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import ComoFunciona from '@/components/ComoFunciona'
import UsoDaTela from '@/components/UsoDaTela'
import { mensagemDeErro } from '@/lib/pcp/textos'
import { obterEntregas, type EntregaCompra, type RespostaEntregas } from '@/services/pcp-compras'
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
import { data as formatarData, dataEHora, numero, quantidade } from '@/lib/pcp/formato'
import Paginacao, { fatiar } from '@/components/Paginacao'

const data = (iso: string | null) => (iso ? formatarData(iso) : 'sem previsão')

const Entregas = () => {
  const [dados, setDados] = useState<RespostaEntregas | null>(null)
  const [erro, setErro] = useState<string | null>(null)
  const [pagina, setPagina] = useState(1)

  useEffect(() => {
    obterEntregas()
      .then(setDados)
      .catch((e: any) =>
        setErro(
          e?.status === 403
            ? mensagemDeErro(e)
            : 'Não foi possível carregar as entregas agora. Tente de novo em instantes.',
        ),
      )
  }, [])

  // Em aberto primeiro (sort estável: dentro de cada grupo vale a ordem por previsão do servidor).
  const emAberto = (x: EntregaCompra) => !x.cancelado && x.restante > 0
  const ordenadas = [...(dados?.entregas ?? [])].sort(
    (a, b) => Number(emAberto(b)) - Number(emAberto(a)),
  )
  const totalAberto = ordenadas.filter(emAberto).length

  const porFornecedor = fatiar(ordenadas, pagina).reduce<Record<string, EntregaCompra[]>>(
    (acc, x) => {
      const k = x.fornecedor ?? 'não informado'
      ;(acc[k] = acc[k] ?? []).push(x)
      return acc
    },
    {},
  )

  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="font-cozinha text-4xl font-bold mb-1">Entregas de compra</h1>
      <p className="text-sm text-muted-foreground mb-3" data-subtitulo>
        Pedidos de compra do Omie, com o que está em aberto primeiro. É só leitura.
      </p>
      <UsoDaTela
        serve="Ver o que está para chegar dos fornecedores e o que atrasou."
        pronto="Sim, para consultar. Os pedidos entram quando você clica em ler."
      />
      <ComoFunciona>
        <p>
          Cada linha mostra pedido, item, data prevista, quantidade pedida, recebida, restante e
          dias de atraso. Nada é alterado no Omie por esta tela.
        </p>
      </ComoFunciona>
      {erro && (
        <Aviso nivel="bloqueio" topo>
          {erro}
        </Aviso>
      )}
      {!erro && !dados && <Skeleton className="h-24 w-full" aria-label="Carregando" />}
      {dados && (
        <p className="mb-4 text-xs text-muted-foreground">
          {dados.ultima_leitura
            ? `Última leitura do Omie: ${dataEHora(dados.ultima_leitura)}.`
            : 'Os pedidos de compra ainda não foram lidos do Omie; a lista aparece quando a leitura estiver liberada.'}
        </p>
      )}
      {dados && dados.entregas.length === 0 && (
        <Card>
          <CardContent className="py-6 text-sm">Nenhuma entrega para mostrar.</CardContent>
        </Card>
      )}
      {dados && dados.entregas.length > 0 && (
        <p className="mb-2 text-sm font-medium">
          Em aberto: {totalAberto} linha{totalAberto === 1 ? '' : 's'}.
        </p>
      )}
      <Paginacao total={ordenadas.length} pagina={pagina} onPagina={setPagina} />
      {Object.entries(porFornecedor).map(([fornecedor, lista]) => {
        const r = dados?.resumo.find((x) => x.fornecedor === fornecedor)
        return (
          <section key={fornecedor} className="mb-6">
            <h2 className="font-cozinha text-xl font-bold uppercase tracking-wide text-muted-foreground mb-2">
              {fornecedor}
              {r && (
                <span className="ml-2 text-sm font-normal text-muted-foreground">
                  {r.em_aberto} em aberto, {r.atrasadas} atrasada{r.atrasadas === 1 ? '' : 's'}
                </span>
              )}
            </h2>
            <div className="space-y-3 md:hidden">
              {lista.map((x) => {
                const pct =
                  x.quantidade_pedida > 0
                    ? Math.min(x.quantidade_recebida / x.quantidade_pedida, 1)
                    : 0
                return (
                  <div
                    key={x.pedido_id + x.linha_id}
                    className="rounded-2xl bg-card p-4 shadow-elevation"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="break-words font-cozinha text-2xl font-bold leading-tight">
                          Item {x.produto_id}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Pedido {x.numero ?? x.pedido_id} · previsto {data(x.data_prevista)}
                        </p>
                      </div>
                      <div className="flex shrink-0 flex-col items-end gap-1">
                        {x.cancelado && <Badge variant="outline">cancelado</Badge>}
                        {x.atrasado && (
                          <Badge className="bg-destructive/10 text-destructive border-destructive/30">
                            {x.dias_atraso} dia{x.dias_atraso === 1 ? '' : 's'} de atraso
                          </Badge>
                        )}
                        {x.emergencial && <Badge variant="outline">emergencial</Badge>}
                        {!x.cancelado && x.restante === 0 && (
                          <Badge variant="outline">recebido</Badge>
                        )}
                      </div>
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-2">
                      <div>
                        <p className="font-cozinha text-2xl font-bold leading-none">
                          {quantidade(x.quantidade_pedida, x.unidade)}
                        </p>
                        <p className="text-xs text-muted-foreground">pedida</p>
                      </div>
                      <div>
                        <p className="font-cozinha text-2xl font-bold leading-none">
                          {numero(x.quantidade_recebida)}
                        </p>
                        <p className="text-xs text-muted-foreground">recebida</p>
                      </div>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{ width: `${pct * 100}%` }}
                      />
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Restante: {numero(x.restante)}
                    </p>
                  </div>
                )
              })}
            </div>
            <div className="hidden overflow-x-auto md:block">
              <Table className="w-full text-sm text-left">
                <TableHeader>
                  <TableRow className="border-b text-xs text-muted-foreground">
                    <TableHead className="py-2 pr-3">Pedido</TableHead>
                    <TableHead className="py-2 pr-3">Item</TableHead>
                    <TableHead className="py-2 pr-3">Previsto</TableHead>
                    <TableHead className="py-2 pr-3">Pedida</TableHead>
                    <TableHead className="py-2 pr-3">Recebida</TableHead>
                    <TableHead className="py-2 pr-3">Restante</TableHead>
                    <TableHead className="py-2">Situação</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {lista.map((x) => (
                    <TableRow key={x.pedido_id + x.linha_id} className="border-b align-top">
                      <TableCell className="py-2 pr-3 font-mono">
                        {x.numero ?? x.pedido_id}
                      </TableCell>
                      <TableCell className="py-2 pr-3 font-mono">{x.produto_id}</TableCell>
                      <TableCell className="py-2 pr-3">{data(x.data_prevista)}</TableCell>
                      <TableCell className="py-2 pr-3">
                        {quantidade(x.quantidade_pedida, x.unidade)}
                      </TableCell>
                      <TableCell className="py-2 pr-3">{numero(x.quantidade_recebida)}</TableCell>
                      <TableCell className="py-2 pr-3">{numero(x.restante)}</TableCell>
                      <TableCell className="py-2 space-x-1 whitespace-nowrap">
                        {x.cancelado && <Badge variant="outline">cancelado</Badge>}
                        {x.atrasado && (
                          <Badge className="bg-destructive/10 text-destructive border-destructive/30">
                            {x.dias_atraso} dia{x.dias_atraso === 1 ? '' : 's'} de atraso
                          </Badge>
                        )}
                        {x.emergencial && <Badge variant="outline">emergencial</Badge>}
                        {!x.cancelado && x.restante === 0 && (
                          <Badge variant="outline">recebido</Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </section>
        )
      })}
    </div>
  )
}

export default Entregas
