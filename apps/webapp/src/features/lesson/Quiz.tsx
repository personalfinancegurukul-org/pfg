import type { LessonPage, Marked, Question } from '@pfg/contracts'
import { useQueryClient } from '@tanstack/react-query'
import { useEffect, useRef, useState } from 'react'
import { check, remember } from './api'
import { FRIENDS } from './friends'

/** One question at a time. The backend marks and saves each one, and gives the reason. */
export function Quiz({ lesson, finish, done }: { lesson: LessonPage; finish: string; done: (score: number) => void }) {
  const [at, setAt] = useState(0)
  const all = lesson.questions
  // Someone who left halfway gets the questions that are left. Everyone else gets all of them. Fixed when the quiz opens.
  const [{ list, before }] = useState(() => {
    const left = all.filter((q) => !lesson.answered.some((a) => a.id === q.id))
    return left.length ? { list: left, before: lesson.answered.filter((a) => a.right).length } : { list: all, before: 0 }
  })
  const [score, setScore] = useState(before)
  if (!list[at]) return <><p>The questions are coming soon.</p><button className="ls-go" onClick={() => done(0)}>Go on</button></>
  return (
    <Ask
      key={list[at].id}
      lessonId={lesson.id}
      question={list[at]}
      friend={(list[at].type === 'sort' && lesson.story?.chat[1].who) || 'arnav'} // the lesson's helper asks the sorting question
      count={`Question ${all.indexOf(list[at]) + 1} of ${all.length}`}
      after={at === list.length - 1 ? finish : 'Next question'}
      next={(right) => {
        const total = score + (right ? 1 : 0)
        if (at === list.length - 1) return done(total)
        setScore(total)
        setAt(at + 1)
      }}
    />
  )
}

type AskProps = { friend: keyof typeof FRIENDS; lessonId: string; question: Question; count: string; after: string; next: (right: boolean) => void }
function Ask({ friend, lessonId, question: q, count, after, next }: AskProps) {
  const rows = q.type === 'sort' ? q.items : [q.question]
  const choices = q.type === 'sort' ? q.choices : q.options
  const [picked, setPicked] = useState<(number | undefined)[]>(() => rows.map(() => undefined))
  const [marked, setMarked] = useState<Marked>()
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState(false)
  const queries = useQueryClient()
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
      const answer = await check(lessonId, q.id, picked as number[])
      setMarked(answer)
      remember(queries, lessonId, q.id, answer.score === 100)
    } catch {
      setProblem(true)
    }
    setBusy(false)
  }

  return (
    <>
      <img className="ls-friend" src={FRIENDS[friend].full} alt="" />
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
          ? <button className="ls-go" onClick={() => next(good === rows.length)}>{after}</button>
          : <button className="ls-go" disabled={!ready || busy} onClick={send}>{busy ? 'Checking…' : 'Check my answer'}</button>}
      </div>
    </>
  )
}
