'use client'
import { useEffect, useState, type ReactNode } from 'react'
import { Play } from './Site'

// each stop's height on the road, and the bends to the next one (from v9 page 02)
const BENDS = [
  ['32%', 'M0 14C19 14 19 30 38 30C52 30 52 16 66 16C83 16 83 26 100 26h1'],
  ['59%', 'M0 26C22.5 26 22.5 37 45 37C72.5 37 72.5 10 100 10h1'],
  ['23%', 'M0 10C18 10 18 30 36 30C51 30 51 15 66 15C83 15 83 31 100 31h1'],
  ['70%', 'M0 31C24 31 24 7 48 7C74 7 74 20 100 20h1'],
  ['45%', 'M0 20C15 20 15 34 30 34C46 34 46 10 62 10C81 10 81 34 100 34h1'],
  ['77%', 'M0 34C18 34 18 14 36 14C51 14 51 28 66 28C83 28 83 9 100 9h1'],
  ['20%', 'M0 9C23 9 23 35 46 35C73 35 73 24 100 24h1'],
]

/** The winding road that stays on screen: a link to every stop, with the one being read marked. */
export function RoadBar({ stops, children }: { stops: { id: string; name: string; note: string }[]; children: ReactNode }) {
  const [now, setNow] = useState(0)
  useEffect(() => {
    // a section can be missing for a moment while the page loads or changes
    const top = (id: string) => document.getElementById(id)?.getBoundingClientRect().top ?? Infinity
    const see = () => setNow(Math.max(0, stops.filter((s) => top(s.id) < innerHeight * 0.45).length - 1))
    see()
    addEventListener('scroll', see, { passive: true })
    return () => removeEventListener('scroll', see)
  }, [stops])
  return (
    <nav className="rn" aria-label="Places on the road">
      <div className="w">
        <p className="pct">{children}</p>
        <ol>{stops.map((s, i) => (
          <li key={s.id}>
            <a href={`#${s.id}`} aria-label={`${s.name}, ${s.note}`} aria-current={i === now ? 'true' : undefined}>
              <span className="seg">
                <svg viewBox="0 0 100 44" preserveAspectRatio="none" aria-hidden="true"><path d={BENDS[i][1]} /><path d={BENDS[i][1]} /></svg>
                <span className="pin" style={{ top: BENDS[i][0] }}>{i || <Play />}</span>
              </span>
              <b>{s.name}</b><small>{s.note}</small>
            </a>
          </li>
        ))}</ol>
      </div>
    </nav>
  )
}
