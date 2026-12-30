import type { LessonPage } from '@pfg/contracts'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'
import { lesson } from './api'
import { Quiz } from './Quiz'
import { Hint } from './Hint'
import { icon } from './pictures'
import { Points } from './Points'
import { TwoBars } from './TwoBars'
import { Choose } from './story/Choose'
import { Play } from './story/Play'
import { Tell } from './story/Tell'
import './lesson.css'
import './story.css'

export function Lesson({ id }: { id: string }) {
  const { data, isError } = useQuery(lesson(id))
  const queries = useQueryClient()
  if (isError)
    return (
      <main className="wrap">
        <h1>We can’t open this lesson right now</h1>
        <p>Check your internet, then try again.</p>
        <p><button className="again" onClick={() => queries.invalidateQueries()}>Try again</button></p>
      </main>
    )
  if (data === null)
    return (
      <main className="wrap">
        <h1>This lesson isn’t open yet</h1>
        <p><Link to="/">See the lessons you can take now</Link></p>
      </main>
    )
  if (!data) return <main className="wrap" aria-busy="true"><p className="note">Opening the lesson…</p></main>
  return <Steps key={data.id} lesson={data} />
}

type Stage = 'Story' | 'Play' | 'Choose' | 'Watch' | 'Remember' | 'Quiz'
const GAME: Stage[] = ['Story', 'Play', 'Choose'] // these fill one phone screen, without scrolling

function Steps({ lesson: l }: { lesson: LessonPage }) {
  const points: Stage = l.videos.some((v) => v.url) ? 'Watch' : 'Remember' // the same stage, named after what is in it
  const stages: Stage[] = l.story ? ['Story', 'Play', 'Choose', points, 'Quiz'] : [points, 'Quiz']
  const half = l.answered.length > 0 && l.answered.length < l.questions.length
  const [now, setNow] = useState<Stage | 'Done' | 'Numbers'>(half ? 'Quiz' : stages[0]) // someone who left during the quiz goes on from there
  const [part, setPart] = useState(0) // how much of this stage is behind them, from 0 to 1
  const [score, setScore] = useState(0)
  const queries = useQueryClient()
  const top = useRef<HTMLElement>(null)
  const first = useRef(true)
  const step = stages.indexOf(now as Stage) // -1 when the quiz is over
  const go = (stage: typeof now) => {
    setPart(0)
    setNow(stage)
  }

  // A new stage starts at its top, for eyes and for screen readers
  useEffect(() => {
    if (first.current) return void (first.current = false)
    scrollTo(0, 0)
    top.current?.focus({ preventScroll: true })
  }, [now])

  const s = l.story
  return (
    <main className={GAME.includes(now as Stage) ? 'ls ls-game' : 'ls'}>
      <div className="ls-top">
        <Link to="/" hash="now" aria-label="Back to your road">←</Link>
        <img src={icon('lesson')} alt="" />
        <div>
          <p>{l.module.title}</p>
          <h1>{l.title}</h1>
        </div>
      </div>
      <ol className="ls-path" aria-label="Steps in this lesson">
        {stages.map((name, i) => {
          const done = step < 0 || i < step
          return <li key={name} style={{ flexGrow: name.length }} className={done ? 'done' : undefined} aria-current={i === step ? 'step' : undefined}><i>{i === step && <u style={{ width: `${part * 100}%` }} />}</i>{done && '✓ '}{name}</li>
        })}
      </ol>
      <section className="ls-body" ref={top} tabIndex={-1} aria-label={step < 0 ? 'After the lesson' : `Stage ${step + 1} of ${stages.length}: ${now}`}>
        {s && now === 'Story' && <Tell story={s} play={() => go('Play')} skip={() => go(points)} />}
        {s && now === 'Play' && <Play story={s} fill={setPart} done={() => go('Choose')} />}
        {s && now === 'Choose' && <Choose story={s} fill={setPart} done={() => go(points)} />}
        {now === points && <Points lesson={l} done={() => go('Quiz')} />}
        {now === 'Quiz' && <Quiz lesson={l} fill={setPart} done={(n) => {
          setScore(n)
          go('Done')
          queries.invalidateQueries({ queryKey: ['learn'], exact: true, refetchType: 'all' }) // the road shows the tick at once
        }} />}
        {now === 'Done' && <Finish lesson={l} score={score} go={go} />}
        {now === 'Numbers' && l.play && <TwoBars tool={l.play} done={() => go('Done')} />}
      </section>
      {now !== points && step >= 0 && <Hint key={now} />}
    </main>
  )
}

function Finish({ lesson: l, score, go }: { lesson: LessonPage; score: number; go: (to: 'Quiz' | 'Numbers' | 'Story') => void }) {
  return (
    <>
      <h2>Lesson done</h2>
      <p>You got <b>{score} of {l.questions.length}</b> questions right.</p>
      <p className="ls-take"><b>Remember</b>{l.takeaway}</p>
      <p className="ls-take try"><b>Try this today</b>{l.action}</p>
      {l.playgrounds.length > 0 && <p className="note">Coming soon to practise with: {l.playgrounds.join(', ')}.</p>}
      {!l.next && <p>That was the last lesson of this module. Its test is coming soon.</p>}
      <p className="ls-again">
        {l.play && <button className="ls-link" onClick={() => go('Numbers')}>Try it with your own numbers</button>}
        <button className="ls-link" onClick={() => go('Quiz')}>Take the quiz again</button>
        {l.story && <button className="ls-link" onClick={() => go('Story')}>Play the story again</button>}
      </p>
      <div className="ls-bar">
        {l.next
          ? <Link className="ls-go" to="/lesson/$slug" params={{ slug: l.next.id }}>Next: {l.next.title}</Link>
          : <Link className="ls-go" to="/" hash="now">Back to your road</Link>}
      </div>
    </>
  )
}
