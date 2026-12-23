import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import Avatar from '../Avatar'
import Pill from '../Pill'

// Later: GET/POST /api/questions/:id/comments and PUT /api/questions/:id/rating
export default function CommentSection({ initialComments }) {
  const { user } = useAuth()
  const [comments, setComments] = useState(initialComments)
  const [text, setText] = useState('')
  const [rating, setRating] = useState(0)

  const publish = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    setComments([{ id: Date.now(), user: user.username, position: null, when: 'acum', text: text.trim() }, ...comments])
    setText('')
  }

  return (
    <section className="stack">
      <div className="section-head">
        <h2>Comentarii <span className="muted">({comments.length})</span></h2>
        {user && (
          <div className="rating" role="radiogroup" aria-label="Notează întrebarea">
            <span className="muted">Notează întrebarea</span>
            {[1, 2, 3, 4, 5].map((n) => (
              <button key={n} aria-label={`${n} stele`} className={n <= rating ? 'on' : ''} onClick={() => setRating(n)}>★</button>
            ))}
          </div>
        )}
      </div>

      {user ? (
        <form className="stack-sm" onSubmit={publish}>
          <textarea className="input" rows="3" placeholder="Ce crezi? Argumentează-ți predicția…" aria-label="Comentariu"
            value={text} onChange={(e) => setText(e.target.value)} maxLength={1000} />
          <div className="row end">
            <button className="btn btn-dark" disabled={!text.trim()}>Publică</button>
          </div>
        </form>
      ) : (
        <p className="muted"><Link to="/autentificare" className="link">Autentifică-te</Link> ca să comentezi și să notezi întrebarea.</p>
      )}

      {comments.map((c) => (
        <div key={c.id} className="comment">
          <Avatar name={c.user} />
          <div className="stack-xs">
            <div>
              <Link to={`/profil/${c.user}`}><strong>{c.user}</strong></Link>{' '}
              {c.position && <Pill tone={c.position === 'DA' ? 'green' : 'red'}>Deține {c.position}</Pill>}{' '}
              <span className="muted small">· {c.when}</span>
            </div>
            <p>{c.text}</p>
          </div>
        </div>
      ))}
    </section>
  )
}
