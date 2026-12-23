import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import MarketCard from '../components/MarketCard'
import Pagination from '../components/Pagination'
import { categories, markets, statusLabels } from '../data/markets'
import { paginate } from '../utils/format'

const PAGE_SIZE = 9

// Later: send these as query params to GET /api/questions?category=&status=&minRating=&from=&to=&sort=&page=&limit=
const sorters = {
  popular: { label: 'Cele mai populare', fn: (a, b) => b.volume - a.volume },
  newest: { label: 'Cele mai noi', fn: (a, b) => b.createdAt.localeCompare(a.createdAt) },
  decidesAt: { label: 'Data deciziei (cea mai apropiată)', fn: (a, b) => a.decidesAt.localeCompare(b.decidesAt) },
  rating: { label: 'Rating', fn: (a, b) => b.rating - a.rating },
  yesDesc: { label: 'Probabilitate DA ↓', fn: (a, b) => b.yes - a.yes },
  yesAsc: { label: 'Probabilitate DA ↑', fn: (a, b) => a.yes - b.yes },
  alpha: { label: 'Alfabetic', fn: (a, b) => a.question.localeCompare(b.question, 'ro') },
}

export default function MarketsPage() {
  const [params] = useSearchParams()
  const initialCategory = params.get('categorie')
  const [filters, setFilters] = useState({
    categories: initialCategory ? [initialCategory] : [],
    status: 'open',
    minRating: 0,
    from: '',
    to: '',
    sort: 'popular',
  })
  const [page, setPage] = useState(1)
  const query = (params.get('q') ?? '').toLowerCase()

  const update = (changes) => {
    setFilters((f) => ({ ...f, ...changes }))
    setPage(1)
  }
  const toggleCategory = (c) =>
    update({ categories: filters.categories.includes(c) ? filters.categories.filter((x) => x !== c) : [...filters.categories, c] })

  const results = markets
    .filter((m) => !query || m.question.toLowerCase().includes(query))
    .filter((m) => filters.categories.length === 0 || filters.categories.includes(m.category))
    .filter((m) => !filters.status || m.status === filters.status)
    .filter((m) => m.rating >= filters.minRating)
    .filter((m) => !filters.from || m.decidesAt >= filters.from)
    .filter((m) => !filters.to || m.decidesAt <= filters.to)
    .sort(sorters[filters.sort].fn)

  return (
    <main className="container page stack">
      <div className="page-head">
        <div>
          <h1>Piețe</h1>
          <p className="muted">
            {results.length} întrebări{query && ` pentru „${params.get('q')}”`} · filtrează, sortează și tranzacționează
          </p>
        </div>
        <label className="inline-field">
          Sortează după
          <select className="input" value={filters.sort} onChange={(e) => update({ sort: e.target.value })}>
            {Object.entries(sorters).map(([key, s]) => <option key={key} value={key}>{s.label}</option>)}
          </select>
        </label>
      </div>

      <div className="with-sidebar">
        <aside className="sidebar filters">
          <fieldset>
            <legend className="eyebrow">Categorie</legend>
            {categories.map((c) => (
              <label key={c} className="check">
                <input type="checkbox" checked={filters.categories.includes(c)} onChange={() => toggleCategory(c)} />
                {c}
              </label>
            ))}
          </fieldset>

          <fieldset>
            <legend className="eyebrow">Status</legend>
            {[['', 'Toate'], ...Object.entries(statusLabels)].map(([value, label]) => (
              <label key={value} className="check">
                <input type="radio" name="status" checked={filters.status === value} onChange={() => update({ status: value })} />
                {label}
              </label>
            ))}
          </fieldset>

          <fieldset>
            <legend className="eyebrow">Rating minim</legend>
            <div className="segmented">
              {[[0, 'Toate'], [3, '3★+'], [4, '4★+']].map(([value, label]) => (
                <button key={value} className={filters.minRating === value ? 'active' : ''} onClick={() => update({ minRating: value })}>
                  {label}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="eyebrow">Data deciziei</legend>
            <label className="field">
              <span className="field-hint">De la</span>
              <input type="date" className="input" value={filters.from} onChange={(e) => update({ from: e.target.value })} />
            </label>
            <label className="field">
              <span className="field-hint">Până la</span>
              <input type="date" className="input" value={filters.to} onChange={(e) => update({ to: e.target.value })} />
            </label>
          </fieldset>
        </aside>

        <section className="sidebar-content stack">
          {results.length === 0 ? (
            <p className="empty">Nicio întrebare nu corespunde filtrelor.</p>
          ) : (
            <div className="grid grid-cards">
              {paginate(results, page, PAGE_SIZE).map((m) => <MarketCard key={m.id} market={m} showVotes />)}
            </div>
          )}
          <Pagination page={page} pageSize={PAGE_SIZE} total={results.length} onChange={setPage} />
        </section>
      </div>
    </main>
  )
}
