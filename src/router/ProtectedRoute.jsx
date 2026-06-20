import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

/**
 * ProtectedRoute
 * Wraps a route and enforces authentication + optional role check.
 *
 * Props:
 *   children  — the protected element to render
 *   role      — 'admin' | 'partner' | undefined (any authenticated user)
 *   redirect  — where to send unauthenticated users (default '/')
 */
export default function ProtectedRoute({ children, role, redirect = '/' }) {
  const { user } = useAuth()

  if (!user) return <Navigate to={redirect} replace />

  if (role && user.role !== role) {
    // Authenticated but wrong role → send to their own home
    const home = user.role === 'admin' ? '/admin' : '/dashboard'
    return <Navigate to={home} replace />
  }

  return children
}
