import { useState } from 'react'
import { useData } from '../../context/DataContext.jsx'
import { statusLabel, statusColor } from '../../data/orders.js'
import { buildProviderNotification } from '../../lib/notify.js'
import NotificationPreview from '../../components/ui/NotificationPreview.jsx'

const COLUMNS = ['requested', 'confirmed', 'in-progress', 'completed']

export default function AdminOrders() {
  const { orders, providers, reservations, getServiceById, getProviderForService, setOrderStatus, assignOrderProvider } = useData()
  const [draggingId, setDraggingId] = useState(null)
  const [overCol, setOverCol] = useState(null)

  const resolveProvider = (order) =>
    providers.find(p => p.name === order.provider) || getProviderForService(order.serviceId) || null

  const handleDrop = (col) => {
    if (draggingId) {
      const o = orders.find(x => x.id === draggingId)
      if (o && o.status !== col) setOrderStatus(draggingId, col)
    }
    setDraggingId(null)
    setOverCol(null)
  }

  return (
    <div className="fade-up" style={{ padding: '40px 48px' }}>
      <header style={{ marginBottom: '32px' }}>
        <div className="eyebrow" style={{ marginBottom: '8px' }}>Operación · Pedidos</div>
        <h1 style={{ fontWeight: 400 }}>Pedidos de servicio</h1>
        <p className="serif-italic" style={{ marginTop: '4px' }}>
          Arrastra cada tarjeta para avanzar o regresar de etapa. Asigna proveedor y dispara la reserva con un clic.
        </p>
      </header>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '16px',
        minWidth: '900px',
        overflowX: 'auto'
      }} className="kanban">
        <style>{`
          @media (max-width: 1100px) {
            .kanban { grid-template-columns: repeat(2, 1fr) !important; min-width: auto !important; }
          }
          @media (max-width: 640px) {
            .kanban { grid-template-columns: 1fr !important; }
          }
        `}</style>

        {COLUMNS.map(col => {
          const items = orders.filter(o => o.status === col)
          const isOver = overCol === col && draggingId
          return (
            <div
              key={col}
              style={{ display: 'flex', flexDirection: 'column' }}
              onDragOver={e => { e.preventDefault(); e.dataTransfer.dropEffect = 'move'; if (overCol !== col) setOverCol(col) }}
              onDragLeave={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOverCol(c => (c === col ? null : c)) }}
              onDrop={e => { e.preventDefault(); handleDrop(col) }}
            >
              <div style={{
                padding: '14px 16px',
                background: col === 'requested' ? 'var(--graphite)' : 'var(--bone-100)',
                color: col === 'requested' ? 'var(--bone-50)' : 'var(--graphite)',
                marginBottom: '12px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span style={{ fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', fontWeight: 600 }}>
                  {statusLabel[col]}
                </span>
                <span style={{ fontFamily: 'var(--serif)', fontSize: '1.1rem' }}>{items.length}</span>
              </div>

              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                flex: 1,
                minHeight: '120px',
                padding: '4px',
                borderRadius: 'var(--radius)',
                border: isOver ? '1.5px dashed var(--bronze)' : '1.5px dashed transparent',
                background: isOver ? 'var(--bronze-soft)' : 'transparent',
                transition: 'background 0.15s, border-color 0.15s'
              }}>
                {items.map(o => (
                  <OrderCard
                    key={o.id}
                    order={o}
                    col={col}
                    providers={providers}
                    provider={resolveProvider(o)}
                    service={getServiceById(o.serviceId)}
                    residence={reservations.find(r => r.id === o.reservationId)?.residence}
                    dragging={draggingId === o.id}
                    onDragStart={() => setDraggingId(o.id)}
                    onDragEnd={() => { setDraggingId(null); setOverCol(null) }}
                    onAssign={assignOrderProvider}
                    onMove={setOrderStatus}
                  />
                ))}

                {items.length === 0 && (
                  <div style={{
                    padding: '20px',
                    textAlign: 'center',
                    fontSize: '12px',
                    color: isOver ? 'var(--bronze-dark)' : 'var(--graphite-300)',
                    fontStyle: 'italic',
                    border: '1px dashed var(--line)',
                    borderColor: isOver ? 'transparent' : 'var(--line)'
                  }}>{isOver ? 'Soltar aquí' : 'Sin pedidos'}</div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function OrderCard({ order, col, providers, provider, service, residence, dragging, onDragStart, onDragEnd, onAssign, onMove }) {
  const [preview, setPreview] = useState(null) // 'whatsapp' | 'email' | null
  const notif = order.provider && provider
    ? buildProviderNotification({ order, provider, service, residence })
    : null

  const idx = COLUMNS.indexOf(col)
  const prev = COLUMNS[idx - 1]
  const next = COLUMNS[idx + 1]

  return (
    <article
      draggable
      onDragStart={e => { e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', order.id); onDragStart() }}
      onDragEnd={onDragEnd}
      style={{
        background: 'var(--paper)',
        border: '1px solid var(--line)',
        padding: '16px',
        fontSize: '13px',
        cursor: 'grab',
        opacity: dragging ? 0.4 : 1,
        boxShadow: dragging ? 'var(--shadow-lg)' : 'none',
        transition: 'opacity 0.15s'
      }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
        <span style={{ fontSize: '10px', color: 'var(--graphite-500)', fontFamily: 'monospace', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ color: 'var(--graphite-200)', fontSize: '13px', lineHeight: 1 }} title="Arrastra para mover">⠿</span>
          {order.id}
        </span>
        <span className={`badge ${statusColor[order.status]}`} style={{ fontSize: '8px' }}>{statusLabel[order.status]}</span>
      </div>

      <div style={{ fontFamily: 'var(--serif)', fontSize: '1.05rem', lineHeight: 1.25, marginBottom: '4px' }}>
        {order.serviceName}
      </div>
      <div style={{ fontSize: '12px', color: 'var(--graphite-500)', marginBottom: '8px' }}>
        {order.guest} · {order.qty}×
      </div>
      <div style={{ fontSize: '11px', color: 'var(--bronze-dark)', marginBottom: '10px' }}>
        {fmtDT(order.scheduledFor)}
      </div>

      {order.notes && (
        <div style={{
          fontStyle: 'italic',
          fontSize: '12px',
          color: 'var(--graphite-500)',
          borderLeft: '2px solid var(--bronze)',
          paddingLeft: '8px',
          marginBottom: '12px'
        }}>
          "{order.notes}"
        </div>
      )}

      {!order.provider && (
        <select
          onChange={e => onAssign(order.id, e.target.value)}
          defaultValue=""
          style={{
            width: '100%',
            padding: '6px 8px',
            fontSize: '11px',
            border: '1px solid var(--line)',
            background: 'var(--bone-50)',
            marginBottom: '8px'
          }}>
          <option value="" disabled>Asignar proveedor…</option>
          {providers.map(p => (
            <option key={p.id} value={p.name}>{p.name}</option>
          ))}
        </select>
      )}

      {order.provider && (
        <div style={{
          fontSize: '11px',
          padding: '6px 8px',
          background: 'var(--bone-100)',
          marginBottom: '8px'
        }}>
          Proveedor: <strong>{order.provider}</strong>
        </div>
      )}

      {notif && (provider?.phone || provider?.email) && (
        <div style={{ display: 'flex', gap: '6px', marginBottom: '8px' }}>
          {provider?.phone && (
            <button
              onClick={() => setPreview('whatsapp')}
              className="btn btn-sm"
              style={{ flex: 1, fontSize: '10px', background: '#1f7a4d', color: '#fff', padding: '8px 6px' }}>
              WhatsApp
            </button>
          )}
          {provider?.email && (
            <button
              onClick={() => setPreview('email')}
              className="btn btn-sm btn-ghost"
              style={{ flex: 1, fontSize: '10px', padding: '8px 6px' }}>
              Correo
            </button>
          )}
        </div>
      )}

      {order.provider && !notif && (
        <div style={{ fontSize: '10px', color: 'var(--graphite-300)', fontStyle: 'italic', marginBottom: '8px' }}>
          Proveedor sin teléfono/correo en su ficha.
        </div>
      )}

      {/* Avanzar / regresar (respaldo táctil del drag & drop) */}
      <div style={{ display: 'flex', gap: '6px' }}>
        {prev && (
          <button
            onClick={() => onMove(order.id, prev)}
            className="btn btn-sm btn-ghost"
            title={`Regresar a ${statusLabel[prev]}`}
            style={{ fontSize: '11px', padding: '8px 10px' }}>
            ←
          </button>
        )}
        {next && (
          <button
            onClick={() => onMove(order.id, next)}
            className="btn btn-sm btn-ghost-bronze"
            style={{ flex: 1, fontSize: '10px' }}>
            Avanzar →
          </button>
        )}
      </div>

      {preview && notif && (
        <NotificationPreview
          channel={preview}
          provider={provider}
          subject={notif.subject}
          body={notif.body}
          folio={notif.folio}
          onClose={() => setPreview(null)}
        />
      )}
    </article>
  )
}

function fmtDT(iso) {
  if (!iso) return 'Sin fecha'
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleDateString('es-MX', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })
}
