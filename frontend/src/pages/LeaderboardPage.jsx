import { useState } from 'react'
import { Link } from 'react-router-dom'
import Avatar from '../components/Avatar'
import Pagination from '../components/Pagination'
import { useAuth } from '../context/AuthContext'
import { leaderboard } from '../data/users'
import { formatNumber, paginate } from '../utils/format'

// Later: GET /api/leaderboard?page=&limit=
export default function LeaderboardPage() {
  const { user } = useAuth()
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const myRank = user ? leaderboard.findIndex((u) => u.id === user.id) + 1 : 0

  return (
    <main className="container page narrow-lg stack">
      <div>
        <h1>Clasament</h1>
        <p className="muted">{leaderboard.length} jucători · total puncte = sold + valoarea pozițiilor deschise</p>
      </div>

      {myRank > 0 && (
        <div className="my-rank">
          <strong className="text-yes">#{myRank}</strong>
          <Avatar name={user.name} dark />
          <span className="grow"><strong>Tu</strong> · @{user.username}</span>
          <strong>{formatNumber(user.points)} pct</strong>
        </div>
      )}

      <div className="card table-wrap flush">
        <table className="table">
          <thead>
            <tr><th>Loc</th><th>Jucător</th><th className="num">Predicții corecte</th><th className="num">Profit</th><th className="num">Total puncte</th></tr>
          </thead>
          <tbody>
            {paginate(leaderboard, page, pageSize).map((u, i) => {
              const rank = (page - 1) * pageSize + i + 1
              return (
                <tr key={u.id}>
                  <td><span className={`rank rank-${rank}`}>{rank}</span></td>
                  <td>
                    <Link to={`/profil/${u.username}`} className="user-cell">
                      <Avatar name={u.name} />
                      <span><strong>{u.name}</strong><br /><small className="muted">@{u.username}</small></span>
                    </Link>
                  </td>
                  <td className="num">{Math.round((u.correct / u.total) * 100)}% ({u.correct}/{u.total})</td>
                  <td className="num text-yes">+{formatNumber(u.profit)}</td>
                  <td className="num"><strong>{formatNumber(u.points)}</strong></td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <div className="row between">
        <label className="inline-field">
          Pe pagină
          <select className="input" value={pageSize} onChange={(e) => { setPageSize(Number(e.target.value)); setPage(1) }}>
            {[10, 25, 50].map((n) => <option key={n}>{n}</option>)}
          </select>
        </label>
      </div>
      <Pagination page={page} pageSize={pageSize} total={leaderboard.length} onChange={setPage} />
    </main>
  )
}
