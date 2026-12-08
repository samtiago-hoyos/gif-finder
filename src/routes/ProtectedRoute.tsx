import { Navigate, Outlet } from 'react-router'
import { useAuth } from '../hooks/useAuth'

// Si hay sesión, renderiza la ruta hija (<Outlet />). Si no, vuelve al login.
export const ProtectedRoute = () => {
  const { isAuthenticated } = useAuth()

  return isAuthenticated ? <Outlet /> : <Navigate to="/" replace />
}
