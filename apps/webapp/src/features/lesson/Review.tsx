import type { LessonPage, Question } from '@pfg/contracts'
import { Bottom } from './Bottom'
import { FRIENDS } from './friends'
import { icon } from './pictures'

type Last = NonNullable<LessonPage['answered'][number]['last']>
type Try = { q: Question; number: number; last: Last }

/** A quiz they have finished. First the one idea behind it, then what to look at again, then what they know. */
export function Review({ lesson: l, again, back }: { lesson: LessonPage; again: () => void; back: () => void }) {
  const tries = l.questions.flatMap((q, i): Try[] => {
    const last = l.answered.find((a) => a.id === q.id)?.last
    return last ? [{ q, number: i + 1, last }] : []
  })
  const wrong = tries.filter((t) => t.last.score < 100)
  const right = tries.filter((t) => t.last.score === 100)
  const [first, second] = wrong.length ? [again, back] : [back, again]
  const words = wrong.length ? [wrong.length === 1 ? 'Try this one again' : `Try these ${wrong.length} again`, 'Back to the lesson'] : ['Back to the lesson', 'Try the quiz again']
  const all = l.questions.length
  return (
    <div className="ls-review">
      <div className="rv-side">
        <div className="rv-scene">
          <img src={FRIENDS[l.story?.helper ?? 'arnav'].full} alt="" />
          <div>
            <h2>{wrong.length ? `You know ${right.length} of ${all}` : `You know all ${all}!`}</h2>
            <span aria-hidden="true">{l.questions.map((q, i) => <i key={q.id} className={i < right.length ? 'on' : undefined} />)}</span>
            <p>{wrong.length ? 'Tap a question to see why.' : 'Tap any question to read it again.'}</p>
          </div>
        </div>
        <p className="ls-idea"><img src={icon('lesson')} alt="" /><span><b>The big idea</b>{l.story?.remember ?? l.takeaway}</span></p>
      </div>
      <div className="rv-list">
        {tries.some((t) => !t.last.answers) && <p className="note">We didn’t save what you picked back then, so some questions show only the right answer.</p>}
        <Group title="Look at these again" tries={wrong} open />
        <Group title="You know these" tries={right} />
      </div>
      <Bottom>
        <button className="ls-go" onClick={first}>{words[0]}</button>
        <button className="ls-link" onClick={second}>{words[1]}</button>
      </Bottom>
    </div>
  )
}

/** A list that stays short: one question is open at a time. */
function Group({ title, tries, open }: { title: string; tries: Try[]; open?: boolean }) {
  if (!tries.length) return null
  return (
    <section>
      <h3>{title} <small>{tries.length}</small></h3>
      {tries.map((t, i) => {
        const good = t.last.score === 100
        return (
          <details key={t.q.id} name="answers" open={open && !i}>
            <summary><i className={good ? 'good' : 'bad'} role="img" aria-label={good ? 'Right' : 'Not right yet'}>{good ? '✓' : '✕'}</i><b>{t.q.question}</b></summary>
            {t.q.type === 'sort' ? <Sorted q={t.q} last={t.last} /> : <Choice options={t.q.options} last={t.last} />}
          </details>
        )
      })}
    </section>
  )
}

/** What they picked beside the right one, then why. */
function Choice({ options, last }: { options: string[]; last: Last }) {
  const picked = last.answers?.[0]
  const right = last.right[0]
  const wrong = picked !== undefined && picked !== right
  return (
    <div className="rv-open">
      <div className="rv-two">
        {wrong && <p className="bad"><small>✕ You picked</small>{options[picked]}</p>}
        <p className="good"><small>✓ {picked === right ? 'You picked the right answer' : 'Right answer'}</small>{options[right]}</p>
      </div>
      <p className="rv-why"><b>Why?</b> {last.why[0]}</p>
    </div>
  )
}

/** A sorting question: each thing, where it belongs and why. */
function Sorted({ q, last }: { q: Extract<Question, { type: 'sort' }>; last: Last }) {
  return (
    <ul className="rv-open rv-sorted">
      {q.items.map((item, i) => {
        const picked = last.answers?.[i], right = last.right[i]
        const wrong = picked !== undefined && picked !== right
        return (
          <li key={item} className={wrong ? 'bad' : undefined}>
            <span><b>{item}</b>{last.why[i]}{wrong && <em>✕ You picked “{q.choices[picked]}”</em>}</span>
            <strong>{q.icons && <img src={icon(q.icons.choices[right])} alt="" />}{q.choices[right]}</strong>
          </li>
        )
      })}
    </ul>
  )
}
