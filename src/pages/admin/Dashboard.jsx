import { Link } from 'react-router-dom'
import { useData } from '../../context/DataContext.jsx'
import { statusLabel, statusColor } from '../../data/orders.js'

export default function AdminDashboard() {
  const { services, orders, reservations } = useData()
  const inHouse = reservations.filter(r => r.status === 'in-house').length
  const upcoming = reservations.filter(r => r.status === 'confirmed' || r.status === 'pending').length
  const monthRevenue = reservations
    .filter(r => r.status !== 'pending')
    .reduce((s, r) => s + r.total, 0)
  const requested = orders.filter(o => o.status === 'requested')
  const active = orders.filter(o => o.status === 'confirmed' || o.status === 'in-progress').length
  const activeServices = services.filter(s => s.active).length

  return (
    <div className="fade-up" style={{ padding: '40px 48px' }}>
      <div style={{ marginBottom: '40px' }}>
        <div className="eyebrow" style={{ marginBottom: '8px' }}>Resumen operativo</div>
        <h1 style={{ fontWeight: 400 }}>Buen día, María.</h1>
        <p className="serif-italic" style={{ marginTop: '4px' }}>
          La casa está en movimiento. Aquí está lo que necesitas mirar.
        </p>
      </div>

      {/* KPIs */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: '16px',
        marginBottom: '40px'
      }}>
        <KPI label="Huéspedes ahora" value={inHouse} unit="reservas" />
        <KPI label="Próximas reservas" value={upcoming} unit="confirmadas" />
        <KPI label="Pedidos pendientes" value={requested.length} unit="por aprobar" accent />
        <KPI label="Pedidos en curso" value={active} unit="con proveedor" />
        <KPI label="Catálogo activo" value={activeServices} unit="servicios" />
        <KPI label="Ingresos del mes" value={`$${(monthRevenue/1000).toFixed(0)}k`} unit="MXN" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px' }}>
        {/* Pending approvals */}
        <section style={{ background: 'var(--paper)', border: '1px solid var(--line)', padding: '28px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '20px' }}>
            <div>
              <div className="eyebrow" style={{ marginBottom: '6px' }}>Acción requerida</div>
              <h3 style={{ fontWeight: 400 }}>Pedidos por aprobar</h3>
            </div>
            <Link to="/admin/orders" className="eyebrow-dark">Ver todos →</Link>
          </div>
          {requested.length === 0 ? (
            <p className="serif-italic" style={{ color: 'var(--graphite-500)' }}>Todo aprobado. Buen ritmo.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {requested.map((o, i) => (
                <div key={o.id} style={{
                  padding: '14px 0',
                  borderTop: i === 0 ? 'none' : '1px solid var(--line)',
                  display: 'grid',
                  gridTemplateColumns: '1fr auto',
                  gap: '12px'
                }}>
                  <div>
                    <div style={{ fontFamily: 'var(--serif)', fontSize: '1.05rem' }}>{o.serviceName}</div>
                    <div style={{ fontSize: '12px', color: 'var(--graphite-500)' }}>
                      {o.guest} · {o.qty}× · {fmtDateTime(o.scheduledFor)}
                    </div>
                  </div>
                  <span className={`badge ${statusColor[o.status]}`}>{statusLabel[o.status]}</span>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Today schedule */}
        <section style={{ background: 'var(--paper)', border: '1px solid var(--line)', padding: '28px' }}>
          <div style={{ marginBottom: '20px' }}>
            <div className="eyebrow" style={{ marginBottom: '6px' }}>Hoy en la casa</div>
            <h3 style={{ fontWeight: 400 }}>Agenda del día</h3>
          </div>

          {SCHEDULE.map((s, i) => (
            <div key={i} style={{
              padding: '14px 0',
              borderTop: i === 0 ? 'none' : '1px solid var(--line)',
              display: 'grid',
              gridTemplateColumns: '70px 1fr',
              gap: '20px',
              alignItems: 'start'
            }}>
              <div style={{
                fontFamily: 'var(--serif)',
                fontSize: '1.15rem',
                color: 'var(--bronze-dark)'
              }}>{s.time}</div>
              <div>
                <div style={{ fontWeight: 500, fontSize: '14px' }}>{s.title}</div>
                <div style={{ fontSize: '12px', color: 'var(--graphite-500)' }}>{s.detail}</div>
              </div>
            </div>
          ))}
        </section>

        {/* Occupancy */}
        <section style={{ background: 'var(--graphite)', color: 'var(--bone-50)', padding: '28px' }}>
          <div className="eyebrow" style={{ marginBottom: '20px' }}>Ocupación próximos 14 días</div>
          <OccupancyChart />
        </section>

        {/* Top services */}
        <section style={{ background: 'var(--paper)', border: '1px solid var(--line)', padding: '28px' }}>
          <div className="eyebrow" style={{ marginBottom: '20px' }}>Servicios más solicitados</div>
          {TOP_SERVICES.map((s, i) => (
            <div key={i} style={{ marginBottom: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '6px' }}>
                <span style={{ fontWeight: 500 }}>{s.name}</span>
                <span style={{ color: 'var(--graphite-500)' }}>{s.count}</span>
              </div>
              <div style={{ height: '4px', background: 'var(--line)' }}>
                <div style={{ width: `${s.pct}%`, height: '100%', background: 'var(--bronze)' }} />
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  )
}

function KPI({ label, value, unit, accent }) {
  return (
    <div style={{
      background: accent ? 'var(--graphite)' : 'var(--paper)',
      color: accent ? 'var(--bone-50)' : 'var(--graphite)',
      border: '1px solid ' + (accent ? 'var(--graphite)' : 'var(--line)'),
      padding: '22px 24px'
    }}>
      <div style={{
        fontSize: '10px',
        letterSpacing: '0.22em',
        textTransform: 'uppercase',
        color: accent ? 'var(--bronze-light)' : 'var(--graphite-500)',
        marginBottom: '12px'
      }}>{label}</div>
      <div style={{ fontFamily: 'var(--serif)', fontSize: '2.4rem', lineHeight: 1, fontWeight: 400 }}>
        {value}
      </div>
      <div style={{ fontSize: '11px', color: accent ? 'var(--graphite-200)' : 'var(--graphite-500)', marginTop: '6px' }}>
        {unit}
      </div>
    </div>
  )
}

function OccupancyChart() {
  // 14 day mock occupancy %
  const data = [60, 80, 100, 100, 100, 100, 70, 50, 90, 100, 100, 100, 80, 70]
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '6px', height: '120px', marginTop: '12px' }}>
      {data.map((v, i) => (
        <div key={i} style={{
          flex: 1,
          height: `${v}%`,
          background: v >= 100 ? 'var(--bronze)' : 'rgba(168, 132, 92, 0.4)',
          minHeight: '6px',
          transition: 'all 0.3s'
        }} title={`Día ${i+1}: ${v}%`} />
      ))}
    </div>
  )
}

const SCHEDULE = [
  { time: '09:00', title: 'Morning Recovery — Hoffmann', detail: 'Chilaquiles + huevos · 6 pax' },
  { time: '11:30', title: 'Check-in: Familia Ortega', detail: 'Main Villa · 14 pax · Recibir' },
  { time: '17:30', title: 'Spa Atelier — masaje deportivo', detail: 'Sasha Petrov · Luxe Loft' },
  { time: '19:00', title: 'Tailgate & Grill — Hoffmann', detail: 'Asador del jardín · 12 pax' },
  { time: '22:00', title: 'The Secret Room', detail: 'Aniversario Sasha · barra reservada' }
]

const TOP_SERVICES = [
  { name: 'Morning Recovery', count: 28, pct: 100 },
  { name: 'Stadix Spa', count: 22, pct: 78 },
  { name: 'Tailgate & Grill', count: 18, pct: 64 },
  { name: 'The Secret Room', count: 15, pct: 53 },
  { name: 'Naro Masterclass', count: 9, pct: 32 }
]

function fmtDateTime(iso) {
  const d = new Date(iso)
  return d.toLocaleDateString('es-MX', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })
}
