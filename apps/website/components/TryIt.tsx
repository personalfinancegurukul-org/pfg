'use client'
// "Learn. Experiment. Grow." on the home page: a small piece of lesson 1 to try. The guess is never saved or sent.
// The bills and their reasons are from lesson 1 of module 1.1 (packages/content): change both.
import { useState } from 'react'
import { useMember } from '@/lib/member'
import { Link } from './Link'
import { Video } from './Video'

const BILLS = [
  { name: 'Phone plan', icon: 'phone', right: false, says: 'Not this one.', why: 'Its price doesn’t follow the price of oil. Try another.' },
  { name: 'Vegetables', icon: 'vegetables', right: true, says: 'Yes, vegetables.', why: 'Trucks bring them to the shop, and trucks run on diesel.' },
  { name: 'Electricity', icon: 'electricity', right: false, says: 'Maybe later.', why: 'Most power in India comes from coal, not oil. Try another.' },
]

/** Grows with each try: 1, 3 or 5 pairs of leaves. */
function Plant({ pairs }: { pairs: number }) {
  const top = (pairs - 1) * 34
  return (
    <svg className="ty-plant" viewBox="0 0 160 300" aria-hidden="true">
      <rect x="77" y="66" width="7" height="172" rx="3" fill="#0B9B91" style={{ transform: `scaleY(${(36 + top) / 172})` }} />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`translate(80 ${218 - i * 34})`}>
          <path d="M0 0C-34 0 -44 -22 -44 -34C-20 -36 -4 -20 0 0zM0 0C34 0 44 -22 44 -34C20 -36 4 -20 0 0z" fill="#23405F" />
          <g className={i < pairs ? 'leaf on' : 'leaf'}><path d="M0 0C-34 0 -44 -22 -44 -34C-20 -36 -4 -20 0 0z" fill="#75DDB8" /><path d="M0 0C34 0 44 -22 44 -34C20 -36 4 -20 0 0z" fill="#0B9B91" /></g>
        </g>
      ))}
      <g className="bud" style={{ transform: `translateY(${-top}px)` }}><path d="M80 218C60 206 60 186 80 172C100 186 100 206 80 218z" fill="#D7A94B" /></g>
      <path d="M46 238h68l-9 56H55z" fill="#B8862B" /><rect x="40" y="228" width="80" height="16" rx="4" fill="#D7A94B" />
    </svg>
  )
}

/** Shines more with each try. */
const Sun = ({ light }: { light: number }) => (
  <svg className="ty-sun" viewBox="0 0 160 160" aria-hidden="true">
    <circle cx="80" cy="80" r="76" fill="#D7A94B" opacity=".14" style={{ transform: `scale(${light})` }} /><circle cx="80" cy="80" r="56" fill="#D7A94B" opacity=".24" style={{ transform: `scale(${light})` }} />
    <circle cx="80" cy="80" r="36" fill="#D7A94B" /><path d="M80 44a36 36 0 010 72z" fill="#B8862B" />
  </svg>
)

export function TryIt() {
  const [pick, setPick] = useState<number | null>(null)
  const member = useMember()
  const got = pick === null ? null : BILLS[pick]
  return (
    <ol className="ty">
      <li className="ty-learn">
        <h3>Learn one idea</h3>
        <p>A short video with an everyday example.</p>
        <Video url="https://www.youtube.com/watch?v=c6uUJ_SLqpw" title="Lesson 1: Are you financially healthy?" note="7 min" picture="/art/the-300-rupees.jpg" />
      </li>
      <li className="ty-try">
        <h3>Experiment safely</h3>
        <p>Make a guess and see what happens.</p>
        <div className="ty-ask">
          <img src="/art/full-meera.svg" alt="" loading="lazy" width={220} height={355} />
          <p>Oil got costly far away. Which of my bills goes up first?</p>
        </div>
        <div className="ty-bills">
          {BILLS.map((b, i) => (
            <button key={b.name} type="button" aria-pressed={pick === i} onClick={() => setPick(pick === i ? null : i)}>
              <img src={`/art/bill-${b.icon}.svg`} alt="" width={40} height={40} />{b.name}
            </button>
          ))}
        </div>
        <p className="ty-says" aria-live="polite">{got ? <><b>{got.says}</b> {got.why}</> : <><b>What do you think?</b> Tap one.</>}</p>
      </li>
      <li className="ty-grow nv">
        <h3>Grow step by step</h3>
        <p>{!got ? 'Your plant grows as you try things.' : got.right ? 'You just learnt one idea: prices far away can reach your kitchen.' : 'It grew. A wrong guess teaches you something too.'}</p>
        <div className="ty-end">
          <Plant pairs={!got ? 1 : got.right ? 5 : 3} />
          <div>
            <Sun light={!got ? 0.75 : got.right ? 1 : 0.88} />
            <Link className="btn" href={member ? '/learn/' : '/learn/sign-up'}>{member ? 'Continue learning' : 'Start lesson 1'}</Link>
            {!member && <small>Free, with an account.</small>}
          </div>
        </div>
      </li>
    </ol>
  )
}
