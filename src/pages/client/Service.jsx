import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useData, isBrandOwned, BRAND } from '../../context/DataContext.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { buildProviderNotification } from '../../lib/notify.js'
import ServiceArt from '../../components/ui/ServiceArt.jsx'
import NotificationPreview from '../../components/ui/NotificationPreview.jsx'

export default function ClientService() {
  const { id } = useParams()
  const { user } = useAuth()
  const { getServiceById, getProviderForService, addOrder } = useData()
  const service = getServiceById(id)
  const [qty, setQty] = useState(2)
  const [when, setWhen] = useState('')
  const [notes, setNotes] = useState('')
  const [confirmation, setConfirmation] = useState(null)

  if (!service) {
    return (
      <div className="container" style={{ padding: '80px 32px' }}>
        <p>Servicio no encontrado.</p>
        <Link to="/casa" className="btn btn-ghost btn-sm" style={{ marginTop: '20px' }}>Volver</Link>
      </div>
    )
  }

  // Secret room is gated
  if (service.secret) {
    return (
      <div className="container" style={{ padding: '80px 32px', textAlign: 'center', maxWidth: '600px' }}>
        <div className="eyebrow">Solo por invitación</div>
        <h2 style={{ margin: '20px 0' }}>{service.name}</h2>
        <p className="serif-italic" style={{ marginBottom: '32px' }}>
          The Secret Room solicita contraseña. Acércate al concierge o entra al portal cerrado.
        </p>
        <Link to="/casa/secret-room" className="btn btn-primary">Entrar a la puerta secreta</Link>
      </div>
    )
  }

  const submit = (e) => {
    e.preventDefault()
    const provider = isBrandOwned(service) ? null : getProviderForService(service.id)
    const order = addOrder({
      reservationId: user?.reservationId || null,
      guest: user?.name || 'Huésped',
      serviceId: service.id,
      serviceName: service.name,
      qty,
      scheduledFor: when,
      notes,
      provider: provider?.name || (isBrandOwned(service) ? BRAND.name : null)
    })

    const notif = provider
      ? buildProviderNotification({ order, provider, service, residence: user?.residence })
      : null

    setConfirmation({ order, provider, notif })
  }

  return (
    <div className="client-page fade-up">
      <Link to={`/casa/${service.line}`} className="eyebrow-dark" style={{ display: 'inline-block', marginBottom: '24px' }}>
        ← Volver a {service.line === 'lifestyle' ? 'Lifestyle' : 'Productions'}
      </Link>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(340px, 100%), 1fr))',
        gap: '40px'
      }}>
        <div>
          <div style={{ background: 'var(--cream)', padding: '12px', border: '1px solid var(--line)' }}>
            <ServiceArt name={service.image} height={360} bg="transparent" />
          </div>
        </div>

        <div>
          <div className="eyebrow" style={{ marginBottom: '12px' }}>{service.category}</div>
          <h1 style={{ fontWeight: 400, marginBottom: '6px' }}>{service.name}</h1>
          <p className="serif-italic" style={{ fontSize: '1.15rem', marginBottom: '24px' }}>{service.subtitle}</p>

          <div className="gold-line" style={{ marginBottom: '24px' }} />

          <p style={{ color: 'var(--graphite-500)', lineHeight: 1.7, marginBottom: '24px' }}>
            {service.description}
          </p>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '32px' }}>
            {service.tags.map(t => (
              <span key={t} className="badge">{t}</span>
            ))}
          </div>

          <div style={{
            background: 'var(--paper)',
            border: '1px solid var(--line)',
            padding: '28px',
            marginBottom: '24px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '20px' }}>
              <div>
                <div className="eyebrow-dark" style={{ fontSize: '10px', marginBottom: '4px' }}>Inversión</div>
                <div style={{ fontFamily: 'var(--serif)', fontSize: '2.6rem', lineHeight: 1, color: 'var(--graphite)' }}>
                  {service.price > 0 ? `$${service.price.toLocaleString('es-MX')}` : 'A consulta'}
                </div>
                <div style={{ fontSize: '12px', color: 'var(--graphite-500)', marginTop: '6px' }}>{service.unit}</div>
              </div>
              {!service.bookable && (
                <span className="badge badge-warn">Requiere cotización</span>
              )}
            </div>

            {confirmation ? (
              <Confirmation {...confirmation} bookable={service.bookable} />
            ) : (
              <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {service.bookable && (
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                    <div>
                      <label className="label">Personas / cantidad</label>
                      <input
                        type="number"
                        className="input"
                        value={qty}
                        min="1"
                        onChange={e => setQty(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="label">Fecha & hora</label>
                      <input
                        type="datetime-local"
                        className="input"
                        value={when}
                        onChange={e => setWhen(e.target.value)}
                      />
                    </div>
                  </div>
                )}
                <div>
                  <label className="label">{service.bookable ? 'Notas para el concierge' : 'Tu solicitud'}</label>
                  <textarea
                    className="input"
                    rows="3"
                    value={notes}
                    onChange={e => setNotes(e.target.value)}
                    placeholder={service.bookable ? 'Alergias, preferencias, peticiones especiales…' : 'Cuéntanos qué buscas para enviarte una propuesta.'}
                  />
                </div>
                <button type="submit" className="btn btn-primary" style={{ marginTop: '8px' }}>
                  {service.bookable ? 'Solicitar servicio' : 'Pedir cotización'}
                </button>
              </form>
            )}
          </div>

          <p style={{ fontSize: '12px', color: 'var(--graphite-500)', fontStyle: 'italic' }}>
            Tu solicitud llega al equipo de concierge Stadix. Recibirás confirmación en menos de 30 minutos.
          </p>
        </div>
      </div>
    </div>
  )
}

function Confirmation({ order, provider, notif }) {
  const [preview, setPreview] = useState(null) // 'whatsapp' | 'email' | null
  return (
    <div style={{
      padding: '20px',
      background: 'rgba(107, 122, 79, 0.12)',
      border: '1px solid rgba(107, 122, 79, 0.3)'
    }}>
      <div style={{ fontFamily: 'var(--serif)', fontSize: '1.2rem', fontStyle: 'italic', color: '#4d5a36', marginBottom: '6px' }}>
        ✓ Pedido {order.id} enviado al concierge.
      </div>
      {provider ? (
        <p style={{ fontSize: '13px', color: 'var(--graphite-500)', marginBottom: '14px' }}>
          Reserva remitida automáticamente a <strong>{provider.name}</strong> por WhatsApp y correo con todos los detalles.
        </p>
      ) : (
        <p style={{ fontSize: '13px', color: 'var(--graphite-500)', marginBottom: '14px' }}>
          Servicio operado directamente por la casa. El concierge lo coordina internamente.
        </p>
      )}

      {notif && (provider?.phone || provider?.email) && (
        <div style={{ display: 'flex', gap: '8px', marginBottom: '14px', flexWrap: 'wrap' }}>
          {provider?.phone && (
            <button onClick={() => setPreview('whatsapp')}
              className="btn btn-sm" style={{ background: '#1f7a4d', color: '#fff', fontSize: '10px' }}>
              Ver WhatsApp
            </button>
          )}
          {provider?.email && (
            <button onClick={() => setPreview('email')} className="btn btn-sm btn-ghost" style={{ fontSize: '10px' }}>
              Ver correo
            </button>
          )}
        </div>
      )}

      <Link to="/casa/mis-pedidos" className="btn btn-primary btn-sm" style={{ width: '100%' }}>
        Ver mis pedidos →
      </Link>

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
    </div>
  )
}
