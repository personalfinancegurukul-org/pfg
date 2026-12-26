'use client'
import { useState } from 'react'
import { rupees } from '@/lib/money'

const CHAI = 150
const ANSWER = (CHAI - 100) * 365

const STEPS = [
  { short: 'A worry', title: 'It starts with a real worry', text: 'Not a chapter name. A question you’d ask a friend.' },
  { short: 'Watch', title: 'The friends work it out', text: 'You watch a short video. The examples are everyday, the money is in rupees and every new word is explained.' },
  { short: 'Try', title: 'You try it with pretend money', text: 'Move the slider and see what the friends say. Mistakes here cost nothing.' },
  { short: 'Check', title: 'You check what you know', text: 'Arnav now spends ₹100 a day, not ₹150. How much does he keep in a year?' },
  { short: 'Use it', title: 'You use it in your own life', text: 'Only when it suits you. Arnav still has his chai. He just knows his number.' },
]

type Actor = { art: string; says: string }

function scene(step: number, daily: number, guess?: number): Actor[] {
  const change = (CHAI - daily) * 365
  switch (step) {
    case 0:
      return [{ art: 'arnav-worried', says: 'It’s the 20th. Where did my salary go?' }, { art: 'gurpreet', says: 'Come on, let’s find it!' }]
    case 1:
      return [{ art: 'farida', says: 'First clue! Chai and snacks, ₹150 a day.' }, { art: 'meera', says: `₹150 × 365 days. That’s ${rupees(CHAI * 365)} a year!` }]
    case 2:
      return [
        { art: change <= 0 ? 'arnav-worried' : 'arnav', says: change === 0 ? 'What? That was my Goa trip!' : change > 0 ? `I keep ${rupees(change)} more!` : `Oh no, that’s ${rupees(-change)} more gone.` },
        { art: 'meera', says: `${rupees(daily)} a day is ${rupees(daily * 365)} a year.` },
      ]
    case 3:
      return [
        { art: 'thomas', says: guess === undefined ? 'Take your time. Nobody is marking you.' : guess === ANSWER ? 'Yes! Well done.' : 'Not quite. Try another one.' },
        { art: 'farida', says: guess === ANSWER ? `₹50 less × 365 days = ${rupees(ANSWER)}.` : 'Clue: he saves ₹50 every day.' },
      ]
    default:
      return [{ art: 'arnav', says: 'It’s the 20th, and I still have money!' }, { art: 'gurpreet', says: 'Quick! Hide it from his weekend plan!' }]
  }
}

/** One worry, solved in five scenes: how every lesson works. */
export function WorryStory() {
  const [step, setStep] = useState(0)
  const [daily, setDaily] = useState(CHAI)
  const [guess, setGuess] = useState<number>()
  const last = step === STEPS.length - 1

  function next() {
    if (last) {
      setDaily(CHAI)
      setGuess(undefined)
    }
    setStep(last ? 0 : step + 1)
  }

  return (
    <div className="play">
      <ol className="dots">
        {STEPS.map((s, i) => (
          <li key={s.short}>
            <button aria-current={i === step ? 'step' : undefined} className={i < step ? 'ok' : undefined} onClick={() => setStep(i)}>
              <b>{i + 1}</b><span>{s.short}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="show">
        <div className={`stage s${step}`} aria-live="polite">
          {scene(step, daily, guess).map((a, i) => (
            <div className="actor" key={`${step}-${i}`}>
              <q>{a.says}</q>
              <img src={`/art/full-${a.art}.svg`} alt={a.art.split('-')[0].replace(/^./, (c) => c.toUpperCase())} width={220} height={355} />
            </div>
          ))}
        </div>
        <div className="tell">
          <h3>{STEPS[step].title}</h3>
          <p>{STEPS[step].text}</p>
          {step === 2 && (
            <>
              <label htmlFor="chai"><span>Chai and snacks</span><output htmlFor="chai">{rupees(daily)} a day</output></label>
              <input id="chai" type="range" min={0} max={300} step={10} value={daily} onChange={(e) => setDaily(+e.target.value)} />
            </>
          )}
          {step === 3 && (
            <div className="opts">
              {[5000, ANSWER, CHAI * 365].map((n) => (
                <button key={n} aria-pressed={guess === n} onClick={() => setGuess(n)}>{rupees(n)}</button>
              ))}
            </div>
          )}
          <button className="btn" onClick={next}>{last ? 'Watch it again' : 'Next'}</button>
        </div>
      </div>
    </div>
  )
}
