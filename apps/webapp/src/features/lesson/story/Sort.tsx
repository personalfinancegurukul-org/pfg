import type { GameOf } from '@pfg/contracts'
import { useRef, useState } from 'react'
import type { Message } from '../Say'
import { Board, calm, type GameProps, Icon, useLater } from './Board'

/** Drop each thing into the right bucket. A wrong bucket throws it back. */
export function Sort({ game: g, helper, fill, done }: GameProps<GameOf<'sort'>>) {
  const [sorted, setSorted] = useState(0)
  const [at, setAt] = useState(0) // follows a moment later, so the answer can be read
  const [bad, setBad] = useState<string[]>([])
  const [message, setMessage] = useState<Message>({ sign: '?', line: g.hint })
  const thing = useRef<HTMLDivElement>(null)
  const busy = useRef(false)
  const later = useLater()
  const card = g.cards[at]
  const over = sorted === g.cards.length

  async function drop(id: string, to: HTMLElement) {
    if (busy.current || over) return
    busy.current = true
    const picture = thing.current!.querySelector('img')!
    const a = picture.getBoundingClientRect(), b = to.getBoundingClientRect()
    const x = b.left + b.width / 2 - a.left - a.width / 2, y = b.top - a.top - a.height / 2
    // When the game closes on the way, the animation is cancelled and the rest doesn't matter
    const fly = (frames: Keyframe[], duration: number) => (calm() ? null : picture.animate(frames, { duration, easing: 'ease-in' }).finished.catch(() => null))
    const bucket = g.buckets.find((k) => k.id === id)!
    if (id !== card.bucket) {
      await fly([{ transform: 'none' }, { transform: `translate(${x}px, ${y}px) scale(.4)` }], 340)
      setBad((now) => [...now, id])
      setMessage({ sign: '✕', line: [`Not “${bucket.name}”.`, bucket.wrong] })
      await fly([{ transform: `translate(${x}px, ${y}px) scale(.4)` }, { transform: `translate(${x / 2}px, -34px) scale(.9) rotate(-200deg)`, offset: 0.6 }, { transform: 'rotate(-360deg)' }], 560)
      busy.current = false
      return
    }
    await fly([{ transform: 'none' }, { transform: `translate(${x * 0.6}px, -26px) scale(.75) rotate(-12deg)`, offset: 0.4 }, { transform: `translate(${x}px, ${y + 12}px) scale(.3) rotate(8deg)` }], 480)
    setSorted(at + 1)
    setMessage({ sign: '✓', line: [`${card.name}: ${bucket.name}`, card.why] })
    if (at + 1 === g.cards.length) return
    later(() => {
      setAt(at + 1)
      setBad([])
      busy.current = false
    }, 700)
  }

  return (
    <Board title={g.title} count={`Item ${at + 1} of ${g.cards.length}`} part={sorted / g.cards.length} fill={fill} helper={helper}
      nods={sorted} message={message} about={card.about} next={over ? done : undefined} table="shop">
      {sorted === at && <div key={at} ref={thing} className="gm-thing" aria-live="polite"><Icon name={card.icon} /><b>{card.name}</b></div>}
      <div className="gm-buckets">
        {g.buckets.map((k) => (
          <button key={k.id} data-tap={over ? undefined : ''} className={bad.includes(k.id) ? 'bad' : bad.length > 1 && k.id === card.bucket ? 'help' : undefined} disabled={bad.includes(k.id)} onClick={(e) => drop(k.id, e.currentTarget)}>
            <span>{g.cards.slice(0, sorted).filter((c) => c.bucket === k.id).map((c) => <Icon key={c.name} name={c.icon} />)}</span>
            <Icon name={`bucket-${k.id}`} /><em>{k.name}</em>
          </button>
        ))}
      </div>
    </Board>
  )
}
