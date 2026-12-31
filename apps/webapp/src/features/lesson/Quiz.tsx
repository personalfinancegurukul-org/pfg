import type { LessonPage, Marked, Question } from '@pfg/contracts'
import { useQueryClient } from '@tanstack/react-query'
import { useEffect, useRef, useState } from 'react'
import { Bottom } from './Bottom'
import { check, remember } from './api'
import { FRIENDS } from './friends'
import { icon } from './pictures'
import { Say } from './Say'

/** The questions they got wrong in their latest try. */
export const missedIn = (l: LessonPage) => l.questions.filter((q) => {
  const a = l.answered.find((x) => x.id === q.id)
  return a && !(a.last ? a.last.score === 100 : a.right)
})

/** One question at a time. The backend marks and saves each one, and gives the reason. */
export function Quiz({ lesson, fill, done }: { lesson: LessonPage; fill: (part: number) => void; done: (score: number) => void }) {
  const [at, setAt] = useState(0)
  const all = lesson.questions
  // Someone who left halfway gets the questions that are left. Who tries again gets only the ones they missed last time, with a hint, or all of them if they missed none. Fixed when the quiz opens.
  const [{ list, before, again }] = useState(() => {
    const left = all.filter((q) => !lesson.answered.some((a) => a.id === q.id))
    if (left.length) return { list: left, before: lesson.answered.filter((a) => a.right).length, again: false }
    const missed = missedIn(lesson)
    return missed.length ? { list: missed, before: all.length - missed.length, again: true } : { list: all, before: 0, again: false }
  })
  const [score, setScore] = useState(before)
  const number = list[at] ? all.indexOf(list[at]) : 0
  useEffect(() => { if (all.length) fill(again ? at / list.length : number / all.length) }, [number])
  if (!list[at]) return <><p>The questions are coming soon.</p><Bottom><button className="ls-go" onClick={() => done(0)}>Go on</button></Bottom></>
  return (
    <Ask
      key={list[at].id}
      lessonId={lesson.id}
      question={list[at]}
      friend={lesson.story?.helper ?? 'arnav'} // the lesson's helper asks. Arnav is often in the question
      count={again ? `Try again: ${at + 1} of ${list.length}` : `Question ${number + 1} of ${all.length}`}
      clue={again ? list[at].clue : null}
      after={at === list.length - 1 ? 'Finish the quiz' : 'Next question'}
      next={(right) => {
        const total = score + (right ? 1 : 0)
        if (at === list.length - 1) return done(total)
        setScore(total)
        setAt(at + 1)
      }}
    />
  )
}

/** The last sentence is the question. What comes before it are the facts. */
function split(text: string) {
  const [, facts, question] = text.match(/^(.*[.!?])\s+(\S.*)$/) ?? []
  return { facts, question: question ?? text }
}
/** An answer about one of our friends shows their face. The others get a letter. */
const faceOf = (answer: string) => Object.values(FRIENDS).find((f) => answer.startsWith(f.name))?.face

type AskProps = { friend: keyof typeof FRIENDS; lessonId: string; question: Question; count: string; clue: string | null; after: string; next: (right: boolean) => void }
function Ask({ friend, lessonId, question: q, count, clue, after, next }: AskProps) {
  const rows = q.type === 'sort' ? q.items : [q.question]
  const choices = q.type === 'sort' ? q.choices : q.options
  const { facts, question } = split(q.question)
  const [picked, setPicked] = useState<(number | undefined)[]>(() => rows.map(() => undefined))
  const [marked, setMarked] = useState<Marked>()
  const [busy, setBusy] = useState(false)
  const [problem, setProblem] = useState(false)
  const queries = useQueryClient()
  const result = useRef<HTMLDivElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)

  // Braces, because newer browsers return a promise from scrollIntoView and React takes any answer for a clean-up
  useEffect(() => { heading.current?.focus({ preventScroll: true }) }, [])
  useEffect(() => { if (marked) result.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }) }, [marked])

  const ready = picked.every((p) => p !== undefined)
  const open = picked.findIndex((p) => p === undefined) // the first row without a pick
  const good = marked ? picked.filter((p, i) => p === marked.right[i]).length : 0

  /** A pick-one question is marked at the first tap. For a sorting question, a second tap takes a pick back. */
  function pick(row: number, i: number) {
    setPicked((now) => now.map((p, n) => (n !== row ? p : p === i && q.type === 'sort' ? undefined : i)))
    if (q.type === 'choice') send([i])
  }

  async function send(answers: typeof picked) {
    setBusy(true)
    setProblem(false)
    try {
      const answer = await check(lessonId, q.id, answers as number[])
      setMarked(answer)
      remember(queries, lessonId, q.id, answers as number[], answer)
    } catch {
      setProblem(true)
    }
    setBusy(false)
  }

  return (
    <>
      <div className="ls-ask">
        <img src={FRIENDS[friend].full} alt="" />
        <div>
          <p className="ls-count">{count}</p>
          <h2 ref={heading} tabIndex={-1}>{facts && <small>{facts} </small>}{question}</h2>
          {clue && <p className="ls-clue"><b>Hint</b> {clue}</p>}
          {q.type === 'sort' && <p className="note">{!clue && `${q.hint} `}Pick one for each. Tap again to undo.</p>}
        </div>
      </div>
      <div className={q.type === 'sort' ? 'ls-sort' : 'ls-choice'} data-answers={choices.length}>
        {rows.map((row, r) => (
          <div key={row} role="group" aria-label={row}>
            {q.type === 'sort' && <p>{q.icons && <img src={icon(q.icons.items[r])} alt="" />}{row}</p>}
            <div>
              {choices.map((c, i) => {
                const state = !marked ? '' : i === marked.right[r] ? 'right' : i === picked[r] ? 'wrong' : ''
                return (
                  <button key={c} className={state} aria-pressed={picked[r] === i} disabled={busy || !!marked} data-tap={r === open ? 'below' : undefined}
                    onClick={() => pick(r, i)}>
                    {q.type === 'choice' && (faceOf(c) ? <img src={faceOf(c)} alt="" /> : <u aria-hidden="true">{'ABCDEF'[i]}</u>)}
                    {q.type === 'sort' && q.icons && <img src={icon(q.icons.choices[i])} alt="" />}
                    <b>{c}{state && <span>{state === 'right' ? 'Right answer' : 'Your answer'}</span>}</b>
                    {(q.type === 'choice' || state) && <i aria-hidden="true">{state === 'wrong' ? '✕' : '✓'}</i>}
                  </button>
                )
              })}
            </div>
            {q.type === 'sort' && marked && <small>{marked.why[r]}</small>}
          </div>
        ))}
      </div>
      <div ref={result} className="ls-result">
        {problem && <Say sign="✕" line={['We couldn’t check that.', 'Check your internet, then try again.']} />}
        {marked && (q.type === 'sort'
          ? <Say sign={good === rows.length ? '✓' : '✕'} line={[good === rows.length ? 'All right!' : `${good} of ${rows.length} right.`, good === rows.length ? '' : 'The reasons are above.']} />
          : <Say sign={good ? '✓' : '✕'} line={[good ? 'That’s right.' : 'Not quite.', marked.why[0]]} />)}
      </div>
      {(marked || q.type === 'sort') && (
        <Bottom>
          {marked
            ? <button className="ls-go" onClick={() => next(good === rows.length)}>{after}</button>
            : <button className="ls-go" disabled={!ready || busy} onClick={() => send(picked)}>{busy ? 'Checking…' : ready ? 'Check my answers' : 'Pick one for each'}</button>}
        </Bottom>
      )}
    </>
  )
}
