import type { PerfilChessCom } from '../types'

export default function PerfilChessComCard({ perfil }: { perfil: PerfilChessCom }) {
  const ratings = [
    { modo: 'Rapid', valor: perfil.ratings.rapid },
    { modo: 'Blitz', valor: perfil.ratings.blitz },
    { modo: 'Bullet', valor: perfil.ratings.bullet },
    { modo: 'FIDE', valor: perfil.ratings.fide },
  ]

  return (
    <div className="perfil">
      <img src={perfil.avatar ?? '/rei.svg'} alt={perfil.nome} />
      <div className="perfil-info">
        <h3>
          {perfil.titulo && <span className="selo">{perfil.titulo}</span>} {perfil.nome}
        </h3>
        <p className="subtitulo">
          @{perfil.username} · {perfil.pais ?? '—'} · {perfil.seguidores.toLocaleString('pt-BR')} seguidores
        </p>
        <div className="ratings">
          {ratings.map((r) => (
            <div key={r.modo} className="rating-box">
              <span>{r.modo}</span>
              <strong>{r.valor ?? '—'}</strong>
            </div>
          ))}
        </div>
        <a href={perfil.url} target="_blank" rel="noreferrer">Ver perfil no Chess.com ↗</a>
      </div>
    </div>
  )
}
