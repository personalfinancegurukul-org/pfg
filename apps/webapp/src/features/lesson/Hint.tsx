import { useEffect, useState } from 'react'

const REST = 4000 // how long someone is still before we help
type Spot = { left: number; top: number; width: number; height: number; round: number; many: boolean; below: boolean }

/** What to tap next: the main button if it works, else whatever carries data-tap. Only what can be seen in full. */
function find(): Spot | undefined {
  for (const what of ['.ls-go:not(:disabled, [aria-disabled=true])', '[data-tap]:not(:disabled)']) {
    const all = [...document.querySelectorAll<HTMLElement>(`.ls ${what}`)].filter((e) => e.checkVisibility({ visibilityProperty: true }))
    if (!all.length) continue
    const boxes = all.map((e) => e.getBoundingClientRect())
    const left = Math.min(...boxes.map((b) => b.left)), top = Math.min(...boxes.map((b) => b.top))
    const right = Math.max(...boxes.map((b) => b.right)), bottom = Math.max(...boxes.map((b) => b.bottom))
    if (top < 56 || bottom > innerHeight) return undefined
    const width = right - left + 12, height = bottom - top + 12
    const own = all.length > 1 ? 18 : parseFloat(getComputedStyle(all[0]).borderTopLeftRadius) || 12
    return { left: left - 6, top: top - 6, width, height, round: Math.min(own + 6, width / 2, height / 2), many: all.length > 1, below: all[0].dataset.tap === 'below' }
  }
}

/** One quiet hint for every screen: a dotted border with a ladybird walking along it and "Tap here", only after a few still seconds. Any tap takes it away. */
export function Hint() {
  const [spot, setSpot] = useState<Spot>()
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>
    const start = () => {
      clearTimeout(timer)
      setSpot(undefined)
      timer = setTimeout(() => setSpot(find()), REST)
    }
    start()
    const signs = ['pointerdown', 'click', 'keydown', 'scroll', 'resize']
    signs.forEach((s) => addEventListener(s, start, { capture: true, passive: true }))
    return () => {
      clearTimeout(timer)
      signs.forEach((s) => removeEventListener(s, start, { capture: true }))
    }
  }, [])
  if (!spot) return null
  const { many, below, round, ...box } = spot
  const { width: w, height: h } = box, r = round
  const path = `M${w / 2} 0H${w - r}A${r} ${r} 0 0 1 ${w} ${r}V${h - r}A${r} ${r} 0 0 1 ${w - r} ${h}H${r}A${r} ${r} 0 0 1 0 ${h - r}V${r}A${r} ${r} 0 0 1 ${r} 0Z`
  return <div className="ls-hint" style={box} aria-hidden="true">
    <svg className="line" width={w} height={h}><path className="edge" d={path} /><path className="dots" d={path} /></svg>
    <svg className="bug" viewBox="-17 -14 34 28" style={{ offsetPath: `path('${path}')`, animationDuration: `${Math.max(5, (w + h) / 55)}s` }}>
      <g className="legs"><path d="M-6-6l-3-6M0-7v-6M5-6l3-6" /><path d="M-6 6l-3 6M0 7v6M5 6l3 6" /></g>
      <path className="feelers" d="M11-3q3-1 4-5M11 3q3 1 4 5" />
      <circle cx="8.5" r="5.5" fill="#0B1B32" />
      <ellipse cx="-2" rx="10.5" ry="8.5" fill="#D9A441" /><path d="M-12.5 0A10.5 8.5 0 008.5 0z" fill="#B8862B" />
      <path d="M-12.5 0h21" stroke="#0B1B32" strokeWidth="1.4" />
      <g fill="#0B1B32"><circle cx="-6" cy="-4" r="1.9" /><circle cx="2" cy="-4.4" r="1.9" /><circle cx="-6" cy="4" r="1.9" /><circle cx="2" cy="4.4" r="1.9" /></g>
      <circle cx="11" cy="-2.2" r="1.3" fill="#fff" /><circle cx="11" cy="2.2" r="1.3" fill="#fff" />
    </svg>
    <b className={below ? 'below' : undefined}>{many ? 'Tap one' : 'Tap here'}</b>
  </div>
}
