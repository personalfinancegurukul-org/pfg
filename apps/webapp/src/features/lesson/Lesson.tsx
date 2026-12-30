import type { LessonPage } from '@pfg/contracts'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'
import { lesson } from './api'
import { Quiz } from './Quiz'
import { Watch } from './Watch'
import { TwoBars } from './TwoBars'
import './lesson.css'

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

function Steps({ lesson: l }: { lesson: LessonPage }) {
  const half = l.answered.length > 0 && l.answered.length < l.questions.length
  const [step, setStep] = useState(half ? 1 : 0) // someone who left during the quiz goes on from there
  const [finished] = useState(l.answered.length > 0 && !half)
  const queries = useQueryClient()
  const [part, setPart] = useState(0) // of Watch: the chat, the numbers, the main points
  const steps = l.play ? ['Watch', 'Quiz', 'Play', 'Next'] : ['Watch', 'Quiz', 'Next']
  const now = steps[step]
  const [score, setScore] = useState(0)
  const top = useRef<HTMLElement>(null)
  const first = useRef(true)

  // A new step or part starts at its top, for eyes and for screen readers
  useEffect(() => {
    if (first.current) return void (first.current = false)
    scrollTo(0, 0)
    top.current?.focus({ preventScroll: true })
  }, [step, part])

  return (
    <main className="ls">
      <div className={step || part ? 'ls-top ls-short' : 'ls-top'}>
        <Link to="/">Back to your road</Link>
        <div className="ls-at">
          <b>Lesson {l.number} of {l.module.lessons}</b>
          <span aria-hidden="true">{Array.from({ length: l.module.lessons }, (_, i) => <i key={i} className={i < l.number ? 'on' : undefined} />)}</span>
        </div>
        <h1>{l.title}</h1>
        <p>In “{l.module.title}”{l.minutes && <>. About {l.minutes}&nbsp;minutes</>}.{finished && ' You’ve finished it before.'}</p>
        <ol aria-label="Steps in this lesson">
          {steps.map((s, i) => <li key={s} className={i < step ? 'done' : undefined} aria-current={i === step ? 'step' : undefined}><i>{i < step ? '✓' : i + 1}</i><span>{s}</span></li>)}
        </ol>
      </div>
      <section className="ls-body" ref={top} tabIndex={-1} aria-label={`Step ${step + 1} of ${steps.length}: ${now}`}>
        {now === 'Watch' && <Watch lesson={l} part={part} go={setPart} done={() => setStep(1)} />}
        {now === 'Quiz' && <Quiz lesson={l} finish={l.play ? 'Now try the numbers' : 'Finish the lesson'} done={(n) => {
          setScore(n)
          setStep(2)
          queries.invalidateQueries({ queryKey: ['learn'], exact: true, refetchType: 'all' }) // the road shows the tick at once
        }} />}
        {now === 'Play' && l.play && <TwoBars tool={l.play} done={() => setStep(3)} />}
        {now === 'Next' && <Finish lesson={l} score={score} quiz={() => setStep(1)} play={() => setStep(2)} />}
      </section>
    </main>
  )
}

function Finish({ lesson: l, score, quiz, play }: { lesson: LessonPage; score: number; quiz: () => void; play: () => void }) {
  return (
    <>
      <h2>Lesson done</h2>
      <p>You got <b>{score} of {l.questions.length}</b> questions right.</p>
      <p className="ls-take"><b>Remember</b>{l.takeaway}</p>
      <p className="ls-take try"><b>Try this today</b>{l.action}</p>
      {l.playgrounds.length > 0 && <p className="note">Coming soon to practise with: {l.playgrounds.join(', ')}.</p>}
      {!l.next && <p>That was the last lesson of this module. Its test is coming soon.</p>}
      <p className="ls-again">
        <button className="ls-link" onClick={quiz}>Take the quiz again</button>
        {l.play && <button className="ls-link" onClick={play}>Try the numbers again</button>}
      </p>
      <div className="ls-bar">
        {l.next
          ? <Link className="ls-go" to="/lesson/$slug" params={{ slug: l.next.id }}>Next: {l.next.title}</Link>
          : <Link className="ls-go" to="/">Back to your road</Link>}
      </div>
    </>
  )
}
