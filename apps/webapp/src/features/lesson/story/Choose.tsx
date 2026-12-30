import { rupees } from '@pfg/brand'
import type { Change, Story } from '@pfg/contracts'
import { useRef, useState } from 'react'
import { Say } from '../Say'
import { calm, Icon } from './Board'

const show = (x: number | string) => (typeof x === 'number' ? rupees(x) : x)
const words = ({ from, to }: Change) => (from === to ? `${show(to)} (no change)` : `${show(from)} → ${show(to)}`)

/** Their choice, and what it changes. None is wrong, and a second tap takes it back. */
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
      <div className="gm-pick">
        <div ref={list}>
          {s.choices.map((c, i) => <button key={c.text} data-tap="below" aria-pressed={i === picked} onClick={() => pick(i)}><Icon name={c.icon} />{c.text}<i aria-hidden="true">✓</i></button>)}
        </div>
        {choice && <ul key={picked}>{choice.changes.map((c) => <li key={c.name}><span>{c.name}</span><b className={c.feels}>{words(c)}</b></li>)}</ul>}
      </div>
      <div className="gm-dock">
        <Say {...(choice ? { sign: '=', line: ['', choice.then] } : { sign: '?', line: ['Pick one and see what happens.', 'No choice is wrong.'] })} />
        <button className="ls-go" aria-disabled={!choice} onClick={choice ? done : shake}>{choice ? 'Finish the story' : 'Pick a choice first'}</button>
      </div>
    </>
  )
}
