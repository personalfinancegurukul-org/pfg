import type { LessonPage } from '@pfg/contracts'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Lamp } from '@/components/road/Module'
import { EACH, pointsOf } from '@/lib/points'
import { Bottom } from './Bottom'
import { lesson } from './api'
import { Quiz } from './Quiz'
import { Review } from './Review'
import { FRIENDS } from './friends'
import { Hint } from './Hint'
import { icon } from './pictures'
import { Points } from './Points'
import { Tank } from './tank/Tank'
import { TwoBars } from './TwoBars'
import { useCount } from './useCount'
import { Choose } from './story/Choose'
import { Play } from './story/Play'
import { Tell } from './story/Tell'
import './lesson.css'
import './story.css'

/** name: the learner's first name. */
export function Lesson({ id, name }: { id: string; name: string }) {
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
  if ('error' in data)
    return (
      <main className="wrap ls-locked">
        <h1><img src={icon('lock')} alt="" />This lesson opens later</h1>
        <p>First finish “{data.first.title}”.</p>
        <p><Link className="ls-go" to="/lesson/$slug" params={{ slug: data.first.id }}>Open that lesson</Link></p>
        <p><Link to="/" hash="now">See your road</Link></p>
      </main>
    )
  return <Steps key={data.id} lesson={data} name={name} />
}

type Stage = 'Watch' | 'Read' | 'Practise' | 'Quiz' | 'Your numbers'
type Scene = 'tell' | 'play' | 'choose' // the three screens of Practise. Each fills one phone screen, without scrolling
const ICONS: Record<Stage, string> = { Watch: 'step-watch', Read: 'step-story', Practise: 'step-play', Quiz: 'step-quiz', 'Your numbers': 'scale' }

const ENDED: Record<Stage, string> = { Watch: 'Video done', Read: 'Reading done', Practise: 'Practice done', Quiz: 'Lesson done!', 'Your numbers': 'Your numbers done' }

/** The road under the steps, from v9 page 04c. It crosses the middle of each step's column, with a hump or a dip in between. */
function road(steps: number) {
  const wide = 1000 / steps, first = wide / 2
  const bends = Array.from({ length: steps - 1 }, (_, i) => { const x = first + wide * (i + 1); return `S${x - wide * 0.3} ${i % 2 ? 10 : 50} ${x} 30` })
  const end = steps % 2 ? 46 : 14
  return `M0 14C${first * 0.4} 14 ${first * 0.7} 20 ${first} 30${bends.join('')}S${1000 - first * 0.4} ${end} 1000 ${end}`
}

/** The steps finished in this tab, so a reload doesn't lose their place. Only step names; the quiz itself is saved by the backend. */
const keyOf = (id: string) => `pfg-steps-${id}`
function savedSteps(id: string): string[] {
  try { return JSON.parse(sessionStorage.getItem(keyOf(id)) ?? '[]') } catch { return [] }
}

/** Watch, Practise, Quiz, Your numbers (the user's order, 30 December 2026). The story is always about our characters; the learner's own name comes only when the lesson is done and with their own numbers. The lesson is done after the quiz; the last step is extra. */
function Steps({ lesson: l, name }: { lesson: LessonPage; name: string }) {
  const watch: Stage = l.videos.some((v) => v.url) ? 'Watch' : 'Read' // the same step, named after what is in it
  const stages: Stage[] = [watch, ...(l.story ? ['Practise' as const] : []), 'Quiz', ...(l.play || l.tank || l.financeCheck ? ['Your numbers' as const] : [])]
  const [done, setDone] = useState<Stage[]>(() => {
    const saved = savedSteps(l.id)
    const quiz = stages.indexOf('Quiz')
    const sure = !l.answered.length ? 0 : l.answered.length < l.questions.length ? quiz : quiz + 1 // who has quiz answers has been past the steps before it
    return stages.filter((name, i) => i < sure || (name !== 'Quiz' && saved.includes(name)))
  })
  const [now, setNow] = useState<Stage | 'Done'>(() => (done.includes('Quiz') ? 'Done' : stages.find((x) => !done.includes(x)) ?? watch)) // where they stopped. A finished lesson asks what they want to do again
  const [fresh, setFresh] = useState(false) // they took the quiz just now
  const [retry, setRetry] = useState(false) // of a finished quiz. Without it, the quiz shows their answers
  const [ended, setEnded] = useState<Stage>() // the step they finished just now: say so before the next one opens
  const [scene, setScene] = useState<Scene>('tell')
  const [part, setPart] = useState(0) // how much of this step is behind them, from 0 to 1
  const [score, setScore] = useState(() => l.answered.filter((a) => (a.last ? a.last.score === 100 : a.right)).length) // of their latest try
  const best = pointsOf(l.answered.filter((a) => a.right).length, l.answered.length === l.questions.length)
  const [points, setPoints] = useState({ from: best, to: best }) // before and after the quiz they took just now
  const queries = useQueryClient()
  const top = useRef<HTMLElement>(null)
  const first = useRef(true)
  const step = stages.indexOf(now as Stage) // -1 when the lesson is over
  const line = road(stages.length)
  const go = (stage: typeof now, after?: Stage) => {
    setPart(0)
    setScene('tell')
    setEnded(after)
    setRetry(false)
    setNow(stage)
  }
  const show = (next: Scene, behind: number) => {
    setPart(behind)
    setScene(next)
  }
  /** Ticks a step and opens the one after it, also when that one is done already. The first time, a short screen says it is done. */
  const finish = (stage: Stage) => {
    const next: typeof now = stages.slice(stages.indexOf(stage) + 1).at(0) ?? 'Done'
    if (done.includes(stage)) return go(next, stage === 'Quiz' ? stage : undefined) // a new score is always shown
    const all = stages.filter((x) => x === stage || done.includes(x))
    setDone(all)
    try { sessionStorage.setItem(keyOf(l.id), JSON.stringify(all)) } catch { /* private window: a reload starts the lesson again */ }
    go(next, next === 'Done' && stage !== 'Quiz' ? undefined : stage)
  }

  // A new screen starts at its top, for eyes and for screen readers
  useEffect(() => {
    if (first.current) return void (first.current = false)
    scrollTo({ top: 0, behavior: 'instant' })
    top.current?.focus({ preventScroll: true })
  }, [now, scene, ended, retry])

  const s = l.story
  const open = ended ? undefined : now // nothing is open while we say what they finished
  return (
    <main className={open === 'Practise' || (open === 'Your numbers' && l.tank) ? 'ls ls-game' : 'ls'} data-first={open === watch || undefined}>
      <div className="ls-top">
        <Link className="ls-back" to="/" hash="now" aria-label="Back to your road">←</Link>
        <img src={icon('lesson')} alt="" />
        <div>
          <nav aria-label="Where you are"><Link to="/">Learn</Link><span aria-hidden="true">/</span><Link to="/" hash="now">{l.module.title}</Link></nav>
          <h1>{l.title}{l.subtitle && <small>{l.subtitle}</small>}</h1>
        </div>
      </div>
      <div className="ls-path">
        <svg viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true"><path d={line} /><path d={line} /></svg>
        <ol aria-label="Steps in this lesson">
          {stages.map((name, i) => {
            const ticked = done.includes(name)
            const opens = i !== step && (ticked || i < step || done.includes('Quiz')) // steps they have been to, and all of them once the quiz is done
            const stop = <><i style={{ '--part': `${i === step ? part * 100 : 0}%` } as CSSProperties}><img src={icon(ICONS[name])} alt="" />{ticked && <u aria-label="Done">✓</u>}</i><span>{name}</span></>
            return (
              <li key={name} className={ticked ? 'done' : opens || i === step ? undefined : 'later'} aria-current={i === step ? 'step' : undefined}>
                {opens ? <button onClick={() => go(name)}>{stop}</button> : stop}
              </li>
            )
          })}
        </ol>
      </div>
      <section className="ls-body" ref={top} tabIndex={-1} aria-label={ended ? ENDED[ended] : step < 0 ? 'After the lesson' : `Step ${step + 1} of ${stages.length}: ${now}`}>
        {ended && ended !== 'Quiz' && now !== 'Done' && <StepDone lesson={l} ended={ended} next={now} done={done.length} steps={stages.length} open={() => go(now)} />}
        {ended === 'Quiz' && <Score lesson={l} name={name} score={score} points={points} open={stages.includes('Your numbers') ? () => go('Your numbers') : undefined} skip={() => go('Done')} review={() => go('Quiz')} />}
        {open === watch && <Points lesson={l} done={() => finish(watch)} />}
        {s && open === 'Practise' && scene === 'tell' && <Tell story={s} play={() => show('play', 0.1)} skip={() => go('Quiz')} />}
        {s && open === 'Practise' && scene === 'play' && <Play story={s} fill={(p) => setPart(0.1 + p * 0.5)} done={() => show('choose', 0.6)} />}
        {s && open === 'Practise' && scene === 'choose' && <Choose story={s} fill={(p) => setPart(0.6 + p * 0.4)} done={() => finish('Practise')} />}
        {open === 'Quiz' && done.includes('Quiz') && !retry && <Review lesson={l} again={() => setRetry(true)} back={() => go('Done')} />}
        {open === 'Quiz' && (!done.includes('Quiz') || retry) && <Quiz lesson={l} fill={setPart} done={(n) => {
          setScore(n)
          setFresh(true)
          setPoints({ from: points.to, to: best })
          finish('Quiz')
          if (l.next) queries.removeQueries({ queryKey: lesson(l.next.id).queryKey }) // it was locked until now
          queries.invalidateQueries({ queryKey: ['learn'], exact: true, refetchType: 'all' }) // the road shows the tick at once
        }} />}
        {open === 'Your numbers' && l.tank && <Tank tool={l.tank} name={name} done={() => finish('Your numbers')} />}
        {open === 'Your numbers' && !l.tank && <p className="ls-yours">{name && `${name}, `}{name ? 'now' : 'Now'} it’s your turn</p>}
        {open === 'Your numbers' && !l.tank && (l.play ? <TwoBars tool={l.play} done={() => finish('Your numbers')} /> : <OwnCheck friend={l.story?.helper ?? 'arnav'} done={() => finish('Your numbers')} />)}
        {open === 'Done' && <Finish lesson={l} name={fresh ? name : ''} fresh={fresh} score={score} points={best} stages={stages} go={go} />}
      </section>
      {(ended || open === 'Practise' || (open === 'Your numbers' && l.tank) || (open === 'Quiz' && (!done.includes('Quiz') || retry))) && <Hint key={`${now}${scene}${ended}`} />}
    </main>
  )
}

type StepDoneProps = { lesson: LessonPage; ended: Stage; next: Stage; done: number; steps: number; open: () => void }
/** Between two steps: what they finished, and what comes next. A screen of its own, not a pop-up. The quiz has Score instead. */
function StepDone({ lesson: l, ended, next, done, steps, open }: StepDoneProps) {
  const coming: Partial<Record<Stage, [string, string]>> = {
    Practise: ['A small game, then one choice. No marks here.', 'Start practising'],
    Quiz: [`${l.questions.length} short questions. You see the reason after each one.`, 'Start the quiz'],
  }
  const [about, button] = coming[next] ?? ['', 'Go on']
  return (
    <div className="ls-between">
      <img className="ls-cheer" src={FRIENDS[l.story?.helper ?? 'arnav'].full} alt="" />{/* computers only: there is room */}
      <i className="ls-tick" aria-hidden="true">✓</i>
      <h2>{ENDED[ended]}</h2>
      <p><b>{done} of {steps}</b> steps done.</p>
      <div className="ls-next">
        <img src={icon(ICONS[next])} alt="" />
        <p><small>Next</small><b>{next}</b>{about}</p>
      </div>
      <Bottom><button className="ls-go" onClick={open}>{button}</button></Bottom>
    </div>
  )
}

type ScoreProps = { lesson: LessonPage; name: string; score: number; points: { from: number; to: number }; open?: () => void; skip: () => void; review: () => void }
/** After the quiz: a lamp lights, each question shows what it gave, and the points run up. Someone under 70% is sent to their answers first, the others to their own numbers. */
function Score({ lesson: l, name, score, points: { from, to }, open, skip, review }: ScoreProps) {
  const all = l.questions.length
  const most = pointsOf(all, true)
  const shown = useCount(to, from, 1)
  const low = score / all < 0.7
  const now = pointsOf(score, true)
  const words = now < to ? 'Your best try still counts.' : to === most ? 'Every point in this lesson!' : from && to > from ? `${to - from} more than before.` : `Up to ${most - to} more if you try again.`
  return (
    <div className="ls-between ls-win">
      <img className="ls-cheer" src={FRIENDS[l.story?.helper ?? 'arnav'].full} alt="" />
      <div className="ls-lamps" role="img" aria-label={`${l.module.others + 1} of ${l.module.lessons} lessons in this module done`}>
        {Array.from({ length: l.module.lessons }, (_, i) => <span key={i} className={i === l.module.others ? 'new' : undefined}><Lamp lit={i <= l.module.others} /></span>)}
      </div>
      <h2>{name ? `Lesson done, ${name}!` : ENDED.Quiz}</h2>
      <button className="ls-chips" onClick={review} aria-label={`You got ${score} of ${all} right. See my answers`}>
        {l.questions.map((q, i) => {
          const good = l.answered.find((a) => a.id === q.id)?.last?.score === 100
          return <span key={q.id} className={good ? 'good' : 'bad'} style={{ '--i': i } as CSSProperties}><small>Q{i + 1}</small><i>{good ? '✓' : '✕'}</i>{good ? `+${EACH}` : '0'}</span>
        })}
        <span className="good" style={{ '--i': all } as CSSProperties}><small>Finish</small><i><img src={icon('step-quiz')} alt="" /></i>+{EACH}</span>
      </button>
      <div className="ls-points-now">
        <p><b>{shown}</b> of {most} points</p>
        <small>{words}</small>
        <i style={{ '--part': `${(shown / most) * 100}%` } as CSSProperties} />
      </div>
      <Bottom>
        {low
          ? <button className="ls-go" onClick={review}>See what to look at again</button>
          : <button className="ls-go" onClick={open ?? skip}>{open ? 'Try my own numbers' : 'Go on'}</button>}
        {!low && <button className="ls-link" onClick={review}>See my answers</button>}
        {low && open && <button className="ls-link" onClick={open}>Try my own numbers</button>}
        {(low || open) && <button className="ls-link" onClick={skip}>Skip this</button>}
      </Bottom>
    </div>
  )
}

/** For a lesson without a tool of its own: the free check on the website. It opens beside the lesson, so nobody loses their place. */
function OwnCheck({ friend, done }: { friend: keyof typeof FRIENDS; done: () => void }) {
  return (
    <>
      <img className="ls-friend" src={FRIENDS[friend].full} alt="" />
      <h2>Now look at your own money</h2>
      <p>My Finance Check shows where you stand and what to fix first. It takes about 5 minutes. Your numbers are never saved.</p>
      <p><a className="ls-check" href="/finance-check" target="_blank" rel="noopener">Check my finances</a></p>
      <p className="note">It opens in a new tab. This is extra: your lesson is already done.</p>
      <Bottom><button className="ls-go" onClick={done}>Finish</button></Bottom>
    </>
  )
}

type FinishProps = { lesson: LessonPage; name: string; fresh: boolean; score: number; points: number; stages: Stage[]; go: (to: Stage) => void }
/** The end of the lesson, and also where a finished lesson opens: every step can be done again. */
function Finish({ lesson: l, name, fresh, score, points, stages, go }: FinishProps) {
  const right = `${score} of ${l.questions.length} right`
  const again: Record<Stage, [string, string]> = {
    Watch: ['Watch again', 'The video and the main points'],
    Read: ['Read again', 'The main points'],
    Practise: ['Practise again', 'The game and the choice'],
    Quiz: ['See my answers', `${right}. You can try again too`],
    'Your numbers': ['Try my own numbers', 'Never saved'],
  }
  return (
    <div className="ls-watch ls-fin">
      <div>
        {fresh && <i className="ls-tick" aria-hidden="true">✓</i>}
        <h2>{!fresh ? 'You’ve done this lesson' : name ? `Lesson done, ${name}!` : 'Lesson done'}</h2>
        <p>{fresh ? 'You got' : 'Last time you got'} <b>{right}</b>.</p>
        <p className="ls-pill">Best: {points} of {pointsOf(l.questions.length, true)} points</p>
        {!fresh && <p className="ls-what">What would you like to do again?</p>}
        <ul className="ls-menu">
          {stages.map((x) => <li key={x}><button onClick={() => go(x)}><img src={icon(ICONS[x])} alt="" /><span><b>{again[x][0]}</b>{again[x][1]}</span></button></li>)}
        </ul>
      </div>
      <div>
        {l.story && <div className="ls-end"><img src={FRIENDS[l.story.helper].full} alt="" /><p><b>From the story</b>{l.story.remember}</p></div>}
        <p className="ls-take"><b>Remember</b>{l.takeaway}</p>
        <p className="ls-take try"><b>Try this today</b>{l.action}</p>
        {l.playgrounds.length > 0 && <p className="note">Coming soon to practise with: {l.playgrounds.join(', ')}.</p>}
        {!l.next && <p>{l.number < l.module.lessons ? 'The next lesson is coming soon.' : 'That was the last lesson of this module. Its test is coming soon.'}</p>}
      </div>
      <Bottom>
        {l.next
          ? <Link className="ls-go" to="/lesson/$slug" params={{ slug: l.next.id }}>Next: {l.next.title}</Link>
          : <Link className="ls-go" to="/" hash="now"><span aria-hidden="true">←&nbsp;&nbsp;</span>Back to your road</Link>}
      </Bottom>
    </div>
  )
}
