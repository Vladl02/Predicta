import { Link } from 'react-router-dom'
import { formatDate, formatNumber } from '../utils/format'

export default function MarketCard({ market, showVotes = false }) {
  const { id, category, rating, votes, question, yes, volume, decidesAt } = market
  const to = id ? `/piete/${id}` : undefined

  return (
    <article className="card market-card">
      <div className="market-card-top">
        <span>{category}</span>
        <span>
          ★ {rating ?? '—'}
          {showVotes && ` (${votes})`}
        </span>
      </div>
      <div className="market-card-title">
        {to ? <Link to={to}>{question}</Link> : <span>{question}</span>}
        <div className="market-card-odds">
          <strong>{yes}%</strong>
          <small>șanse</small>
        </div>
      </div>
      <div className="odds-bar">
        <div style={{ width: `${yes}%` }} />
      </div>
      <div className="market-card-actions">
        <Link to={to ?? '#'} className="btn btn-yes-soft">DA {yes}</Link>
        <Link to={to ?? '#'} className="btn btn-no-soft">NU {100 - yes}</Link>
      </div>
      <div className="market-card-meta">
        <span>{formatNumber(volume)} pct volum</span>
        <span>Se decide {formatDate(decidesAt)}</span>
      </div>
    </article>
  )
}
