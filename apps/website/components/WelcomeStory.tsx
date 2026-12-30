'use client'
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { once } from '@/lib/guide-sums'
import { rupees } from '@/lib/money'

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** A number that runs to its new value. */
function useRun(to: number, ms = 700) {
  const [now, setNow] = useState(to)
  const from = useRef(to)
  useEffect(() => {
    const a = from.current, t0 = performance.now()
    if (a === to) return
    let id = 0
    const step = (t: number) => {
      const k = calm() ? 1 : Math.min(1, Math.max(0, (t - t0) / ms))
      from.current = Math.round(a + (to - a) * (1 - (1 - k) ** 3))
      setNow(from.current)
      if (k < 1) id = requestAnimationFrame(step)
    }
    id = requestAnimationFrame(step)
    return () => cancelAnimationFrame(id)
  }, [to, ms])
  return now
}

/** The video's opening question. Any answer makes ₹1 lakh grow year by year until it doubles. */
export function DoubleIt() {
  const [guess, setGuess] = useState<number>()
  const [rate, setRate] = useState(8)
  const [year, setYear] = useState(0)
  const years = Math.round(72 / rate)
  const done = guess !== undefined && year >= years
  useEffect(() => {
    if (guess === undefined || year >= years) return
    const id = setTimeout(() => setYear(calm() ? years : year + 1), 330)
    return () => clearTimeout(id)
  }, [guess, year, years])
  const amount = useRun(Math.round(once(100000, Math.min(year, years), rate)), 300)
  return (
    <div className="v-ask">
      <p className="kick">Welcome to Personal Finance Gurukul</p>
      {guess === undefined ? <h1>You have ₹1 lakh. <em>When does it double?</em></h1>
        : <h1><span className="v-amt">{rupees(amount)}</span> <em>{done ? `About ${years} years.` : `Year ${year}`}</em></h1>}
      {guess === undefined ? (
        <>
          <p className="lead">Say it grows 8% a year. Take a guess.</p>
          <div className="v-pick">{[15, 12, 9].map((n) => <button key={n} type="button" onClick={() => setGuess(n)}>{n} years</button>)}</div>
        </>
      ) : (
        <div className="v-rule" aria-live="polite" data-on={done || undefined}>
          <p><b>{guess === 9 ? 'You got it!' : 'Sooner than you think.'}</b> Divide 72 by the yearly return: <b className="v-sum">72 ÷ {rate} = {years}</b>. That’s the Rule of 72.</p>
          <label htmlFor="rate"><span>Try another return</span><output htmlFor="rate">{rate}% a year</output></label>
          <input id="rate" type="range" min={4} max={12} value={rate} aria-valuetext={`${rate}% a year`} onChange={(e) => { setRate(+e.target.value); setYear(Math.round(72 / +e.target.value)) }} />
          <small>A quick estimate at an assumed return, not a promise. Tax and rising prices are left out.</small>
        </div>
      )}
      <div className="v-city" aria-hidden="true">
        {Array.from({ length: years + 1 }, (_, y) => <i key={y} data-up={y <= year || undefined} style={{ '--h': `${Math.round(once(100000, y, rate) / 2000)}%` } as CSSProperties} />)}
      </div>
    </div>
  )
}

const BILLS: [string, number][] = [['Household', 25000], ['Home loan EMI', 20000], ['Personal needs', 10000]]
const PAY = 60000
const GAPS = ['Emergency money?', 'Enough insurance?', 'Retirement?', 'His child’s education?']

/** Rahul's salary, paid out one tap at a time. */
export function PayDay() {
  const [paid, setPaid] = useState(0)
  const left = PAY - BILLS.slice(0, paid).reduce((n, [, b]) => n + b, 0)
  const shown = useRun(left)
  const next = BILLS[paid]
  return (
    <div className="v-pay">
      <p className="v-left"><span>{next ? (paid ? 'Left' : 'Salary') : 'Left for the whole month'}</span><b aria-live="polite">{rupees(shown)}</b></p>
      <div className="v-bar" aria-hidden="true"><u style={{ width: `${left / PAY * 100}%` }} /></div>
      <ul className="v-bills">{BILLS.map(([name, b], i) => <li key={name} data-paid={i < paid || undefined}>{name}<b>{rupees(b)}</b></li>)}</ul>
      {next ? <button type="button" className="btn" onClick={() => setPaid(paid + 1)}>Pay {rupees(next[1])}</button> : null}
      <div className="v-gaps" hidden={!!next}>
        <p>Every bill is paid on time. But what about these?</p>
        <ul>{GAPS.map((g, i) => <li key={g} style={{ '--i': i } as CSSProperties}>{g}</li>)}</ul>
        <p><b>The problem isn’t Rahul.</b> Nobody showed him how to plan.</p>
        <button type="button" className="v-again" onClick={() => setPaid(0)}>Play again</button>
      </div>
    </div>
  )
}

export type Stop = { name: string; what: string; who?: string; says: string; picture: ReactNode }
/** Where the stage sticks: under the menu, and on a phone under the topics button too. */
const top = (el: HTMLElement) => parseFloat(getComputedStyle(el.firstElementChild!).top)
const SKY = ['#E7FAF1', '#FFF3D6', '#CFE3EA', '#BCD0DC', '#FFE3A8', '#0B1B32']

/** The friends' train through the six places. Scrolling down drives it; with less motion, or no script, the places are a plain list. */
export function Ride({ stops }: { stops: Stop[] }) {
  const box = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(false)
  const [at, setAt] = useState(0)
  const last = stops.length - 1
  useEffect(() => {
    if (calm()) return
    setOn(true)
    let id = 0
    const move = () => {
      const el = box.current
      if (!el) return
      const far = el.offsetHeight - (el.firstElementChild as HTMLElement).offsetHeight
      const p = Math.min(1, Math.max(0, (top(el) - el.getBoundingClientRect().top) / far)) * last
      const k = Math.floor(p), f = Math.min(1, Math.max(0, (p - k - 0.2) / 0.6)) // rests a little at each place
      el.style.setProperty('--x', String(k + f * f * (3 - 2 * f)))
      el.style.setProperty('--p', String(p / last))
      setAt(Math.round(p))
    }
    const ask = () => { cancelAnimationFrame(id); id = requestAnimationFrame(move) }
    ask()
    addEventListener('scroll', ask, { passive: true })
    addEventListener('resize', ask)
    return () => { cancelAnimationFrame(id); removeEventListener('scroll', ask); removeEventListener('resize', ask) }
  }, [last])
  const go = (i: number) => {
    const el = box.current!
    const far = el.offsetHeight - (el.firstElementChild as HTMLElement).offsetHeight
    scrollTo({ top: el.getBoundingClientRect().top + scrollY - top(el) + far * i / last + 1 })
  }
  return (
    <div className={on ? 'v-ride on' : 'v-ride'} ref={box}>
      <div className={at === last && on ? 'v-stage dark' : 'v-stage'} style={on ? { background: SKY[at] } : undefined}>
        {on && <ol className="v-dots">{stops.map((s, i) => <li key={s.name}><button type="button" aria-label={s.name} aria-current={i === at ? 'step' : undefined} data-past={i < at || undefined} onClick={() => go(i)}>{i + 1}</button></li>)}<li><a href="#get">Skip</a></li></ol>}
        <div className="v-strip">
          {stops.map((s, i) => (
            <section key={s.name} data-here={i === at || undefined}>
              <div>
                <h3><small>Place {i + 1}</small>{s.name}</h3>
                <p className="v-what">{s.what}</p>
                <p className="v-says">{s.who && <b>{s.who}: </b>}“{s.says}”</p>
              </div>
              <div className="v-pic">{s.picture}</div>
            </section>
          ))}
        </div>
        <div className="v-land" aria-hidden="true"><img src="/art/train.svg" alt="" /></div>
      </div>
    </div>
  )
}
