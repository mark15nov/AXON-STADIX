import { useState } from 'react'
import { useData, isBrandOwned, BRAND } from '../../context/DataContext.jsx'
import { Modal } from '../../components/ui/Modal.jsx'

const LINE_LABEL = { lifestyle: 'Lifestyle', business: 'Business' }

export default function AdminCatalog() {
  const { services, providers, toggleService, addService, assignServiceProvider, getProviderForService } = useData()
  const [line, setLine] = useState('all')
  const [query, setQuery] = useState('')
  const [showForm, setShowForm] = useState(false)

  const filtered = services.filter(s => {
    if (line !== 'all' && s.line !== line) return false
    if (query && !`${s.name} ${s.category}`.toLowerCase().includes(query.toLowerCase())) return false
    return true
  })

  const totalLifestyle = services.filter(s => s.line === 'lifestyle').length
  const totalBusiness = services.filter(s => s.line === 'business').length
  const sinProveedor = services.filter(s => !isBrandOwned(s) && !getProviderForService(s.id)).length

  return (
    <div className="fade-up" style={{ padding: '40px 48px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <div className="eyebrow" style={{ marginBottom: '8px' }}>Operación · Catálogo</div>
          <h1 style={{ fontWeight: 400 }}>Catálogo de servicios</h1>
          <p className="serif-italic" style={{ marginTop: '4px' }}>
            {totalLifestyle} en Lifestyle · {totalBusiness} en Business
          </p>
        </div>
        <button className="btn btn-primary btn-sm" onClick={() => setShowForm(true)}>+ Nuevo servicio</button>
      </header>

      {sinProveedor > 0 && (
        <div style={{
          background: 'rgba(176, 122, 44, 0.12)',
          border: '1px solid rgba(176, 122, 44, 0.35)',
          color: '#8a5d1d',
          padding: '12px 18px',
          marginBottom: '20px',
          fontSize: '13px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          <strong>{sinProveedor}</strong> servicio{sinProveedor > 1 ? 's' : ''} sin proveedor asignado. Asígnalos en la columna <strong>Proveedor</strong>.
        </div>
      )}

      <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ display: 'flex', border: '1px solid var(--line)' }}>
          {[
            { v: 'all', l: 'Todos' },
            { v: 'lifestyle', l: 'Lifestyle' },
            { v: 'business', l: 'Business' }
          ].map(o => (
            <button key={o.v} onClick={() => setLine(o.v)} style={{
              padding: '10px 18px',
              fontSize: '11px',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              background: line === o.v ? 'var(--graphite)' : 'transparent',
              color: line === o.v ? 'var(--bone-50)' : 'var(--graphite)'
            }}>{o.l}</button>
          ))}
        </div>
        <input
          className="input"
          placeholder="Buscar servicio o categoría…"
          value={query}
          onChange={e => setQuery(e.target.value)}
          style={{ maxWidth: '320px' }}
        />
      </div>

      <div style={{ background: 'var(--paper)', border: '1px solid var(--line)', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', minWidth: '880px' }}>
          <thead>
            <tr style={{ background: 'var(--bone-100)' }}>
              {['Servicio', 'Línea', 'Categoría', 'Precio', 'Proveedor', 'Reservable', 'Estado'].map(h => (
                <th key={h} style={{
                  padding: '14px 18px',
                  textAlign: 'left',
                  fontSize: '10px',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--graphite-500)',
                  fontWeight: 500
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(s => {
              const provider = getProviderForService(s.id)
              return (
                <tr key={s.id} style={{ borderTop: '1px solid var(--line)', opacity: s.active ? 1 : 0.5 }}>
                  <td style={{ padding: '16px 18px' }}>
                    <div style={{ fontWeight: 500 }}>{s.name}</div>
                    <div style={{ fontSize: '11px', color: 'var(--graphite-500)' }}>{s.subtitle}</div>
                  </td>
                  <td style={{ padding: '16px 18px' }}>
                    <span className={s.line === 'lifestyle' ? 'badge' : 'badge badge-graphite'}>
                      {LINE_LABEL[s.line]}
                    </span>
                  </td>
                  <td style={{ padding: '16px 18px', fontSize: '12px', color: 'var(--graphite-500)' }}>{s.category}</td>
                  <td style={{ padding: '16px 18px' }}>
                    <div style={{ fontFamily: 'var(--serif)', fontSize: '1.6rem', lineHeight: 1, color: 'var(--graphite)' }}>
                      {s.price > 0 ? `$${s.price.toLocaleString('es-MX')}` : '—'}
                    </div>
                    <div style={{ fontSize: '11px', color: 'var(--graphite-500)', marginTop: '4px' }}>{s.unit}</div>
                  </td>
                  <td style={{ padding: '16px 18px', minWidth: '180px' }}>
                    <ProviderCell service={s} provider={provider} providers={providers} onAssign={assignServiceProvider} />
                  </td>
                  <td style={{ padding: '16px 18px' }}>
                    {s.bookable ? '✓' : <span style={{ color: 'var(--graphite-300)' }}>cotización</span>}
                  </td>
                  <td style={{ padding: '16px 18px' }}>
                    <button
                      onClick={() => toggleService(s.id)}
                      style={{
                        width: '38px',
                        height: '20px',
                        background: s.active ? 'var(--bronze)' : 'var(--graphite-200)',
                        borderRadius: '999px',
                        position: 'relative',
                        transition: 'background 0.2s'
                      }}>
                      <span style={{
                        position: 'absolute',
                        top: '2px',
                        left: s.active ? '20px' : '2px',
                        width: '16px',
                        height: '16px',
                        background: 'var(--bone-50)',
                        borderRadius: '50%',
                        transition: 'left 0.2s'
                      }} />
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {showForm && (
        <NewServiceForm
          providers={providers}
          onClose={() => setShowForm(false)}
          onSave={(data) => { addService(data); setShowForm(false) }}
        />
      )}
    </div>
  )
}

function ProviderCell({ service, provider, providers, onAssign }) {
  if (isBrandOwned(service)) {
    return (
      <span className="badge badge-graphite" title="La estadía pertenece a la marca">
        {BRAND.name} · Marca
      </span>
    )
  }
  const unassigned = !provider
  return (
    <select
      value={provider?.id || ''}
      onChange={e => onAssign(service.id, e.target.value)}
      style={{
        width: '100%',
        padding: '8px 10px',
        fontSize: '12px',
        border: '1px solid ' + (unassigned ? 'rgba(176, 122, 44, 0.55)' : 'var(--line)'),
        background: unassigned ? 'rgba(176, 122, 44, 0.10)' : 'var(--bone-50)',
        color: unassigned ? '#8a5d1d' : 'var(--graphite)',
        borderRadius: 'var(--radius)',
        cursor: 'pointer'
      }}>
      <option value="" disabled>⚠ Sin proveedor — asignar…</option>
      {providers.map(p => (
        <option key={p.id} value={p.id}>{p.name}</option>
      ))}
    </select>
  )
}

const CATEGORIES = {
  lifestyle: ['Residencias Privadas', 'Gastronómicas In-House', 'Bienestar & Salud', 'Concierge', 'Celebraciones', 'Tours VIP Externos'],
  business: ['Venue Corporativo', 'Producción (by Kaivo)', 'Catering Corporativo', 'Brand Experience', 'Logística & VIP']
}

function NewServiceForm({ providers, onClose, onSave }) {
  const [form, setForm] = useState({
    name: '', line: 'lifestyle', category: 'Gastronómicas In-House',
    subtitle: '', description: '', price: '', unit: 'servicio',
    bookable: true, providerId: '', tags: ''
  })
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))
  const brandService = form.category === 'Residencias Privadas'

  const submit = (e) => {
    e.preventDefault()
    if (!form.name.trim()) return
    onSave({
      ...form,
      tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
      providerId: brandService ? '' : form.providerId
    })
  }

  return (
    <Modal onClose={onClose}>
      <h2 style={{ fontWeight: 400, marginBottom: '6px' }}>Nuevo servicio</h2>
      <p className="serif-italic" style={{ marginBottom: '24px' }}>Cada servicio necesita proveedor, salvo las residencias (marca).</p>
      <form onSubmit={submit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
        <div style={{ gridColumn: '1 / -1' }}>
          <label className="label">Nombre del servicio *</label>
          <input className="input" value={form.name} onChange={e => set('name', e.target.value)} autoFocus />
        </div>
        <div>
          <label className="label">Línea</label>
          <select className="input" value={form.line} onChange={e => {
            const line = e.target.value
            set('line', line)
            set('category', CATEGORIES[line][0])
          }}>
            <option value="lifestyle">Lifestyle</option>
            <option value="business">Business</option>
          </select>
        </div>
        <div>
          <label className="label">Categoría</label>
          <select className="input" value={form.category} onChange={e => set('category', e.target.value)}>
            {CATEGORIES[form.line].map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div style={{ gridColumn: '1 / -1' }}>
          <label className="label">Subtítulo</label>
          <input className="input" value={form.subtitle} onChange={e => set('subtitle', e.target.value)} />
        </div>
        <div style={{ gridColumn: '1 / -1' }}>
          <label className="label">Descripción</label>
          <textarea className="input" rows="2" value={form.description} onChange={e => set('description', e.target.value)} />
        </div>
        <div>
          <label className="label">Precio (MXN) — 0 = a cotizar</label>
          <input className="input" type="number" min="0" value={form.price} onChange={e => set('price', e.target.value)} />
        </div>
        <div>
          <label className="label">Unidad</label>
          <input className="input" value={form.unit} onChange={e => set('unit', e.target.value)} placeholder="noche, persona, evento…" />
        </div>
        <div style={{ gridColumn: '1 / -1' }}>
          <label className="label">Tags (separados por coma)</label>
          <input className="input" value={form.tags} onChange={e => set('tags', e.target.value)} placeholder="Privado, 3 horas, Chef" />
        </div>
        <div style={{ gridColumn: '1 / -1' }}>
          <label className="label">Proveedor asignado {brandService && '· (no aplica: residencia de marca)'}</label>
          <select
            className="input"
            value={form.providerId}
            disabled={brandService}
            onChange={e => set('providerId', e.target.value)}
            style={brandService ? { opacity: 0.5 } : undefined}>
            <option value="">— Asignar después —</option>
            {providers.map(p => <option key={p.id} value={p.id}>{p.name} · {p.type}</option>)}
          </select>
        </div>
        <label style={{ gridColumn: '1 / -1', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}>
          <input type="checkbox" checked={form.bookable} onChange={e => set('bookable', e.target.checked)} />
          Reservable directo (sin cotización)
        </label>
        <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '12px', marginTop: '8px', justifyContent: 'flex-end' }}>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onClose}>Cancelar</button>
          <button type="submit" className="btn btn-primary btn-sm">Guardar servicio</button>
        </div>
      </form>
    </Modal>
  )
}
