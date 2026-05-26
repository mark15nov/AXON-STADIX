export default function Logo({ size = 'md', color = 'graphite' }) {
  const sizes = {
    sm: { letter: '13px', sub: '8px', gap: '3px' },
    md: { letter: '20px', sub: '9px', gap: '4px' },
    lg: { letter: '36px', sub: '11px', gap: '6px' },
    xl: { letter: '72px', sub: '14px', gap: '10px' }
  }
  const s = sizes[size]
  const c = color === 'bone' ? 'var(--bone-50)' : 'var(--graphite)'
  const accent = 'var(--bronze)'

  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: s.gap, lineHeight: 1 }}>
      <div style={{
        fontFamily: 'var(--serif)',
        fontWeight: 400,
        fontSize: s.letter,
        letterSpacing: '0.32em',
        color: c,
        paddingLeft: '0.32em'
      }}>
        STADIX
      </div>
      <div style={{
        display: 'flex', alignItems: 'center', gap: '8px',
        fontFamily: 'var(--sans)',
        fontSize: s.sub,
        letterSpacing: '0.3em',
        color: accent,
        textTransform: 'uppercase',
        fontWeight: 500
      }}>
        <span style={{ width: '14px', height: '1px', background: accent }} />
        Lifestyle · Productions
        <span style={{ width: '14px', height: '1px', background: accent }} />
      </div>
    </div>
  )
}
