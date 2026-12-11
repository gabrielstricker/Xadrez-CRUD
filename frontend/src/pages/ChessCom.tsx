import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../api/api'
import type { PerfilChessCom } from '../types'
import PerfilChessComCard from '../components/PerfilChessComCard'

const SUGESTOES = ['magnuscarlsen', 'hikaru', 'fabianocaruana', 'gothamchess']

export default function ChessCom() {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [perfil, setPerfil] = useState<PerfilChessCom | null>(null)
  const [erro, setErro] = useState('')
  const [carregando, setCarregando] = useState(false)

  async function buscar(nome: string) {
    if (!nome.trim()) {
      setErro('Digite um usuário')
      return
    }
    try {
      setCarregando(true)
      setErro('')
      setPerfil(null)
      setPerfil(await api<PerfilChessCom>(`/chesscom/${nome.trim()}`))
    } catch (err) {
      setErro((err as Error).message)
    } finally {
      setCarregando(false)
    }
  }

  function enviar(e: FormEvent) {
    e.preventDefault()
    buscar(username)
  }

  return (
    <section>
      <div className="cabecalho-pagina">
        <div>
          <h1>Buscar no Chess.com</h1>
          <p className="subtitulo">Dados ao vivo da API pública do Chess.com.</p>
        </div>
      </div>

      <form className="linha-busca" onSubmit={enviar}>
        <input className="busca" placeholder="Usuário do Chess.com" value={username}
          onChange={(e) => setUsername(e.target.value)} />
        <button className="btn btn-primario" disabled={carregando}>{carregando ? 'Buscando...' : 'Buscar'}</button>
      </form>
      <div className="sugestoes">
        Experimente:
        {SUGESTOES.map((s) => (
          <button key={s} className="chip" onClick={() => { setUsername(s); buscar(s) }}>{s}</button>
        ))}
      </div>

      {erro && <div className="alerta alerta-erro">{erro}</div>}
      {perfil && (
        <>
          <PerfilChessComCard perfil={perfil} />
          <button className="btn btn-primario" onClick={() => navigate('/jogadores/novo', { state: { chessCom: perfil.username } })}>
            Cadastrar este jogador
          </button>
        </>
      )}
    </section>
  )
}
