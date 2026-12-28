import { useState } from 'react'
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
  const { values, errors, handleChange, handleSubmit } = useForm({ email: '', password: '', remember: true }, validateLogin)
  const [serverError, setServerError] = useState('')
  const [sending, setSending] = useState(false)

  const onValid = async (v) => {
    setServerError('')
    setSending(true)
    try {
      await login(v.email, v.password)
      navigate(location.state?.from ?? '/')
    } catch (err) {
      setServerError(err.message)
      setSending(false)
    }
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
        <FormField label="Email" error={errors.email} required>
          <input className="input" type="email" name="email" value={values.email} onChange={handleChange} autoComplete="email" />
        </FormField>
        <FormField label="Parolă" error={errors.password} required>
          <input className="input" type="password" name="password" value={values.password} onChange={handleChange} autoComplete="current-password" />
        </FormField>
        <label className="check">
          <input type="checkbox" name="remember" checked={values.remember} onChange={handleChange} />
          Ține-mă minte
        </label>
        {serverError && <p className="field-error" role="alert">{serverError}</p>}
        <button className="btn btn-dark btn-lg" disabled={sending}>Intră în cont</button>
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
