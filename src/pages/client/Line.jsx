import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getServicesByLine, getCategoriesByLine } from '../../data/services.js'
import ServiceArt from '../../components/ui/ServiceArt.jsx'

const LINE_META = {
  lifestyle: {
    tag: 'Sección 1 · Verde',
    title: 'Lifestyle & Residences',
    sub: 'Experiencia personal',
    description: 'Diseñada para el turismo premium, el Mundial 2026, grupos de amigos y celebraciones familiares discretas. Descanso, lujo, misterio, confort.',
    accent: 'var(--bronze)'
  },
  business: {
    tag: 'Sección 2 · Azul',
    title: 'Business & Productions',
    sub: 'Sector empresarial',
    description: 'Exclusiva para directores de marketing, agencias de RP, CEOs y coordinadores B2B. Capacidad técnica de gran escala con el brazo productor de Kaivo.',
    accent: 'var(--graphite-500)'
  }
}

export default function ClientLine({ line }) {
  const meta = LINE_META[line]
  const allServices = getServicesByLine(line)
  const categories = ['Todos', ...getCategoriesByLine(line)]
  const [active, setActive] = useState('Todos')

  const filtered = active === 'Todos'
    ? allServices
    : allServices.filter(s => s.category === active)

  return (
    <div className="fade-up">
      {/* Hero */}
      <section className="pad-shrink" style={{
        background: line === 'lifestyle' ? 'var(--cream)' : 'var(--graphite)',
        color: line === 'lifestyle' ? 'var(--graphite)' : 'var(--bone-50)',
        padding: '72px 32px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div className="container">
          <div className="eyebrow" style={{ marginBottom: '16px' }}>{meta.tag}</div>
          <h1 style={{
            fontWeight: 400,
            color: line === 'lifestyle' ? 'var(--graphite)' : 'var(--bone-50)',
            marginBottom: '12px'
          }}>{meta.title}</h1>
          <p style={{
            fontFamily: 'var(--serif)',
            fontStyle: 'italic',
            fontSize: '1.2rem',
            color: line === 'lifestyle' ? 'var(--graphite-500)' : 'var(--graphite-200)',
            marginBottom: '24px'
          }}>{meta.sub}</p>
          <p style={{
            maxWidth: '720px',
            color: line === 'lifestyle' ? 'var(--graphite-500)' : 'var(--graphite-200)',
            lineHeight: 1.7
          }}>{meta.description}</p>
        </div>
      </section>

      {/* Filters */}
      <section style={{
        background: 'var(--paper)',
        borderBottom: '1px solid var(--line)',
        padding: '20px 0',
        position: 'sticky',
        top: '76px',
        zIndex: 5
      }}>
        <div className="container" style={{
          display: 'flex',
          gap: '8px',
          overflowX: 'auto',
          flexWrap: 'nowrap'
        }}>
          {categories.map(c => (
            <button
              key={c}
              onClick={() => setActive(c)}
              style={{
                padding: '8px 16px',
                fontSize: '12px',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
                background: active === c ? 'var(--graphite)' : 'transparent',
                color: active === c ? 'var(--bone-50)' : 'var(--graphite-500)',
                border: '1px solid ' + (active === c ? 'var(--graphite)' : 'var(--line)'),
                borderRadius: '999px',
                transition: 'all 0.2s'
              }}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="container pad-shrink" style={{ padding: '48px 32px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '24px'
        }}>
          {filtered.map(s => (
            <Link key={s.id} to={`/casa/servicio/${s.id}`} className="card" style={{
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden'
            }}>
              <ServiceArt name={s.image} />
              <div style={{ padding: '22px', display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
                <div className="eyebrow" style={{ fontSize: '10px' }}>{s.category}</div>
                <h4 style={{ fontWeight: 400, lineHeight: 1.2 }}>{s.name}</h4>
                <p className="serif-italic" style={{ fontSize: '14px', color: 'var(--graphite-500)' }}>
                  {s.subtitle}
                </p>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', margin: '10px 0' }}>
                  {s.tags.slice(0, 2).map(t => (
                    <span key={t} className="badge badge-graphite" style={{ fontSize: '9px' }}>{t}</span>
                  ))}
                </div>
                <div style={{
                  marginTop: 'auto',
                  paddingTop: '14px',
                  borderTop: '1px solid var(--line)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-end'
                }}>
                  <span style={{ lineHeight: 1.1 }}>
                    {s.price > 0 ? (
                      <>
                        <span style={{ fontFamily: 'var(--serif)', fontSize: '1.7rem', color: 'var(--graphite)' }}>
                          ${s.price.toLocaleString('es-MX')}
                        </span>
                        <span style={{ display: 'block', fontSize: '11px', color: 'var(--graphite-500)', marginTop: '2px' }}>
                          {s.unit}
                        </span>
                      </>
                    ) : (
                      <span style={{ fontFamily: 'var(--serif)', fontSize: '1.4rem', color: 'var(--bronze-dark)' }}>A consulta</span>
                    )}
                  </span>
                  <span style={{ fontSize: '13px', color: 'var(--bronze-dark)' }}>→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
