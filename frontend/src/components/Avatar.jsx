import { initials } from '../utils/format'

export default function Avatar({ name, size = 36, dark = false }) {
  return (
    <span className={`avatar ${dark ? 'avatar-dark' : ''}`} style={{ width: size, height: size, fontSize: size * 0.36 }}>
      {initials(name)}
    </span>
  )
}
