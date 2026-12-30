import type { LessonProgress, MyProgress } from '@pfg/contracts'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'
import scene from '@/art/scene.svg?raw'
import { myProgress } from './api'
import './progress.css'

/** What this person has done, from docs/design/v9/08-my-progress.html. It shows only what is saved: test scores and badges come with the module test. */
export function Progress() {
  const { data, isError } = useQuery(myProgress)
  const queries = useQueryClient()
  if (isError)
    return (
      <main className="wrap">
        <h1>We can’t open your progress right now</h1>
        <p>Nothing is lost. Check your internet, then try again.</p>
        <p><button className="again" onClick={() => queries.invalidateQueries()}>Try again</button></p>
      </main>
    )
  if (!data) return <main className="wrap" aria-busy="true"><p className="note">Opening your progress…</p></main>
  return <Page data={data} />
}

function Page({ data: { days, next, modules, places } }: { data: MyProgress }) {
  const lessons = modules.flatMap((m) => m.lessons)
  const sum = (of: (l: LessonProgress) => number) => lessons.reduce((n, l) => n + of(l), 0)
  const done = sum((l) => +l.done), answered = sum((l) => l.answered), right = sum((l) => l.right)
  // the finished lesson with the smallest share of right answers, if it is under 70%
  const again = lessons.filter((l) => l.done && l.right / l.questions < 0.7).sort((a, b) => a.right / a.questions - b.right / b.questions)[0]

  return (
    <main className="mp">
      <div className="mp-top">
        <div>
          <h1>{answered ? <>Look how far <em>you’ve come</em></> : <>Your road <em>starts here</em></>}</h1>
          {answered ? (
            <ul className="mp-numbers">
              <li><b>{done}</b>{done === 1 ? 'lesson' : 'lessons'} done</li>
              <li><b>{right} of {answered}</b>answers right</li>
              <li><b>{days}</b>{days === 1 ? 'day' : 'days'} of learning</li>
            </ul>
          ) : <p>Finish your first lesson, and it will show here.</p>}
          {next && <Link className="mp-go" to="/lesson/$slug" params={{ slug: next.lessonId }}>{answered ? 'Continue' : 'Start'}: {next.title}</Link>}
        </div>
        <div className="mp-scene" aria-hidden="true" dangerouslySetInnerHTML={{ __html: scene }} />
        <svg className="mp-curve" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 70C240 0 460 0 720 48S1220 108 1440 24V101H0z" fill="#fff" /></svg>
      </div>

      <div className="mp-parts">
        <div>
          {modules.map((m) => {
            const finished = m.lessons.filter((l) => l.done).length
            return (
              <section key={m.id}>
                <h2>{m.title}</h2>
                <p>{finished} of {m.lessons.length} lessons done</p>
                <Bar part={finished} whole={m.lessons.length} />
                <ol className="mp-lessons">{m.lessons.map((l, i) => <Lesson key={l.id} lesson={l} number={i + 1} />)}</ol>
                <p className="mp-note">The module test is coming soon. Its score will show here.</p>
              </section>
            )
          })}
        </div>
        <div>
          {again && (
            <section className="mp-again">
              <h2>Worth another look</h2>
              <p><b>{again.title}</b> You got {again.right} of {again.questions} fully right. We keep your best try, so another go can only help.</p>
              <Link to="/lesson/$slug" params={{ slug: again.id }}>Open the lesson again</Link>
            </section>
          )}
          <section>
            <h2>Your whole road</h2>
            <p>{done} of {places.reduce((n, p) => n + p.lessons, 0)} lessons. There’s no hurry.</p>
            <ol className="mp-places">
              {places.map((p) => <li key={p.id}><b>{p.name}</b><span>{p.done} of {p.lessons}</span><Bar part={p.done} whole={p.lessons} /></li>)}
            </ol>
          </section>
          <p className="mp-note">Only you see this page. We save which questions you answered and how you did. We never save money amounts you type in a lesson.</p>
        </div>
      </div>
    </main>
  )
}

/** The words beside it say the same, so screen readers skip the bar. */
const Bar = ({ part, whole }: { part: number; whole: number }) => <span className="mp-bar" aria-hidden="true"><i style={{ width: `${(part / whole) * 100}%` }} /></span>

function Lesson({ lesson: l, number }: { lesson: LessonProgress; number: number }) {
  const [state, words] = l.done ? ['done', `${l.right} of ${l.questions} right`] : l.answered ? ['half', `${l.answered} of ${l.questions} answered`] : ['', l.minutes ? `${l.minutes} min` : '']
  return (
    <li className={state}>
      <Link to="/lesson/$slug" params={{ slug: l.id }}>
        <i aria-hidden="true">{l.done ? '✓' : number}</i>
        <b>{l.title}<small>{l.done ? 'Done' : l.answered ? 'Started' : 'Not started'}</small></b>
        <span>{words}</span>
      </Link>
    </li>
  )
}
