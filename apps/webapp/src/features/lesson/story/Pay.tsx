import { rupees } from '@pfg/brand'
import type { GameOf } from '@pfg/contracts'
import { type CSSProperties, useState } from 'react'
import arnav from '../art/full-arnav.svg'
import worried from '../art/full-arnav-worried.svg'
import type { Message } from '../Say'
import { useCount } from '../useCount'
import { Board, calm, type GameProps, Icon, useLater } from './Board'

const COIN = 1000 // one coin is ₹1,000
const coins = (amount: number) => Math.max(0, Math.round(amount / COIN))
const some = (n: number) => Array.from({ length: n }, (_, i) => i)
const at = (i: number) => ({ '--i': i }) as CSSProperties

/** As in lesson 1's video: the salary is a pile of coins, and each bill walks in, takes its part, gets a stamp and flies up to the paid ones. It never leaves the way the next one comes, or it looks like the same bill is back. Then a late bill comes at night, and only the jar is left. */
export function Pay({ game: g, helper, fill, done }: GameProps<GameOf<'pay'>>) {
  const last = g.cards.length
  const [bill, setBill] = useState(0) // the one standing there
  const [paid, setPaid] = useState(0)
  const [night, setNight] = useState(false)
  const [message, setMessage] = useState<Message>({ sign: '?', line: g.hint })
  const later = useLater()
  const [salary, jar] = g.piles
  const over = paid > last
  const left = salary.amount - g.cards.slice(0, paid).reduce((n, c) => n + c.amount, 0)
  const shown = useCount(left)

  function pay() {
    const now = left - g.cards[bill].amount
    setPaid(bill + 1)
    later(() => setBill(bill + 1), 1250) // after the last one, nobody stands there
    if (bill + 1 < last) {
      setMessage({ sign: '✓', line: [`${g.cards[bill].name}: paid.`, `${rupees(now)} of the salary is left.`] })
      return
    }
    setMessage({ sign: '✕', line: g.short })
    later(() => {
      setNight(true)
      setMessage({ sign: '?', line: g.night })
    }, 2600)
  }
  function open() {
    setPaid(last + 1)
    later(() => setMessage({ sign: '✕', line: g.end }), 1100)
  }

  const inJar = coins(jar.amount)
  const card = g.cards[bill]
  return (
    <Board title={g.title} count={`Bill ${Math.min(paid + 1, last + 1)} of ${last + 1}`} part={paid / (last + 1)} fill={fill} helper={helper} nods={0} message={message} next={over ? done : undefined} place={night ? 'night' : 'day'}>
      {!night && (
        <>
          <p className={left < 0 ? 'pay-left under' : 'pay-left'}>{left < 0 ? 'Short' : salary.name}<b>{rupees(shown)}</b>
            <span className="pay-row" aria-hidden="true">{g.cards.map((c, i) => <i key={c.name} className={i < paid ? 'done' : i === bill ? 'now' : undefined}><Icon name={c.icon} /></i>)}</span>
          </p>
          <img className="pay-arnav" src={coins(left) < coins(salary.amount) / 4 ? worried : arnav} alt="" />
          <div className="pay-coins" aria-hidden="true">
            {some(5).map((column) => <span key={column}>{some(coins(salary.amount)).filter((c) => c % 5 === column).map((c) => <i key={c} className={c >= coins(left) ? 'gone' : undefined} style={at(coins(salary.amount) - c)} />)}</span>)}
          </div>
          {card && <button key={bill} data-tap="below" data-bill={bill} style={{ '--slot': bill - (last - 1) / 2 } as CSSProperties} className={paid > bill ? 'pay-bill away' : 'pay-bill'} disabled={paid > bill} onClick={pay}>
            <span>{card.name}</span><Icon name={card.icon} /><i aria-hidden="true" /><b>{rupees(card.amount)}</b>{paid > bill && <em>✓ Paid</em>}
          </button>}
        </>
      )}
      {night && (
        <>
          <svg className="pay-hospital" viewBox="0 0 200 170" aria-hidden="true">
            <path d="M10 40H190V170H10z" fill="#DCE5EB" /><path d="M100 40H190V170H100z" fill="#B7C6D2" /><path d="M2 32H198V44H2z" fill="#087F78" />
            <path d="M76 0H124V40H76z" fill="#fff" /><path d="M95 7H105V15H113V25H105V33H95V25H87V15H95z" fill="#D9684A" />
            <path d="M26 62H46V84H26zM62 62H82V84H62zM154 62H174V84H154zM26 100H46V122H26zM154 100H174V122H154z" fill="#FFF3D6" /><path d="M118 62H138V84H118z" fill="#4A6785" /><path d="M78 112H122V170H78z" fill="#0B1B32" /><path d="M82 116H98V170H82zM102 116H118V170H102z" fill="#FFF3D6" />
          </svg>
          <img className="pay-arnav" src={worried} alt="" />
          <div className="pay-late"><span>{g.late.name}</span><b>{rupees(g.late.amount)}</b>
            <p aria-hidden="true">{some(coins(g.late.amount)).map((c) => <i key={c} className={over ? (c < inJar ? 'full' : 'empty') : undefined} style={at(c)}>₹</i>)}</p>
          </div>
          <button className="pay-jar" data-tap disabled={over} onClick={open} aria-label={`${jar.name}: ${rupees(jar.amount)}. Tap to pay`}>
            <span aria-hidden="true">{some(inJar).map((c) => <i key={c} className={over ? 'gone' : undefined} style={at(c)}>₹</i>)}</span>
            <b>{rupees(over ? 0 : jar.amount)}</b>
          </button>
        </>
      )}
    </Board>
  )
}
