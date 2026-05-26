import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import Logo from '../components/ui/Logo.jsx'

export default function Login() {
  const { login, demoUsers } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')

  const doLogin = (target) => {
    const u = login(target)
    if (!u) {
      setError('Credenciales no reconocidas. Usa uno de los accesos demo.')
      return
    }
    navigate(u.role === 'admin' ? '/admin' : '/casa')
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      background: 'var(--bone)'
    }} className="login-grid">
      <style>{`
        @media (max-width: 880px) {
          .login-grid { grid-template-columns: 1fr !important; }
          .login-side { display: none !important; }
        }
      `}</style>

      {/* Left — image side */}
      <div className="login-side" style={{
        background: 'var(--graphite)',
        color: 'var(--bone-50)',
        padding: '64px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.05,
          backgroundImage: 'linear-gradient(var(--bronze) 1px, transparent 1px), linear-gradient(90deg, var(--bronze) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }}/>
        <div style={{ position: 'relative' }}>
          <Logo size="sm" color="bone" />
        </div>
        <div style={{ position: 'relative' }}>
          <h2 style={{ color: 'var(--bone-50)', fontWeight: 300, fontSize: '2.6rem', lineHeight: 1.1 }}>
            "Hay quien viene<br/>a descansar.<br/>
            <em style={{ color: 'var(--bronze-light)' }}>Y quien viene a producir.</em>"
          </h2>
          <p style={{ marginTop: '24px', color: 'var(--graphite-200)', fontFamily: 'var(--serif)', fontStyle: 'italic' }}>
            — Manifiesto Stadix
          </p>
        </div>
        <div style={{ position: 'relative' }} className="eyebrow">
          Acceso restringido · Sólo huéspedes y staff
        </div>
      </div>

      {/* Right — form side */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '60px 40px'
      }}>
        <div style={{ width: '100%', maxWidth: '420px' }}>
          <Link to="/" className="eyebrow-dark" style={{ marginBottom: '40px', display: 'inline-block' }}>
            ← Volver al inicio
          </Link>

          <h1 style={{ fontSize: '2.6rem', fontWeight: 400, marginBottom: '12px' }}>Bienvenido.</h1>
          <p className="serif-italic" style={{ marginBottom: '40px' }}>
            Ingresa con tu correo para acceder a tu experiencia.
          </p>

          <div style={{ marginBottom: '24px' }}>
            <label className="label">Correo</label>
            <input
              type="email"
              className="input"
              placeholder="nombre@correo.com"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError('') }}
              onKeyDown={(e) => e.key === 'Enter' && doLogin(email)}
            />
          </div>

          {error && (
            <div style={{
              padding: '10px 14px',
              background: 'rgba(140, 58, 47, 0.08)',
              color: 'var(--error)',
              fontSize: '13px',
              borderLeft: '2px solid var(--error)',
              marginBottom: '20px'
            }}>{error}</div>
          )}

          <button onClick={() => doLogin(email)} className="btn btn-primary" style={{ width: '100%' }}>
            Entrar
          </button>

          <div className="divider" />

          <div className="eyebrow-dark" style={{ marginBottom: '16px' }}>Accesos demo</div>
          <div style={{ display: 'grid', gap: '10px' }}>
            {Object.values(demoUsers).map(u => (
              <button
                key={u.email}
                onClick={() => doLogin(u.email)}
                style={{
                  textAlign: 'left',
                  padding: '14px 16px',
                  background: 'var(--paper)',
                  border: '1px solid var(--line)',
                  borderRadius: 'var(--radius)',
                  cursor: 'pointer',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--bronze)' }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--line)' }}
              >
                <div>
                  <div style={{ fontWeight: 500, fontSize: '14px' }}>{u.name}</div>
                  <div style={{ fontSize: '12px', color: 'var(--graphite-500)' }}>{u.email}</div>
                </div>
                <span className={u.role === 'admin' ? 'badge badge-graphite' : 'badge'}>
                  {u.role === 'admin' ? 'Admin' : 'Huésped'}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
