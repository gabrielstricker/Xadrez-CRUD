import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import Campo from '../components/Campo'

export default function Login() {
  const [form, setForm] = useState({ usuario: '', senha: '' })

  function enviar(e: FormEvent) {
    e.preventDefault()
    // TODO (Dia 2): validar com Zod e chamar o backend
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

          <Campo label="Usuário" name="usuario" value={form.usuario}
            onChange={(e) => setForm({ ...form, usuario: e.target.value })} autoComplete="username" />
          <Campo label="Senha" name="senha" type="password" value={form.senha}
            onChange={(e) => setForm({ ...form, senha: e.target.value })} autoComplete="current-password" />

          <button className="btn btn-primario btn-bloco">Entrar</button>
          <p className="auth-troca">Não tem conta? <Link to="/cadastro">Cadastre-se</Link></p>
        </form>
      </div>
    </div>
  )
}
