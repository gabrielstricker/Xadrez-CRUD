export interface Jogador {
  id: number
  nome: string
  pais: string
  titulo: string
  rating: number
  imagem: string
  chessComUsername: string | null
  createdAt: string
}

export interface PerfilChessCom {
  username: string
  nome: string
  titulo: string | null
  pais: string | null
  avatar: string | null
  url: string
  seguidores: number
  ratings: { rapid: number | null; blitz: number | null; bullet: number | null; fide: number | null }
}

export interface UsuarioLogado {
  id: number
  usuario: string
  email: string
}
