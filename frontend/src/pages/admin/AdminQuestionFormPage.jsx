import { useNavigate } from 'react-router-dom'
import FormField from '../../components/FormField'
import MarketCard from '../../components/MarketCard'
import { categories } from '../../data/markets'
import { useForm } from '../../hooks/useForm'
import { validateQuestion } from '../../utils/validation'

const initial = {
  question: '', category: '', status: 'open', rules: '', source: '',
  opensAt: '', closesAt: '', decidesAt: '', initialYes: 50,
}

export default function AdminQuestionFormPage() {
  const navigate = useNavigate()
  const { values, errors, handleChange, handleSubmit } = useForm(initial, validateQuestion)

  // Later: POST /api/admin/questions (PUT /api/admin/questions/:id when editing)
  const onValid = () => navigate('/admin')

  const preview = {
    category: values.category || 'Categorie',
    question: values.question || 'Textul întrebării apare aici',
    yes: Number(values.initialYes) || 50,
    volume: 0,
    decidesAt: values.decidesAt || new Date().toISOString(),
  }

  return (
    <div className="stack">
      <div>
        <h1>Întrebare nouă</h1>
        <p className="muted">Câmpurile marcate cu * sunt obligatorii.</p>
      </div>

      <form className="with-aside" onSubmit={handleSubmit(onValid)} noValidate>
        <div className="stack grow">
          <section className="card stack">
            <h2>Detalii</h2>
            <FormField label="Întrebarea" error={errors.question} hint={`${values.question.length} / 150`} required>
              <input className="input" name="question" value={values.question} onChange={handleChange} maxLength={150} />
            </FormField>
            <div className="grid grid-2">
              <FormField label="Categorie" error={errors.category} required>
                <select className="input" name="category" value={values.category} onChange={handleChange}>
                  <option value="">Alege…</option>
                  {categories.map((c) => <option key={c}>{c}</option>)}
                </select>
              </FormField>
              <FormField label="Status" required>
                <select className="input" name="status" value={values.status} onChange={handleChange}>
                  <option value="draft">Ciornă</option>
                  <option value="open">Deschisă</option>
                </select>
              </FormField>
            </div>
            <FormField label="Reguli de rezolvare" error={errors.rules} required>
              <textarea className="input" rows="3" name="rules" value={values.rules} onChange={handleChange} />
            </FormField>
            <FormField label="Sursă de verificare" error={errors.source}>
              <input className="input" type="url" name="source" placeholder="https://…" value={values.source} onChange={handleChange} />
            </FormField>
          </section>

          <section className="card stack">
            <h2>Calendar</h2>
            <div className="grid grid-3">
              <FormField label="Deschidere tranzacții" error={errors.opensAt} required>
                <input className="input" type="date" name="opensAt" value={values.opensAt} onChange={handleChange} />
              </FormField>
              <FormField label="Închidere tranzacții" error={errors.closesAt} required>
                <input className="input" type="date" name="closesAt" value={values.closesAt} onChange={handleChange} />
              </FormField>
              <FormField label="Data estimată a deciziei" error={errors.decidesAt} required>
                <input className="input" type="date" name="decidesAt" value={values.decidesAt} onChange={handleChange} />
              </FormField>
            </div>
          </section>

          <section className="card stack">
            <h2>Piață</h2>
            <FormField label={`Probabilitate inițială DA: ${values.initialYes}%`} error={errors.initialYes} hint="Între 1 și 99. Prețul se ajustează apoi după tranzacții." required>
              <input type="range" min="1" max="99" name="initialYes" value={values.initialYes} onChange={handleChange} />
            </FormField>
          </section>
        </div>

        <aside className="stack aside-col sticky">
          <span className="eyebrow">Previzualizare card</span>
          <MarketCard market={preview} />
          <button className="btn btn-dark btn-lg">Publică întrebarea</button>
        </aside>
      </form>
    </div>
  )
}
