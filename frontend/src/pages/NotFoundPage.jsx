import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <main className="container page narrow stack">
      <h1>Pagina nu există</h1>
      <p className="muted">Linkul este greșit sau resursa a fost ștearsă.</p>
      <Link to="/" className="btn btn-dark">Înapoi acasă</Link>
    </main>
  )
}
