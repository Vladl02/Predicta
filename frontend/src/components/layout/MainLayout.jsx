import { Link, Outlet } from 'react-router-dom'
import Header from './Header'

export default function MainLayout() {
  return (
    <>
      <Header />
      <Outlet />
      <footer className="footer">
        <div className="container footer-inner">
          <span>© 2026 Predicta · Doar puncte virtuale, fără bani reali</span>
          <span className="footer-links">
            <Link to="/piete">Piețe</Link>
            <Link to="/clasament">Clasament</Link>
            <Link to="/propune">Propune o întrebare</Link>
          </span>
        </div>
      </footer>
    </>
  )
}
