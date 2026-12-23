import { useState } from 'react'
import { Link } from 'react-router-dom'
import Avatar from '../../components/Avatar'
import Pagination from '../../components/Pagination'
import Pill from '../../components/Pill'
import { users as initialUsers } from '../../data/users'
import { formatDate, formatNumber, paginate } from '../../utils/format'

const PAGE_SIZE = 8
const sorters = {
  newest: (a, b) => b.joinedAt.localeCompare(a.joinedAt),
  points: (a, b) => b.points - a.points,
  alpha: (a, b) => a.name.localeCompare(b.name, 'ro'),
}

// Later: GET /api/admin/users?q=&role=&status=&sort=&page=&limit=, PATCH /api/admin/users/:id, DELETE /api/admin/users/:id
export default function AdminUsersPage() {
  const [list, setList] = useState(initialUsers)
  const [filters, setFilters] = useState({ q: '', role: '', status: '', sort: 'newest' })
  const [page, setPage] = useState(1)

  const setFilter = (name, value) => {
    setFilters((f) => ({ ...f, [name]: value }))
    setPage(1)
  }
  const patch = (id, changes) => setList(list.map((u) => (u.id === id ? { ...u, ...changes } : u)))
  const remove = (u) => {
    if (window.confirm(`Ștergi definitiv contul ${u.username}?`)) setList(list.filter((x) => x.id !== u.id))
  }

  const q = filters.q.toLowerCase()
  const results = list
    .filter((u) => !q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q))
    .filter((u) => !filters.role || u.role === filters.role)
    .filter((u) => !filters.status || u.status === filters.status)
    .sort(sorters[filters.sort])

  return (
    <div className="stack">
      <div>
        <h1>Utilizatori</h1>
        <p className="muted">{list.length} conturi · schimbă rolul direct din tabel</p>
      </div>

      <section className="card stack">
        <div className="row wrap">
          <input className="input grow" type="search" placeholder="Caută după nume sau email…" aria-label="Caută utilizatori"
            value={filters.q} onChange={(e) => setFilter('q', e.target.value)} />
          <select className="input" aria-label="Rol" value={filters.role} onChange={(e) => setFilter('role', e.target.value)}>
            <option value="">Toate rolurile</option>
            <option value="member">Membru</option>
            <option value="admin">Administrator</option>
          </select>
          <select className="input" aria-label="Status" value={filters.status} onChange={(e) => setFilter('status', e.target.value)}>
            <option value="">Toate statusurile</option>
            <option value="active">Activ</option>
            <option value="suspended">Suspendat</option>
          </select>
          <select className="input" aria-label="Sortare" value={filters.sort} onChange={(e) => setFilter('sort', e.target.value)}>
            <option value="newest">Cei mai noi</option>
            <option value="points">Puncte ↓</option>
            <option value="alpha">Alfabetic</option>
          </select>
        </div>

        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Utilizator</th><th>Rol</th><th className="num">Puncte</th><th>Status</th><th>Profil</th><th>Înregistrat</th><th>Acțiuni</th></tr></thead>
            <tbody>
              {paginate(results, page, PAGE_SIZE).map((u) => (
                <tr key={u.id}>
                  <td>
                    <Link to={`/profil/${u.username}`} className="user-cell">
                      <Avatar name={u.name} />
                      <span><strong>{u.name}</strong><br /><small className="muted">{u.email}</small></span>
                    </Link>
                  </td>
                  <td>
                    <select className="input input-sm" aria-label="Rol" value={u.role} onChange={(e) => patch(u.id, { role: e.target.value })}>
                      <option value="member">Membru</option>
                      <option value="admin">Administrator</option>
                    </select>
                  </td>
                  <td className="num"><strong>{formatNumber(u.points)}</strong></td>
                  <td><Pill tone={u.status === 'active' ? 'green' : 'red'}>{u.status === 'active' ? 'Activ' : 'Suspendat'}</Pill></td>
                  <td><Pill tone={u.visibility === 'private' ? 'dark' : 'gray'}>{u.visibility === 'private' ? 'Privat' : 'Public'}</Pill></td>
                  <td className="muted nowrap">{formatDate(u.joinedAt)}</td>
                  <td>
                    <div className="row nowrap">
                      <button className="btn btn-ghost btn-sm" onClick={() => patch(u.id, { status: u.status === 'active' ? 'suspended' : 'active' })}>
                        {u.status === 'active' ? 'Suspendă' : 'Reactivează'}
                      </button>
                      <button className="btn btn-ghost btn-sm text-no" onClick={() => remove(u)}>Șterge</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Pagination page={page} pageSize={PAGE_SIZE} total={results.length} onChange={setPage} />
      </section>
    </div>
  )
}
