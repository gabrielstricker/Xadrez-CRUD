import { useState, type FormEvent } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { loginSchema, errosPorCampo } from '../schemas/auth.schema'
import Campo from '../components/Campo'

export default function Login() {
  const { login, token } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const estado = location.state as { de?: string; aviso?: string; sucesso?: string } | null

  const [form, setForm] = useState({ usuario: '', senha: '' })
  const [erros, setErros] = useState<Record<string, string>>({})
  const [erroGeral, setErroGeral] = useState('')
  const [carregando, setCarregando] = useState(false)

  if (token) return <Navigate to="/" replace />

  async function enviar(e: FormEvent) {
    e.preventDefault()
    setErroGeral('')

    const resultado = loginSchema.safeParse(form)
    if (!resultado.success) {
      setErros(errosPorCampo(resultado.error))
      return
    }
    setErros({})

    try {
      setCarregando(true)
      await login(resultado.data.usuario, resultado.data.senha)
      navigate(estado?.de ?? '/', { replace: true })
    } catch (err) {
      setErroGeral((err as Error).message)
    } finally {
      setCarregando(false)
    }
  }

  return (
    <div className="tela-auth">
      <div className="auth-painel">
        <div className="auth-marca">
          <span className="marca-peca grande">♚</span>
          <h1>Xadrez CRUD</h1>
          <p>Cadastre, acompanhe e compare os melhores jogadores do mundo.</p>
        </div>

        <form className="auth-form" onSubmit={enviar} noValidate>
          <h2>Entrar</h2>
          {estado?.aviso && <div className="alerta alerta-aviso">{estado.aviso}</div>}
          {estado?.sucesso && <div className="alerta alerta-sucesso">{estado.sucesso}</div>}
          {erroGeral && <div className="alerta alerta-erro">{erroGeral}</div>}

          <Campo label="Usuário" name="usuario" value={form.usuario} erro={erros.usuario}
            onChange={(e) => setForm({ ...form, usuario: e.target.value })} autoComplete="username" />
          <Campo label="Senha" name="senha" type="password" value={form.senha} erro={erros.senha}
            onChange={(e) => setForm({ ...form, senha: e.target.value })} autoComplete="current-password" />

          <button className="btn btn-primario btn-bloco" disabled={carregando}>
            {carregando ? 'Entrando...' : 'Entrar'}
          </button>
          <p className="auth-troca">Não tem conta? <Link to="/cadastro">Cadastre-se</Link></p>
        </form>
      </div>
    </div>
  )
}
