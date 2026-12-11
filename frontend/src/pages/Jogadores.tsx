import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api/api'
import type { Jogador } from '../types'
import JogadorCard from '../components/JogadorCard'

export default function Jogadores() {
  const [jogadores, setJogadores] = useState<Jogador[]>([])
  const [busca, setBusca] = useState('')
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  // READ: busca a lista no backend (refaz quando o texto de busca muda)
  useEffect(() => {
    const timer = setTimeout(async () => {
      try {
        setCarregando(true)
        const query = busca ? `?busca=${encodeURIComponent(busca)}` : ''
        setJogadores(await api<Jogador[]>(`/jogadores${query}`))
        setErro('')
      } catch (err) {
        setErro((err as Error).message)
      } finally {
        setCarregando(false)
      }
    }, 300) // espera o usuário parar de digitar
    return () => clearTimeout(timer)
  }, [busca])

  // DELETE
  async function remover(jogador: Jogador) {
    if (!confirm(`Remover ${jogador.nome}?`)) return
    try {
      await api(`/jogadores/${jogador.id}`, { method: 'DELETE' })
      setJogadores(jogadores.filter((j) => j.id !== jogador.id))
    } catch (err) {
      setErro((err as Error).message)
    }
  }

  return (
    <section>
      <div className="cabecalho-pagina">
        <div>
          <h1>Jogadores</h1>
          <p className="subtitulo">Ranking dos jogadores cadastrados, do maior para o menor rating.</p>
        </div>
        <Link to="/jogadores/novo" className="btn btn-primario">+ Novo jogador</Link>
      </div>

      <input
        className="busca"
        type="search"
        placeholder="Buscar por nome..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
      />

      {erro && <div className="alerta alerta-erro">{erro}</div>}

      {carregando ? (
        <p className="vazio">Carregando...</p>
      ) : jogadores.length === 0 ? (
        <div className="vazio">
          <span className="marca-peca grande">♙</span>
          <p>{busca ? 'Nenhum jogador encontrado.' : 'Nenhum jogador cadastrado ainda.'}</p>
        </div>
      ) : (
        <div className="grade">
          {jogadores.map((j, i) => (
            <JogadorCard key={j.id} jogador={j} posicao={i + 1} onRemover={remover} />
          ))}
        </div>
      )}
    </section>
  )
}
