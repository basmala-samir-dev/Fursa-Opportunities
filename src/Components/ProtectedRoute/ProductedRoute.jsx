import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../AuthContext/AuthContext'

function ProtectedRoute() {
  const { user } = useAuth()

  return user ? <Outlet /> : <Navigate to="/login" />
}

export default ProtectedRoute