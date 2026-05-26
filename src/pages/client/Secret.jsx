import { useState } from 'react'
import { Link } from 'react-router-dom'

const PASSWORD = 'azteca1986'

export default function ClientSecret() {
  const [code, setCode] = useState('')
  const [unlocked, setUnlocked] = useState(false)
  const [err, setErr] = useState('')

  const tryEnter = (e) => {
    e?.preventDefault()
    if (code.trim().toLowerCase() === PASSWORD) {
      setUnlocked(true)
    } else {
      setErr('Contraseña incorrecta. Pregunta al concierge.')
      setCode('')
    }
  }

  if (!unlocked) {
    return (
      <div style={{
        minHeight: 'calc(100vh - 76px)',
        background: 'var(--graphite)',
        color: 'var(--bone-50)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 24px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.04,
          backgroundImage: 'radial-gradient(circle at center, var(--bronze) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}/>

        <form onSubmit={tryEnter} className="fade-up" style={{
          position: 'relative',
          maxWidth: '440px',
          textAlign: 'center',
          width: '100%'
        }}>
          <div style={{
            fontSize: '11px',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: 'var(--bronze-light)',
            marginBottom: '12px'
          }}>· Acceso restringido ·</div>

          <h1 style={{
            color: 'var(--bone-50)',
            fontWeight: 300,
            marginBottom: '12px',
            fontSize: 'clamp(2rem, 9vw, 3rem)'
          }}>The Secret Room</h1>

          <p className="serif-italic" style={{
            color: 'var(--graphite-200)',
            marginBottom: '40px',
            fontSize: '1.1rem'
          }}>
            "Las mejores barras son las que pocos saben que existen."
          </p>

          <div style={{ marginBottom: '16px' }}>
            <input
              type="password"
              autoFocus
              value={code}
              onChange={e => { setCode(e.target.value); setErr('') }}
              placeholder="Contraseña"
              style={{
                width: '100%',
                padding: '18px',
                background: 'transparent',
                border: '1px solid var(--bronze)',
                color: 'var(--bone-50)',
                fontSize: '15px',
                textAlign: 'center',
                letterSpacing: '0.4em',
                fontFamily: 'var(--serif)',
                borderRadius: '0'
              }}
            />
          </div>

          {err && (
            <div style={{
              fontSize: '12px',
              color: 'var(--bronze-light)',
              marginBottom: '16px',
              fontFamily: 'var(--serif)',
              fontStyle: 'italic'
            }}>{err}</div>
          )}

          <button type="submit" className="btn btn-bronze" style={{ width: '100%' }}>
            Empujar la puerta
          </button>

          <p style={{ marginTop: '32px', fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--graphite-300)' }}>
            Pista: el año dorado del Azteca
          </p>

          <Link to="/casa" style={{
            display: 'inline-block',
            marginTop: '32px',
            fontSize: '12px',
            color: 'var(--graphite-300)',
            letterSpacing: '0.16em',
            textTransform: 'uppercase'
          }}>← Volver</Link>
        </form>
      </div>
    )
  }

  // Unlocked view
  return (
    <div className="fade-up" style={{ background: 'var(--graphite)', color: 'var(--bone-50)', minHeight: 'calc(100vh - 76px)' }}>
      <div className="pad-shrink" style={{ maxWidth: '900px', margin: '0 auto', padding: '80px 32px' }}>
        <div style={{
          fontSize: '11px',
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          color: 'var(--bronze-light)',
          marginBottom: '16px'
        }}>· Acceso concedido ·</div>

        <h1 style={{ color: 'var(--bone-50)', fontWeight: 300, marginBottom: '20px' }}>
          Bienvenido al <em style={{ color: 'var(--bronze-light)' }}>Secret Room</em>.
        </h1>
        <p className="serif-italic" style={{ color: 'var(--graphite-200)', fontSize: '1.15rem', marginBottom: '48px', maxWidth: '600px' }}>
          Mixología de autor servida en ediciones limitadas. Nuestra carta cambia cada semana.
          Solicita tu reserva al hilo privado del concierge.
        </p>

        <div className="pad-shrink" style={{
          border: '1px solid var(--bronze)',
          padding: '40px',
          marginBottom: '32px'
        }}>
          <div style={{ fontSize: '11px', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--bronze-light)', marginBottom: '24px' }}>
            Carta de la semana
          </div>

          {COCKTAILS.map((c, i) => (
            <div key={i} style={{
              padding: '20px 0',
              borderTop: i === 0 ? 'none' : '1px solid rgba(168, 132, 92, 0.2)',
              display: 'grid',
              gridTemplateColumns: '1fr auto',
              gap: '20px'
            }}>
              <div>
                <h4 style={{ color: 'var(--bone-50)', fontWeight: 400, marginBottom: '4px' }}>{c.name}</h4>
                <p style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', color: 'var(--graphite-200)', fontSize: '14px' }}>
                  {c.ingredients}
                </p>
              </div>
              <div style={{ fontFamily: 'var(--serif)', fontSize: '1.4rem', color: 'var(--bronze-light)' }}>
                ${c.price}
              </div>
            </div>
          ))}
        </div>

        <button className="btn btn-bronze">
          Reservar mesa secreta — solicitar
        </button>
      </div>
    </div>
  )
}

const COCKTAILS = [
  { name: 'Pirotecnia 86', ingredients: 'Mezcal joven, hoja santa, miel de maguey, sal de gusano', price: 380 },
  { name: 'Capitán Cuauhtémoc', ingredients: 'Whisky japonés, vermut casero, cacao tostado, naranja amarga', price: 420 },
  { name: 'Jardín a las 3 a.m.', ingredients: 'Ginebra botánica, lavanda, pomelo rosa, espuma de albahaca', price: 360 },
  { name: 'Tatuaje de Sasha', ingredients: 'Vodka infusionado, beetroot, ginger, lima persa, pimienta rosa', price: 340 }
]
