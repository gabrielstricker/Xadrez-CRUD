import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function Layout() {
  const { usuario, logout } = useAuth()
  const navigate = useNavigate()

  function sair() {
    logout()
    navigate('/login')
  }

  return (
    <div className="app">
      <header className="topo">
        <NavLink to="/" className="marca">
          <span className="marca-peca">♚</span> Xadrez CRUD
        </NavLink>
        <nav className="menu">
          <NavLink to="/" end>Jogadores</NavLink>
          <NavLink to="/jogadores/novo">Novo jogador</NavLink>
          <NavLink to="/chesscom">Buscar no Chess.com</NavLink>
        </nav>
        <div className="usuario">
          <span>Olá, <strong>{usuario?.usuario}</strong></span>
          <button className="btn btn-fantasma" onClick={sair}>Sair</button>
        </div>
      </header>
      <main className="conteudo">
        <Outlet />
      </main>
    </div>
  )
}
