import type { House } from '@/lib/health'

// The money house: tank = emergency money, umbrella = insurance, sacks = loans, dripping pipe = card dues,
// tree = investments, kites = goals, slippers = people. The same drawing is in docs/design/source/house.py.
const HALF = 'M0 -110C-104 -110 -174 -60 -174 0C-149 -20 -109 -20 -87 0C-62 -20 -24 -20 0 0z'
const OTHER = 'M0 -110C104 -110 174 -60 174 0C149 -20 109 -20 87 0C62 -20 24 -20 0 0z'
const DROP = 'M0 -12C7 -2 9 3 9 7a9 9 0 01-18 0C-9 3 -7 -2 0 -12z'
const KITES = [[52, 190, '#D7A94B', '#B8862B'], [118, 96, '#75DDB8', '#0B9B91'], [34, 64, '#fff', '#DCE5EB'], [596, 60, '#D7A94B', '#B8862B']] as const
const SACKS = [[352, 446], [424, 448], [388, 404]]
const SLIPPERS = ['#D7A94B', '#75DDB8', '#fff', '#D7A94B', '#75DDB8']

export function MoneyHouse({ house: h, rain, label }: { house: House; rain?: boolean; label?: string }) {
  const tree = [0, 50, 100, 165][h.garden]
  return (
    <svg className="mh" viewBox="0 0 640 470" strokeLinecap="round" strokeLinejoin="round" {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}>
      <path d="M6 448C6 424 180 418 320 418S634 424 634 448Q634 468 570 468H70Q6 468 6 448z" fill="#087F78" />
      {KITES.slice(0, h.kites).map(([x, y, light, dark]) => (
        <g key={x}>
          <path d={`M${x} ${y + 30}Q${x + 20} ${y + 190} 60 430`} fill="none" stroke="#DCE5EB" strokeWidth="2" opacity=".6" />
          <g transform={`translate(${x} ${y}) scale(.8)`}>
            <path d="M0 -34L-25 0L0 36z" fill={light} />
            <path d="M0 -34L25 0L0 36z" fill={dark} />
            <path d="M0 -34V36M-25 0H25" stroke="#fff" strokeWidth="2.5" />
            <path d="M0 36q10 10 0 20t0 20" fill="none" stroke="#D7A94B" strokeWidth="4" />
            <path d="M-9 52l9 5 9 -5v10l-9 -5 -9 5z" fill="#D7A94B" />
          </g>
        </g>
      ))}
      <path d="M640 168H566V192" fill="none" stroke="#DCE5EB" strokeWidth="9" />
      {h.income && <path d="M640 168H566V192" fill="none" stroke="#75DDB8" strokeWidth="5" />}
      <g transform="translate(324 172)">
        <path d="M0 -124V40" stroke="#D7A94B" strokeWidth="7" />
        {[HALF, OTHER].map((d) => <path key={d} d={d} fill="none" stroke="#8fa3b3" strokeWidth="4" strokeDasharray="9 9" />)}
        {h.health && <path d={HALF} fill="#75DDB8" />}
        {h.life && <path d={OTHER} fill="#0B9B91" />}
      </g>
      <g transform="translate(120 430)">
        <path d="M84 -150H324V0H84z" fill="#fff" />
        <path d="M220 -150H324V0H220z" fill="#DCE5EB" />
        <path d="M62 -146L118 -226H292L346 -146z" fill="#D7A94B" />
        <path d="M204 -226h88L346 -146H220z" fill="#B8862B" />
        <path d="M76 -160H334M84 -174H326M92 -188H318M100 -202H310M108 -216H302" stroke="#0B1B32" strokeWidth="2" opacity=".15" />
        <rect x="120" y="-96" width="56" height="96" rx="5" fill="#087F78" />
        <circle cx="165" cy="-46" r="4" fill="#D7A94B" />
        <rect x="246" y="-112" width="54" height="50" rx="4" fill="#0B1B32" />
        <path d="M250 -108h21v42h-21zM275 -108h21v42h-21z" fill="#FFF3D6" />
        <rect x="240" y="-62" width="66" height="8" rx="3" fill="#B8862B" />
        <path d="M108 -100h80l8 16h-96z" fill="#75DDB8" />
        <path d="M106 -6h84v6h-84z" fill="#DCE5EB" />
        <g transform="translate(212 0) scale(.7)">
          <path d="M0 0C-40 -8 -44 -40 -34 -52C-14 -42 -4 -22 0 0zM0 0C40 -8 44 -40 34 -52C14 -42 4 -22 0 0z" fill="#75DDB8" />
          <path d="M0 0C-18 -24 -14 -56 0 -74C14 -56 18 -24 0 0z" fill="#0B9B91" />
        </g>
      </g>
      <path d="M536 330H444" stroke="#DCE5EB" strokeWidth="9" />
      {h.leak && (
        <g fill="#75DDB8">
          <path d={DROP} transform="translate(490 352)" />
          <path d={DROP} transform="translate(490 384) scale(.8)" />
          <ellipse cx="490" cy="436" rx="40" ry="8" />
        </g>
      )}
      <g transform="translate(566 430)">
        <path d="M-36 0L-30 -128M36 0L30 -128M-34 -40L31 -92M34 -40L-31 -92" stroke="#B8862B" strokeWidth="6" />
        <rect x="-52" y="-138" width="104" height="12" rx="3" fill="#D7A94B" />
        <rect x="-44" y="-226" width="88" height="88" rx="12" fill="#122945" stroke="#DCE5EB" strokeWidth="4" />
        <g className="lvl" style={{ transform: `scaleY(${h.tank})` }}>
          <rect x="-40" y="-222" width="80" height="80" rx="8" fill="#75DDB8" />
          <rect x="0" y="-222" width="40" height="80" rx="8" fill="#0B9B91" />
        </g>
        <rect x="-26" y="-238" width="52" height="12" rx="4" fill="#D7A94B" />
        <path d="M-42 -162h12M-42 -182h12M-42 -202h12" stroke="#fff" strokeWidth="3" />
      </g>
      <ellipse cx="130" cy="432" rx="30" ry="7" fill="#B8862B" />
      {tree > 0 && (
        <g transform={`translate(130 430) scale(${tree / 100})`}>
          <rect x="-5" y="-45" width="10" height="45" rx="3" fill="#B8862B" />
          <path d="M0 -25C-36 -40 -30 -85 0 -100C30 -85 36 -40 0 -25z" fill="#75DDB8" />
          <path d="M0 -100C30 -85 36 -40 0 -25z" fill="#0B9B91" />
        </g>
      )}
      {SACKS.slice(0, h.sacks).map(([x, y]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(.86)`}>
          <path d="M-13 -52C-40 -40 -46 0 -30 0H30C46 0 40 -40 13 -52z" fill="#D7A94B" />
          <path d="M4 -52h9C40 -40 46 0 30 0H8C22 -14 20 -40 4 -52z" fill="#B8862B" />
          <path d="M-16 -66q16 8 32 0l-5 16h-22z" fill="#D7A94B" />
          <path d="M-13 -52H13" stroke="#0B1B32" strokeWidth="5" />
          <text y="-15" textAnchor="middle" fontSize="19" fontWeight="800" fill="#0B1B32">EMI</text>
        </g>
      ))}
      {SLIPPERS.slice(0, h.people).map((c, i) => (
        <g key={i} fill={c} stroke="#0B1B32" strokeWidth="1.5">
          <ellipse cx={206 + i * 28} cy="447" rx="4.5" ry="8.5" />
          <ellipse cx={217 + i * 28} cy="447" rx="4.5" ry="8.5" />
        </g>
      ))}
      {rain && <path className="rain" d={Array.from({ length: 46 }, (_, i) => `M${(i * 83) % 640} ${(i * 57) % 400}l-7 24`).join('')} stroke="#9fc3dc" strokeWidth="3.5" />}
    </svg>
  )
}
