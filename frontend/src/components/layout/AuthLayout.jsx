import Logo from '../Logo'

// Split screen used by the login and register pages.
export default function AuthLayout({ title, text, children }) {
  return (
    <div className="auth">
      <aside className="auth-brand">
        <Logo dark />
        <div className="stack">
          <h1>{title}</h1>
          <p>{text}</p>
        </div>
        <div className="auth-stats">
          <div><strong>2.412</strong><span>jucători</span></div>
          <div><strong>144</strong><span>întrebări active</span></div>
          <div><strong>1,8 mil.</strong><span>puncte tranzacționate</span></div>
        </div>
      </aside>
      <main className="auth-form">
        <div className="stack">{children}</div>
      </main>
    </div>
  )
}
