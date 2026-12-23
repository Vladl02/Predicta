import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { formatPoints } from '../../utils/format'

// Simple fixed-price preview. The real price formula lives in the Go backend (POST /api/questions/:id/trades).
export default function TradePanel({ market, position }) {
  const { user, updateUser } = useAuth()
  const [mode, setMode] = useState('buy')
  const [side, setSide] = useState('DA')
  const [qty, setQty] = useState(10)
  const [message, setMessage] = useState('')

  if (!user) {
    return (
      <section className="card stack">
        <h2>Tranzacționează</h2>
        <p className="muted">Autentifică-te ca să cumperi sau să vinzi acțiuni DA / NU.</p>
        <Link to="/autentificare" className="btn btn-dark btn-lg">Autentificare</Link>
      </section>
    )
  }
  if (market.status !== 'open') {
    return <section className="card"><p className="muted">Tranzacționarea este închisă pentru această întrebare.</p></section>
  }

  const price = side === 'DA' ? market.yes : 100 - market.yes
  const total = qty * price
  const owned = position?.side === side ? position.qty : 0
  const error =
    !Number.isInteger(qty) || qty < 1 ? 'Introdu un număr întreg de acțiuni (minim 1).'
    : mode === 'buy' && total > user.balance ? 'Nu ai suficiente puncte.'
    : mode === 'sell' && qty > owned ? `Deții doar ${owned} acțiuni ${side}.`
    : ''

  const submit = () => {
    if (error) return
    updateUser({ balance: user.balance + (mode === 'buy' ? -total : total) })
    setMessage(`${mode === 'buy' ? 'Ai cumpărat' : 'Ai vândut'} ${qty} × ${side} la ${price} pct.`)
  }

  return (
    <section className="card stack trade-panel">
      <div className="tabs">
        {[['buy', 'Cumpără'], ['sell', 'Vinde']].map(([value, label]) => (
          <button key={value} className={mode === value ? 'active' : ''} onClick={() => setMode(value)}>{label}</button>
        ))}
      </div>
      <div className="row">
        <button className={`btn btn-lg grow ${side === 'DA' ? 'btn-yes' : 'btn-yes-soft'}`} onClick={() => setSide('DA')}>DA {market.yes}</button>
        <button className={`btn btn-lg grow ${side === 'NU' ? 'btn-no' : 'btn-no-soft'}`} onClick={() => setSide('NU')}>NU {100 - market.yes}</button>
      </div>
      <label className={`field ${error ? 'has-error' : ''}`}>
        <span className="field-label">Număr de acțiuni</span>
        <input type="number" min="1" className="input input-lg" value={qty} onChange={(e) => setQty(Number(e.target.value))} />
        {error && <span className="field-error">{error}</span>}
      </label>
      <dl className="summary">
        <dt>Preț / acțiune</dt><dd>{price} pct</dd>
        <dt>{mode === 'buy' ? 'Cost total' : 'Primești'}</dt><dd>{formatPoints(total)}</dd>
        {mode === 'buy' && <><dt>Câștig dacă {side}</dt><dd className="text-yes">{formatPoints(qty * 100)}</dd></>}
        <dt>Sold disponibil</dt><dd>{formatPoints(user.balance)}</dd>
      </dl>
      <button className="btn btn-dark btn-lg" disabled={!!error} onClick={submit}>
        {mode === 'buy' ? 'Cumpără' : 'Vinde'} {qty} × {side}
      </button>
      {message && <p className="text-yes">{message}</p>}
      <p className="muted small">Fiecare acțiune câștigătoare valorează 100 pct la rezolvare.</p>
    </section>
  )
}
