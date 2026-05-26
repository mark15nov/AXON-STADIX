import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import { useData } from '../../context/DataContext.jsx'

export default function ClientHome() {
  const { user } = useAuth()
  const { services, orders, reservations } = useData()
  const reservation = reservations.find(r => r.id === user?.reservationId) || reservations[0]
  const myOrders = orders.filter(o => o.reservationId === reservation.id)

  const featured = services.filter(s => ['gas-naro-masterclass', 'well-spa', 'gas-tailgate', 'gas-secret-room'].includes(s.id))

  return (
    <div className="client-page fade-up">
      {/* Welcome */}
      <section style={{ marginBottom: '64px' }}>
        <div className="eyebrow" style={{ marginBottom: '12px' }}>
          Bienvenido a Stadix · {reservation.residence}
        </div>
        <h1 style={{ marginBottom: '12px', fontWeight: 400 }}>
          Buenas tardes, <em style={{ color: 'var(--bronze-dark)' }}>{user?.name.split(' ')[0]}.</em>
        </h1>
        <p className="serif-italic" style={{ fontSize: '1.15rem', maxWidth: '620px' }}>
          La casa es suya. Cualquier capricho, deseo o necesidad —desde un masaje al amanecer hasta una mesa en Polanco— está a un toque de distancia.
        </p>
      </section>

      {/* Stay summary card */}
      <section style={{ marginBottom: '64px' }}>
        <div className="pad-shrink" style={{
          background: 'var(--graphite)',
          color: 'var(--bone-50)',
          padding: '40px 48px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: '28px',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute', inset: 0, opacity: 0.04,
            backgroundImage: 'linear-gradient(var(--bronze) 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }}/>
          <Stat label="Residencia" value={reservation.residence} />
          <Stat label="Check-in" value={fmtDate(reservation.checkIn)} />
          <Stat label="Check-out" value={fmtDate(reservation.checkOut)} />
          <Stat label="Huéspedes" value={`${reservation.pax} pax`} />
          <Stat label="Confirmación" value={reservation.id} accent />
        </div>
      </section>

      {/* Quick actions */}
      <section style={{ marginBottom: '64px' }}>
        <div className="eyebrow-dark" style={{ marginBottom: '20px' }}>Acceso rápido</div>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '16px'
        }}>
          <QuickCard to="/casa/lifestyle" title="Lifestyle" sub="Experiencias de descanso" />
          <QuickCard to="/casa/business" title="Productions" sub="Producción & eventos" />
          <QuickCard to="/casa/mis-pedidos" title={`Mis pedidos (${myOrders.length})`} sub="En curso & próximos" />
          <QuickCard to="/casa/secret-room" title="The Secret Room" sub="Acceso por contraseña" accent />
        </div>
      </section>

      {/* Featured */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '24px' }}>
          <div>
            <div className="eyebrow" style={{ marginBottom: '8px' }}>Curaduría</div>
            <h2 style={{ fontWeight: 400 }}>Recomendado para tu estancia</h2>
          </div>
          <Link to="/casa/lifestyle" className="eyebrow-dark">Ver todos →</Link>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '20px'
        }}>
          {featured.map(s => (
            <Link key={s.id} to={`/casa/servicio/${s.id}`} className="card" style={{
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px'
            }}>
              <div className="eyebrow" style={{ fontSize: '10px' }}>{s.category}</div>
              <h4 style={{ fontWeight: 400, lineHeight: 1.25 }}>{s.name}</h4>
              <p className="serif-italic" style={{ fontSize: '14px', marginBottom: '12px' }}>{s.subtitle}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                <span style={{ fontSize: '13px', color: 'var(--bronze-dark)', fontWeight: 500 }}>
                  {s.price > 0 ? `$${s.price.toLocaleString('es-MX')} · ${s.unit}` : 'A consulta'}
                </span>
                <span style={{ fontSize: '11px', color: 'var(--graphite-500)' }}>→</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}

function Stat({ label, value, accent }) {
  return (
    <div style={{ position: 'relative' }}>
      <div style={{
        fontSize: '10px',
        letterSpacing: '0.22em',
        textTransform: 'uppercase',
        color: 'var(--graphite-300)',
        marginBottom: '8px'
      }}>{label}</div>
      <div style={{
        fontFamily: 'var(--serif)',
        fontSize: '1.4rem',
        fontWeight: 400,
        color: accent ? 'var(--bronze-light)' : 'var(--bone-50)'
      }}>{value}</div>
    </div>
  )
}

function QuickCard({ to, title, sub, accent }) {
  return (
    <Link to={to} className="card" style={{
      padding: '24px',
      background: accent ? 'var(--graphite)' : 'var(--paper)',
      color: accent ? 'var(--bone-50)' : 'var(--graphite)',
      border: accent ? '1px solid var(--bronze)' : '1px solid var(--line)',
      display: 'block'
    }}>
      <div style={{
        fontFamily: 'var(--serif)',
        fontSize: '1.3rem',
        marginBottom: '6px',
        color: accent ? 'var(--bronze-light)' : 'var(--graphite)'
      }}>{title}</div>
      <div style={{ fontSize: '12px', color: accent ? 'var(--graphite-200)' : 'var(--graphite-500)' }}>{sub}</div>
    </Link>
  )
}

function fmtDate(iso) {
  const d = new Date(iso)
  return d.toLocaleDateString('es-MX', { day: '2-digit', month: 'short' }).replace('.', '')
}
