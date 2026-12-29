import type { LessonPage } from '@pfg/contracts'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'
import { lesson } from './api'
import { Quiz } from './Quiz'
import './lesson.css'

const STEPS = ['Watch', 'Quiz', 'Next'] as const // Play joins when the first playground is built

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
  const [score, setScore] = useState(0)
  const top = useRef<HTMLElement>(null)
  const first = useRef(true)

  // A new step starts at its top, for eyes and for screen readers
  useEffect(() => {
    if (first.current) return void (first.current = false)
    scrollTo(0, 0)
    top.current?.focus({ preventScroll: true })
  }, [step])

  return (
    <main className="ls">
      <div className={step ? 'ls-top ls-short' : 'ls-top'}>
        <Link to="/">Back to your road</Link>
        <h1>{l.title}</h1>
        <p>Lesson {l.number} of {l.module.lessons} in “{l.module.title}”{l.minutes && <>. About {l.minutes}&nbsp;minutes</>}.{finished && ' You’ve finished it before.'}</p>
        <ol aria-label="Steps in this lesson">
          {STEPS.map((s, i) => <li key={s} className={i < step ? 'done' : undefined} aria-current={i === step ? 'step' : undefined}><i>{i < step ? '✓' : i + 1}</i>{s}</li>)}
        </ol>
      </div>
      <section className="ls-body" ref={top} tabIndex={-1} aria-label={`Step ${step + 1} of ${STEPS.length}: ${STEPS[step]}`}>
        {step === 0 && <Watch lesson={l} done={() => setStep(1)} />}
        {step === 1 && <Quiz lesson={l} done={(n) => {
          setScore(n)
          setStep(2)
          queries.invalidateQueries({ queryKey: ['learn'], exact: true, refetchType: 'all' }) // the road shows the tick at once
        }} />}
        {step === 2 && <Finish lesson={l} score={score} again={() => setStep(1)} />}
      </section>
    </main>
  )
}

function Watch({ lesson: l, done }: { lesson: LessonPage; done: () => void }) {
  const ready = l.videos.filter((v) => v.url)
  return (
    <>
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

function Finish({ lesson: l, score, again }: { lesson: LessonPage; score: number; again: () => void }) {
  return (
    <>
      <h2>Lesson done</h2>
      <p>You got <b>{score} of {l.questions.length}</b> questions right.</p>
      <p className="ls-take"><b>Remember</b>{l.takeaway}</p>
      <p className="ls-take try"><b>Try this today</b>{l.action}</p>
      {l.playgrounds.length > 0 && <p className="note">Coming soon to practise with: {l.playgrounds.join(', ')}.</p>}
      {!l.next && <p>That was the last lesson of this module. Its test is coming soon.</p>}
      <button className="ls-link" onClick={again}>Take the quiz again</button>
      <div className="ls-bar">
        {l.next
          ? <Link className="ls-go" to="/lesson/$slug" params={{ slug: l.next.id }}>Next: {l.next.title}</Link>
          : <Link className="ls-go" to="/">Back to your road</Link>}
      </div>
    </>
  )
}
