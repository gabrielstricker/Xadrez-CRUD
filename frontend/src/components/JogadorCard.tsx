import { Link } from 'react-router-dom'
import type { Jogador } from '../types'

interface Props {
  jogador: Jogador
  posicao: number
  onRemover: (jogador: Jogador) => void
}

export default function JogadorCard({ jogador, posicao, onRemover }: Props) {
  return (
    <article className="card">
      <span className="card-posicao">#{posicao}</span>
      <Link to={`/jogadores/${jogador.id}`} className="card-foto">
        <img
          src={jogador.imagem}
          alt={jogador.nome}
          onError={(e) => { e.currentTarget.src = '/rei.svg' }}
        />
      </Link>
      <div className="card-corpo">
        <span className="selo">{jogador.titulo}</span>
        <h3><Link to={`/jogadores/${jogador.id}`}>{jogador.nome}</Link></h3>
        <p className="card-pais">{jogador.pais}</p>
        <p className="card-rating"><strong>{jogador.rating}</strong> rating</p>
      </div>
      <div className="card-acoes">
        <Link to={`/jogadores/${jogador.id}/editar`} className="btn btn-secundario">Editar</Link>
        <button className="btn btn-perigo" onClick={() => onRemover(jogador)}>Remover</button>
      </div>
    </article>
  )
}
