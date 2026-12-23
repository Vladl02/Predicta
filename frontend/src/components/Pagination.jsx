// Offset/limit pagination controls. Shows first, last and the pages around the current one.
export default function Pagination({ page, pageSize, total, onChange }) {
  const pages = Math.max(1, Math.ceil(total / pageSize))
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1
  const to = Math.min(page * pageSize, total)

  const visible = [...new Set([1, page - 1, page, page + 1, pages])]
    .filter((p) => p >= 1 && p <= pages)
    .sort((a, b) => a - b)

  return (
    <nav className="pagination" aria-label="Paginare">
      <span className="muted">
        {from}–{to} din {total}
      </span>
      <div className="pagination-pages">
        <button className="page-btn" disabled={page === 1} onClick={() => onChange(page - 1)}>
          ← Înapoi
        </button>
        {visible.map((p, i) => (
          <span key={p} className="pagination-pages">
            {i > 0 && p - visible[i - 1] > 1 && <span className="page-gap">…</span>}
            <button className={`page-btn ${p === page ? 'active' : ''}`} onClick={() => onChange(p)}>
              {p}
            </button>
          </span>
        ))}
        <button className="page-btn" disabled={page === pages} onClick={() => onChange(page + 1)}>
          Înainte →
        </button>
      </div>
    </nav>
  )
}
