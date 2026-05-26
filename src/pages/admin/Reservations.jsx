import { useState } from 'react'
import { reservations as initial } from '../../data/reservations.js'

const STATUS_BADGE = {
  confirmed: 'badge',
  'in-house': 'badge-success',
  pending: 'badge-warn',
  completed: 'badge-graphite',
  cancelled: 'badge-error'
}

const STATUS_LABEL = {
  confirmed: 'Confirmada',
  'in-house': 'En casa',
  pending: 'Pendiente pago',
  completed: 'Completada',
  cancelled: 'Cancelada'
}

export default function AdminReservations() {
  const [list] = useState(initial)
  const [filter, setFilter] = useState('all')
  const [view, setView] = useState('list') // list | calendar

  const filtered = filter === 'all' ? list : list.filter(r => r.status === filter)

  return (
    <div className="fade-up" style={{ padding: '40px 48px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <div className="eyebrow" style={{ marginBottom: '8px' }}>Operación · Reservas</div>
          <h1 style={{ fontWeight: 400 }}>Reservas</h1>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <div style={{ display: 'flex', border: '1px solid var(--line)' }}>
            <button
              onClick={() => setView('list')}
              className="btn btn-sm"
              style={{
                background: view === 'list' ? 'var(--graphite)' : 'transparent',
                color: view === 'list' ? 'var(--bone-50)' : 'var(--graphite)',
                borderRadius: 0
              }}>Lista</button>
            <button
              onClick={() => setView('calendar')}
              className="btn btn-sm"
              style={{
                background: view === 'calendar' ? 'var(--graphite)' : 'transparent',
                color: view === 'calendar' ? 'var(--bone-50)' : 'var(--graphite)',
                borderRadius: 0
              }}>Calendario</button>
          </div>
          <button className="btn btn-primary btn-sm">+ Nueva reserva</button>
        </div>
      </header>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '24px', flexWrap: 'wrap' }}>
        {[
          { v: 'all', l: 'Todas' },
          { v: 'in-house', l: 'En casa' },
          { v: 'confirmed', l: 'Confirmadas' },
          { v: 'pending', l: 'Pendientes' },
          { v: 'completed', l: 'Completadas' }
        ].map(o => (
          <button key={o.v} onClick={() => setFilter(o.v)} style={{
            padding: '8px 16px',
            fontSize: '12px',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            background: filter === o.v ? 'var(--graphite)' : 'transparent',
            color: filter === o.v ? 'var(--bone-50)' : 'var(--graphite-500)',
            border: '1px solid ' + (filter === o.v ? 'var(--graphite)' : 'var(--line)'),
            borderRadius: '999px'
          }}>{o.l}</button>
        ))}
      </div>

      {view === 'list' && (
        <div style={{ background: 'var(--paper)', border: '1px solid var(--line)' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
            <thead>
              <tr style={{ background: 'var(--bone-100)' }}>
                {['ID', 'Huésped', 'Residencia', 'Check-in', 'Check-out', 'Pax', 'Total', 'Estado'].map(h => (
                  <th key={h} style={{
                    padding: '14px 18px',
                    textAlign: 'left',
                    fontSize: '10px',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: 'var(--graphite-500)',
                    fontWeight: 500,
                    borderBottom: '1px solid var(--line)'
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(r => (
                <tr key={r.id} style={{ borderBottom: '1px solid var(--line)', transition: 'background 0.15s' }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'var(--bone-100)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
                  <td style={{ padding: '16px 18px', fontFamily: 'monospace', fontSize: '12px', color: 'var(--graphite-500)' }}>{r.id}</td>
                  <td style={{ padding: '16px 18px' }}>
                    <div style={{ fontWeight: 500 }}>{r.guest}</div>
                    <div style={{ fontSize: '11px', color: 'var(--graphite-500)' }}>{r.email}</div>
                  </td>
                  <td style={{ padding: '16px 18px', fontFamily: 'var(--serif)' }}>{r.residence}</td>
                  <td style={{ padding: '16px 18px' }}>{fmtDate(r.checkIn)}</td>
                  <td style={{ padding: '16px 18px' }}>{fmtDate(r.checkOut)}</td>
                  <td style={{ padding: '16px 18px' }}>{r.pax}</td>
                  <td style={{ padding: '16px 18px', fontFamily: 'var(--serif)', fontSize: '14px' }}>
                    ${r.total.toLocaleString('es-MX')}
                  </td>
                  <td style={{ padding: '16px 18px' }}>
                    <span className={`badge ${STATUS_BADGE[r.status]}`}>{STATUS_LABEL[r.status]}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {view === 'calendar' && <CalendarView reservations={filtered} />}
    </div>
  )
}

function CalendarView({ reservations }) {
  const today = new Date('2026-05-26')
  const days = []
  for (let i = 0; i < 35; i++) {
    const d = new Date(today)
    d.setDate(today.getDate() + i)
    days.push(d)
  }

  return (
    <div style={{ background: 'var(--paper)', border: '1px solid var(--line)', padding: '24px' }}>
      <div style={{ marginBottom: '20px' }}>
        <h3 style={{ fontWeight: 400 }}>Junio 2026 (próximos 35 días)</h3>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '2px', marginBottom: '12px' }}>
        {['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map(d => (
          <div key={d} style={{
            padding: '8px',
            fontSize: '10px',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'var(--graphite-500)',
            textAlign: 'center',
            fontWeight: 500
          }}>{d}</div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '2px' }}>
        {days.map((d, i) => {
          const iso = d.toISOString().slice(0, 10)
          const occ = reservations.filter(r => iso >= r.checkIn && iso < r.checkOut)
          return (
            <div key={i} style={{
              background: 'var(--bone-50)',
              padding: '8px',
              minHeight: '70px',
              border: '1px solid var(--line)',
              fontSize: '11px'
            }}>
              <div style={{ fontWeight: 500, marginBottom: '4px' }}>{d.getDate()}</div>
              {occ.map(r => (
                <div key={r.id} style={{
                  padding: '2px 4px',
                  fontSize: '9px',
                  background: r.residence === 'Main Villa' ? 'var(--bronze)' : 'var(--graphite)',
                  color: 'var(--bone-50)',
                  marginBottom: '2px',
                  letterSpacing: '0.04em',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis'
                }}>{r.guest.split(' ')[0]}</div>
              ))}
            </div>
          )
        })}
      </div>

      <div style={{ marginTop: '16px', display: 'flex', gap: '16px', fontSize: '11px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ width: '10px', height: '10px', background: 'var(--bronze)' }} /> Main Villa
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ width: '10px', height: '10px', background: 'var(--graphite)' }} /> Luxe Loft
        </div>
      </div>
    </div>
  )
}

function fmtDate(iso) {
  return new Date(iso).toLocaleDateString('es-MX', { day: '2-digit', month: 'short', year: 'numeric' })
}
