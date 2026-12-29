import type { OverviewLevel } from '@pfg/contracts'
import { useEffect, useState } from 'react'

// Each stop's height on the road, and the bends to the next one (from v9 page 02)
const BENDS = [
  ['59%', 'M0 26C22.5 26 22.5 37 45 37C72.5 37 72.5 10 100 10h1'],
  ['23%', 'M0 10C18 10 18 30 36 30C51 30 51 15 66 15C83 15 83 31 100 31h1'],
  ['70%', 'M0 31C24 31 24 7 48 7C74 7 74 20 100 20h1'],
  ['45%', 'M0 20C15 20 15 34 30 34C46 34 46 10 62 10C81 10 81 34 100 34h1'],
  ['77%', 'M0 34C18 34 18 14 36 14C51 14 51 28 66 28C83 28 83 9 100 9h1'],
  ['20%', ''], // the road ends here
]

/** The winding road that stays on screen: a link to each place, with the one being read marked. */
export function RoadBar({ levels, here }: { levels: OverviewLevel[]; here?: string }) {
  const [now, setNow] = useState(here ?? levels[0]?.id)
  useEffect(() => {
    const top = (id: string) => document.getElementById(id)?.getBoundingClientRect().top ?? Infinity
    const see = () => setNow(levels.filter((l) => top(l.id) < innerHeight * 0.45).at(-1)?.id ?? levels[0]?.id)
    see()
    addEventListener('scroll', see, { passive: true })
    return () => removeEventListener('scroll', see)
  }, [levels])
  return (
    <nav className="ov-bar" aria-label="Places on the road">
      <ol>
        {levels.map((l, i) => (
          <li key={l.id}>
            <a href={`#${l.id}`} aria-label={`Level ${l.number}, ${l.name}`} aria-current={l.id === now ? 'true' : undefined}>
              <span className="ov-bend">
                <svg viewBox="0 0 100 44" preserveAspectRatio="none" aria-hidden="true"><path d={BENDS[i][1]} /><path d={BENDS[i][1]} /></svg>
                <span className="ov-pin" style={{ top: BENDS[i][0] }}>{l.number}</span>
              </span>
              <b>{l.name}</b>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
