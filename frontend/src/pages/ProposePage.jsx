import { useState } from 'react'
import FormField from '../components/FormField'
import Pill from '../components/Pill'
import { useAuth } from '../context/AuthContext'
import { categories } from '../data/markets'
import { proposals, proposalStatusLabels } from '../data/proposals'
import { useForm } from '../hooks/useForm'
import { validateProposal } from '../utils/validation'

const initial = { question: '', category: '', decidesAt: '', rules: '', source: '' }
const tone = { draft: 'gray', pending: 'amber', approved: 'green', rejected: 'red' }

export default function ProposePage() {
  const { user } = useAuth()
  const [mine, setMine] = useState(proposals.filter((p) => p.author === user.username))
  const { values, errors, handleChange, handleSubmit, reset } = useForm(initial, validateProposal)

  // Later: POST /api/proposals
  const onValid = (v) => {
    setMine([{ id: Date.now(), author: user.username, status: 'pending', ...v }, ...mine])
    reset()
  }

  return (
    <main className="container page stack">
      <div>
        <h1>Propune o întrebare</h1>
        <p className="muted">Ai o idee de eveniment viitor? Trimite-o administratorului.</p>
      </div>

      <div className="with-aside">
        <form className="card stack grow" onSubmit={handleSubmit(onValid)} noValidate>
          <FormField label="Întrebarea" error={errors.question} hint={`Răspuns DA/NU, terminată cu „?”. ${values.question.length} / 150`} required>
            <input className="input" name="question" value={values.question} onChange={handleChange} maxLength={150} />
          </FormField>
          <div className="grid grid-2">
            <FormField label="Categorie" error={errors.category} required>
              <select className="input" name="category" value={values.category} onChange={handleChange}>
                <option value="">Alege categoria…</option>
                {categories.map((c) => <option key={c}>{c}</option>)}
              </select>
            </FormField>
            <FormField label="Data estimată a deciziei" error={errors.decidesAt} required>
              <input className="input" type="date" name="decidesAt" value={values.decidesAt} onChange={handleChange} />
            </FormField>
          </div>
          <FormField label="Reguli de rezolvare" error={errors.rules} hint="Descrie exact când se consideră DA și când NU." required>
            <textarea className="input" rows="4" name="rules" value={values.rules} onChange={handleChange} />
          </FormField>
          <FormField label="Sursă de verificare" error={errors.source}>
            <input className="input" type="url" name="source" placeholder="https://…" value={values.source} onChange={handleChange} />
          </FormField>
          <div className="row end">
            <button className="btn btn-dark">Trimite spre aprobare</button>
          </div>
        </form>

        <aside className="stack aside-col">
          <section className="card stack-sm">
            <h2>Ce face o întrebare bună</h2>
            <ul className="bullets muted">
              <li>Are un răspuns clar DA sau NU, fără interpretări.</li>
              <li>Se poate verifica dintr-o sursă publică (INS, BNR, site oficial).</li>
              <li>Are o dată limită concretă.</li>
              <li>Nu e deja decisă și nu se referă la persoane private.</li>
            </ul>
          </section>
          <section className="card stack-sm">
            <h2>Propunerile mele</h2>
            {mine.length === 0 && <p className="muted">Nu ai trimis încă nicio propunere.</p>}
            {mine.map((p) => (
              <div key={p.id} className="list-row stack-xs">
                <span>{p.question}</span>
                <Pill tone={tone[p.status]}>{proposalStatusLabels[p.status]}</Pill>
                {p.rejectReason && <p className="notice-error small">{p.rejectReason}</p>}
              </div>
            ))}
          </section>
        </aside>
      </div>
    </main>
  )
}
