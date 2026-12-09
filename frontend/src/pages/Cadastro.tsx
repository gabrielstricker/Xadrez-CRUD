import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import Campo from '../components/Campo'

export default function Cadastro() {
  const [form, setForm] = useState({ usuario: '', email: '', senha: '', confirmarSenha: '' })

  function alterar(campo: keyof typeof form, valor: string) {
    setForm({ ...form, [campo]: valor })
  }

  function enviar(e: FormEvent) {
    e.preventDefault()
    // TODO (Dia 2): validar com Zod e enviar para POST /auth/cadastro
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

          <Campo label="Usuário" name="usuario" value={form.usuario}
            onChange={(e) => alterar('usuario', e.target.value)} />
          <Campo label="E-mail" name="email" type="email" value={form.email}
            onChange={(e) => alterar('email', e.target.value)} />
          <Campo label="Senha" name="senha" type="password" value={form.senha}
            onChange={(e) => alterar('senha', e.target.value)} />
          <Campo label="Confirmação de senha" name="confirmarSenha" type="password" value={form.confirmarSenha}
            onChange={(e) => alterar('confirmarSenha', e.target.value)} />

          <button className="btn btn-primario btn-bloco">Criar conta</button>
          <p className="auth-troca">Já tem conta? <Link to="/login">Entrar</Link></p>
        </form>
      </div>
    </div>
  )
}
