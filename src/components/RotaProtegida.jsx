import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Carregando from './Carregando'

// Protege a navegação. A proteção real dos dados é feita pelo RLS no Supabase.
function RotaProtegida({ children, somenteAdmin = false }) {
  const { usuario, isAdmin, carregando } = useAuth()
  const location = useLocation()

  if (carregando) return <Carregando />
  if (!usuario) return <Navigate to="/login" replace state={{ de: location.pathname }} />
  if (somenteAdmin && !isAdmin) return <Navigate to="/" replace />

  return children
}

export default RotaProtegida
