import type { GameOf } from '@pfg/contracts'
import { type CSSProperties, useState } from 'react'
import { mood } from '../pictures'
import type { Message } from '../Say'
import { Board, type GameProps, Icon, useLater } from './Board'

const GAP = 350 // milliseconds between one bill's answer and the next

/** Something happens in the world: what does it change at home? People tap what they think, then every card turns to its answer. After that, a tap on a card says why.
    “maybe” counts neither for nor against a guess, because it really can go both ways. */
export function News({ game: g, helper, fill, done }: GameProps<GameOf<'news'>>) {
  const [at, setAt] = useState(0)
  const [picked, setPicked] = useState<number[]>([])
  const [shown, setShown] = useState(false) // the cards have turned
  const [told, setTold] = useState(false) // all of them, so the message may sum it up
  const [asked, setAsked] = useState<number>() // the card whose reason is open
  const later = useLater()
  const news = g.cards[at]
  const moves = news.bills.flatMap((b, i) => (b.turns === 'up' || b.turns === 'good' ? [i] : []))
  const found = moves.filter((i) => picked.includes(i)).length
  const extra = picked.some((i) => news.bills[i].turns === 'same')
  const last = at === g.cards.length - 1

  function check() {
    if (!picked.length) return
    setShown(true)
    later(() => setTold(true), news.bills.length * GAP + 300)
  }
  function next() {
    setAt(at + 1)
    setPicked([])
    setShown(false)
    setTold(false)
    setAsked(undefined)
  }
  function tap(i: number) {
    if (told) return setAsked(asked === i ? undefined : i)
    if (!shown) setPicked(picked.includes(i) ? picked.filter((n) => n !== i) : [...picked, i])
  }

  const message: Message = asked !== undefined
    ? { sign: '=', line: [`${news.bills[asked].name}: ${news.bills[asked].says.toLowerCase()}.`, news.bills[asked].why] }
    : told
      ? { sign: found === moves.length && !extra ? '✓' : '=', line: [`You found ${found} of ${moves.length}.`, news.end] }
      : shown ? { sign: '?', line: ['Let’s see…', ''] } : { sign: '?', line: g.hint }
  const button = !shown
    ? { text: picked.length ? 'Check my guess' : 'Tap what you think', off: !picked.length, press: check }
    : told && !last ? { text: 'What happens next?', press: next } : undefined

  return (
    <Board title={news.ask} count={`${at + 1} of ${g.cards.length}`} part={(at + (told ? 1 : 0)) / g.cards.length} fill={fill} helper={helper} nods={0} message={message} button={button} next={told && last ? done : undefined} place="day">
      <div className="nw" key={news.headline}>
        <div className="nw-news">
          <span><img src={mood(helper, told ? 'curious' : 'shocked')} alt="" /></span>
          <p><small>{news.from}</small><b>{news.headline}</b>{told ? <em>Tap any card to see why</em> : news.text}</p>
        </div>
        <ul className="nw-bills" data-many={news.bills.length > 4 || undefined}>
          {news.bills.map((b, i) => (
            <li key={b.name} style={{ '--i': i } as CSSProperties}>
              <button data-tap={shown ? undefined : ''} data-turns={shown ? b.turns : undefined} aria-pressed={shown ? asked === i : picked.includes(i)} onClick={() => tap(i)}>
                <Icon name={b.icon} /><span>{b.name}</span>{shown && <b>{b.says}</b>}
                {shown && picked.includes(i) && <i>You<span>r guess</span></i>}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </Board>
  )
}
