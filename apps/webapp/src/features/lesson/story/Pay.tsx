import { rupees } from '@pfg/brand'
import type { GameOf } from '@pfg/contracts'
import { useState } from 'react'
import type { Message } from '../Say'
import { Board, type GameProps, Icon, useLater } from './Board'

/** Pay each bill from the first pile. Then a late one comes, and only the second pile is left. */
export function Pay({ game: g, helper, fill, done }: GameProps<GameOf<'pay'>>) {
  const [paid, setPaid] = useState<number[]>([])
  const [late, setLate] = useState(false)
  const [message, setMessage] = useState<Message>({ sign: '?', line: g.hint })
  const later = useLater()
  const all = [...g.cards, g.late]
  const last = g.cards.length
  const over = paid.includes(last)
  const left = g.piles[0].amount - paid.reduce((n, i) => n + (i < last ? all[i].amount : 0), 0)
  const amounts = [left, g.piles[1].amount - (over ? g.late.amount : 0)]

  function pay(i: number) {
    setPaid([...paid, i])
    if (i === last) return setMessage({ sign: '✕', line: g.end })
    if (paid.length + 1 < last) return setMessage({ sign: '✓', line: [`${all[i].name}: paid.`, `${rupees(left - all[i].amount)} of the salary is left.`] })
    setMessage({ sign: '✕', line: g.short })
    later(() => setLate(true), 1300)
  }

  return (
    <Board title={g.title} count={`Bill ${Math.min(paid.length + 1, all.length)} of ${all.length}`} part={paid.length / all.length} fill={fill} helper={helper}
      nods={over ? 1 : 0} message={message} next={over ? done : undefined} table="navy">
      <div className="gm-cards">
        {all.map((c, i) => (
          <button key={c.name} data-tap className={paid.includes(i) ? 'paid' : i === last ? 'late' : undefined} hidden={i === last && !late} disabled={paid.includes(i)} onClick={() => pay(i)}>
            <Icon name={c.icon} /><b>{rupees(c.amount)}</b>{c.name}
          </button>
        ))}
      </div>
      <div className="gm-piles">
        {g.piles.map((p, i) => (
          <p key={p.name} className={amounts[i] < 0 ? 'under' : undefined}>
            <span>{p.name}</span><b>{rupees(amounts[i])}</b><i><u style={{ width: `${amounts[i] < 0 ? 100 : (amounts[i] / p.amount) * 100}%` }} /></i>
          </p>
        ))}
      </div>
    </Board>
  )
}
