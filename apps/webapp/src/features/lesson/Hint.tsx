import { useEffect, useState } from 'react'

const REST = 4000 // how long someone is still before we help
type Spot = { left: number; top: number; width: number; height: number; many: boolean; below: boolean }

/** What to tap next: the main button if it works, else whatever carries data-tap. Only what can be seen in full. */
function find(): Spot | undefined {
  for (const what of ['.ls-go:not(:disabled, [aria-disabled=true])', '[data-tap]:not(:disabled)']) {
    const all = [...document.querySelectorAll<HTMLElement>(`.ls ${what}`)].filter((e) => e.checkVisibility({ visibilityProperty: true }))
    if (!all.length) continue
    const boxes = all.map((e) => e.getBoundingClientRect())
    const left = Math.min(...boxes.map((b) => b.left)), top = Math.min(...boxes.map((b) => b.top))
    const right = Math.max(...boxes.map((b) => b.right)), bottom = Math.max(...boxes.map((b) => b.bottom))
    if (top < 56 || bottom > innerHeight) return undefined
    return { left: left - 5, top: top - 5, width: right - left + 10, height: bottom - top + 10, many: all.length > 1, below: all[0].dataset.tap === 'below' }
  }
}

/** One quiet hint for every screen: an outline and "Tap here", only after a few still seconds. Any tap takes it away. */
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
  const { many, below, ...box } = spot
  return <div className="ls-hint" style={box} aria-hidden="true"><b className={below ? 'below' : undefined}>{many ? 'Tap one' : 'Tap here'}</b></div>
}
