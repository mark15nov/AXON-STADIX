import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import Logo from '../ui/Logo.jsx'

const NAV = [
  { to: '/admin', label: 'Resumen', end: true },
  { to: '/admin/reservations', label: 'Reservas' },
  { to: '/admin/orders', label: 'Pedidos' },
  { to: '/admin/catalog', label: 'Catálogo' },
  { to: '/admin/providers', label: 'Proveedores' }
]

export default function AdminLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', minHeight: '100vh' }}>
      <aside style={{
        background: 'var(--graphite)',
        color: 'var(--bone-50)',
        padding: '32px 24px',
        display: 'flex',
        flexDirection: 'column',
        position: 'sticky',
        top: 0,
        height: '100vh'
      }}>
        <div style={{ marginBottom: '48px', paddingLeft: '4px' }}>
          <Logo size="sm" color="bone" />
        </div>

        <div className="eyebrow" style={{ marginBottom: '16px', paddingLeft: '12px' }}>Operación</div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '2px', flex: 1 }}>
          {NAV.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              style={({ isActive }) => ({
                padding: '11px 14px',
                fontSize: '13px',
                color: isActive ? 'var(--bone-50)' : 'var(--graphite-200)',
                background: isActive ? 'rgba(168, 132, 92, 0.18)' : 'transparent',
                borderLeft: isActive ? '2px solid var(--bronze)' : '2px solid transparent',
                fontWeight: isActive ? 500 : 400,
                letterSpacing: '0.04em',
                transition: 'all 0.15s'
              })}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div style={{ borderTop: '1px solid rgba(245, 241, 234, 0.1)', paddingTop: '20px' }}>
          <div style={{ fontSize: '13px', fontWeight: 500, color: 'var(--bone-50)' }}>{user?.name}</div>
          <div style={{ fontSize: '11px', color: 'var(--graphite-300)', marginBottom: '12px' }}>{user?.title}</div>
          <button
            onClick={() => { logout(); navigate('/') }}
            style={{
              fontSize: '11px',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'var(--bronze-light)',
              padding: 0
            }}
          >
            Cerrar sesión →
          </button>
        </div>
      </aside>

      <main style={{ background: 'var(--bone)', minHeight: '100vh' }}>
        <Outlet />
      </main>
    </div>
  )
}
