import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// Route guard. Without `role` it only requires a logged-in user.
// UI-only protection: the Go API must check the session and the role as well.
export default function RequireRole({ role }) {
  const { user, loading } = useAuth()
  const location = useLocation()

  // Until GET /api/me answers we don't know who this is, so don't redirect yet.
  if (loading) return null
  if (!user) return <Navigate to="/autentificare" replace state={{ from: location.pathname }} />
  if (role && user.role !== role) {
    return (
      <main className="container page narrow">
        <h1>Acces interzis</h1>
        <p className="muted">Nu ai drepturi pentru această pagină.</p>
      </main>
    )
  }
  return <Outlet />
}
