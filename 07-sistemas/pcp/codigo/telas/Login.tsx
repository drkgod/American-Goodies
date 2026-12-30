import { FormEvent, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/hooks/use-auth'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import Marca from '@/components/Marca'

const Login = () => {
  const { signIn } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setErro('')
    setEnviando(true)
    const { error } = await signIn(email, senha)
    setEnviando(false)
    if (error) {
      setErro('E-mail ou senha incorretos. Confira e tente de novo.')
      return
    }
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="flex flex-col items-center gap-2 bg-sidebar px-4 pb-12 pt-10">
        <Marca claro className="h-28 w-44" />
        <p className="text-center font-cozinha text-2xl font-semibold text-sidebar-foreground">
          PCP American Goodies
        </p>
      </div>
      <div className="mx-auto -mt-6 w-full max-w-md px-4 pb-8">
        <Card className="rounded-2xl shadow-elevation">
          <CardHeader>
            <CardTitle className="font-cozinha text-3xl">Entrar no sistema</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-4 text-sm text-muted-foreground" data-subtitulo>
              Use o seu e-mail e a senha que você recebeu.
            </p>
            <form onSubmit={handleSubmit} className="space-y-4" aria-label="Formulário de login">
              <div className="space-y-2">
                <Label htmlFor="email">E-mail</Label>
                <Input
                  id="email"
                  type="email"
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="senha">Senha</Label>
                <Input
                  id="senha"
                  type="password"
                  autoComplete="current-password"
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  required
                />
              </div>
              {erro && (
                <p className="text-sm text-destructive" role="alert">
                  {erro}
                </p>
              )}
              <Button
                type="submit"
                className="h-12 w-full rounded-2xl font-cozinha text-xl uppercase tracking-wide"
                disabled={enviando}
              >
                {enviando ? 'Entrando…' : 'Entrar'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default Login
