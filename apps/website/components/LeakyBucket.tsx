'use client'
// The first screen of the home page: guess where your money leaks, then check.
// Every hole is something My Finance Check asks about, so don't add one it doesn't. The guess is never saved or sent.
import { useState } from 'react'
import { Link } from './Link'

const HOLES = [
  ['Spending', 'spending', 'It goes out before you notice.'],
  ['Card dues', 'card', 'What you don’t pay keeps growing.'],
  ['Loans', 'loans', 'EMIs come even in a slow month.'],
  ['Low savings', 'savings', 'One bad month can empty the bucket.'],
  ['No insurance', 'insurance', 'One hospital bill can empty it.'],
  ['No goals', 'goals', 'Money without a plan is easy to spend.'],
]
const ROWS = [128, 206, 284] // how high the three holes on each side are
const FALL = [60, 138, 216] // how far the water drops when it leaks from each of them
const holeAt = (i: number) => {
  const y = ROWS[i % 3], side = i < 3 ? -1 : 1
  return { x: Math.round(120 + side * (100 - (y - 60) * 0.115)), y, side }
}

function Bucket({ leak }: { leak: number | null }) {
  const at = leak === null ? null : holeAt(leak)
  return (
    <svg className="lb-pail" viewBox="-14 -34 268 420" aria-hidden="true">
      <defs><clipPath id="lb-in"><path d="M24 62H216L186 340Q184 350 174 350H66Q56 350 54 340z" /></clipPath></defs>
      <path d="M22 60C22 -46 218 -46 218 60" fill="none" stroke="#DCE5EB" strokeWidth="9" strokeLinecap="round" />
      <path d="M20 60H220L189 342Q187 354 174 354H66Q53 354 51 342z" fill="#1D3A5C" />
      <g clipPath="url(#lb-in)">
        <g className="lb-water" style={{ transform: `translateY(${leak === null ? 0 : FALL[leak % 3]}px)` }}>
          <path d="M0 84H120V400H0z" fill="#75DDB8" /><path d="M120 84H240V400H120z" fill="#0B9B91" />
        </g>
      </g>
      <path d="M20 60L51 342Q53 354 66 354H174Q187 354 189 342L220 60" fill="none" stroke="#D7A94B" strokeWidth="8" strokeLinejoin="round" />
      <rect x="8" y="50" width="224" height="20" rx="10" fill="#D7A94B" /><path d="M120 50h102a10 10 0 010 20H120z" fill="#B8862B" />
      <circle cx="120" cy="222" r="46" fill="#D7A94B" /><path d="M120 176a46 46 0 010 92z" fill="#B8862B" />
      <text x="120" y="244" textAnchor="middle" fontWeight="800" fontSize="62" fill="#0B1B32">₹</text>
      {at && (
        <g key={leak}>
          <path d={`M${at.x} ${at.y}q${at.side * 20} 2 ${at.side * 24} 44`} fill="none" stroke="#75DDB8" strokeWidth="9" strokeLinecap="round" />
          <path className="lb-drop" transform={`translate(${at.x + at.side * 25} ${at.y + 66})`} d="M0 -11C6 -2 8 3 8 6a8 8 0 01-16 0C-8 3 -6 -2 0 -11z" fill="#75DDB8" />
        </g>
      )}
      {HOLES.map(([name], i) => <circle key={name} cx={holeAt(i).x} cy={holeAt(i).y} r="8" fill="#0B1B32" stroke="#D7A94B" strokeWidth="4" />)}
    </svg>
  )
}

export function LeakyBucket() {
  const [guess, setGuess] = useState<number | null>(null)
  const side = (from: number) => (
    <div className="lb-side">
      {HOLES.slice(from, from + 3).map(([name, icon], n) => {
        const i = from + n
        return (
          <button key={name} type="button" aria-pressed={guess === i} onClick={() => setGuess(guess === i ? null : i)}>
            <img src={`/art/hole-${icon}.svg`} alt="" width={42} height={42} /><b>{name}</b>
          </button>
        )
      })}
    </div>
  )
  return (
    <div className="lb">
      <div className="lb-top">
        <h1>Where is your money <em>bucket leaking?</em></h1>
        <p className="lead">See what to fix first, why it matters and how to start.</p>
      </div>
      <div className="lb-pick">
        <div className="lb-row">{side(0)}<Bucket leak={guess} />{side(3)}</div>
        <p className="lb-say" aria-live="polite">
          {guess === null ? <><b>Which hole is yours?</b>Tap your guess.</> : <><b>{HOLES[guess][0]}?</b>{HOLES[guess][2]}</>}
        </p>
      </div>
      <div className="lb-go">
        <Link className="btn" href="/finance-check">{guess === null ? 'Check my finances' : 'See if I’m right'}</Link>
        <p>Free. 5 minutes. No sign-up. Only you see it.</p>
      </div>
    </div>
  )
}
