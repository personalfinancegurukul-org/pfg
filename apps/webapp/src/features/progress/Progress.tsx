import type { LessonProgress, MyProgress, ProgressPlace } from '@pfg/contracts'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'
import { useCallback, useState } from 'react'
import evening from '@/art/evening.svg'
import scene from '@/art/scene.svg?raw'
import { Band, Curve, Meter, Picture, bend, lookOf, percentOf } from '@/components/road/Band'
import { Module } from '@/components/road/Module'
import { RoadBar } from '@/components/road/RoadBar'
import { myProgress } from './api'
import './progress.css'

/** What this person has done, from docs/design/v9/08-my-progress.html, in the look of the road. It shows only what is saved: test scores and badges come with the module test. */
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

function Page({ data: { days, next, places } }: { data: MyProgress }) {
  const lessons = places.flatMap((p) => p.modules).flatMap((m) => m.lessons)
  const sum = (of: (l: LessonProgress) => number) => lessons.reduce((n, l) => n + of(l), 0)
  const answered = sum((l) => l.answered), right = sum((l) => l.right)
  const done = places.reduce((n, p) => n + p.done, 0), all = places.reduce((n, p) => n + p.lessons, 0)
  const holds = (p: ProgressPlace, id?: string) => p.modules.some((m) => m.lessons.some((l) => l.id === id))
  const here = places.find((p) => holds(p, next?.lessonId)) ?? places.findLast((p) => p.done) ?? places[0]
  const [picked, setPicked] = useState(here.id)
  const pick = useCallback((id: string) => {
    setPicked(id)
    // someone who had scrolled down starts at the new place's top
    requestAnimationFrame(() => { const e = document.getElementById(id); if (e && e.getBoundingClientRect().top < 100) e.scrollIntoView() })
  }, [])
  const place = places.find((p) => p.id === picked) ?? here
  // the finished lesson with the smallest share of right answers, if it is under 70%
  const again = lessons.filter((l) => l.done && l.right / l.questions < 0.7).sort((a, b) => a.right / a.questions - b.right / b.questions)[0]
  const percent = percentOf(done, all) // under 1% a count says more than “0%”
  const stops = [
    { id: 'welcome', name: 'Start', note: '', part: done ? 1 : 0 },
    ...places.map((p) => ({ id: p.id, name: p.name, note: `${p.done} of ${p.lessons}`, part: p.done / p.lessons, here: p === here })),
  ]

  return (
    <main className="ov mp">
      <div className="ov-top">
        <div>
          <h1>{answered ? <>Look how far <em>you’ve come</em></> : <>Your road <em>starts here</em></>}</h1>
          {answered ? (
            <ul className="mp-numbers">
              <li><b>{done}</b>{done === 1 ? 'lesson' : 'lessons'} done</li>
              <li><b>{right} of {answered}</b>answers right</li>
              <li><b>{days}</b>{days === 1 ? 'day' : 'days'} of learning</li>
            </ul>
          ) : <p>Finish your first lesson, and it will show here.</p>}
          {next && <Link className="ov-go" to="/lesson/$slug" params={{ slug: next.lessonId }}>{answered ? 'Continue' : 'Start'}: {next.title}</Link>}
        </div>
        <div className="ov-scene" aria-hidden="true" dangerouslySetInnerHTML={{ __html: scene }} />
        <Curve fill="var(--tdk)" />
      </div>
      <RoadBar stops={stops} picked={place.id} pick={pick}><b>{percent ? `${percent}%` : done}</b><span>{percent ? `${done} of ` : 'of '}{all} lessons</span><small>done</small></RoadBar>
      <Place key={place.id} place={place} here={place === here} next={next?.lessonId} go={answered ? 'Continue' : 'Start here'} again={again && holds(place, again.id) ? again : undefined} />
      <div className="ov-end">
        <h2>Only you see this page</h2>
        <p>We save which questions you answered and how you did. We never save money amounts you type in a lesson.</p>
        <img src={evening} alt="" loading="lazy" width={1440} height={330} />
      </div>
    </main>
  )
}

/** The place picked on the road above. */
function Place({ place: p, here, next, go, again }: { place: ProgressPlace; here: boolean; next?: string; go: string; again?: LessonProgress }) {
  const { ground, night } = lookOf(p.id)
  const note = (l: LessonProgress) => (l.id === next ? go : l.done ? `${l.right} of ${l.questions} right` : l.answered ? `${l.answered} of ${l.questions} answered` : l.minutes ? `${l.minutes} min` : null)
  return (
    <Band id={p.id} className={`${night} ${p.done === p.lessons ? 'walked' : ''}`} ground={ground} road={bend(0, true)} tip={<p className="mp-tip">Tap a place on the road above to see how you did there.</p>} mark={p.done === p.lessons ? '✓' : p.number} here={here} picture={<Picture of={p.id} />}>
      <h2>{p.name}</h2>
      <p className="ov-level">Level {p.number}: {p.title}</p>
      {here || p.done ? <Meter here={here} done={p.done} all={p.lessons} /> : <p className="ov-intro">You haven’t reached this place yet. There’s no hurry.</p>}
      {p.modules.length
        ? <ol className="ov-modules on">{p.modules.map((m) => <Module key={m.id} title={m.title} number={m.number} open next={next} testNote="Coming soon. Your score will show here." lessons={m.lessons.map((l) => ({ ...l, note: note(l) }))} />)}</ol>
        : <p className="ov-intro">Its {p.lessons} lessons are coming soon.</p>}
      {again && (
        <div className="mp-again">
          <h3>Worth another look</h3>
          <p><b>{again.title}</b> You got {again.right} of {again.questions} fully right. We keep your best try, so another go can only help.</p>
          <Link to="/lesson/$slug" params={{ slug: again.id }}>Open the lesson again</Link>
        </div>
      )}
      <Link className="mp-see" to="/" hash={p.id}>See {p.name} on your road</Link>
    </Band>
  )
}
