import { Link, useParams } from 'react-router-dom'
import CommentSection from '../components/market/CommentSection'
import TradePanel from '../components/market/TradePanel'
import Pill from '../components/Pill'
import PriceChart from '../components/PriceChart'
import { useAuth } from '../context/AuthContext'
import { comments, getMarket, getPriceHistory, recentTrades, statusLabels } from '../data/markets'
import { positions } from '../data/portfolio'
import { formatDate, formatNumber, formatPoints, recentDateLabels } from '../utils/format'
import NotFoundPage from './NotFoundPage'

const statusTone = { open: 'green', closed: 'amber', resolved: 'blue', uncertain: 'gray' }

export default function MarketPage() {
  const { id } = useParams()
  const { user } = useAuth()
  const market = getMarket(id)
  if (!market) return <NotFoundPage />

  const position = user?.role === 'member' ? positions.find((p) => p.marketId === market.id) : null
  const positionValue = position && position.qty * (position.side === 'DA' ? market.yes : 100 - market.yes)

  return (
    <main className="container page with-sidebar market-page">
      <div className="sidebar-content stack-lg">
        <div className="stack-sm">
          <div className="muted small">
            <Link to="/piete">Piețe</Link> / <Link to={`/piete?categorie=${encodeURIComponent(market.category)}`}>{market.category}</Link>
          </div>
          <h1>{market.question}</h1>
          <div className="meta-row">
            <Pill tone={statusTone[market.status]}>{statusLabels[market.status]}{market.outcome && `: ${market.outcome}`}</Pill>
            <span>Creată {formatDate(market.createdAt)}</span>·
            <span>Se decide {formatDate(market.decidesAt)}</span>·
            <span>{formatNumber(market.volume)} pct volum</span>·
            <span>★ {market.rating} ({market.votes} voturi)</span>
          </div>
        </div>

        <section className="card stack">
          <div className="legend">
            <span className="legend-dot" /> DA <strong className="text-yes">{market.yes}%</strong>
            <small className={market.change >= 0 ? 'text-yes' : 'text-no'}>
              {market.change >= 0 ? '▲' : '▼'} {Math.abs(market.change)} în ultimele 30 de zile
            </small>
          </div>
          <PriceChart data={getPriceHistory(market)} labels={recentDateLabels(30, 5)} />
        </section>

        {market.rules && (
          <section className="stack-sm">
            <h2>Reguli de rezolvare</h2>
            <p className="muted">{market.rules}</p>
          </section>
        )}

        <CommentSection initialComments={market.id === 1 ? comments : []} />
      </div>

      <aside className="market-aside stack">
        <TradePanel market={market} position={position} />

        {position && (
          <section className="card stack-sm">
            <h2>Poziția ta</h2>
            <div className="row between">
              <span><strong className={position.side === 'DA' ? 'text-yes' : 'text-no'}>{position.qty} {position.side}</strong> · preț mediu {position.avgPrice} pct</span>
            </div>
            <div className="row between muted small">
              <span>Investit {formatPoints(position.qty * position.avgPrice)}</span>
              <span>Valoare acum {formatPoints(positionValue)}</span>
            </div>
          </section>
        )}

        <section className="card stack-sm">
          <h2>Tranzacții recente</h2>
          {recentTrades.map((t, i) => (
            <div key={i} className="row between small list-row">
              <span>
                <strong>{t.user}</strong> {t.action}{' '}
                <Pill tone={t.side === 'DA' ? 'green' : 'red'}>{t.qty} {t.side}</Pill> la {t.price}
              </span>
              <span className="muted">{t.when}</span>
            </div>
          ))}
        </section>
      </aside>
    </main>
  )
}
