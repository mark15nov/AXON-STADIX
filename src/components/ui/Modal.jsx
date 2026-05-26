// Modal reutilizable — overlay grafito, panel papel, cierre por click fuera o ✕.
export function Modal({ children, onClose, width = 560 }) {
  return (
    <div onClick={onClose} style={{
      position: 'fixed', inset: 0, background: 'rgba(31, 30, 27, 0.5)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 100, padding: '20px'
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        background: 'var(--paper)', padding: '40px', maxWidth: `${width}px`, width: '100%',
        maxHeight: '90vh', overflow: 'auto', position: 'relative'
      }} className="fade-up">
        <button onClick={onClose} aria-label="Cerrar" style={{
          position: 'absolute', top: '16px', right: '16px',
          width: '32px', height: '32px', fontSize: '18px', color: 'var(--graphite-500)'
        }}>✕</button>
        {children}
      </div>
    </div>
  )
}

export default Modal
