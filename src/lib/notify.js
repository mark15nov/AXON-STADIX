// Notificación automatizada a proveedores — correo + WhatsApp.
// Sin backend: generamos deep-links prellenados (wa.me / mailto) que
// abren el mensaje listo para enviar al proveedor con los detalles de la reserva.

const fmtDateTime = (iso) => {
  if (!iso) return 'Por confirmar'
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleDateString('es-MX', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const fmtMoney = (n) =>
  typeof n === 'number' && n > 0 ? `$${n.toLocaleString('es-MX')} MXN` : 'A cotizar'

// Quita todo lo que no sea dígito (wa.me exige código de país sin "+").
export const phoneDigits = (phone = '') => phone.replace(/\D/g, '')

/**
 * Arma el folio, asunto, cuerpo de correo y texto de WhatsApp de una reserva.
 * @param {object} args
 * @param {object} args.order      Pedido { id, serviceName, guest, qty, scheduledFor, notes }
 * @param {object} args.provider   Proveedor { name, contact }
 * @param {object} [args.service]  Servicio { unit, price }
 * @param {string} [args.residence]
 */
export function buildReservationMessage({ order, provider, service, residence }) {
  const folio = order.id || 'PENDIENTE'
  const contactName = provider?.contact?.split(' ')[0] || provider?.name || 'equipo'
  const unit = service?.unit ? ` (${service.unit})` : ''

  const subject = `Stadix · Reserva ${folio} — ${order.serviceName}`

  const lines = [
    `Hola ${contactName},`,
    '',
    'Tienes una nueva reserva confirmada de Stadix:',
    '',
    `• Servicio: ${order.serviceName}`,
    `• Folio: ${folio}`,
    `• Huésped: ${order.guest}`,
    `• Cantidad: ${order.qty}${unit}`,
    `• Fecha y hora: ${fmtDateTime(order.scheduledFor)}`,
    residence ? `• Residencia: ${residence}` : null,
    service?.price ? `• Tarifa de referencia: ${fmtMoney(service.price)}` : null,
    order.notes ? `• Notas: ${order.notes}` : null,
    '',
    'Por favor confirma disponibilidad respondiendo a este mensaje.',
    '',
    '— Concierge Stadix'
  ].filter(Boolean)

  const body = lines.join('\n')
  // WhatsApp: mismo contenido, los \n se codifican igual.
  const whatsappText = body

  return { folio, subject, body, whatsappText }
}

export function buildWhatsAppUrl(phone, text) {
  const digits = phoneDigits(phone)
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`
}

export function buildMailtoUrl(email, subject, body) {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

/**
 * Construye los enlaces de notificación para un proveedor + pedido.
 * Devuelve null si no hay proveedor con contacto (p. ej. estadía de marca).
 */
export function buildProviderNotification({ order, provider, service, residence }) {
  if (!provider || (!provider.phone && !provider.email)) return null
  const msg = buildReservationMessage({ order, provider, service, residence })
  return {
    provider,
    folio: msg.folio,
    whatsappUrl: provider.phone ? buildWhatsAppUrl(provider.phone, msg.whatsappText) : null,
    mailtoUrl: provider.email ? buildMailtoUrl(provider.email, msg.subject, msg.body) : null,
    subject: msg.subject,
    body: msg.body
  }
}
