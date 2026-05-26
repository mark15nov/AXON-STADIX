import { useState } from 'react'
import { Modal } from './Modal.jsx'
import { phoneDigits } from '../../lib/notify.js'

// Simulación visual de la notificación al proveedor (no envía nada real).
// Muestra cómo se vería el mensaje en WhatsApp y el correo.

const SENDER = { name: 'Concierge Stadix', email: 'concierge@stadix.com' }

const initials = (name = '') =>
  name.split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase() || 'S'

const nowTime = () =>
  new Date().toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' })

export default function NotificationPreview({ channel = 'whatsapp', provider, subject, body, folio, onClose }) {
  const hasWa = Boolean(provider?.phone)
  const hasMail = Boolean(provider?.email)
  const [tab, setTab] = useState(channel === 'email' && hasMail ? 'email' : (hasWa ? 'whatsapp' : 'email'))

  return (
    <Modal onClose={onClose} width={460}>
      <div className="eyebrow" style={{ marginBottom: '6px' }}>Simulación de envío</div>
      <h2 style={{ fontWeight: 400, marginBottom: '4px', fontSize: '1.5rem' }}>Reserva {folio}</h2>
      <p className="serif-italic" style={{ marginBottom: '20px', fontSize: '0.95rem' }}>
        Así le llega a <strong style={{ fontStyle: 'normal' }}>{provider?.name}</strong>. Demo — no se envía nada real.
      </p>

      {/* Tabs */}
      <div style={{ display: 'flex', border: '1px solid var(--line)', marginBottom: '20px', borderRadius: 'var(--radius)', overflow: 'hidden' }}>
        <TabBtn active={tab === 'whatsapp'} disabled={!hasWa} onClick={() => setTab('whatsapp')}>WhatsApp</TabBtn>
        <TabBtn active={tab === 'email'} disabled={!hasMail} onClick={() => setTab('email')}>Correo</TabBtn>
      </div>

      {tab === 'whatsapp' && hasWa && <WhatsAppMock provider={provider} body={body} />}
      {tab === 'email' && hasMail && <EmailMock provider={provider} subject={subject} body={body} />}

      <div style={{ marginTop: '20px', textAlign: 'right' }}>
        <button className="btn btn-primary btn-sm" onClick={onClose}>Cerrar</button>
      </div>
    </Modal>
  )
}

function TabBtn({ active, disabled, onClick, children }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        flex: 1,
        padding: '10px',
        fontSize: '11px',
        letterSpacing: '0.16em',
        textTransform: 'uppercase',
        fontWeight: 500,
        background: active ? 'var(--graphite)' : 'transparent',
        color: active ? 'var(--bone-50)' : (disabled ? 'var(--graphite-200)' : 'var(--graphite-500)'),
        cursor: disabled ? 'not-allowed' : 'pointer'
      }}>
      {children}
    </button>
  )
}

function WhatsAppMock({ provider, body }) {
  return (
    <div style={{
      borderRadius: '10px',
      overflow: 'hidden',
      border: '1px solid var(--line)',
      boxShadow: 'var(--shadow-sm)'
    }}>
      {/* Header */}
      <div style={{ background: '#075E54', color: '#fff', padding: '12px 14px', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <span style={{ fontSize: '18px', opacity: 0.85 }}>←</span>
        <div style={{
          width: '38px', height: '38px', borderRadius: '50%',
          background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '13px', fontWeight: 600
        }}>{initials(provider.name)}</div>
        <div style={{ lineHeight: 1.2 }}>
          <div style={{ fontWeight: 600, fontSize: '14px' }}>{provider.name}</div>
          <div style={{ fontSize: '11px', opacity: 0.8 }}>{provider.phone} · en línea</div>
        </div>
      </div>

      {/* Chat body */}
      <div style={{
        background: '#ECE5DD',
        backgroundImage: 'radial-gradient(rgba(0,0,0,0.025) 1px, transparent 1px)',
        backgroundSize: '14px 14px',
        padding: '18px 14px',
        minHeight: '180px',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px'
      }}>
        <div style={{ alignSelf: 'center' }}>
          <span style={{ background: '#fff', color: 'var(--graphite-500)', fontSize: '10px', padding: '3px 10px', borderRadius: '6px', letterSpacing: '0.08em', textTransform: 'uppercase', boxShadow: 'var(--shadow-sm)' }}>Hoy</span>
        </div>
        <div style={{
          alignSelf: 'flex-end',
          maxWidth: '85%',
          background: '#DCF8C6',
          padding: '8px 10px 6px',
          borderRadius: '8px 0 8px 8px',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <div style={{ whiteSpace: 'pre-wrap', fontSize: '12.5px', color: '#111', lineHeight: 1.45 }}>{body}</div>
          <div style={{ textAlign: 'right', fontSize: '10px', color: '#667781', marginTop: '4px' }}>
            {nowTime()} <span style={{ color: '#34B7F1', letterSpacing: '-2px' }}>✓✓</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function EmailMock({ provider, subject, body }) {
  return (
    <div style={{ border: '1px solid var(--line)', borderRadius: '8px', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
      <div style={{ padding: '16px 18px', borderBottom: '1px solid var(--line)', background: 'var(--bone-50)' }}>
        <div style={{ fontSize: '15px', fontFamily: 'var(--serif)', marginBottom: '12px' }}>{subject}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '36px', height: '36px', borderRadius: '50%', background: 'var(--bronze)', color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', fontWeight: 600
          }}>S</div>
          <div style={{ lineHeight: 1.3, flex: 1 }}>
            <div style={{ fontSize: '13px', fontWeight: 500 }}>
              {SENDER.name} <span style={{ color: 'var(--graphite-300)', fontWeight: 400 }}>&lt;{SENDER.email}&gt;</span>
            </div>
            <div style={{ fontSize: '11px', color: 'var(--graphite-500)' }}>
              para {provider.email}
            </div>
          </div>
          <div style={{ fontSize: '11px', color: 'var(--graphite-500)' }}>{nowTime()}</div>
        </div>
      </div>
      <div style={{ padding: '18px', whiteSpace: 'pre-wrap', fontSize: '13px', lineHeight: 1.6, color: 'var(--graphite-700)' }}>
        {body}
      </div>
    </div>
  )
}
