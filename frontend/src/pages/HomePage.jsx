import { Link, useSearchParams } from 'react-router-dom'
import MarketCard from '../components/MarketCard'
import PriceChart from '../components/PriceChart'
import { categories, getPriceHistory, markets } from '../data/markets'
import { formatDate, formatNumber, recentDateLabels } from '../utils/format'

const openMarkets = markets.filter((m) => m.status === 'open')
const trending = [...openMarkets].sort((a, b) => b.volume24h - a.volume24h).slice(0, 5)
const categoryStats = categories.map((name) => ({
  name,
  count: openMarkets.filter((m) => m.category === name).length,
}))

const steps = [
  ['Primești 1.000 de puncte', 'La înregistrare, contul tău pornește cu puncte virtuale. Fără bani reali.'],
  ['Cumperi DA sau NU', 'O acțiune costă între 1 și 99 de puncte. Prețul arată cât de probabil crede comunitatea că se întâmplă.'],
  ['Câștigi 100 pct / acțiune', 'Când evenimentul se decide, fiecare acțiune corectă valorează 100 de puncte. La „Incert” toți primesc punctele înapoi.'],
]

export default function HomePage() {
  const [params] = useSearchParams()
  const category = params.get('categorie')

  const visible = category ? openMarkets.filter((m) => m.category === category) : openMarkets
  const featured = visible[0]
  const popular = [...visible].sort((a, b) => b.volume - a.volume).slice(0, 6)

  return (
    <>
      <nav className="container category-tabs">
        <Link to="/" className={category ? '' : 'active'}>Toate</Link>
        {categoryStats.map((c) => (
          <Link key={c.name} to={`/?categorie=${encodeURIComponent(c.name)}`} className={c.name === category ? 'active' : ''}>
            {c.name} <small>{c.count}</small>
          </Link>
        ))}
      </nav>

      <main className="container page stack-xl">
        <section className="hero">
          {featured ? (
            <article className="card hero-card">
              <div className="meta-row">
                <span className="pill pill-green">{featured.category}</span>
                <span>Se decide pe {formatDate(featured.decidesAt)}</span>
                <span>·</span>
                <span>{formatNumber(featured.volume)} pct volum</span>
              </div>
              <Link to={`/piete/${featured.id}`} className="hero-title">{featured.question}</Link>
              <div className="legend">
                <span className="legend-dot" /> DA <strong className="text-yes">{featured.yes}%</strong>
                <small className={featured.change >= 0 ? 'text-yes' : 'text-no'}>
                  {featured.change >= 0 ? '▲' : '▼'} {Math.abs(featured.change)}
                </small>
              </div>
              <PriceChart data={getPriceHistory(featured)} labels={recentDateLabels()} height={240} />
              <div className="row">
                <Link to={`/piete/${featured.id}`} className="btn btn-yes btn-lg grow">Cumpără DA · {featured.yes} pct</Link>
                <Link to={`/piete/${featured.id}`} className="btn btn-no btn-lg grow">Cumpără NU · {100 - featured.yes} pct</Link>
              </div>
            </article>
          ) : (
            <p className="empty">Nicio întrebare activă în această categorie.</p>
          )}

          <aside className="card trending">
            <h2>Trending</h2>
            {trending.map((m, i) => (
              <Link key={m.id} to={`/piete/${m.id}`} className="trending-item">
                <span className="muted">{i + 1}</span>
                <span className="grow">{m.question}</span>
                <strong>{m.yes}%</strong>
              </Link>
            ))}
          </aside>
        </section>

        <section className="stack">
          <div className="section-head">
            <h2>Cele mai populare</h2>
            <Link to={category ? `/piete?categorie=${encodeURIComponent(category)}` : '/piete'} className="link">Vezi tot →</Link>
          </div>
          <div className="grid grid-cards">
            {popular.map((m) => <MarketCard key={m.id} market={m} />)}
          </div>
        </section>

        <section className="how">
          <h2>Cum funcționează</h2>
          <div className="grid grid-steps">
            {steps.map(([title, text], i) => (
              <div key={title} className="stack-sm">
                <span className="step-number">{i + 1}</span>
                <h3>{title}</h3>
                <p className="muted">{text}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  )
}
