import { rupees } from '@pfg/brand'
import type { Tank as Tool } from '@pfg/contracts'
import { useState } from 'react'
import { Bottom } from '../Bottom'
import { Say, type Message } from '../Say'
import { Icon, useLater } from '../story/Board'
import { Amount } from '../TwoBars'
import { mood } from '../pictures'
import { GUESSES, LINES, inWords, nearest, nextLine, waitFor } from './sums'
import './tank.css'

type Screen = 'guess' | 'need' | 'have' | 'see' | 'more'
const STEP: Partial<Record<Screen, number>> = { guess: 1, need: 2, have: 3 }
const FLOOR = 230, MONTH = 29 // the tank in the drawing: its floor, and how tall one month is
const at = (months: number) => FLOOR - Math.min(months, 6.25) * MONTH

/** Their own numbers, as the video's last question. They guess first and see the answer after, because the gap is what people remember.
    The numbers stay in this page's memory: never save them, send them or put them in a link. */
export function Tank({ tool: t, name, done }: { tool: Tool; name: string; done: () => void }) {
  const [screen, setScreen] = useState<Screen>('guess')
  const [guess, setGuess] = useState<number>()
  const [need, setNeed] = useState(t.need.start)
  const [have, setHave] = useState(t.have.start)
  const [more, setMore] = useState(t.more.start)
  const [rises, setRises] = useState(false) // the cover is off and the water climbs
  const [told, setTold] = useState(false) // it stopped, so the answer may be said
  const later = useLater()

  const months = need ? have / need : 0
  const line = nextLine(months)
  const wait = line && waitFor(line, need, have, more)
  const right = guess !== undefined && nearest(months) === guess
  const less = guess !== undefined && nearest(months) < guess

  function open() {
    setScreen('see')
    later(() => setRises(true), 900)
    later(() => setTold(true), 3700)
  }
  function again() {
    setRises(false)
    setTold(false)
    setScreen('need')
  }

  const tag = Math.min(at(GUESSES[guess ?? 0].months), FLOOR - 20) // the label stays above the tank's floor
  const title = { guess: t.ask, need: t.need.ask, have: t.have.ask, see: told ? (months * 30 < 1 ? inWords(months) : `About ${inWords(months)}`) : 'Let’s see…', more: t.more.ask }[screen]
  const face = screen === 'see' && told ? (less ? 'shocked' : months < 1 ? 'curious' : 'happy') : screen === 'more' || (screen === 'guess' && guess !== undefined) ? 'happy' : 'curious'
  const answer: Message = right
    ? { sign: '✓', line: ['You know your home well!', `You guessed “${GUESSES[guess].text.toLowerCase()}”, and you were right.${months < 1 ? ' Now let’s fill it, a little at a time.' : ''}`] }
    : { sign: '=', line: [`You guessed “${GUESSES[guess ?? 0].text.toLowerCase()}”.`, less ? 'Now you know. That’s your next step, not a failure.' : 'You’re more ready than you thought!'] }
  const time = wait === undefined ? undefined : wait > 24 ? `${Math.floor(wait / 12)} years${wait % 12 ? ` and ${wait % 12} month${wait % 12 > 1 ? 's' : ''}` : ''}` : `${wait} month${wait > 1 ? 's' : ''}`

  return (
    <>
      <div className="gm-top"><h2 key={screen} className="tk-ask" aria-live="polite">{title}</h2>{STEP[screen] && <b>{STEP[screen]} of 3</b>}</div>
      <div className="gm-scene tk-scene">
        {screen === 'guess' && <p className="tk-says">{guess === undefined ? `${name ? `${name}, think` : 'Think'} first. No sums!` : 'Good. Let’s find out!'}</p>}
        <img className="tk-friend" key={face} src={mood(t.friend, face)} alt="" />
        <svg className="tk-tank" viewBox="0 0 330 282" role="img" aria-label={told ? `A water tank, filled to ${inWords(months)}` : 'A covered water tank with lines for 1, 3 and 6 months'}>
          <defs><clipPath id="tk-in"><path d="M46 44H214V212a18 18 0 01-18 18H64a18 18 0 01-18-18z" /></clipPath></defs>
          <path d="M58 230L40 278M202 230L220 278M50 256H210" stroke="#8A6420" strokeWidth="9" strokeLinecap="round" />
          <path d="M46 44H214V212a18 18 0 01-18 18H64a18 18 0 01-18-18z" fill="#fff" />
          <g clipPath="url(#tk-in)">
            {screen === 'more' && line && <rect className="tk-goal" x="46" y={at(line)} width="168" height={FLOOR - at(line)} fill="#BFEEDB" />}
            <g className={screen === 'see' ? 'tk-water slow' : 'tk-water'} style={{ transform: `translateY(${rises ? at(months) : FLOOR + 8}px)` }}>
              <path className="tk-wave" d="M-122 0q21 -9 42 0t42 0t42 0t42 0t42 0t42 0t42 0t42 0t42 0V240H-122z" fill="#0B9B91" />
              <path className="tk-wave back" d="M-122 5q21 -9 42 0t42 0t42 0t42 0t42 0t42 0t42 0t42 0t42 0V240H-122z" fill="#087F78" />
            </g>
          </g>
          {LINES.map((l) => (
            <g key={l} className={told && months >= l ? 'tk-line met' : screen === 'more' && l === line ? 'tk-line next' : 'tk-line'}>
              <path d={`M182 ${at(l)}H222`} /><text x="230" y={at(l) + 7}>{l} month{l > 1 ? 's' : ''}</text>
            </g>
          ))}
          {guess !== undefined && screen !== 'more' && <g key={`guess-${guess}`} className="tk-guess"><path d={`M46 ${at(GUESSES[guess].months)}H214`} /><rect x="58" y={tag - 13} width="100" height="26" rx="13" /><text x="108" y={tag + 6}>Your guess</text></g>}
          <path d="M46 44H214V212a18 18 0 01-18 18H64a18 18 0 01-18-18z" fill="none" stroke="#0B1B32" strokeWidth="6" />
          {(screen === 'need' || screen === 'have' || screen === 'see') && (
            <g className={screen === 'see' ? 'tk-cover off' : 'tk-cover'}>
              <path d="M34 36H226V214q-16 18 -32 0t-32 0t-32 0t-32 0t-32 0t-32 0z" fill="#D7A94B" /><path d="M130 36H226V214q-16 18 -32 0t-32 0t-32 0z" fill="#B8862B" />
              <text x="130" y="152">?</text>
            </g>
          )}
          <g className={screen === 'see' || screen === 'more' ? 'tk-lid off' : 'tk-lid'}><path d="M34 26H226V46H34z" fill="#0B1B32" /><path d="M98 12H162V28H98z" fill="#23405F" /></g>
          {screen === 'have' && have > 0 && <g key={`drops-${Math.round(have / t.have.step)}`} className="tk-drops">{[112, 130, 148].map((x) => <path key={x} d={`M${x} -14c7 10 7 16 0 18c-7 -2 -7 -8 0 -18z`} fill="#0B9B91" />)}</g>}
        </svg>
      </div>
      <div className="gm-dock">
        {screen === 'guess' && (
          <div className="tk-guesses" role="group" aria-label="Your guess">
            {GUESSES.map((g, i) => <button key={g.text} data-tap aria-pressed={guess === i} onClick={() => setGuess(guess === i ? undefined : i)}>{g.text}</button>)}
          </div>
        )}
        {screen === 'need' && <Slide of={t.need} value={need} change={setNeed} icons />}
        {screen === 'have' && <Slide of={t.have} value={have} change={setHave} />}
        {screen === 'see' && (told ? <Say {...answer} /> : <Say sign="?" line={['Here comes the water.', 'Will it reach your line?']} />)}
        {screen === 'more' && (
          <>
            <Slide of={t.more} value={more} change={setMore} />
            <Say sign="=" line={time ? [`${line} month${line! > 1 ? 's' : ''} ready in about ${time}.`, 'Interest is left out.'] : ['Slide to see how long it takes.', '']} />
          </>
        )}
        <Bottom>
          {screen === 'guess' && <button className="ls-go" aria-disabled={guess === undefined} onClick={() => guess !== undefined && setScreen('need')}>{guess === undefined ? 'Tap your guess' : 'Now let’s check it'}</button>}
          {screen === 'guess' && <button className="ls-link" onClick={done}>Skip this</button>}
          {screen === 'need' && <button className="ls-go" aria-disabled={!need} onClick={() => need && setScreen('have')}>{need ? 'Next' : 'Slide to your amount'}</button>}
          {screen === 'have' && <button className="ls-go" onClick={open}>Lift the cover</button>}
          {screen === 'see' && told && <button className="ls-go" onClick={() => (line ? setScreen('more') : done())}>{line ? 'What can I do next?' : 'Finish'}</button>}
          {screen === 'more' && <button className="ls-go" onClick={done}>Finish</button>}
          {(screen === 'more' || (screen === 'see' && told && !line)) && <a className="ls-link" href="/finance-check" target="_blank" rel="noopener">See my full picture</a>}
          {screen === 'see' && told && line && <button className="ls-link" onClick={again}>Change my numbers</button>}
        </Bottom>
      </div>
    </>
  )
}

/** One amount: a slider for a quick answer, and a box for the exact one. */
function Slide({ of: x, value, change, icons }: { of: Tool['need']; value: number; change: (n: number) => void; icons?: boolean }) {
  return (
    <div className="tk-slide">
      {icons && <ul>{[['plate', 'Food'], ['home', 'Rent'], ['phone', 'Bills'], ['emi', 'EMIs']].map(([icon, name]) => <li key={name}><Icon name={icon} />{name}</li>)}</ul>}
      <div className="ls-slide">
        <label htmlFor={x.id}>{x.label}</label>
        <Amount id={x.id} value={value} change={change} />
        <input type="range" data-tap aria-label={`${x.label}, slider`} aria-valuetext={rupees(value)} min={0} max={x.max} step={x.step} value={Math.min(x.max, value)} onChange={(e) => change(+e.target.value)} />
      </div>
      <p>{x.note}</p>
    </div>
  )
}
