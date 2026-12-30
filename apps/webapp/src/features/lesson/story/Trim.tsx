import { rupees } from '@pfg/brand'
import type { GameOf } from '@pfg/contracts'
import { useState } from 'react'
import type { Message } from '../Say'
import { Board, type GameProps, Icon } from './Board'

/** Find enough money by cutting costs. Any cut can be undone, and one of them isn't a cut at all. */
export function Trim({ game: g, helper, fill, done }: GameProps<GameOf<'trim'>>) {
  const [cuts, setCuts] = useState<number[]>([])
  const [refused, setRefused] = useState<number[]>([])
  const [message, setMessage] = useState<Message>({ sign: '?', line: g.hint })
  const sum = (list: number[]) => list.reduce((n, i) => n + g.cards[i].amount, 0)
  const found = sum(cuts)
  const enough = found >= g.need

  function tap(i: number) {
    const card = g.cards[i]
    if (card.no) {
      setRefused([...refused, i])
      return setMessage({ sign: '✕', line: ['Not this one.', card.no] })
    }
    const adds = !cuts.includes(i)
    const now = adds ? [...cuts, i] : cuts.filter((c) => c !== i)
    setCuts(now)
    if (sum(now) >= g.need) return setMessage({ sign: '✓', line: g.end })
    setMessage({ sign: adds ? '✓' : '?', line: [adds ? `${card.name}.` : 'Undone.', `Still ${rupees(g.need - sum(now))} to find.`] })
  }

  return (
    <Board title={g.title} count={enough ? 'Done' : 'Not yet'} part={Math.min(1, found / g.need)} fill={fill} helper={helper}
      nods={enough ? 1 : 0} message={message} next={enough ? done : undefined} table="navy">
      <div className="gm-cards">
        {g.cards.map((c, i) => (
          <button key={c.name} data-tap={cuts.includes(i) ? undefined : ''} className={refused.includes(i) ? 'no' : cuts.includes(i) ? 'on' : undefined} aria-pressed={cuts.includes(i)} disabled={refused.includes(i)} onClick={() => tap(i)}>
            <Icon name={c.icon} /><b>+{rupees(c.amount)}</b>{c.name}
          </button>
        ))}
      </div>
      <div className="gm-piles">
        <p><span>Found</span><b>{rupees(found)} of {rupees(g.need)}</b><i><u style={{ width: `${Math.min(100, (found / g.need) * 100)}%` }} /></i></p>
        <p className={enough ? undefined : 'under'}><span>The month ends at</span><b>{rupees(found - g.need)}</b></p>
      </div>
    </Board>
  )
}
