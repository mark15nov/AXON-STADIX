import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import { useData } from '../../context/DataContext.jsx'
import { statusLabel, statusColor } from '../../data/orders.js'

export default function ClientMyOrders() {
  const { user } = useAuth()
  const { orders, reservations } = useData()
  const reservation = reservations.find(r => r.id === user?.reservationId) || reservations[0]
  const myOrders = orders.filter(o => o.reservationId === reservation.id)

  const upcoming = myOrders.filter(o => o.status !== 'completed' && o.status !== 'cancelled')
  const past = myOrders.filter(o => o.status === 'completed' || o.status === 'cancelled')

  return (
    <div className="client-page fade-up">
      <div className="eyebrow" style={{ marginBottom: '12px' }}>Tu estancia · {reservation.id}</div>
      <h1 style={{ fontWeight: 400, marginBottom: '40px' }}>Mis pedidos</h1>

      {/* Upcoming */}
      <section style={{ marginBottom: '56px' }}>
        <h3 style={{ fontWeight: 400, marginBottom: '20px' }}>En curso & próximos</h3>
        {upcoming.length === 0 ? (
          <EmptyState />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {upcoming.map(o => <OrderRow key={o.id} order={o} />)}
          </div>
        )}
      </section>

      {/* Past */}
      {past.length > 0 && (
        <section>
          <h3 style={{ fontWeight: 400, marginBottom: '20px' }}>Historial</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {past.map(o => <OrderRow key={o.id} order={o} muted />)}
          </div>
        </section>
      )}
    </div>
  )
}

function OrderRow({ order, muted }) {
  return (
    <div style={{
      background: 'var(--paper)',
      border: '1px solid var(--line)',
      padding: '20px 24px',
      display: 'grid',
      gridTemplateColumns: '1fr auto',
      gap: '16px',
      opacity: muted ? 0.7 : 1
    }}>
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '6px' }}>
          <span className="eyebrow-dark" style={{ fontSize: '10px' }}>{order.id}</span>
          <span className={`badge ${statusColor[order.status]}`}>{statusLabel[order.status]}</span>
        </div>
        <div style={{ fontFamily: 'var(--serif)', fontSize: '1.25rem' }}>{order.serviceName}</div>
        <div style={{ fontSize: '13px', color: 'var(--graphite-500)', marginTop: '4px' }}>
          {order.qty} × · {fmtDateTime(order.scheduledFor)}
          {order.provider && ` · ${order.provider}`}
        </div>
        {order.notes && (
          <div style={{ fontSize: '13px', fontStyle: 'italic', color: 'var(--graphite-500)', marginTop: '8px' }}>
            "{order.notes}"
          </div>
        )}
      </div>
    </div>
  )
}

function EmptyState() {
  return (
    <div style={{
      padding: '48px',
      textAlign: 'center',
      background: 'var(--paper)',
      border: '1px dashed var(--line)'
    }}>
      <p className="serif-italic" style={{ marginBottom: '20px', color: 'var(--graphite-500)' }}>
        Sin pedidos por el momento. La casa está completamente a tu disposición.
      </p>
      <Link to="/casa/lifestyle" className="btn btn-ghost btn-sm">Explorar catálogo</Link>
    </div>
  )
}

function fmtDateTime(iso) {
  const d = new Date(iso)
  return d.toLocaleDateString('es-MX', {
    day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit'
  })
}
