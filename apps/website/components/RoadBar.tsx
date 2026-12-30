'use client'
import { useEffect, useState, type ReactNode } from 'react'
import { Play } from './Site'

// The height of each stop, in a drawing 44 high. One soft bend joins each stop to the next, so the road is a single smooth wave
const HIGH = [15, 30, 14, 31, 15, 30, 14]
const bend = (i: number) => (i < HIGH.length - 1 ? `M0 ${HIGH[i]}C50 ${HIGH[i]} 50 ${HIGH[i + 1]} 100 ${HIGH[i + 1]}` : '') // the road ends at the last
const top = (i: number) => `${(HIGH[i] / 44) * 100}%`

/** The winding road that stays on screen: a link to every stop, with the one being read marked. */
export function RoadBar({ stops, children }: { stops: { id: string; name: string; note: string }[]; children: ReactNode }) {
  const [now, setNow] = useState(0)
  useEffect(() => {
    // a section can be missing for a moment while the page loads or changes
    const from = (id: string) => document.getElementById(id)?.getBoundingClientRect().top ?? Infinity
    const see = () => setNow(Math.max(0, stops.filter((s) => from(s.id) < innerHeight * 0.45).length - 1))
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
                <svg viewBox="0 0 100 44" preserveAspectRatio="none" aria-hidden="true"><path d={bend(i)} /><path d={bend(i)} /></svg>
                <span className="pin" style={{ top: top(i) }}>{i || <Play />}</span>
              </span>
              <b>{s.name}</b><small>{s.note}</small>
            </a>
          </li>
        ))}</ol>
      </div>
    </nav>
  )
}
