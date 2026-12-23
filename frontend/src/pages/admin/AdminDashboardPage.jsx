import { useState } from 'react'
import { Link } from 'react-router-dom'
import Pill from '../../components/Pill'
import { markets } from '../../data/markets'
import { proposals } from '../../data/proposals'
import { users } from '../../data/users'
import { formatDate, formatNumber, todayISO } from '../../utils/format'

const outcomes = [
  ['DA', 'Deținătorii DA primesc 100 pct / acțiune.'],
  ['NU', 'Deținătorii NU primesc 100 pct / acțiune.'],
  ['Incert', 'Fără câștigători. Toți primesc înapoi punctele investite.'],
]

// Later: GET /api/admin/questions?due=true, POST /api/admin/questions/:id/resolve,
//        GET /api/admin/proposals?status=pending, POST /api/admin/proposals/:id/(approve|reject)
export default function AdminDashboardPage() {
  const [due, setDue] = useState(() =>
    markets.filter((m) => (m.status === 'open' || m.status === 'closed') && m.decidesAt <= todayISO()),
  )
  const [pending, setPending] = useState(proposals.filter((p) => p.status === 'pending'))
  const [resolving, setResolving] = useState(null)
  const [outcome, setOutcome] = useState('')

  const openResolve = (market, value) => {
    setResolving(market)
    setOutcome(value)
  }
  const confirmResolve = () => {
    setDue(due.filter((m) => m.id !== resolving.id))
    setResolving(null)
  }
  const removeProposal = (id) => setPending(pending.filter((p) => p.id !== id))

  const stats = [
    ['Întrebări active', markets.filter((m) => m.status === 'open').length],
    ['De rezolvat', due.length],
    ['Propuneri noi', pending.length],
    ['Utilizatori', users.length],
  ]

  return (
    <div className="stack-lg">
      <div className="page-head">
        <div>
          <h1>Panou de administrare</h1>
          <p className="muted">{formatDate(todayISO())}</p>
        </div>
        <Link to="/admin/intrebari/noua" className="btn btn-dark">+ Întrebare nouă</Link>
      </div>

      <section className="grid grid-stats">
        {stats.map(([label, value]) => (
          <div key={label} className="card stat"><span className="muted">{label}</span><strong>{value}</strong></div>
        ))}
      </section>

      <section className="card stack">
        <div>
          <h2>De rezolvat</h2>
          <p className="muted">Întrebări a căror dată de decizie a trecut.</p>
        </div>
        {due.length === 0 ? <p className="empty">Nimic de rezolvat.</p> : (
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>Întrebare</th><th>Data deciziei</th><th className="num">Volum</th><th className="num">DA acum</th><th>Rezultat</th></tr></thead>
              <tbody>
                {due.map((m) => (
                  <tr key={m.id}>
                    <td><Link to={`/piete/${m.id}`}><strong>{m.question}</strong></Link></td>
                    <td className="nowrap">{formatDate(m.decidesAt)}</td>
                    <td className="num">{formatNumber(m.volume)}</td>
                    <td className="num">{m.yes}%</td>
                    <td>
                      <div className="row nowrap">
                        <button className="btn btn-yes btn-sm" onClick={() => openResolve(m, 'DA')}>DA</button>
                        <button className="btn btn-no btn-sm" onClick={() => openResolve(m, 'NU')}>NU</button>
                        <button className="btn btn-amber btn-sm" onClick={() => openResolve(m, 'Incert')}>Incert</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {resolving && (
        <div className="modal-backdrop" onClick={() => setResolving(null)}>
          <section className="card modal stack" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <div>
              <span className="eyebrow">Rezolvă întrebarea</span>
              <h2>{resolving.question}</h2>
            </div>
            <div className="grid grid-3">
              {outcomes.map(([value, text]) => (
                <label key={value} className={`option-card ${outcome === value ? 'active' : ''}`}>
                  <input type="radio" name="outcome" checked={outcome === value} onChange={() => setOutcome(value)} />
                  <span><strong>{value}</strong><br /><span className="muted small">{text}</span></span>
                </label>
              ))}
            </div>
            <p className="notice-warning small">Rezolvarea e definitivă și nu poate fi anulată.</p>
            <div className="row end">
              <button className="btn btn-ghost" onClick={() => setResolving(null)}>Anulează</button>
              <button className="btn btn-dark" onClick={confirmResolve}>Confirmă: {outcome}</button>
            </div>
          </section>
        </div>
      )}

      <section className="card stack">
        <h2>Propuneri în așteptare ({pending.length})</h2>
        {pending.length === 0 && <p className="empty">Nicio propunere nouă.</p>}
        {pending.map((p) => (
          <article key={p.id} className="card stack-sm">
            <div className="meta-row">
              <Pill>{p.category}</Pill>
              <span>propusă de <Link to={`/profil/${p.author}`}>@{p.author}</Link></span>·
              <span>se decide {formatDate(p.decidesAt)}</span>
            </div>
            <strong>{p.question}</strong>
            <p className="muted">{p.rules}</p>
            <div className="row">
              <button className="btn btn-dark btn-sm" onClick={() => removeProposal(p.id)}>Aprobă și publică</button>
              <button className="btn btn-ghost btn-sm" onClick={() => removeProposal(p.id)}>Respinge</button>
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}
