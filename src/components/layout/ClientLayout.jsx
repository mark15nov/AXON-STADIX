import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import Logo from '../ui/Logo.jsx'

const NAV = [
  { to: '/casa', label: 'Tu estancia', end: true },
  { to: '/casa/lifestyle', label: 'Lifestyle' },
  { to: '/casa/business', label: 'Productions' },
  { to: '/casa/mis-pedidos', label: 'Mis pedidos' }
]

export default function ClientLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const signOut = () => { logout(); navigate('/') }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bone)', display: 'flex', flexDirection: 'column' }}>
      <header style={{
        background: 'var(--paper)',
        borderBottom: '1px solid var(--line)',
        position: 'sticky',
        top: 0,
        zIndex: 20
      }}>
        <div className="client-header-inner" style={{
          maxWidth: '1320px',
          margin: '0 auto',
          padding: '20px 32px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px'
        }}>
          <Logo size="sm" />

          <nav style={{ display: 'flex', gap: '4px' }} className="client-nav">
            {NAV.map(item => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                style={({ isActive }) => ({
                  padding: '10px 18px',
                  fontSize: '12px',
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  fontWeight: isActive ? 600 : 400,
                  color: isActive ? 'var(--bronze-dark)' : 'var(--graphite-500)',
                  borderBottom: isActive ? '1px solid var(--bronze)' : '1px solid transparent',
                  transition: 'all 0.2s'
                })}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }} className="client-user">
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '13px', fontWeight: 500 }}>{user?.name}</div>
              <div style={{ fontSize: '11px', color: 'var(--graphite-500)' }}>{user?.residence}</div>
            </div>
            <button
              onClick={signOut}
              style={{
                width: '36px', height: '36px',
                borderRadius: '50%',
                border: '1px solid var(--line)',
                color: 'var(--graphite-500)',
                fontSize: '14px'
              }}
              title="Cerrar sesión"
            >
              ↗
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="client-burger"
            aria-label="Menú"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(o => !o)}
            style={{
              width: '42px', height: '42px',
              display: 'none',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid var(--line)',
              borderRadius: 'var(--radius)',
              fontSize: '18px',
              color: 'var(--graphite)'
            }}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* Mobile dropdown */}
        <div className={`client-mobile-menu${menuOpen ? ' open' : ''}`}>
          {NAV.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) => (isActive ? 'active' : undefined)}
            >
              {item.label}
            </NavLink>
          ))}
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--line)' }}>
            <div style={{ fontSize: '13px', fontWeight: 500, textTransform: 'none', letterSpacing: 0 }}>{user?.name}</div>
            <div style={{ fontSize: '11px', color: 'var(--graphite-500)', textTransform: 'none', letterSpacing: 0 }}>{user?.residence}</div>
          </div>
          <button onClick={signOut} style={{ color: 'var(--bronze-dark)' }}>Cerrar sesión ↗</button>
        </div>

        <style>{`
          .client-burger { display: none; }
          @media (max-width: 880px) {
            .client-nav { display: none !important; }
            .client-user { display: none !important; }
            .client-burger { display: inline-flex !important; }
            .client-header-inner { padding: 16px 20px !important; }
          }
        `}</style>
      </header>

      <main style={{ flex: 1 }}>
        <Outlet />
      </main>

      <footer style={{
        marginTop: '80px',
        padding: '40px 32px',
        borderTop: '1px solid var(--line)',
        textAlign: 'center',
        color: 'var(--graphite-500)',
        fontSize: '11px',
        letterSpacing: '0.2em',
        textTransform: 'uppercase'
      }}>
        Stadix Main Villa · 600m del Estadio Azteca
      </footer>
    </div>
  )
}
