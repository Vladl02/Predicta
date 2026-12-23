import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { formatPoints } from '../../utils/format'
import Avatar from '../Avatar'
import Logo from '../Logo'

export default function Header() {
  const { user, isAdmin, logout } = useAuth()
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const search = (e) => {
    e.preventDefault()
    navigate(`/piete?q=${encodeURIComponent(query.trim())}`)
  }

  return (
    <header className="header">
      <div className="container header-inner">
        <Logo />
        <nav className="header-nav">
          <NavLink to="/piete">Piețe</NavLink>
          <NavLink to="/clasament">Clasament</NavLink>
          {user && <NavLink to="/propune">Propune o întrebare</NavLink>}
        </nav>
        <form className="search" onSubmit={search} role="search">
          <input
            type="search"
            placeholder="Caută o întrebare…"
            aria-label="Caută o întrebare"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </form>
        {user ? (
          <div className="header-user">
            {isAdmin && <Link to="/admin" className="btn btn-amber btn-sm">Admin</Link>}
            <span className="balance">{formatPoints(user.balance ?? user.points)}</span>
            <Link to={`/profil/${user.username}`} aria-label="Profilul meu">
              <Avatar name={user.name} size={40} dark />
            </Link>
            <button className="btn btn-ghost btn-sm" onClick={logout}>Ieșire</button>
          </div>
        ) : (
          <div className="header-user">
            <Link to="/autentificare" className="btn btn-link">Autentificare</Link>
            <Link to="/inregistrare" className="btn btn-dark">Creează cont</Link>
          </div>
        )}
      </div>
    </header>
  )
}
