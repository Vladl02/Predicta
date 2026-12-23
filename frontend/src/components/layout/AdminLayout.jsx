import { NavLink, Outlet } from 'react-router-dom'

const links = [
  { to: '/admin', label: 'Panou', end: true },
  { to: '/admin/intrebari/noua', label: 'Întrebare nouă' },
  { to: '/admin/utilizatori', label: 'Utilizatori' },
]

export default function AdminLayout() {
  return (
    <div className="container page with-sidebar">
      <aside className="sidebar">
        <span className="eyebrow">Administrare</span>
        {links.map((l) => (
          <NavLink key={l.to} to={l.to} end={l.end} className="sidebar-link">
            {l.label}
          </NavLink>
        ))}
      </aside>
      <main className="sidebar-content">
        <Outlet />
      </main>
    </div>
  )
}
