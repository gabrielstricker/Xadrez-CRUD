// Pequeno "cliente" HTTP: coloca o token em toda requisição
// e transforma respostas de erro em exceções com a mensagem do backend.
const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3001'

export class ApiError extends Error {
  status: number
  detalhes?: { campo: string; mensagem: string }[]

  constructor(mensagem: string, status: number, detalhes?: { campo: string; mensagem: string }[]) {
    super(mensagem)
    this.status = status
    this.detalhes = detalhes
  }
}

export async function api<T>(caminho: string, opcoes: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem('token')

  const resposta = await fetch(`${API_URL}${caminho}`, {
    ...opcoes,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...opcoes.headers,
    },
  })

  // Token expirado/inválido: avisa o AuthContext para deslogar
  if (resposta.status === 401 && token) {
    window.dispatchEvent(new Event('sessao-expirada'))
  }

  if (!resposta.ok) {
    const corpo = await resposta.json().catch(() => ({}))
    throw new ApiError(corpo.erro ?? 'Erro na requisição', resposta.status, corpo.detalhes)
  }

  if (resposta.status === 204) return undefined as T
  return resposta.json()
}
