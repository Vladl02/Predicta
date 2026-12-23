// Frontend validation rules. The Go backend must enforce the same rules.
import { todayISO } from './format'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const USERNAME_RE = /^[a-z0-9._]{3,20}$/
const URL_RE = /^https?:\/\/\S+\.\S+$/

export const passwordRules = [
  { label: 'minim 8 caractere', test: (p) => p.length >= 8 },
  { label: 'o literă mare', test: (p) => /[A-Z]/.test(p) },
  { label: 'o cifră', test: (p) => /\d/.test(p) },
  { label: 'un caracter special', test: (p) => /[^A-Za-z0-9]/.test(p) },
]

function questionErrors(v) {
  const e = {}
  if (!v.question.trim()) e.question = 'Întrebarea este obligatorie.'
  else if (v.question.length > 150) e.question = 'Maxim 150 de caractere.'
  else if (!v.question.trim().endsWith('?')) e.question = 'Întrebarea trebuie să se termine cu „?”.'
  if (!v.category) e.category = 'Alege o categorie.'
  if (v.rules.trim().length < 40) e.rules = 'Descrie regulile de rezolvare (minim 40 de caractere).'
  if (v.source && !URL_RE.test(v.source)) e.source = 'Introdu un link valid (https://…).'
  return e
}

export function validateLogin(v) {
  const e = {}
  if (!v.identifier.trim()) e.identifier = 'Introdu emailul sau numele de utilizator.'
  if (!v.password) e.password = 'Introdu parola.'
  return e
}

export function validateRegister(v) {
  const e = {}
  if (v.name.trim().length < 3) e.name = 'Introdu numele complet.'
  if (!USERNAME_RE.test(v.username)) e.username = '3–20 caractere: litere mici, cifre, „.” sau „_”.'
  if (!EMAIL_RE.test(v.email)) e.email = 'Introdu o adresă de email validă.'
  if (!passwordRules.every((r) => r.test(v.password))) e.password = 'Parola nu respectă toate regulile.'
  if (v.confirm !== v.password) e.confirm = 'Parolele nu coincid.'
  if (!v.terms) e.terms = 'Trebuie să accepți regulamentul.'
  return e
}

export function validateProposal(v) {
  const e = questionErrors(v)
  if (!v.decidesAt) e.decidesAt = 'Alege data estimată a deciziei.'
  else if (v.decidesAt <= todayISO()) e.decidesAt = 'Data trebuie să fie în viitor.'
  return e
}

export function validateQuestion(v) {
  const e = questionErrors(v)
  if (!v.opensAt) e.opensAt = 'Alege data de deschidere.'
  if (!v.closesAt) e.closesAt = 'Alege data de închidere.'
  else if (v.opensAt && v.closesAt <= v.opensAt) e.closesAt = 'Trebuie să fie după deschidere.'
  if (!v.decidesAt) e.decidesAt = 'Alege data deciziei.'
  else if (v.closesAt && v.decidesAt < v.closesAt) e.decidesAt = 'Trebuie să fie după închiderea tranzacțiilor.'
  const p = Number(v.initialYes)
  if (!Number.isInteger(p) || p < 1 || p > 99) e.initialYes = 'Între 1 și 99.'
  return e
}

export function validateProfile(v) {
  const e = {}
  if (v.name.trim().length < 3) e.name = 'Introdu numele complet.'
  if (!USERNAME_RE.test(v.username)) e.username = '3–20 caractere: litere mici, cifre, „.” sau „_”.'
  if (!EMAIL_RE.test(v.email)) e.email = 'Introdu o adresă de email validă.'
  if (v.bio.length > 280) e.bio = 'Maxim 280 de caractere.'
  return e
}

export function validatePasswordChange(v) {
  const e = {}
  if (!v.current) e.current = 'Introdu parola actuală.'
  if (!passwordRules.every((r) => r.test(v.next))) e.next = 'Parola nu respectă toate regulile.'
  if (v.confirm !== v.next) e.confirm = 'Parolele nu coincid.'
  return e
}
