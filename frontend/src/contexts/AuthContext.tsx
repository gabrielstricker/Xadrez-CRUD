import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { api } from '../api/api'
import type { UsuarioLogado } from '../types'

interface AuthContextType {
  usuario: UsuarioLogado | null
  token: string | null
  login: (usuario: string, senha: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  // Começa com o que estiver salvo, para não perder o login ao dar F5
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('token'))
  const [usuario, setUsuario] = useState<UsuarioLogado | null>(() => {
    const salvo = localStorage.getItem('usuario')
    return salvo ? JSON.parse(salvo) : null
  })

  async function login(nomeUsuario: string, senha: string) {
    const resposta = await api<{ token: string; usuario: UsuarioLogado }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ usuario: nomeUsuario, senha }),
    })
    localStorage.setItem('token', resposta.token)
    localStorage.setItem('usuario', JSON.stringify(resposta.usuario))
    setToken(resposta.token)
    setUsuario(resposta.usuario)
  }

  function logout() {
    localStorage.removeItem('token')
    localStorage.removeItem('usuario')
    setToken(null)
    setUsuario(null)
  }

  // Se o backend responder 401 (token expirou), desloga automaticamente
  useEffect(() => {
    window.addEventListener('sessao-expirada', logout)
    return () => window.removeEventListener('sessao-expirada', logout)
  }, [])

  return (
    <AuthContext.Provider value={{ usuario, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const contexto = useContext(AuthContext)
  if (!contexto) throw new Error('useAuth precisa estar dentro de <AuthProvider>')
  return contexto
}
