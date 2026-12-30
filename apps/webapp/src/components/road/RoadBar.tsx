import { type ReactNode, useEffect, useState } from 'react'

// Each stop's height on the road, and the bends to the next one (from v9 page 02)
const BENDS = [
  ['32%', 'M0 14C19 14 19 30 38 30C52 30 52 16 66 16C83 16 83 26 100 26h1'],
  ['59%', 'M0 26C22.5 26 22.5 37 45 37C72.5 37 72.5 10 100 10h1'],
  ['23%', 'M0 10C18 10 18 30 36 30C51 30 51 15 66 15C83 15 83 31 100 31h1'],
  ['70%', 'M0 31C24 31 24 7 48 7C74 7 74 20 100 20h1'],
  ['45%', 'M0 20C15 20 15 34 30 34C46 34 46 10 62 10C81 10 81 34 100 34h1'],
  ['77%', 'M0 34C18 34 18 14 36 14C51 14 51 28 66 28C83 28 83 9 100 9h1'],
  ['20%', ''], // the road ends here
]

type Stop = { id: string; name: string; note: string; part: number; here?: boolean } // part: how much of it is done, from 0 to 1
/** The winding road that stays on screen: a link to each stop, walked as far as the lessons are done.
    Gold is where the learner is, a tick is a finished place, a white ring is the place on the screen. The first is the welcome.
    With `pick`, a tap chooses a place on the same page instead of going to it. */
export function RoadBar({ stops, picked, pick, children }: { stops: Stop[]; picked?: string; pick?: (id: string) => void; children: ReactNode }) {
  const [seen, setNow] = useState(0)
  const now = pick ? stops.findIndex((s) => s.id === picked) : seen
  useEffect(() => {
    if (pick) return
    const top = (id: string) => document.getElementById(id)?.getBoundingClientRect().top ?? Infinity
    const see = () => setNow(Math.max(0, stops.filter((s) => top(s.id) < innerHeight * 0.45).length - 1))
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
        <svg viewBox="0 0 100 44" preserveAspectRatio="none" aria-hidden="true"><path d={BENDS[i][1]} /><path className="walked" d={BENDS[i][1]} style={{ clipPath: `inset(-20px ${100 - s.part * 100}% -20px -20px)` }} /><path d={BENDS[i][1]} /></svg>
        <span className="ov-pin" style={{ top: BENDS[i][0] }}>{i ? (s.part === 1 ? '✓' : i) : <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M16 12v24l20-12z" /></svg>}</span>
      </span>
      <b><span>{s.name}</span></b><small>{s.note}</small>
    </>
  )
}
