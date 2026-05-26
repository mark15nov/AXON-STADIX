import { Link } from 'react-router-dom'
import Logo from '../components/ui/Logo.jsx'

export default function Landing() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--graphite)', color: 'var(--bone-50)' }}>
      {/* Top bar */}
      <header style={{
        position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10,
        padding: '28px 40px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center'
      }}>
        <Logo size="sm" color="bone" />
        <Link to="/login" className="btn btn-sm" style={{
          background: 'transparent', color: 'var(--bone-50)',
          border: '1px solid rgba(245, 241, 234, 0.3)'
        }}>
          Iniciar sesión
        </Link>
      </header>

      {/* Hero */}
      <section style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        padding: '120px 32px 60px',
        position: 'relative',
        background: 'radial-gradient(ellipse at center, #2a2926 0%, #1a1a17 70%)'
      }}>
        {/* Decorative grid */}
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.04,
          backgroundImage: 'linear-gradient(var(--bronze) 1px, transparent 1px), linear-gradient(90deg, var(--bronze) 1px, transparent 1px)',
          backgroundSize: '80px 80px'
        }} />

        <div className="fade-up" style={{ position: 'relative', maxWidth: '900px' }}>
          <div className="eyebrow" style={{ marginBottom: '24px' }}>
            <span style={{ borderTop: '1px solid var(--bronze)', paddingTop: '4px' }}>
              A 600m del Estadio Azteca
            </span>
          </div>

          <h1 style={{
            color: 'var(--bone-50)',
            fontWeight: 300,
            fontSize: 'clamp(3rem, 7vw, 5.5rem)',
            lineHeight: 1.02,
            marginBottom: '32px'
          }}>
            Una casa.<br/>
            <em style={{ fontWeight: 300, color: 'var(--bronze-light)' }}>Dos mundos posibles.</em>
          </h1>

          <p style={{
            fontFamily: 'var(--serif)',
            fontSize: '1.25rem',
            fontStyle: 'italic',
            color: 'var(--graphite-200)',
            maxWidth: '620px',
            margin: '0 auto 56px',
            fontWeight: 300
          }}>
            Lujo, misterio y confort para quien viene a descansar.
            Capacidad técnica de gran escala para quien viene a producir.
          </p>

          <div style={{
            display: 'flex',
            gap: '24px',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <Link to="/login" className="btn btn-lg btn-bronze" style={{
              minWidth: '280px'
            }}>
              Stadix Lifestyle & Residences →
            </Link>
            <Link to="/login" className="btn btn-lg" style={{
              minWidth: '280px',
              background: 'transparent',
              color: 'var(--bone-50)',
              border: '1px solid var(--bronze)'
            }}>
              Stadix Business & Productions →
            </Link>
          </div>

          <p style={{
            marginTop: '48px',
            fontSize: '11px',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: 'var(--graphite-300)'
          }}>
            Powered by Kaivo · Operado por Stadix
          </p>
        </div>
      </section>

      {/* Two columns */}
      <section style={{
        background: 'var(--bone)',
        color: 'var(--graphite)',
        padding: '120px 32px'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))',
          gap: '64px'
        }}>
          <Column
            tag="Sección 1 — Verde"
            title="Lifestyle & Residences"
            sub="Experiencia personal"
            text="Diseñada para el turismo premium, el Mundial 2026, grupos de amigos y celebraciones familiares discretas. El tono es de descanso, lujo, misterio y confort."
            items={[
              'Residencias privadas (Main Villa · Luxe Loft)',
              'Gastronomía in-house — Naro, Tailgate, Box Lunch',
              'The Secret Room — speakeasy con contraseña',
              'Wellness Studio · Stadix Spa · Concierge',
              'Exploración VIP — Ruta del Vino, Polanco Dining'
            ]}
          />
          <Column
            tag="Sección 2 — Azul"
            title="Business & Productions"
            sub="Sector empresarial"
            text="Diseñada exclusivamente para directores de marketing, agencias de RP, CEOs y coordinadores de eventos B2B. Tono corporativo, ejecutivo y alta capacidad técnica con sinergia total con Kaivo."
            items={[
              'Corporate Retreats & Day Pass del venue',
              'Producción 360° powered by Kaivo',
              'Infraestructura AV — LED, mapping, mobiliario',
              'Alta cocina empresarial · banquetes a medida',
              'Brand experience · lanzamientos · activaciones'
            ]}
          />
        </div>
      </section>

      <footer style={{
        background: 'var(--graphite)',
        padding: '40px 32px',
        textAlign: 'center',
        color: 'var(--graphite-300)',
        fontSize: '11px',
        letterSpacing: '0.2em',
        textTransform: 'uppercase'
      }}>
        © Stadix Lifestyle & Productions · Ciudad de México
      </footer>
    </div>
  )
}

function Column({ tag, title, sub, text, items }) {
  return (
    <div style={{ padding: '8px' }}>
      <div className="eyebrow" style={{ marginBottom: '20px' }}>{tag}</div>
      <h2 style={{ marginBottom: '6px', fontSize: '2.4rem', fontWeight: 400 }}>{title}</h2>
      <p className="serif-italic" style={{ marginBottom: '28px', fontSize: '1.1rem' }}>{sub}</p>
      <div className="gold-line" style={{ marginBottom: '28px' }} />
      <p style={{ marginBottom: '32px', color: 'var(--graphite-500)', lineHeight: 1.65 }}>{text}</p>
      <ul style={{ listStyle: 'none', borderTop: '1px solid var(--line)' }}>
        {items.map((it, i) => (
          <li key={i} style={{
            padding: '14px 0',
            borderBottom: '1px solid var(--line)',
            fontSize: '14px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            <span style={{ color: 'var(--bronze)', fontFamily: 'var(--serif)', fontSize: '16px' }}>—</span>
            {it}
          </li>
        ))}
      </ul>
    </div>
  )
}
