// Cartão da ordem na tela de Apontamentos (cozinha, celular): produto em destaque, quanto falta para o
// programado e os três números do dia. Só mostra; quem grava é a tela (mesmos registros de sempre).
interface Props {
  opId: string
  data: string
  produto: string
  programado: number
  produzido: number
  perdido: number
}

const numero = (n: number) => n.toLocaleString('pt-BR', { maximumFractionDigits: 1 })

export default function CozinhaOrdem({ opId, data, produto, programado, produzido, perdido }: Props) {
  const falta = Math.max(programado - produzido, 0)
  const pct = programado > 0 ? Math.min(produzido / programado, 1) : 0
  const circ = 2 * Math.PI * 56
  const dia = data ? data.split('-').reverse().join('/') : ''
  return (
    <div className="space-y-3" data-cozinha-ordem>
      <section className="rounded-2xl bg-card p-5 shadow-elevation">
        <span className="inline-block rounded-full bg-muted px-3 py-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Ordem {opId}
          {dia ? ` · ${dia}` : ''}
        </span>
        <h2 className="mt-2 break-words font-cozinha text-3xl font-bold leading-tight text-foreground">
          {produto}
        </h2>
        <div className="mt-4 flex items-center gap-4">
          <div className="relative h-32 w-32 shrink-0">
            <svg viewBox="0 0 132 132" className="h-32 w-32 -rotate-90" aria-hidden="true">
              <circle cx="66" cy="66" r="56" fill="none" strokeWidth="13" className="stroke-muted" />
              <circle
                cx="66"
                cy="66"
                r="56"
                fill="none"
                strokeWidth="13"
                strokeLinecap="round"
                className="stroke-primary"
                strokeDasharray={circ}
                strokeDashoffset={circ * (1 - pct)}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="font-cozinha text-5xl font-bold leading-none text-foreground">
                {numero(falta)}
              </span>
              <span className="text-xs leading-tight text-muted-foreground">
                {falta === 0 ? 'meta batida' : 'faltam produzir'}
              </span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">
            <b className="font-cozinha text-2xl text-foreground">{Math.round(pct * 100)}%</b> da meta
            feita até agora.
          </p>
        </div>
      </section>
      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="rounded-xl bg-card p-2 shadow-subtle">
          <p className="font-cozinha text-3xl font-bold leading-none">{numero(programado)}</p>
          <p className="mt-1 text-xs text-muted-foreground">Programado</p>
        </div>
        <div className="rounded-xl bg-card p-2 shadow-subtle">
          <p className="font-cozinha text-3xl font-bold leading-none text-success">
            {numero(produzido)}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">Produzido</p>
        </div>
        <div className="rounded-xl bg-card p-2 shadow-subtle">
          <p className="font-cozinha text-3xl font-bold leading-none text-destructive">
            {numero(perdido)}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">Perdido</p>
        </div>
      </div>
    </div>
  )
}
