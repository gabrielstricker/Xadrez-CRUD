import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api, ApiError } from '../api/api'
import { cadastroSchema, errosPorCampo } from '../schemas/auth.schema'
import Campo from '../components/Campo'

export default function Cadastro() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ usuario: '', email: '', senha: '', confirmarSenha: '' })
  const [erros, setErros] = useState<Record<string, string>>({})
  const [erroGeral, setErroGeral] = useState('')
  const [carregando, setCarregando] = useState(false)

  function alterar(campo: keyof typeof form, valor: string) {
    setForm({ ...form, [campo]: valor })
  }

  async function enviar(e: FormEvent) {
    e.preventDefault()
    setErroGeral('')

    // 1) validação no frontend com Zod
    const resultado = cadastroSchema.safeParse(form)
    if (!resultado.success) {
      setErros(errosPorCampo(resultado.error))
      return
    }
    setErros({})

    // 2) envia para o backend (que valida de novo e checa e-mail único)
    try {
      setCarregando(true)
      await api('/auth/cadastro', { method: 'POST', body: JSON.stringify(resultado.data) })
      navigate('/login', { state: { sucesso: 'Conta criada! Agora é só entrar.' } })
    } catch (err) {
      if (err instanceof ApiError && err.status === 409) {
        // e-mail ou usuário já existe
        const campo = err.message.includes('e-mail') ? 'email' : 'usuario'
        setErros({ [campo]: err.message })
      } else {
        setErroGeral((err as Error).message)
      }
    } finally {
      setCarregando(false)
    }
  }

  return (
    <div className="tela-auth">
      <div className="auth-painel">
        <div className="auth-marca">
          <span className="marca-peca grande">♞</span>
          <h1>Crie sua conta</h1>
          <p>Leva menos tempo que uma partida de bullet.</p>
        </div>

        <form className="auth-form" onSubmit={enviar} noValidate>
          <h2>Cadastro</h2>
          {erroGeral && <div className="alerta alerta-erro">{erroGeral}</div>}

          <Campo label="Usuário" name="usuario" value={form.usuario} erro={erros.usuario}
            onChange={(e) => alterar('usuario', e.target.value)} />
          <Campo label="E-mail" name="email" type="email" value={form.email} erro={erros.email}
            onChange={(e) => alterar('email', e.target.value)} />
          <Campo label="Senha" name="senha" type="password" value={form.senha} erro={erros.senha}
            onChange={(e) => alterar('senha', e.target.value)} />
          <Campo label="Confirmação de senha" name="confirmarSenha" type="password" value={form.confirmarSenha}
            erro={erros.confirmarSenha} onChange={(e) => alterar('confirmarSenha', e.target.value)} />

          <button className="btn btn-primario btn-bloco" disabled={carregando}>
            {carregando ? 'Criando...' : 'Criar conta'}
          </button>
          <p className="auth-troca">Já tem conta? <Link to="/login">Entrar</Link></p>
        </form>
      </div>
    </div>
  )
}
