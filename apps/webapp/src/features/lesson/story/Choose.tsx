import { rupees } from '@pfg/brand'
import type { Change, Story } from '@pfg/contracts'
import { type CSSProperties, useRef, useState } from 'react'
import { Bottom } from '../Bottom'
import { FRIENDS } from '../friends'
import { Say } from '../Say'
import { calm, Icon } from './Board'

const show = (x: number | string) => (typeof x === 'number' ? rupees(x) : x)
const words = ({ from, to }: Change) => (from === to ? `${show(to)} (no change)` : `${show(from)} → ${show(to)}`)

/** Three doors, as in lesson 1's video. A tap opens one and shows what that choice changes. None is wrong, and a second tap shuts it. */
export function Choose({ story: s, fill, done }: { story: Story; fill: (part: number) => void; done: () => void }) {
  const [picked, setPicked] = useState<number>()
  const list = useRef<HTMLDivElement>(null)
  const choice = picked === undefined ? undefined : s.choices[picked]
  const pick = (i: number) => {
    const now = i === picked ? undefined : i
    setPicked(now)
    fill(now === undefined ? 0 : 1)
  }
  const shake = () => { if (!calm()) list.current?.animate([0, -9, 9, -9, 9, 0].map((x) => ({ transform: `translateX(${x}px)` })), 400) }
  return (
    <>
      <h2 className="gm-title">{s.ask}</h2>
      <div className="gm-scene gm-doors" ref={list}>
        {s.choices.map((c, i) => <button key={c.text} data-tap="below" aria-pressed={i === picked} onClick={() => pick(i)}><b>{c.text}</b><span aria-hidden="true"><Icon name={c.icon} /><i /></span></button>)}
        <img className="gm-walker" src={FRIENDS[s.decides ?? 'arnav'].full} alt="" data-waits={picked === undefined} style={{ '--door': picked ?? 0 } as CSSProperties} />
      </div>
      {/* the same rows from the start, so nothing jumps when a door opens */}
      <ul className="gm-changes" aria-live="polite">{(choice ?? s.choices[0]).changes.map((c) => <li key={c.name}><span>{c.name}</span><b className={choice && c.feels}>{choice ? words(c) : '?'}</b></li>)}{s.note && <li className="gm-note">{s.note}</li>}</ul>
      <div className="gm-dock">
        <img className="gm-teller" src={FRIENDS[s.helper].full} alt="" />
        <Say {...(choice ? { sign: '=', line: ['', choice.then] } : { sign: '?', line: ['Open a door and see what happens.', 'No choice is wrong.'] })} />
        <Bottom><button className="ls-go" aria-disabled={!choice} onClick={choice ? done : shake}>{choice ? 'Finish practising' : 'Open a door first'}</button></Bottom>
      </div>
    </>
  )
}
