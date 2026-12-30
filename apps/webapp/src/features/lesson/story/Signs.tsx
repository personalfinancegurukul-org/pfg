import type { GameOf } from '@pfg/contracts'
import { useState } from 'react'
import type { Message } from '../Say'
import { Board, type GameProps, Icon, useLater } from './Board'

/** Read someone's page part by part: is it healthy, or should they be careful? */
export function Signs({ game: g, helper, fill, done }: GameProps<GameOf<'signs'>>) {
  const [right, setRight] = useState(0) // how many parts are answered
  const [at, setAt] = useState(0) // follows a moment later, so the answer can be read
  const [missed, setMissed] = useState(false)
  const [message, setMessage] = useState<Message>({ sign: '?', line: g.hint })
  const later = useLater()
  const over = right === g.cards.length

  function answer(healthy: boolean) {
    if (right > at) return
    const card = g.cards[at]
    if (healthy !== card.healthy) {
      setMissed(true)
      return setMessage({ sign: '✕', line: ['Look again.', card.again] })
    }
    setMissed(false)
    setMessage({ sign: '✓', line: [`${card.name}: ${healthy ? 'healthy' : 'be careful'}`, card.why] })
    setRight(at + 1)
    if (at + 1 < g.cards.length) later(() => setAt(at + 1), 900)
  }

  return (
    <Board title={g.title} count={`Part ${at + 1} of ${g.cards.length}`} part={right / g.cards.length} fill={fill} helper={helper}
      nods={right} message={message} about={g.cards[at].read} next={over ? done : undefined}>
      <div className="gm-cards gm-parts">
        {g.cards.map((c, i) => (
          <div key={c.name} className={i !== at || over ? undefined : missed ? 'no' : 'now'}>
            <Icon name={c.icon} />{c.name}{i < right && <em className={c.healthy ? undefined : 'careful'}>{c.healthy ? 'Healthy' : 'Careful'}</em>}
          </div>
        ))}
      </div>
      {!over && <div className="gm-two"><button data-tap onClick={() => answer(true)}>Healthy</button><button data-tap onClick={() => answer(false)}>Be careful</button></div>}
    </Board>
  )
}
