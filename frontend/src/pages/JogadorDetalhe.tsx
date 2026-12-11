import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { api } from '../api/api'
import type { Jogador, PerfilChessCom } from '../types'
import PerfilChessComCard from '../components/PerfilChessComCard'

export default function JogadorDetalhe() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [jogador, setJogador] = useState<Jogador | null>(null)
  const [perfil, setPerfil] = useState<PerfilChessCom | null>(null)
  const [erro, setErro] = useState('')
  const [erroPerfil, setErroPerfil] = useState('')

  useEffect(() => {
    api<Jogador>(`/jogadores/${id}`)
      .then((j) => {
        setJogador(j)
        // Se o jogador tem usuário do Chess.com, busca os dados ao vivo na API externa
        if (j.chessComUsername) {
          api<PerfilChessCom>(`/chesscom/${j.chessComUsername}`)
            .then(setPerfil)
            .catch((e) => setErroPerfil(e.message))
        }
      })
      .catch((e) => setErro(e.message))
  }, [id])

  async function remover() {
    if (!jogador || !confirm(`Remover ${jogador.nome}?`)) return
    await api(`/jogadores/${jogador.id}`, { method: 'DELETE' })
    navigate('/')
  }

  if (erro) return <div className="alerta alerta-erro">{erro} <Link to="/">Voltar</Link></div>
  if (!jogador) return <p className="vazio">Carregando...</p>

  return (
    <section className="detalhe">
      <Link to="/" className="voltar">← Voltar</Link>
      <div className="detalhe-topo">
        <img src={jogador.imagem} alt={jogador.nome} onError={(e) => { e.currentTarget.src = '/rei.svg' }} />
        <div>
          <span className="selo">{jogador.titulo}</span>
          <h1>{jogador.nome}</h1>
          <p className="subtitulo">{jogador.pais}</p>
          <p className="detalhe-rating">{jogador.rating}<small> rating</small></p>
          <div className="card-acoes">
            <Link to={`/jogadores/${jogador.id}/editar`} className="btn btn-secundario">Editar</Link>
            <button className="btn btn-perigo" onClick={remover}>Remover</button>
          </div>
        </div>
      </div>

      {jogador.chessComUsername && (
        <>
          <h2 className="secao">Ao vivo no Chess.com</h2>
          {erroPerfil && <div className="alerta alerta-aviso">{erroPerfil}</div>}
          {!perfil && !erroPerfil && <p className="vazio">Consultando o Chess.com...</p>}
          {perfil && <PerfilChessComCard perfil={perfil} />}
        </>
      )}
    </section>
  )
}
