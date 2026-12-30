// Duas linhas curtas no topo da tela: para que ela serve e se já dá para usar.
export default function UsoDaTela({ serve, pronto }: { serve: string; pronto: string }) {
  return (
    <div className="mb-4 space-y-1 rounded-2xl border bg-muted/40 p-4 text-sm">
      <p>
        <strong>Para que serve:</strong> {serve}
      </p>
      <p>
        <strong>Já dá para usar?</strong> {pronto}
      </p>
    </div>
  )
}
