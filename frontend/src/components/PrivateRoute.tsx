import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

// Se não há token, quem tentar "forçar" a URL é mandado para o login.
// Mesmo que alguém burle o frontend, o backend recusa sem JWT válido (401).
export default function PrivateRoute() {
  const { token } = useAuth()
  const location = useLocation()

  if (!token) {
    return <Navigate to="/login" replace state={{ de: location.pathname, aviso: 'Faça login para acessar esta página.' }} />
  }

  return <Outlet />
}
