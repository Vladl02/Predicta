import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Avatar from '../components/Avatar'
import Pagination from '../components/Pagination'
import Pill from '../components/Pill'
import { useAuth } from '../context/AuthContext'
import { getMarket } from '../data/markets'
import { positions, resultLabels, transactions } from '../data/portfolio'
import { proposals, proposalStatusLabels } from '../data/proposals'
import { getUser, leaderboard } from '../data/users'
import { formatDate, formatNumber, formatPoints, paginate } from '../utils/format'
import NotFoundPage from './NotFoundPage'

const PAGE_SIZE = 8
const resultTone = { open: 'blue', won: 'green', lost: 'gray', refunded: 'amber' }
const proposalTone = { draft: 'gray', pending: 'amber', approved: 'green', rejected: 'red' }

// Later: GET /api/users/:username (+ /portfolio, /transactions, /proposals). The API decides what a private profile exposes.
export default function ProfilePage() {
  const { username } = useParams()
  const { user } = useAuth()
  const [tab, setTab] = useState('transactions')
  const [page, setPage] = useState(1)
  const [requested, setRequested] = useState(false)

  const profile = user?.username === username ? user : getUser(username)
  if (!profile) return <NotFoundPage />

  const isOwner = user?.username === profile.username
  const rank = leaderboard.findIndex((u) => u.id === profile.id) + 1
  const locked = profile.visibility === 'private' && !isOwner && user?.role !== 'admin'
  // Only the demo member has hardcoded portfolio data.
  const hasData = profile.username === 'andrei.p'
  const myProposals = proposals.filter((p) => p.author === profile.username)

  const stats = [
    ['Sold disponibil', formatPoints(profile.balance ?? profile.points)],
    ['Total puncte', formatPoints(profile.points)],
    ['Profit total', `+${formatNumber(profile.profit)} pct`],
    ['Loc în clasament', rank ? `#${rank} din ${leaderboard.length}` : '—'],
    ['Predicții corecte', profile.total ? `${Math.round((profile.correct / profile.total) * 100)}% (${profile.correct}/${profile.total})` : '—'],
  ]

  return (
    <main className="container page stack-lg">
      <section className="profile-head">
        <Avatar name={profile.name} size={96} dark />
        <div className="grow stack-xs">
          <div className="row">
            <h1>{profile.name}</h1>
            <Pill tone={profile.visibility === 'private' ? 'dark' : 'gray'}>
              Profil {profile.visibility === 'private' ? 'privat' : 'public'}
            </Pill>
          </div>
          <p className="muted">
            @{profile.username} · Membru din {formatDate(profile.joinedAt)}
            {profile.followers != null && <> · <strong>{profile.followers}</strong> urmăritori · <strong>{profile.following}</strong> urmăriți</>}
          </p>
          {profile.bio && !locked && <p>{profile.bio}</p>}
        </div>
        {isOwner && <Link to="/profil/editare" className="btn btn-ghost">Editează profilul</Link>}
      </section>

      {locked ? (
        <section className="card locked">
          <div className="grow">
            <strong>Acest profil este privat.</strong>
            <p className="muted">Trimite o cerere de urmărire ca să vezi portofoliul. Loc în clasament: #{rank}.</p>
          </div>
          {user && (
            <button className="btn btn-dark" disabled={requested} onClick={() => setRequested(true)}>
              {requested ? 'Cerere trimisă' : 'Cere să urmărești'}
            </button>
          )}
        </section>
      ) : (
        <>
          <section className="grid grid-stats">
            {stats.map(([label, value]) => (
              <div key={label} className="card stat">
                <span className="muted">{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </section>

          <section className="stack">
            <div className="tabs tabs-left">
              {[['positions', `Poziții active (${hasData ? positions.length : 0})`], ['transactions', 'Istoric tranzacții'], ['proposals', `Întrebări propuse (${myProposals.length})`]].map(([key, label]) => (
                <button key={key} className={tab === key ? 'active' : ''} onClick={() => { setTab(key); setPage(1) }}>{label}</button>
              ))}
            </div>

            {!hasData && tab !== 'proposals' && <p className="empty">Nicio tranzacție încă.</p>}

            {hasData && tab === 'positions' && (
              <div className="table-wrap">
                <table className="table">
                  <thead><tr><th>Întrebare</th><th>Acțiuni</th><th className="num">Preț mediu</th><th className="num">Preț acum</th><th className="num">Valoare</th></tr></thead>
                  <tbody>
                    {positions.map((p) => {
                      const m = getMarket(p.marketId)
                      const now = p.side === 'DA' ? m.yes : 100 - m.yes
                      return (
                        <tr key={p.marketId}>
                          <td><Link to={`/piete/${m.id}`}>{m.question}</Link></td>
                          <td><Pill tone={p.side === 'DA' ? 'green' : 'red'}>{p.qty} {p.side}</Pill></td>
                          <td className="num">{p.avgPrice}</td>
                          <td className="num">{now}</td>
                          <td className="num"><strong>{formatPoints(p.qty * now)}</strong></td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {hasData && tab === 'transactions' && (
              <>
                <div className="table-wrap">
                  <table className="table">
                    <thead><tr><th>Data</th><th>Întrebare</th><th>Tip</th><th>Acțiuni</th><th className="num">Preț</th><th className="num">Total</th><th>Status</th></tr></thead>
                    <tbody>
                      {paginate(transactions, page, PAGE_SIZE).map((t) => {
                        const m = getMarket(t.marketId)
                        return (
                          <tr key={t.id}>
                            <td className="muted nowrap">{formatDate(t.date)}</td>
                            <td><Link to={`/piete/${m.id}`}>{m.question}</Link></td>
                            <td className="nowrap">{t.type === 'buy' ? 'Cumpărare' : 'Vânzare'} <Pill tone={t.side === 'DA' ? 'green' : 'red'}>{t.side}</Pill></td>
                            <td>{t.qty}</td>
                            <td className="num">{t.price}</td>
                            <td className="num"><strong>{formatNumber(t.qty * t.price)}</strong></td>
                            <td><Pill tone={resultTone[t.result]}>{resultLabels[t.result]}</Pill></td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
                <Pagination page={page} pageSize={PAGE_SIZE} total={transactions.length} onChange={setPage} />
              </>
            )}

            {tab === 'proposals' && (
              myProposals.length === 0 ? <p className="empty">Nicio întrebare propusă.</p> : (
                <div className="stack-sm">
                  {myProposals.map((p) => (
                    <div key={p.id} className="card row between">
                      <span>{p.question}</span>
                      <Pill tone={proposalTone[p.status]}>{proposalStatusLabels[p.status]}</Pill>
                    </div>
                  ))}
                </div>
              )
            )}
          </section>
        </>
      )}
    </main>
  )
}
