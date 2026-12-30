import type { LessonProgress, MyProgress, ProgressPlace } from '@pfg/contracts'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'
import { type ReactNode, useCallback, useState } from 'react'
import evening from '@/art/evening.svg'
import scene from '@/art/scene.svg?raw'
import { Band, Curve, Meter, Picture, bend, lookOf, percentOf } from '@/components/road/Band'
import { Lamp, Module } from '@/components/road/Module'
import { RoadBar } from '@/components/road/RoadBar'
import { pointsOf } from '@/lib/points'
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

/** Icons for the numbers, with a light and a dark half. */
const ICONS = {
  right: <svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="26" fill="#75DDB8" /><path d="M30 4a26 26 0 010 52z" fill="#0B9B91" /><path d="M18 31l8 8 17-18" fill="none" stroke="#0B1B32" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  points: <svg viewBox="0 0 60 60" aria-hidden="true"><path d="M30 4l8 17 18 2-13 13 3 19-16-9-16 9 3-19L4 23l18-2z" fill="#D7A94B" /><path d="M30 4l8 17 18 2-13 13 3 19-16-9z" fill="#B8862B" /></svg>,
  days: <svg viewBox="0 0 60 60" aria-hidden="true"><path d="M8 12h44v42H8z" fill="#fff" /><path d="M30 12h22v42H30z" fill="#DCE5EB" /><path d="M8 12h44v12H8z" fill="#0B9B91" /><path d="M18 5v12M42 5v12" stroke="#D7A94B" strokeWidth="6" strokeLinecap="round" /><path d="M21 39l6 6 13-13" fill="none" stroke="#0B1B32" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></svg>,
}
function Count({ icon, number, children }: { icon: ReactNode; number: ReactNode; children: ReactNode }) {
  return <li>{icon}<span><b>{number}</b>{children}</span></li>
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
    requestAnimationFrame(() => { const e = document.getElementById(id); if (e && e.getBoundingClientRect().top < 100) e.scrollIntoView({ behavior: 'instant' }) })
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
              <Count icon={<Lamp lit={done > 0} />} number={done}>{done === 1 ? 'lesson' : 'lessons'} done</Count>
              <Count icon={ICONS.right} number={`${right} of ${answered}`}>answers right</Count>
              <Count icon={ICONS.points} number={sum((l) => pointsOf(l.right, l.done))}>points</Count>
              <Count icon={ICONS.days} number={days}>{days === 1 ? 'day' : 'days'} of learning</Count>
            </ul>
          ) : <p>Finish your first lesson, and it will show here.</p>}
          {next && <Link className="ov-go" to="/lesson/$slug" params={{ slug: next.lessonId }}>{answered ? 'Continue' : 'Start'}: {next.title}</Link>}
          {/* every open lesson is done: there is still something to do */}
          {!next && (again
            ? <><p>More lessons are coming soon. Until then, win the points you missed.</p><Link className="ov-go" to="/lesson/$slug" params={{ slug: again.id }}>Try again: {again.title}</Link></>
            : <><p>You’ve done every lesson that’s open. More are coming soon. Until then, look at your own money.</p><a className="ov-go" href="/finance-check">Check my finances</a></>)}
        </div>
        <div className="ov-scene" aria-hidden="true" dangerouslySetInnerHTML={{ __html: scene }} />
        <Curve fill="var(--tdk)" />
      </div>
      <RoadBar stops={stops} picked={place.id} pick={pick}><b>{percent ? `${percent}%` : done}</b><span>{percent ? `${done} of ` : 'of '}{all} lessons</span><small>done</small></RoadBar>
      <Place key={place.id} place={place} here={place === here} next={next?.lessonId} go={answered ? 'Continue' : 'Start here'} again={again && holds(place, again.id) ? again : undefined} />
      <div className="ov-end">
        <h2>Only you see this page</h2>
        <p>We save the answers you pick in a quiz and how you did. We never save money amounts you type in a lesson.</p>
        <img src={evening} alt="" loading="lazy" width={1440} height={330} />
      </div>
    </main>
  )
}

/** The place picked on the road above. */
function Place({ place: p, here, next, go, again }: { place: ProgressPlace; here: boolean; next?: string; go: string; again?: LessonProgress }) {
  const { ground, night } = lookOf(p.id)
  const learned = p.modules.flatMap((m) => m.lessons).flatMap((l) => l.learned ?? []).slice(-5)
  const latest = p.modules.findLast((m) => m.lessons.some((l) => l.done)) // stays open when no lesson is next
  const note = (l: LessonProgress) => (l.id === next ? go : l.done ? `${l.right} of ${l.questions} right` : l.answered ? `${l.answered} of ${l.questions} answered` : l.minutes ? `${l.minutes} min` : null)
  return (
    <Band id={p.id} className={`${night} ${p.done === p.lessons ? 'walked' : ''}`} ground={ground} road={bend(0, true)} tip={<p className="mp-tip">Tap a place on the road above to see how you did there.</p>} mark={p.done === p.lessons ? '✓' : p.number} here={here} picture={<Picture of={p.id} />} aside={again ? <Again lesson={again} /> : here && !learned.length && <Soon />}>
      <h2>{p.name}</h2>
      <p className="ov-level">Level {p.number}: {p.title}</p>
      {here || p.done ? <Meter here={here} done={p.done} all={p.lessons} /> : <p className="ov-intro">You haven’t reached this place yet. There’s no hurry.</p>}
      {learned.length > 0 && (
        <div className="mp-know">
          <h3>What you know now</h3>
          <ul>{learned.map((l) => <li key={l.takeaway}>{l.takeaway}</li>)}</ul>
          <p><b>Try this today</b>{learned.at(-1)!.action}</p>
        </div>
      )}
      {p.modules.length
        ? <ol className="ov-modules on">{p.modules.map((m) => <Module key={m.id} title={m.title} number={m.number} open next={next} shown={m === latest} testNote="Your score will show here." lessons={m.lessons.map((l) => ({ ...l, note: note(l) }))} />)}</ol>
        : <p className="ov-intro">Its {p.lessons} lessons are coming soon.</p>}
      <Link className="mp-see" to="/" hash={p.id}>See {p.name} on your road</Link>
    </Band>
  )
}

function Again({ lesson: l }: { lesson: LessonProgress }) {
  const missed = pointsOf(l.questions, true) - pointsOf(l.right, true)
  return (
    <div className="mp-again">
      <h3>Worth another look</h3>
      <p><b>{l.title}</b> You got {l.right} of {l.questions} right. {missed} more points are waiting, and your best try always counts.</p>
      <Link to="/lesson/$slug" params={{ slug: l.id }}>Open the lesson again</Link>
    </div>
  )
}

/** For someone new: what this page will show. */
function Soon() {
  return (
    <div className="mp-know">
      <h3>After each lesson, you’ll see here</h3>
      <ul className="yet"><li>Your points</li><li>What you learned, in one line</li><li>What is worth another look</li></ul>
    </div>
  )
}
