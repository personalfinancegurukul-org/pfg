import { rupees } from '@pfg/brand'
import type { LessonPage, Story } from '@pfg/contracts'
import { type ReactNode, useState } from 'react'
import arnav from './art/face-arnav.svg'
import gurpreet from './art/face-gurpreet.svg'
import { Bars } from './Bars'

const FRIENDS = { arnav: { name: 'Arnav', face: arnav }, gurpreet: { name: 'Gurpreet', face: gurpreet } }

type WatchProps = { lesson: LessonPage; part: number; go: (part: number) => void; done: () => void }
/** The friends' chat, then their numbers, then the main points: one on the screen at a time. A video takes the place of the numbers. */
export function Watch({ lesson: l, part, go, done }: WatchProps) {
  const s = l.story
  if (!s) return <Points lesson={l} count={null} done={done} />
  const parts = l.videos.some((v) => v.url) ? ['chat', 'points'] : ['chat', 'numbers', 'points']
  const count = <p className="ls-count">Part {part + 1} of {parts.length}</p>
  const skip = <button className="ls-link" onClick={() => go(parts.length - 1)}>Skip to the main points</button>
  if (parts[part] === 'chat') return <Chat story={s} count={count} skip={skip} done={() => go(1)} />
  if (parts[part] === 'numbers') return <Numbers story={s} count={count} skip={skip} done={() => go(2)} />
  return <Points lesson={l} count={count} done={done} />
}

type PartProps = { story: Story; count: ReactNode; skip: ReactNode; done: () => void }
function Chat({ story: s, count, skip, done }: PartProps) {
  return (
    <>
      {count}
      <h2>{s.title}</h2>
      <ol className="ls-chat">
        {s.chat.map((c) => (
          <li key={c.text} className={c.who === s.chat[0].who ? 'me' : undefined}><img src={FRIENDS[c.who].face} alt="" /><p><b>{FRIENDS[c.who].name}</b>{c.text}</p></li>
        ))}
      </ol>
      {skip}
      <div className="ls-bar"><button className="ls-go" onClick={done}>{s.next}</button></div>
    </>
  )
}

const sums = (lines: Story['steps'][number]['lines']): [number, number] => [0, 1].map((bar) => lines.reduce((n, x) => n + (x.bar === bar ? x.amount : 0), 0)) as [number, number]

function Numbers({ story: s, count, skip, done }: PartProps) {
  const [at, setAt] = useState(0)
  /** Everything on the screen at one step: its own lines and those before, back to a fresh start. */
  const linesAt = (i: number): Story['steps'][number]['lines'] => [...(i && !s.steps[i].fresh ? linesAt(i - 1) : []), ...s.steps[i].lines]
  const lines = linesAt(at)
  const longest = Math.max(...s.steps.flatMap((_, i) => sums(linesAt(i))))
  const last = at === s.steps.length - 1
  return (
    <>
      {count}
      <h2>{s.heading}</h2>
      <p className="ls-say" aria-live="polite">{s.steps[at].say}</p>
      <Bars names={s.bars} totals={sums(lines)} longest={longest} />
      <ul className="ls-lines">{lines.map((x) => <li key={x.text}><i data-bar={x.bar} />{x.text}<b>{x.bar ? '−' : ''}{rupees(x.amount)}</b></li>)}</ul>
      {!last && skip}
      <div className="ls-bar"><button className="ls-go" onClick={last ? done : () => setAt(at + 1)}>{s.steps[at].next}</button></div>
    </>
  )
}

/** What to read or watch, now that any story is over. */
function Points({ lesson: l, count, done }: { lesson: LessonPage; count: ReactNode; done: () => void }) {
  const ready = l.videos.filter((v) => v.url)
  return (
    <>
      {count}
      <h2>{ready.length ? 'Watch the video' : 'The main points'}</h2>
      {!ready.length && <p className="note">The video is coming soon. Until then, read this. It takes a minute.</p>}
      {/* Opens YouTube itself. Playing it here means changing the privacy page first. */}
      {ready.map((v, i) => (
        <a key={v.url} className="ls-video" href={v.url!} target="_blank" rel="noreferrer">
          <i aria-hidden="true">▶</i><span>{ready.length > 1 && `Part ${i + 1} of ${ready.length}: `}{v.title}<small>Opens YouTube</small></span>
        </a>
      ))}
      <ul className="ls-points">{l.keyPoints.map((k) => <li key={k}>{k}</li>)}</ul>
      {l.concepts.length > 0 && (
        <dl className="ls-ideas">{l.concepts.map((c) => <div key={c.name}><dt>{c.name}</dt><dd>{c.explanation}</dd></div>)}</dl>
      )}
      <div className="ls-bar"><button className="ls-go" onClick={done}>Start the quiz</button></div>
    </>
  )
}
