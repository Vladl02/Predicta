import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import FormField from '../components/FormField'
import AuthLayout from '../components/layout/AuthLayout'
import { useAuth } from '../context/AuthContext'
import { useForm } from '../hooks/useForm'
import { passwordRules, validateRegister } from '../utils/validation'

const initial = { name: '', username: '', email: '', password: '', confirm: '', terms: false }

export default function RegisterPage() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const { values, errors, handleChange, handleSubmit } = useForm(initial, validateRegister)
  const [serverError, setServerError] = useState('')
  const [sending, setSending] = useState(false)
  const strength = passwordRules.filter((r) => r.test(values.password)).length

  const onValid = async (v) => {
    setServerError('')
    setSending(true)
    try {
      await register(v)
      navigate('/')
    } catch (err) {
      setServerError(err.message)
      setSending(false)
    }
  }

  return (
    <AuthLayout
      title="Începe cu 1.000 de puncte."
      text="Fără bani reali, doar intuiție și informație. Urcă în clasament făcând predicții mai bune decât ceilalți."
    >
      <div>
        <h2 className="title-lg">Creează cont</h2>
        <p className="muted">Primești <strong className="text-yes">1.000 de puncte</strong> la înregistrare.</p>
      </div>
      <form className="stack" onSubmit={handleSubmit(onValid)} noValidate>
        <FormField label="Nume complet" error={errors.name} required>
          <input className="input" name="name" value={values.name} onChange={handleChange} autoComplete="name" />
        </FormField>
        <FormField label="Nume de utilizator" error={errors.username} hint="Litere mici, cifre, „.” sau „_”." required>
          <input className="input" name="username" value={values.username} onChange={handleChange} autoComplete="username" />
        </FormField>
        <FormField label="Email" error={errors.email} required>
          <input className="input" type="email" name="email" value={values.email} onChange={handleChange} autoComplete="email" />
        </FormField>
        <FormField label="Parolă" error={errors.password} required>
          <input className="input" type="password" name="password" value={values.password} onChange={handleChange} autoComplete="new-password" />
        </FormField>
        <div className="strength">
          {passwordRules.map((r, i) => <span key={r.label} className={i < strength ? 'on' : ''} />)}
        </div>
        <ul className="rules">
          {passwordRules.map((r) => (
            <li key={r.label} className={r.test(values.password) ? 'ok' : ''}>{r.test(values.password) ? '✓' : '·'} {r.label}</li>
          ))}
        </ul>
        <FormField label="Confirmă parola" error={errors.confirm} required>
          <input className="input" type="password" name="confirm" value={values.confirm} onChange={handleChange} autoComplete="new-password" />
        </FormField>
        <label className={`check ${errors.terms ? 'text-no' : ''}`}>
          <input type="checkbox" name="terms" checked={values.terms} onChange={handleChange} />
          <span>Accept regulamentul și înțeleg că punctele sunt virtuale, fără valoare reală.</span>
        </label>
        {serverError && <p className="field-error" role="alert">{serverError}</p>}
        <button className="btn btn-dark btn-lg" disabled={sending}>Creează cont</button>
      </form>
      <p className="center muted">
        Ai deja cont? <Link to="/autentificare" className="link">Autentifică-te</Link>
      </p>
    </AuthLayout>
  )
}
