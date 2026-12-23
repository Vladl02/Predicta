import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Avatar from '../components/Avatar'
import FormField from '../components/FormField'
import { useAuth } from '../context/AuthContext'
import { followRequests } from '../data/users'
import { useForm } from '../hooks/useForm'
import { validatePasswordChange, validateProfile } from '../utils/validation'

export default function EditProfilePage() {
  const { user, updateUser } = useAuth()
  const navigate = useNavigate()
  const [requests, setRequests] = useState(followRequests)
  const [passwordSaved, setPasswordSaved] = useState(false)

  const profile = useForm(
    { name: user.name, username: user.username, email: user.email, bio: user.bio ?? '', visibility: user.visibility },
    validateProfile,
  )
  const password = useForm({ current: '', next: '', confirm: '' }, validatePasswordChange)

  // Later: PUT /api/me, PUT /api/me/password, POST /api/me/follow-requests/:username/(accept|reject)
  const saveProfile = (v) => {
    updateUser(v)
    navigate(`/profil/${v.username}`)
  }
  const savePassword = () => {
    password.reset()
    setPasswordSaved(true)
  }
  const answer = (username) => setRequests(requests.filter((r) => r.username !== username))

  return (
    <main className="container page narrow-lg stack">
      <div className="page-head">
        <div>
          <h1>Editează profilul</h1>
          <p className="muted">Modificările apar imediat pe pagina ta publică.</p>
        </div>
        <Link to={`/profil/${user.username}`} className="link">← Înapoi la profil</Link>
      </div>

      <form className="stack" onSubmit={profile.handleSubmit(saveProfile)} noValidate>
        <section className="card stack">
          <h2>Informații de bază</h2>
          <div className="row">
            <Avatar name={profile.values.name || user.name} size={88} dark />
            {/* Later: POST /api/me/avatar (multipart) */}
            <label className="btn btn-ghost">
              Încarcă imagine
              <input type="file" accept="image/png, image/jpeg" hidden />
            </label>
            <span className="muted small">JPG sau PNG, maxim 2 MB.</span>
          </div>
          <div className="grid grid-2">
            <FormField label="Nume complet" error={profile.errors.name} required>
              <input className="input" name="name" value={profile.values.name} onChange={profile.handleChange} />
            </FormField>
            <FormField label="Nume de utilizator" error={profile.errors.username} required>
              <input className="input" name="username" value={profile.values.username} onChange={profile.handleChange} />
            </FormField>
          </div>
          <FormField label="Email" error={profile.errors.email} required>
            <input className="input" type="email" name="email" value={profile.values.email} onChange={profile.handleChange} />
          </FormField>
          <FormField label="Descriere" error={profile.errors.bio} hint={`${profile.values.bio.length} / 280`}>
            <textarea className="input" rows="3" name="bio" value={profile.values.bio} onChange={profile.handleChange} />
          </FormField>
        </section>

        <section className="card stack">
          <h2>Vizibilitate profil</h2>
          <div className="grid grid-2">
            {[
              ['public', 'Public', 'Oricine îți vede profilul, portofoliul și istoricul.'],
              ['private', 'Privat', 'Doar urmăritorii aprobați îți văd portofoliul.'],
            ].map(([value, label, text]) => (
              <label key={value} className={`option-card ${profile.values.visibility === value ? 'active' : ''}`}>
                <input type="radio" name="visibility" value={value} checked={profile.values.visibility === value} onChange={profile.handleChange} />
                <span><strong>{label}</strong><br /><span className="muted small">{text}</span></span>
              </label>
            ))}
          </div>
        </section>

        <div className="row end">
          <Link to={`/profil/${user.username}`} className="btn btn-ghost">Anulează</Link>
          <button className="btn btn-dark">Salvează modificările</button>
        </div>
      </form>

      <section className="card stack-sm">
        <h2>Cereri de urmărire ({requests.length})</h2>
        {requests.length === 0 && <p className="muted">Nicio cerere nouă.</p>}
        {requests.map((r) => (
          <div key={r.username} className="row list-row">
            <Avatar name={r.name} />
            <span className="grow"><strong>{r.name}</strong> <span className="muted">@{r.username}</span></span>
            <button className="btn btn-dark btn-sm" onClick={() => answer(r.username)}>Acceptă</button>
            <button className="btn btn-ghost btn-sm" onClick={() => answer(r.username)}>Refuză</button>
          </div>
        ))}
      </section>

      <form className="card stack" onSubmit={password.handleSubmit(savePassword)} noValidate>
        <h2>Schimbă parola</h2>
        <FormField label="Parola actuală" error={password.errors.current} required>
          <input className="input" type="password" name="current" value={password.values.current} onChange={password.handleChange} />
        </FormField>
        <div className="grid grid-2">
          <FormField label="Parolă nouă" error={password.errors.next} hint="Minim 8 caractere, o literă mare, o cifră și un caracter special." required>
            <input className="input" type="password" name="next" value={password.values.next} onChange={password.handleChange} />
          </FormField>
          <FormField label="Confirmă parola nouă" error={password.errors.confirm} required>
            <input className="input" type="password" name="confirm" value={password.values.confirm} onChange={password.handleChange} />
          </FormField>
        </div>
        <div className="row">
          <button className="btn btn-ghost">Actualizează parola</button>
          {passwordSaved && <span className="text-yes">Parola a fost schimbată.</span>}
        </div>
      </form>
    </main>
  )
}
