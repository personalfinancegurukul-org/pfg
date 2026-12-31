import { rupees } from '@pfg/brand'
import type { GameOf } from '@pfg/contracts'
import { type CSSProperties, useState } from 'react'
import { FRIENDS } from '../friends'
import type { Message } from '../Say'
import { useCount } from '../useCount'
import { Board, type GameProps, Icon, useLater } from './Board'

const COIN = 100 // one coin in the jar is ₹100

/** The dominoes from the video "The ₹300 that shook the street". Push the first one, then pick what happens next: the right pick makes the next one fall. At the end they reach the jar. */
export function Chain({ game: g, helper, fill, done }: GameProps<GameOf<'chain'>>) {
  const all = [g.first, ...g.cards]
  const [fallen, setFallen] = useState(0)
  const [at, setAt] = useState(0) // the domino in question. It follows a moment later, so the answer can be seen
  const [missed, setMissed] = useState(false)
  const [over, setOver] = useState(false)
  const [message, setMessage] = useState<Message>({ sign: '?', line: g.hint })
  const later = useLater()
  const jar = useCount(over ? g.jar.to : g.jar.from)
  const card = at ? g.cards[at - 1] : undefined // the first one only needs a push

  function fall(line: Message['line']) {
    setFallen(at + 1)
    setMissed(false)
    setMessage({ sign: at ? '✓' : '=', line })
    if (at + 1 < all.length) return later(() => setAt(at + 1), at ? 1300 : 700)
    later(() => {
      setOver(true)
      setMessage({ sign: '=', line: g.end })
    }, 2600)
  }
  function pick(i: number) {
    if (!card || fallen > at) return
    if (i === card.answer) return fall(card.why)
    setMissed(true)
    setMessage({ sign: '✕', line: ['Think again.', card.again] })
  }

  return (
    <Board title={g.title} count={`Domino ${Math.min(fallen + 1, all.length)} of ${all.length}`} part={fallen / all.length} fill={fill} helper={helper} nods={0} message={message} next={over ? done : undefined} place="day">
      {!over && <p className="ch-ask" key={at} aria-live="polite">{card?.ask ?? g.first.ask}</p>}
      <i className="ch-sun" aria-hidden="true" />
      <img className="ch-friend" src={FRIENDS[helper].full} alt="" />
      <ol className="ch-row">
        {all.map((c, i) => (
          <li key={c.name} className={i < fallen - 1 ? 'down' : i < fallen ? 'leans' : i === at && missed ? 'shakes' : undefined}>
            {i || fallen
              ? <i data-n={i}><Icon name={c.icon} /></i>
              : <button data-n={i} onClick={() => fall(g.first.why)} aria-label={`Push the first domino: ${c.name}`}><Icon name={c.icon} /></button>}
            <b>{c.name}</b>
          </li>
        ))}
      </ol>
      <div className={over ? 'ch-jar low' : 'ch-jar'}>
        <span aria-hidden="true">{Array.from({ length: g.jar.from / COIN }, (_, i) => <i key={i} className={over && i >= g.jar.to / COIN ? 'gone' : undefined} style={{ '--i': i } as CSSProperties} />)}</span>
        <b>{rupees(jar)} {g.jar.name}</b>
      </div>
      {!fallen && <div className="ch-two"><button data-tap onClick={() => fall(g.first.why)}>Push it</button></div>}
      {over && <p className="ch-two ch-sum">{g.sum}</p>}
      {card && !over && (
        <div className="ch-two">
          {card.options.map((o, i) => {
            const right = fallen > at && i === card.answer, wrong = missed && i !== card.answer
            return <button key={o} data-tap={wrong ? undefined : ''} className={right ? 'hit' : wrong ? 'miss' : undefined} disabled={wrong || fallen > at} onClick={() => pick(i)}>{right ? '✓ ' : wrong ? '✕ ' : ''}{o}</button>
          })}
        </div>
      )}
    </Board>
  )
}
