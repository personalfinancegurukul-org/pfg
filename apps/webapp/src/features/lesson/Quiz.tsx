import type { LessonPage, Marked, Question } from '@pfg/contracts'
import { useEffect, useRef, useState } from 'react'
import { check } from './api'

/** One question at a time. The backend marks each one and gives the reason. */
export function Quiz({ lesson, done }: { lesson: LessonPage; done: (score: number) => void }) {
  const [at, setAt] = useState(0)
  const [score, setScore] = useState(0)
  const all = lesson.questions
  if (!all[at]) return <><p>The questions are coming soon.</p><button className="ls-go" onClick={() => done(0)}>Go on</button></>
  return (
    <Ask
      key={all[at].id}
      lessonId={lesson.id}
      question={all[at]}
      count={`Question ${at + 1} of ${all.length}`}
      last={at === all.length - 1}
      next={(right) => {
        const total = score + (right ? 1 : 0)
        if (at === all.length - 1) return done(total)
        setScore(total)
        setAt(at + 1)
      }}
    />
  )
}

type AskProps = { lessonId: string; question: Question; count: string; last: boolean; next: (right: boolean) => void }
function Ask({ lessonId, question: q, count, last, next }: AskProps) {
  const rows = q.type === 'sort' ? q.items : [q.question]
  const choices = q.type === 'sort' ? q.choices : q.options
  const [picked, setPicked] = useState<(number | undefined)[]>(() => rows.map(() => undefined))
  const [marked, setMarked] = useState<Marked>()
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState(false)
  const result = useRef<HTMLDivElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)

  // Braces, because newer browsers return a promise from scrollIntoView and React takes any answer for a clean-up
  useEffect(() => { heading.current?.focus({ preventScroll: true }) }, [])
  useEffect(() => { if (marked) result.current?.scrollIntoView({ block: 'nearest' }) }, [marked])

  const ready = picked.every((p) => p !== undefined)
  const good = marked ? picked.filter((p, i) => p === marked.right[i]).length : 0

  async function send() {
    setBusy(true)
    setProblem(false)
    try {
      setMarked(await check(lessonId, q.id, picked as number[]))
    } catch {
      setProblem(true)
    }
    setBusy(false)
  }

  return (
    <>
      <p className="ls-count">{count}</p>
      <h2 ref={heading} tabIndex={-1}>{q.question}</h2>
      {q.type === 'sort' && <p className="note">{q.hint} Pick one for each.</p>}
      <div className={q.type === 'sort' ? 'ls-sort' : 'ls-choice'}>
        {rows.map((row, r) => (
          <div key={row} role="group" aria-label={row}>
            {q.type === 'sort' && <p>{row}</p>}
            <div>
              {choices.map((c, i) => {
                const state = !marked ? '' : i === marked.right[r] ? 'right' : i === picked[r] ? 'wrong' : ''
                return (
                  <button key={c} className={state} aria-pressed={picked[r] === i} disabled={busy || !!marked}
                    onClick={() => setPicked((now) => now.map((p, n) => (n === r ? i : p)))}>
                    {c}{state && <span>{state === 'right' ? '✓ Right answer' : '✗ Your answer'}</span>}
                  </button>
                )
              })}
            </div>
            {q.type === 'sort' && marked && <small>{marked.why[r]}</small>}
          </div>
        ))}
      </div>
      <div ref={result} className="ls-result" role="status">
        {problem && <p className="bad">We couldn’t check that. Check your internet, then try again.</p>}
        {marked && (q.type === 'sort'
          ? <p><b>{good === rows.length ? 'All right!' : `${good} of ${rows.length} right.`}</b></p>
          : <p><b>{good ? 'That’s right.' : 'Not quite.'}</b> {marked.why[0]}</p>)}
      </div>
      <div className="ls-bar">
        {marked
          ? <button className="ls-go" onClick={() => next(good === rows.length)}>{last ? 'Finish the lesson' : 'Next question'}</button>
          : <button className="ls-go" disabled={!ready || busy} onClick={send}>{busy ? 'Checking…' : 'Check my answer'}</button>}
      </div>
    </>
  )
}
