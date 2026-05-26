import { useState } from 'react'
import { useData, isBrandOwned } from '../../context/DataContext.jsx'
import { Modal } from '../../components/ui/Modal.jsx'

const STATUS = {
  active: { label: 'Activo', cls: 'badge-success' },
  review: { label: 'En revisión', cls: 'badge-warn' },
  inactive: { label: 'Inactivo', cls: 'badge-error' }
}

const PROVIDER_TYPES = ['Gastronomía', 'Wellness', 'Producción', 'Concierge', 'Tours', 'Mixología', 'Celebraciones', 'Logística']

export default function AdminProviders() {
  const { providers, services, getServiceById, toggleProviderStatus, addProvider } = useData()
  const [selected, setSelected] = useState(null)
  const [showForm, setShowForm] = useState(false)

  return (
    <div className="fade-up" style={{ padding: '40px 48px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <div className="eyebrow" style={{ marginBottom: '8px' }}>Operación · Proveedores</div>
          <h1 style={{ fontWeight: 400 }}>Red de proveedores</h1>
          <p className="serif-italic" style={{ marginTop: '4px' }}>
            {providers.length} aliados curados — la cara invisible del lujo Stadix.
          </p>
        </div>
        <button className="btn btn-primary btn-sm" onClick={() => setShowForm(true)}>+ Nuevo proveedor</button>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '16px' }}>
        {providers.map(p => (
          <article key={p.id} className="card" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '14px' }}>
              <div>
                <div className="eyebrow" style={{ fontSize: '10px', marginBottom: '6px' }}>{p.type}</div>
                <h4 style={{ fontWeight: 400, lineHeight: 1.2 }}>{p.name}</h4>
              </div>
              <span className={`badge ${STATUS[p.status].cls}`}>{STATUS[p.status].label}</span>
            </div>

            <div style={{ borderTop: '1px solid var(--line)', paddingTop: '14px', marginBottom: '14px', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '12px' }}>
              <div><strong style={{ color: 'var(--graphite-500)', fontWeight: 500 }}>{p.contact}</strong></div>
              <div style={{ color: 'var(--graphite-500)' }}>{p.email}</div>
              <div style={{ color: 'var(--graphite-500)' }}>{p.phone}</div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <div>
                <div style={{ fontSize: '10px', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--graphite-500)' }}>Rating</div>
                <div style={{ fontFamily: 'var(--serif)', fontSize: '1.4rem', color: 'var(--bronze-dark)' }}>
                  {p.rating} <span style={{ fontSize: '11px', color: 'var(--graphite-500)' }}>/ 5</span>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '10px', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--graphite-500)' }}>Servicios</div>
                <div style={{ fontFamily: 'var(--serif)', fontSize: '1.4rem' }}>{p.services.length}</div>
              </div>
            </div>

            <div style={{ fontSize: '11px', color: 'var(--graphite-500)', borderTop: '1px solid var(--line)', paddingTop: '12px', marginBottom: '14px' }}>
              Contrato hasta: <strong>{fmtDate(p.contractEnd)}</strong>
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              <button className="btn btn-ghost btn-sm" style={{ flex: 1, fontSize: '10px' }} onClick={() => setSelected(p)}>
                Ver detalle
              </button>
              <button onClick={() => toggleProviderStatus(p.id)} className="btn btn-ghost-bronze btn-sm" style={{ fontSize: '10px' }}>
                {p.status === 'active' ? 'Pausar' : 'Activar'}
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Detail modal */}
      {selected && (
        <Modal onClose={() => setSelected(null)}>
          <div className="eyebrow" style={{ marginBottom: '8px' }}>{selected.type}</div>
          <h2 style={{ fontWeight: 400, marginBottom: '6px' }}>{selected.name}</h2>
          <p className="serif-italic" style={{ marginBottom: '24px' }}>{selected.contact}</p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px', marginBottom: '24px' }}>
            <DetailField label="Email" value={selected.email} />
            <DetailField label="Teléfono" value={selected.phone} />
            <DetailField label="Rating" value={`${selected.rating} / 5`} />
            <DetailField label="Status" value={STATUS[selected.status].label} />
            <DetailField label="Contrato hasta" value={fmtDate(selected.contractEnd)} />
            <DetailField label="Servicios asignados" value={selected.services.length} />
          </div>

          <div className="divider" />
          <div className="eyebrow-dark" style={{ marginBottom: '12px' }}>Servicios que provee</div>
          {selected.services.length === 0 ? (
            <p className="serif-italic" style={{ color: 'var(--graphite-500)' }}>Sin servicios asignados todavía.</p>
          ) : (
            <ul style={{ listStyle: 'none' }}>
              {selected.services.map(sid => {
                const svc = getServiceById(sid)
                return (
                  <li key={sid} style={{ padding: '10px 0', borderBottom: '1px solid var(--line)', fontSize: '13px', display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
                    <span>{svc ? svc.name : sid}</span>
                    {svc && <span style={{ color: 'var(--graphite-500)', fontSize: '12px' }}>{svc.category}</span>}
                  </li>
                )
              })}
            </ul>
          )}
        </Modal>
      )}

      {showForm && (
        <NewProviderForm
          services={services}
          types={PROVIDER_TYPES}
          onClose={() => setShowForm(false)}
          onSave={(data) => { addProvider(data); setShowForm(false) }}
        />
      )}
    </div>
  )
}

function NewProviderForm({ services, types, onClose, onSave }) {
  const [form, setForm] = useState({
    name: '', type: 'Gastronomía', contact: '', email: '', phone: '', contractEnd: '', rating: 5.0
  })
  const [chosen, setChosen] = useState([])
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const assignable = services.filter(s => !isBrandOwned(s))
  const toggle = (id) => setChosen(c => c.includes(id) ? c.filter(x => x !== id) : [...c, id])

  const submit = (e) => {
    e.preventDefault()
    if (!form.name.trim()) return
    onSave({ ...form, services: chosen })
  }

  return (
    <Modal onClose={onClose} width={640}>
      <h2 style={{ fontWeight: 400, marginBottom: '6px' }}>Nuevo proveedor</h2>
      <p className="serif-italic" style={{ marginBottom: '24px' }}>Marca los servicios del catálogo que este aliado cubrirá.</p>
      <form onSubmit={submit}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
          <div><label className="label">Nombre comercial *</label><input className="input" value={form.name} onChange={e => set('name', e.target.value)} autoFocus /></div>
          <div><label className="label">Tipo</label>
            <select className="input" value={form.type} onChange={e => set('type', e.target.value)}>
              {types.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div><label className="label">Contacto</label><input className="input" value={form.contact} onChange={e => set('contact', e.target.value)} /></div>
          <div><label className="label">Email</label><input className="input" type="email" value={form.email} onChange={e => set('email', e.target.value)} /></div>
          <div><label className="label">Teléfono (con lada país)</label><input className="input" value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="+52 55 0000 0000" /></div>
          <div><label className="label">Vigencia contrato</label><input className="input" type="date" value={form.contractEnd} onChange={e => set('contractEnd', e.target.value)} /></div>
        </div>

        <div style={{ marginTop: '20px' }}>
          <label className="label">Servicios que provee ({chosen.length} seleccionados)</label>
          <div style={{ maxHeight: '220px', overflow: 'auto', border: '1px solid var(--line)', padding: '8px', background: 'var(--bone-50)' }}>
            {assignable.map(s => (
              <label key={s.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '7px 8px', fontSize: '13px', cursor: 'pointer', borderRadius: 'var(--radius)' }}>
                <input type="checkbox" checked={chosen.includes(s.id)} onChange={() => toggle(s.id)} />
                <span style={{ fontWeight: 500 }}>{s.name}</span>
                <span style={{ color: 'var(--graphite-500)', fontSize: '11px', marginLeft: 'auto' }}>{s.category}</span>
              </label>
            ))}
          </div>
          <p style={{ fontSize: '11px', color: 'var(--graphite-500)', marginTop: '6px', fontStyle: 'italic' }}>
            Asignar un servicio aquí lo reasigna desde cualquier otro proveedor (un servicio, un dueño).
          </p>
        </div>

        <div style={{ display: 'flex', gap: '12px', marginTop: '24px', justifyContent: 'flex-end' }}>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onClose}>Cancelar</button>
          <button type="submit" className="btn btn-primary btn-sm">Guardar proveedor</button>
        </div>
      </form>
    </Modal>
  )
}

function DetailField({ label, value }) {
  return (
    <div>
      <div style={{ fontSize: '10px', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--graphite-500)', marginBottom: '6px' }}>
        {label}
      </div>
      <div style={{ fontSize: '14px' }}>{value}</div>
    </div>
  )
}

function fmtDate(iso) {
  if (!iso) return '—'
  return new Date(iso).toLocaleDateString('es-MX', { day: '2-digit', month: 'short', year: 'numeric' })
}
