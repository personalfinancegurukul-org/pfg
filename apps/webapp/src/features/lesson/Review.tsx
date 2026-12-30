import type { LessonPage, Question } from '@pfg/contracts'
import { Bottom } from './Bottom'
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
  const words = wrong.length ? ['Try the quiz again', 'Back to the lesson'] : ['Back to the lesson', 'Try the quiz again']
  return (
    <div className="ls-review">
      <h2>Your answers</h2>
      <p className="ls-score">
        <span aria-hidden="true">{tries.map((t) => <i key={t.q.id} className={t.last.score === 100 ? 'good' : 'bad'}>{t.last.score === 100 ? '✓' : '✕'}</i>)}</span>
        <span>You got <b>{right.length} of {l.questions.length}</b> right.</span>
      </p>
      <p className="ls-idea"><img src={icon('lesson')} alt="" /><span><b>The big idea</b>{l.story?.remember ?? l.takeaway}</span></p>
      {tries.some((t) => !t.last.answers) && <p className="note">We didn’t save what you picked back then, so some questions show only the right answer.</p>}
      <Group title="Look at these again" tries={wrong} />
      <Group title="You know these" tries={right} />
      <Bottom>
        <button className="ls-go" onClick={first}>{words[0]}</button>
        <button className="ls-link" onClick={second}>{words[1]}</button>
      </Bottom>
    </div>
  )
}

function Group({ title, tries }: { title: string; tries: Try[] }) {
  if (!tries.length) return null
  return (
    <section>
      <h3>{title} <small>{tries.length}</small></h3>
      {tries.map((t) => (
        <article key={t.q.id} className={t.q.type}>
          <h4><small>Question {t.number}</small>{t.q.question}</h4>
          {t.q.type === 'sort' ? <Piles q={t.q} last={t.last} /> : <Choice options={t.q.options} last={t.last} />}
        </article>
      ))}
    </section>
  )
}

/** What they picked, the right one, and why. */
function Choice({ options, last }: { options: string[]; last: Last }) {
  const picked = last.answers?.[0]
  const right = last.right[0]
  return (
    <div>
      {picked !== undefined && picked !== right && <p className="bad"><i aria-hidden="true">✕</i><span><small>You picked</small>{options[picked]}</span></p>}
      <p className="good"><i aria-hidden="true">✓</i><span><small>{picked === right ? 'You picked the right answer' : 'Right answer'}</small>{options[right]}</span></p>
      <p className="why"><b>Why?</b> {last.why[0]}</p>
    </div>
  )
}

/** A sorting question: everything in its right pile, so the rule behind it is easy to see. */
function Piles({ q, last }: { q: Extract<Question, { type: 'sort' }>; last: Last }) {
  return (
    <div className="ls-piles">
      {q.choices.map((choice, c) => (
        <div key={choice}>
          <h5>{q.icons && <img src={icon(q.icons.choices[c])} alt="" />}{choice}</h5>
          <ul>
            {q.items.map((item, i) => {
              if (last.right[i] !== c) return null
              const picked = last.answers?.[i]
              const wrong = picked !== undefined && picked !== c
              return (
                <li key={item} className={wrong ? 'bad' : undefined}>
                  <b>{item}</b>{last.why[i]}
                  {wrong && <em>✕ You picked “{q.choices[picked]}”</em>}
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </div>
  )
}
