import { Link } from 'react-router-dom'

export default function Logo({ dark = false }) {
  return (
    <Link to="/" className={`logo ${dark ? 'logo-dark' : ''}`}>
      <svg width="30" height="30" viewBox="0 0 40 40" aria-hidden="true">
        <path d="M30 8L10 32" stroke={dark ? '#FFFFFF' : '#0F172A'} strokeWidth="4" strokeLinecap="round" />
        <circle cx="11" cy="11" r="5.5" fill={dark ? '#34D399' : '#059669'} />
        <circle cx="29" cy="29" r="5.5" fill={dark ? '#FB7185' : '#BE123C'} />
      </svg>
      Predicta
    </Link>
  )
}
