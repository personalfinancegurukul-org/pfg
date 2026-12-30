import { rupees } from '@pfg/brand'
import type { GameOf } from '@pfg/contracts'
import { useState } from 'react'
import type { Message } from '../Say'
import { Board, type GameProps, Icon, useLater } from './Board'

const SIGN = { owns: '+', owes: '−', none: '0' } as const

/** Open each card and watch the scale: what someone owns against what they owe. */
export function Scale({ game: g, helper, fill, done }: GameProps<GameOf<'scale'>>) {
  const [open, setOpen] = useState<number[]>([])
  const [message, setMessage] = useState<Message>({ sign: '?', line: g.hint })
  const [over, setOver] = useState(false)
  const later = useLater()
  const side = (s: 'owns' | 'owes') => open.reduce((n, i) => n + (g.cards[i].side === s ? g.cards[i].amount : 0), 0)
  const owns = side('owns'), owes = side('owes')
  const most = g.cards.reduce((n, c) => n + c.amount, 0) * 0.45
  const tilt = Math.max(-7, Math.min(7, (7 * (owes - owns)) / most))
  const drop = 115 * Math.sin((tilt * Math.PI) / 180)

  function turn(i: number) {
    const card = g.cards[i], kind = card.side ?? 'none'
    setOpen([...open, i])
    setMessage({ sign: SIGN[kind], line: [`${card.name}: ${g.sides[kind]}`, card.why] })
    if (open.length + 1 < g.cards.length) return
    later(() => {
      setMessage({ sign: '=', line: g.end })
      setOver(true)
    }, 1500)
  }

  return (
    <Board title={g.title} count={`Card ${Math.min(open.length + 1, g.cards.length)} of ${g.cards.length}`} part={open.length / g.cards.length} fill={fill} helper={helper}
      nods={open.length} message={message} next={over ? done : undefined}>
      <div className="gm-cards">
        {g.cards.map((c, i) => open.includes(i)
          ? <button key={c.name} className="open" disabled><Icon name={c.icon} /><b className={c.side === 'owes' ? 'owes' : 'owns'}>{c.side ? rupees(c.amount) : g.sides.none}</b>{c.name}</button>
          : <button key={c.name} data-tap className="shut" aria-label={`Closed card ${i + 1}`} onClick={() => turn(i)}>?</button>)}
      </div>
      <svg className="gm-scale" viewBox="0 0 390 112" role="img" aria-label={`Owns ${rupees(owns)}, owes ${rupees(owes)}`}>
        <path d="M195 26V98M160 101H230" stroke="#0B1B32" strokeWidth="8" strokeLinecap="round" />
        <path d="M80 26H310" stroke="#0B1B32" strokeWidth="7" strokeLinecap="round" style={{ transform: `rotate(${tilt}deg)` }} />
        <g style={{ transform: `translateY(${-drop}px)` }}><path d="M80 26L26 58M80 26L134 58" stroke="#0B1B32" strokeWidth="2.5" /><path d="M12 58H148a68 38 0 01-136 0z" fill="#75DDB8" /><text x="80" y="76">Owns {rupees(owns)}</text></g>
        <g style={{ transform: `translateY(${drop}px)` }}><path d="M310 26L256 58M310 26L364 58" stroke="#0B1B32" strokeWidth="2.5" /><path d="M242 58H378a68 38 0 01-136 0z" fill="#E9A07A" /><text x="310" y="76">Owes {rupees(owes)}</text></g>
        <circle cx="195" cy="26" r="9" fill="#fff" stroke="#0B1B32" strokeWidth="5" />
      </svg>
    </Board>
  )
}
