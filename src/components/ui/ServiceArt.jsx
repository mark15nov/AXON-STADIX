// Minimalist abstract SVG art per service — bronze line work on bone
const ART = {
  villa: (
    <>
      <rect x="20" y="55" width="160" height="55" stroke="currentColor" strokeWidth="0.8" fill="none"/>
      <polygon points="20,55 100,20 180,55" stroke="currentColor" strokeWidth="0.8" fill="none"/>
      <rect x="55" y="75" width="20" height="35" stroke="currentColor" strokeWidth="0.6" fill="none"/>
      <rect x="90" y="75" width="20" height="20" stroke="currentColor" strokeWidth="0.6" fill="none"/>
      <rect x="125" y="75" width="20" height="20" stroke="currentColor" strokeWidth="0.6" fill="none"/>
      <line x1="0" y1="110" x2="200" y2="110" stroke="currentColor" strokeWidth="0.4"/>
    </>
  ),
  loft: (
    <>
      <rect x="40" y="40" width="120" height="70" stroke="currentColor" strokeWidth="0.8" fill="none"/>
      <line x1="40" y1="65" x2="160" y2="65" stroke="currentColor" strokeWidth="0.4"/>
      <line x1="100" y1="40" x2="100" y2="110" stroke="currentColor" strokeWidth="0.4"/>
      <circle cx="70" cy="85" r="3" fill="currentColor"/>
      <circle cx="130" cy="55" r="3" fill="currentColor"/>
    </>
  ),
  naro: (
    <>
      <circle cx="100" cy="65" r="35" stroke="currentColor" strokeWidth="0.8" fill="none"/>
      <circle cx="100" cy="65" r="22" stroke="currentColor" strokeWidth="0.5" fill="none"/>
      <line x1="50" y1="105" x2="150" y2="105" stroke="currentColor" strokeWidth="0.8"/>
      <line x1="100" y1="30" x2="100" y2="20" stroke="currentColor" strokeWidth="0.5"/>
    </>
  ),
  grill: (
    <>
      <ellipse cx="100" cy="80" rx="50" ry="10" stroke="currentColor" strokeWidth="0.8" fill="none"/>
      <line x1="60" y1="80" x2="60" y2="105" stroke="currentColor" strokeWidth="0.7"/>
      <line x1="140" y1="80" x2="140" y2="105" stroke="currentColor" strokeWidth="0.7"/>
      <path d="M 80 60 Q 85 50 80 40" stroke="currentColor" strokeWidth="0.5" fill="none"/>
      <path d="M 100 55 Q 105 45 100 35" stroke="currentColor" strokeWidth="0.5" fill="none"/>
      <path d="M 120 60 Q 125 50 120 40" stroke="currentColor" strokeWidth="0.5" fill="none"/>
    </>
  ),
  breakfast: (
    <>
      <ellipse cx="100" cy="80" rx="40" ry="6" stroke="currentColor" strokeWidth="0.8" fill="none"/>
      <ellipse cx="100" cy="76" rx="28" ry="4" stroke="currentColor" strokeWidth="0.5" fill="none"/>
      <circle cx="100" cy="55" r="12" stroke="currentColor" strokeWidth="0.6" fill="none"/>
      <line x1="100" y1="40" x2="100" y2="25" stroke="currentColor" strokeWidth="0.4"/>
    </>
  ),
  secret: (
    <>
      <rect x="60" y="35" width="80" height="80" stroke="currentColor" strokeWidth="0.8" fill="none"/>
      <circle cx="100" cy="75" r="20" stroke="currentColor" strokeWidth="0.6" fill="none"/>
      <circle cx="100" cy="75" r="8" fill="currentColor"/>
      <line x1="100" y1="35" x2="100" y2="115" stroke="currentColor" strokeWidth="0.3"/>
    </>
  ),
  box: (
    <>
      <rect x="50" y="50" width="100" height="55" stroke="currentColor" strokeWidth="0.8" fill="none"/>
      <line x1="50" y1="65" x2="150" y2="65" stroke="currentColor" strokeWidth="0.6"/>
      <line x1="100" y1="50" x2="100" y2="35" stroke="currentColor" strokeWidth="0.4"/>
      <circle cx="100" cy="30" r="4" stroke="currentColor" strokeWidth="0.6" fill="none"/>
    </>
  ),
  yoga: (
    <>
      <circle cx="100" cy="45" r="10" stroke="currentColor" strokeWidth="0.8" fill="none"/>
      <path d="M 100 55 L 100 85 L 75 105 M 100 85 L 125 105 M 75 75 L 125 75" stroke="currentColor" strokeWidth="0.8" fill="none"/>
    </>
  ),
  spa: (
    <>
      <path d="M 70 90 Q 100 50 130 90" stroke="currentColor" strokeWidth="0.8" fill="none"/>
      <path d="M 70 90 Q 100 70 130 90" stroke="currentColor" strokeWidth="0.5" fill="none"/>
      <circle cx="100" cy="60" r="4" fill="currentColor"/>
      <line x1="50" y1="100" x2="150" y2="100" stroke="currentColor" strokeWidth="0.4"/>
    </>
  ),
  fridge: (
    <>
      <rect x="70" y="30" width="60" height="90" stroke="currentColor" strokeWidth="0.8" fill="none"/>
      <line x1="70" y1="65" x2="130" y2="65" stroke="currentColor" strokeWidth="0.6"/>
      <line x1="125" y1="45" x2="125" y2="55" stroke="currentColor" strokeWidth="0.7"/>
      <line x1="125" y1="80" x2="125" y2="95" stroke="currentColor" strokeWidth="0.7"/>
    </>
  ),
  laundry: (
    <>
      <rect x="60" y="40" width="80" height="80" stroke="currentColor" strokeWidth="0.8" fill="none"/>
      <circle cx="100" cy="80" r="22" stroke="currentColor" strokeWidth="0.6" fill="none"/>
      <circle cx="100" cy="80" r="14" stroke="currentColor" strokeWidth="0.4" fill="none"/>
      <circle cx="80" cy="55" r="2" fill="currentColor"/>
      <circle cx="90" cy="55" r="2" fill="currentColor"/>
    </>
  ),
  boutique: (
    <>
      <path d="M 50 100 Q 100 40 150 100" stroke="currentColor" strokeWidth="0.8" fill="none"/>
      <circle cx="100" cy="55" r="3" fill="currentColor"/>
      <circle cx="70" cy="80" r="2" fill="currentColor"/>
      <circle cx="130" cy="80" r="2" fill="currentColor"/>
      <line x1="40" y1="100" x2="160" y2="100" stroke="currentColor" strokeWidth="0.4"/>
    </>
  ),
  wine: (
    <>
      <path d="M 90 35 L 110 35 L 110 60 Q 110 75 100 75 Q 90 75 90 60 Z" stroke="currentColor" strokeWidth="0.8" fill="none"/>
      <line x1="100" y1="75" x2="100" y2="105" stroke="currentColor" strokeWidth="0.8"/>
      <line x1="80" y1="105" x2="120" y2="105" stroke="currentColor" strokeWidth="0.8"/>
    </>
  ),
  polanco: (
    <>
      <rect x="40" y="50" width="50" height="60" stroke="currentColor" strokeWidth="0.8" fill="none"/>
      <rect x="100" y="35" width="60" height="75" stroke="currentColor" strokeWidth="0.8" fill="none"/>
      <line x1="50" y1="65" x2="80" y2="65" stroke="currentColor" strokeWidth="0.4"/>
      <line x1="50" y1="80" x2="80" y2="80" stroke="currentColor" strokeWidth="0.4"/>
      <line x1="110" y1="50" x2="150" y2="50" stroke="currentColor" strokeWidth="0.4"/>
      <line x1="110" y1="70" x2="150" y2="70" stroke="currentColor" strokeWidth="0.4"/>
      <line x1="110" y1="90" x2="150" y2="90" stroke="currentColor" strokeWidth="0.4"/>
    </>
  ),
  retreat: (
    <>
      <circle cx="60" cy="60" r="6" stroke="currentColor" strokeWidth="0.6" fill="none"/>
      <circle cx="100" cy="60" r="6" stroke="currentColor" strokeWidth="0.6" fill="none"/>
      <circle cx="140" cy="60" r="6" stroke="currentColor" strokeWidth="0.6" fill="none"/>
      <line x1="60" y1="66" x2="60" y2="100" stroke="currentColor" strokeWidth="0.5"/>
      <line x1="100" y1="66" x2="100" y2="100" stroke="currentColor" strokeWidth="0.5"/>
      <line x1="140" y1="66" x2="140" y2="100" stroke="currentColor" strokeWidth="0.5"/>
      <line x1="40" y1="100" x2="160" y2="100" stroke="currentColor" strokeWidth="0.8"/>
    </>
  ),
  production: (
    <>
      <polygon points="100,30 145,55 145,100 100,125 55,100 55,55" stroke="currentColor" strokeWidth="0.8" fill="none"/>
      <polygon points="100,55 125,67 125,90 100,102 75,90 75,67" stroke="currentColor" strokeWidth="0.5" fill="none"/>
    </>
  ),
  av: (
    <>
      <rect x="50" y="40" width="100" height="55" stroke="currentColor" strokeWidth="0.8" fill="none"/>
      <line x1="60" y1="105" x2="140" y2="105" stroke="currentColor" strokeWidth="0.6"/>
      <line x1="80" y1="95" x2="80" y2="105" stroke="currentColor" strokeWidth="0.5"/>
      <line x1="120" y1="95" x2="120" y2="105" stroke="currentColor" strokeWidth="0.5"/>
      <circle cx="100" cy="67" r="8" fill="currentColor"/>
    </>
  ),
  memoria: (
    <>
      <rect x="55" y="50" width="90" height="60" stroke="currentColor" strokeWidth="0.8" fill="none"/>
      <circle cx="100" cy="80" r="18" stroke="currentColor" strokeWidth="0.6" fill="none"/>
      <circle cx="100" cy="80" r="10" stroke="currentColor" strokeWidth="0.4" fill="none"/>
      <rect x="120" y="40" width="20" height="10" stroke="currentColor" strokeWidth="0.5" fill="none"/>
    </>
  ),
  coffee: (
    <>
      <path d="M 70 50 L 70 95 Q 70 105 80 105 L 120 105 Q 130 105 130 95 L 130 50 Z" stroke="currentColor" strokeWidth="0.8" fill="none"/>
      <path d="M 130 65 Q 145 65 145 80 Q 145 95 130 95" stroke="currentColor" strokeWidth="0.6" fill="none"/>
      <path d="M 85 35 Q 85 28 90 28 M 100 35 Q 100 28 105 28 M 115 35 Q 115 28 120 28" stroke="currentColor" strokeWidth="0.5" fill="none"/>
    </>
  ),
  banquete: (
    <>
      <ellipse cx="100" cy="85" rx="50" ry="8" stroke="currentColor" strokeWidth="0.8" fill="none"/>
      <ellipse cx="100" cy="75" rx="30" ry="5" stroke="currentColor" strokeWidth="0.5" fill="none"/>
      <line x1="65" y1="85" x2="65" y2="110" stroke="currentColor" strokeWidth="0.5"/>
      <line x1="135" y1="85" x2="135" y2="110" stroke="currentColor" strokeWidth="0.5"/>
      <line x1="100" y1="50" x2="100" y2="70" stroke="currentColor" strokeWidth="0.5"/>
    </>
  ),
  brand: (
    <>
      <rect x="50" y="50" width="40" height="60" stroke="currentColor" strokeWidth="0.8" fill="none"/>
      <rect x="110" y="40" width="40" height="70" stroke="currentColor" strokeWidth="0.8" fill="none"/>
      <line x1="60" y1="65" x2="80" y2="65" stroke="currentColor" strokeWidth="0.4"/>
      <line x1="120" y1="55" x2="140" y2="55" stroke="currentColor" strokeWidth="0.4"/>
    </>
  ),
  launch: (
    <>
      <polygon points="100,25 110,80 90,80" stroke="currentColor" strokeWidth="0.8" fill="none"/>
      <polygon points="85,80 115,80 105,95 95,95" stroke="currentColor" strokeWidth="0.6" fill="none"/>
      <path d="M 80 60 L 70 50 M 120 60 L 130 50" stroke="currentColor" strokeWidth="0.5"/>
    </>
  ),
  activation: (
    <>
      <circle cx="100" cy="70" r="8" fill="currentColor"/>
      <circle cx="100" cy="70" r="20" stroke="currentColor" strokeWidth="0.6" fill="none"/>
      <circle cx="100" cy="70" r="32" stroke="currentColor" strokeWidth="0.4" fill="none"/>
      <circle cx="100" cy="70" r="44" stroke="currentColor" strokeWidth="0.3" fill="none"/>
    </>
  ),
  gala: (
    <>
      <path d="M 75 30 L 90 75 L 75 110 M 125 30 L 110 75 L 125 110" stroke="currentColor" strokeWidth="0.7" fill="none"/>
      <circle cx="100" cy="75" r="6" fill="currentColor"/>
    </>
  ),
  vip: (
    <>
      <circle cx="100" cy="55" r="14" stroke="currentColor" strokeWidth="0.8" fill="none"/>
      <path d="M 70 110 Q 70 80 100 80 Q 130 80 130 110" stroke="currentColor" strokeWidth="0.8" fill="none"/>
      <text x="100" y="60" textAnchor="middle" fontSize="11" fontFamily="serif" fill="currentColor">V</text>
    </>
  ),
  default: (
    <>
      <circle cx="100" cy="70" r="40" stroke="currentColor" strokeWidth="0.6" fill="none"/>
      <circle cx="100" cy="70" r="20" stroke="currentColor" strokeWidth="0.4" fill="none"/>
    </>
  )
}

export default function ServiceArt({ name, height = 160, bg = 'var(--cream)' }) {
  const art = ART[name] || ART.default
  return (
    <div style={{
      width: '100%',
      height,
      background: bg,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--bronze-dark)',
      borderBottom: '1px solid var(--line)'
    }}>
      <svg viewBox="0 0 200 140" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
        {art}
      </svg>
    </div>
  )
}
