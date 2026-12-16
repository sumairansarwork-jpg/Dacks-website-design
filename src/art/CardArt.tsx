import type { CardKey } from '../data/site'

// Hand-built flat illustrations for each card type. One stroke weight,
// one ink colour, a small palette — so they read as one printed card set.
const ink = '#17203A'
const S = { stroke: ink, strokeWidth: 4, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const }

function Banana() {
  return (
    <g>
      <path d="M44 150 Q70 66 158 42 Q170 46 160 58 Q104 86 86 156 Q62 170 44 150Z" fill="#FFE27A" {...S} />
      <path d="M156 44 l10 -10" {...S} fill="none" />
      <path d="M60 148 Q76 96 128 66" fill="none" stroke="#E8B923" strokeWidth={6} strokeLinecap="round" />
      <circle cx="98" cy="112" r="5" fill={ink} />
      <circle cx="116" cy="100" r="5" fill={ink} />
      <path d="M98 130 Q114 132 124 116" fill="none" {...S} />
      <path d="M80 96 l-14 -12 M128 82 l4 -16" {...S} fill="none" opacity=".0" />
    </g>
  )
}

function Shark() {
  return (
    <g>
      <path d="M20 132 Q40 120 60 132 T100 132 T140 132 T180 132 V200 H20Z" fill="#1B8AD6" {...S} />
      <path d="M36 136 Q60 70 128 72 Q166 76 182 112 Q150 108 128 124 Q90 140 36 136Z" fill="#B9C6D3" {...S} />
      <path d="M96 74 L112 36 Q120 56 124 72" fill="#B9C6D3" {...S} />
      <path d="M130 124 l6 -10 l6 10 l6 -10 l6 10 l6 -10 l6 8" fill="#fff" {...S} />
      <circle cx="150" cy="96" r="5" fill={ink} />
      <path d="M118 92 q4 10 0 20 M108 94 q4 10 0 18" fill="none" {...S} strokeWidth={3} />
      <path d="M30 168 q12 -8 24 0 M120 176 q12 -8 24 0" fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
    </g>
  )
}

function Pie() {
  return (
    <g>
      <path d="M72 58 q-8 -14 2 -26 M100 52 q-8 -14 2 -26 M128 58 q-8 -14 2 -26" fill="none" {...S} strokeWidth={3} />
      <path d="M36 118 L52 164 H148 L164 118Z" fill="#C98A3E" {...S} />
      <path d="M52 164 l6 -40 M76 164 l2 -40 M100 164 v-40 M124 164 l-2 -40 M148 164 l-6 -40" stroke="#A86F2C" strokeWidth={3} />
      <ellipse cx="100" cy="116" rx="68" ry="26" fill="#F0B962" {...S} />
      <path d="M58 112 q14 -16 28 -2 t28 -4 t28 2 t16 6" fill="none" stroke="#E2483D" strokeWidth={9} strokeLinecap="round" />
      <path d="M58 112 q14 -16 28 -2 t28 -4 t28 2 t16 6" fill="none" stroke={ink} strokeWidth={2} strokeLinecap="round" opacity=".35" />
    </g>
  )
}

function Surfer() {
  return (
    <g>
      <path d="M10 170 Q30 80 110 70 Q170 66 186 116 Q160 96 136 110 Q120 122 140 140 Q100 150 60 176Z" fill="#1B8AD6" {...S} />
      <path d="M136 110 Q150 102 168 108" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" />
      <path d="M44 118 Q90 92 150 86 Q140 100 50 126Z" fill="#FFC629" {...S} />
      <g transform="translate(98 78)">
        {[-1, 1].map((d) => (
          <g key={d} transform={`scale(${d} 1)`}>
            <path d="M6 0 q12 -10 22 -4 l4 10" fill="none" {...S} strokeWidth={3} />
            <path d="M6 4 q14 -2 24 6 l2 10" fill="none" {...S} strokeWidth={3} />
            <path d="M6 8 q12 4 18 14" fill="none" {...S} strokeWidth={3} />
            <path d="M4 10 q6 8 6 18" fill="none" {...S} strokeWidth={3} />
          </g>
        ))}
        <ellipse cx="0" cy="2" rx="13" ry="11" fill={ink} />
        <circle cx="-4" cy="-1" r="3" fill="#fff" />
        <circle cx="4" cy="-1" r="3" fill="#fff" />
      </g>
    </g>
  )
}

function Dunny() {
  return (
    <g>
      <path d="M20 170 H180" {...S} />
      <path d="M54 76 L100 40 L146 76Z" fill="#B65B32" {...S} />
      <rect x="60" y="76" width="80" height="94" fill="#D9A066" {...S} />
      <rect x="74" y="88" width="52" height="82" fill="#C38449" {...S} />
      <path d="M106 102 a8 8 0 1 0 6 12 a6 6 0 1 1 -6 -12z" fill={ink} />
      <circle cx="118" cy="136" r="3" fill={ink} />
      <path d="M150 52 c10 -8 20 6 10 12 c-8 6 -16 -6 -6 -10" fill="none" stroke={ink} strokeWidth={2} strokeDasharray="3 4" />
      <circle cx="162" cy="48" r="3" fill={ink} />
      <path d="M40 170 q4 -18 0 -30 M46 170 q6 -12 10 -22" fill="none" stroke="#2E7D5B" strokeWidth={4} strokeLinecap="round" />
    </g>
  )
}

function Lifesaver() {
  return (
    <g>
      <path d="M150 40 V170" {...S} />
      <path d="M150 42 H186 V78 H150Z" fill="#E2483D" {...S} />
      <path d="M150 60 H186 V78 H150Z" fill="#FFC629" stroke="none" />
      <path d="M150 42 H186 V78 H150Z" fill="none" {...S} />
      <circle cx="84" cy="112" r="52" fill="#E2483D" {...S} />
      <circle cx="84" cy="112" r="26" fill="#FDFCF8" {...S} />
      {[45, 135, 225, 315].map((a) => (
        <path key={a} d="M84 60 v26" transform={`rotate(${a} 84 112)`} stroke="#fff" strokeWidth={16} />
      ))}
      <circle cx="84" cy="112" r="52" fill="none" {...S} />
      <circle cx="84" cy="112" r="26" fill="none" {...S} />
      <circle cx="76" cy="108" r="3.5" fill={ink} />
      <circle cx="92" cy="108" r="3.5" fill={ink} />
      <path d="M76 120 q8 6 16 0" fill="none" {...S} strokeWidth={3} />
    </g>
  )
}

function Roo() {
  return (
    <g>
      <path d="M20 172 H180" {...S} />
      <path d="M150 172 Q178 172 186 160" fill="none" {...S} />
      <path d="M70 172 Q60 150 66 128 Q60 98 82 78 Q100 64 112 76 Q130 96 126 130 Q150 150 186 158 Q150 164 128 156 L130 172Z" fill="#C67B45" {...S} />
      <path d="M96 76 Q100 50 116 40 Q124 34 130 42 Q138 52 128 62 Q120 70 108 74Z" fill="#C67B45" {...S} />
      <path d="M114 42 l-4 -18 l10 12 M124 40 l4 -18 l2 18" fill="#C67B45" {...S} />
      <circle cx="122" cy="52" r="3.5" fill={ink} />
      <path d="M96 100 q-14 10 -12 22 M104 102 q-6 12 0 22" fill="none" {...S} strokeWidth={3} />
      <ellipse cx="88" cy="128" rx="10" ry="8" fill="#E2483D" {...S} strokeWidth={3} />
    </g>
  )
}

function Lace() {
  return (
    <g>
      <path d="M30 140 Q30 96 64 92 L104 92 Q112 118 144 124 Q178 128 178 152 V160 H30Z" fill="#FDFCF8" {...S} />
      <path d="M30 152 H178 V166 H30Z" fill="#F5A3C0" {...S} />
      <path d="M70 96 l20 20 M86 94 l-14 22 M94 104 l18 12 M106 102 l-12 18" stroke={ink} strokeWidth={3} strokeLinecap="round" />
      <rect x="46" y="58" width="34" height="22" rx="8" fill={ink} />
      <rect x="88" y="58" width="34" height="22" rx="8" fill={ink} />
      <path d="M80 66 h8" {...S} strokeWidth={3} />
      <path d="M52 64 l10 0" stroke="#fff" strokeWidth={3} strokeLinecap="round" />
      <path d="M118 140 q12 8 28 2" fill="none" {...S} strokeWidth={3} />
    </g>
  )
}

function BeachBox() {
  return (
    <g>
      <path d="M10 160 Q60 150 100 160 T190 158 V200 H10Z" fill="#F3D9A4" {...S} />
      <path d="M56 70 L100 36 L144 70Z" fill="#E2483D" {...S} />
      <rect x="60" y="70" width="80" height="90" fill="#FDFCF8" {...S} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={62 + i * 20} y="72" width="10" height="86" fill="#1B8AD6" />
      ))}
      <rect x="60" y="70" width="80" height="90" fill="none" {...S} />
      <rect x="84" y="104" width="32" height="56" fill="#FFC629" {...S} />
      <circle cx="110" cy="134" r="3" fill={ink} />
      <circle cx="160" cy="44" r="14" fill="#FFC629" {...S} />
    </g>
  )
}

const MAP: Record<CardKey, () => React.JSX.Element> = {
  banana: Banana, shark: Shark, pie: Pie, surfer: Surfer, dunny: Dunny,
  lifesaver: Lifesaver, roo: Roo, lace: Lace, beach: BeachBox,
}

export default function CardArt({ name, className }: { name: CardKey; className?: string }) {
  const Art = MAP[name]
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <Art />
    </svg>
  )
}

export function Koala({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 220" className={className} aria-hidden="true">
      <path d="M180 220 Q190 150 160 120" fill="none" stroke="#7A5A3A" strokeWidth={18} strokeLinecap="round" />
      <path d="M150 150 q30 -10 50 6 M160 128 q26 -26 52 -20" fill="none" stroke="#2E7D5B" strokeWidth={6} strokeLinecap="round" />
      <ellipse cx="196" cy="150" rx="14" ry="6" fill="#2E7D5B" transform="rotate(-20 196 150)" />
      <ellipse cx="210" cy="108" rx="14" ry="6" fill="#2E7D5B" transform="rotate(-10 210 108)" />
      <circle cx="56" cy="70" r="40" fill="#A7A3B3" {...S} />
      <circle cx="176" cy="70" r="40" fill="#A7A3B3" {...S} />
      <circle cx="56" cy="74" r="22" fill="#F5D7E3" />
      <circle cx="176" cy="74" r="22" fill="#F5D7E3" />
      <ellipse cx="116" cy="120" rx="76" ry="70" fill="#B9B4C4" {...S} />
      <ellipse cx="116" cy="132" rx="20" ry="28" fill={ink} />
      <ellipse cx="110" cy="120" rx="5" ry="8" fill="#fff" opacity=".5" />
      <circle cx="82" cy="110" r="7" fill={ink} />
      <circle cx="150" cy="110" r="7" fill={ink} />
      <circle cx="84" cy="107" r="2" fill="#fff" />
      <circle cx="152" cy="107" r="2" fill="#fff" />
      <path d="M100 172 q16 10 32 0" fill="none" {...S} strokeWidth={3} />
    </svg>
  )
}
