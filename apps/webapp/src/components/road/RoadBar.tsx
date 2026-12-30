import { type ReactNode, useEffect, useState } from 'react'

// The height of each stop, in a drawing 44 high. One soft bend joins each stop to the next, so the road is a single smooth wave
const HIGH = [15, 30, 14, 31, 15, 30, 14]
const bend = (i: number) => (i < HIGH.length - 1 ? `M0 ${HIGH[i]}C50 ${HIGH[i]} 50 ${HIGH[i + 1]} 100 ${HIGH[i + 1]}` : '') // the road ends at the last
const top = (i: number) => `${(HIGH[i] / 44) * 100}%`

type Stop = { id: string; name: string; note: string; part: number; here?: boolean } // part: how much of it is done, from 0 to 1
/** The winding road that stays on screen: a link to each stop, walked as far as the lessons are done.
    Gold is where the learner is, a tick is a finished place, a white ring is the place on the screen. The first is the welcome.
    With `pick`, a tap chooses a place on the same page instead of going to it. */
export function RoadBar({ stops, picked, pick, children }: { stops: Stop[]; picked?: string; pick?: (id: string) => void; children: ReactNode }) {
  const [seen, setNow] = useState(0)
  const now = pick ? stops.findIndex((s) => s.id === picked) : seen
  useEffect(() => {
    if (pick) return
    const from = (id: string) => document.getElementById(id)?.getBoundingClientRect().top ?? Infinity
    const see = () => setNow(Math.max(0, stops.filter((s) => from(s.id) < innerHeight * 0.45).length - 1))
    see()
    addEventListener('scroll', see, { passive: true })
    return () => removeEventListener('scroll', see)
  }, [stops, pick])
  return (
    <nav className="ov-bar" aria-label="Places on the road">
      <p>{children}</p>
      <ol>
        {stops.map((s, i) => (
          <li key={s.id} className={i > 0 && s.part === 1 ? 'done' : s.here ? 'here' : undefined}>
            {pick
              ? <button disabled={!i} aria-label={words(s)} aria-pressed={i === now} onClick={() => pick(s.id)}><Pin stop={s} at={i} /></button>
              : <a href={`#${s.id}`} aria-label={words(s)} aria-current={i === now ? 'true' : undefined}><Pin stop={s} at={i} /></a>}
          </li>
        ))}
      </ol>
    </nav>
  )
}

const words = (s: Stop) => `${s.name}, ${s.note}${s.here ? ', you’re here' : ''}`
function Pin({ stop: s, at: i }: { stop: Stop; at: number }) {
  return (
    <>
      <span className="ov-bend">
        <svg viewBox="0 0 100 44" preserveAspectRatio="none" aria-hidden="true"><path d={bend(i)} /><path className="walked" d={bend(i)} style={{ clipPath: `inset(-20px ${100 - s.part * 100}% -20px -20px)` }} /><path d={bend(i)} /></svg>
        <span className="ov-pin" style={{ top: top(i) }}>{i ? (s.part === 1 ? '✓' : i) : <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M16 12v24l20-12z" /></svg>}</span>
      </span>
      <b><span>{s.name}</span></b><small>{s.note}</small>
    </>
  )
}
