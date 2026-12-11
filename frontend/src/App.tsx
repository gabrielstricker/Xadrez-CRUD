import { Navigate, Route, Routes } from 'react-router-dom'
import PrivateRoute from './components/PrivateRoute'
import Layout from './components/Layout'
import Login from './pages/Login'
import Cadastro from './pages/Cadastro'
import Jogadores from './pages/Jogadores'
import JogadorDetalhe from './pages/JogadorDetalhe'
import JogadorForm from './pages/JogadorForm'
import ChessCom from './pages/ChessCom'

export default function App() {
  return (
    <Routes>
      {/* Rotas públicas */}
      <Route path="/login" element={<Login />} />
      <Route path="/cadastro" element={<Cadastro />} />

      {/* Rotas privadas: PrivateRoute redireciona para /login sem token */}
      <Route element={<PrivateRoute />}>
        <Route element={<Layout />}>
          <Route path="/" element={<Jogadores />} />
          <Route path="/jogadores/novo" element={<JogadorForm />} />
          <Route path="/jogadores/:id" element={<JogadorDetalhe />} />
          <Route path="/jogadores/:id/editar" element={<JogadorForm />} />
          <Route path="/chesscom" element={<ChessCom />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
