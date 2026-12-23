import { Link, useLocation, useNavigate } from 'react-router-dom'
import FormField from '../components/FormField'
import AuthLayout from '../components/layout/AuthLayout'
import { useAuth } from '../context/AuthContext'
import { useForm } from '../hooks/useForm'
import { validateLogin } from '../utils/validation'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const { values, errors, handleChange, handleSubmit } = useForm({ identifier: '', password: '', remember: true }, validateLogin)

  // Later: POST /api/auth/login, keep the returned JWT.
  const onValid = (v) => {
    login(v.identifier)
    navigate(location.state?.from ?? '/')
  }

  return (
    <AuthLayout
      title="Prezice viitorul. Câștigă puncte."
      text="Cumpără acțiuni DA sau NU la evenimente reale din sport, economie, tehnologie și politică. Prețul fiecărei acțiuni arată ce crede comunitatea."
    >
      <div>
        <h2 className="title-lg">Bine ai revenit</h2>
        <p className="muted">Intră în cont ca să tranzacționezi și să propui întrebări.</p>
      </div>
      <form className="stack" onSubmit={handleSubmit(onValid)} noValidate>
        <FormField label="Email sau nume de utilizator" error={errors.identifier} required>
          <input className="input" name="identifier" value={values.identifier} onChange={handleChange} autoComplete="username" />
        </FormField>
        <FormField label="Parolă" error={errors.password} required>
          <input className="input" type="password" name="password" value={values.password} onChange={handleChange} autoComplete="current-password" />
        </FormField>
        <label className="check">
          <input type="checkbox" name="remember" checked={values.remember} onChange={handleChange} />
          Ține-mă minte
        </label>
        <button className="btn btn-dark btn-lg">Intră în cont</button>
      </form>
      <p className="center muted">
        Nu ai cont? <Link to="/inregistrare" className="link">Creează unul gratuit</Link>
      </p>
      <p className="center muted small">
        <Link to="/">← Continuă ca vizitator</Link> (poți vedea piețele, dar nu poți tranzacționa)
      </p>
    </AuthLayout>
  )
}
