import { Video } from '@pfg/brand'
import type { OverviewLevel } from '@pfg/contracts'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { overview } from './api'
import welcome from '@/components/road/art/welcome.jpg'
import evening from '@/art/evening.svg'
import scene from '@/art/scene.svg?raw' // its trees and houses run on past its edges, which an <img> would cut
import { Band, Curve, Meter, Picture, bend, lookOf, percentOf } from '@/components/road/Band'
import { Module } from '@/components/road/Module'
import { RoadBar } from '@/components/road/RoadBar'

/** The first page after login: one big button, then the road. Looks like /road on the website. */
export function Overview({ name }: { name: string }) {
  const { data, isError } = useQuery(overview)
  const queries = useQueryClient()
  const ready = !!data
  // /learn/#now is the module they are on. The router looks for it before the lessons are here, so look again.
  useEffect(() => { if (ready && location.hash === '#now') document.getElementById('now')?.scrollIntoView({ behavior: 'instant' }) }, [ready])

  if (isError)
    return (
      <main className="wrap">
        <h1>We can’t open your lessons right now</h1>
        <p>Check your internet, then try again.</p>
        {/* everything, so someone whose login ended goes to the login page */}
        <p><button className="again" onClick={() => queries.invalidateQueries()}>Try again</button></p>
      </main>
    )
  if (!data) return <main className="wrap" aria-busy="true"><p className="note">Opening your learning…</p></main>

  const { next, levels, sidePaths } = data
  const done = levels.reduce((n, l) => n + lessons(l, true), 0)
  const all = levels.reduce((n, l) => n + lessons(l), 0)
  const here = levels.find((l) => l.modules.some((m) => m.lessons.some((x) => x.id === next?.lessonId))) ?? levels.findLast((l) => lessons(l, true))
  const active = levels.flatMap((l) => l.modules).find((m) => m.lessons.some((x) => x.id === next?.lessonId)) ?? here?.modules.findLast((m) => m.lessons.some((x) => x.done))
  const stops = [
    { id: 'welcome', name: 'Welcome', note: '5 min video', part: done ? 1 : 0 },
    ...levels.map((l) => ({ id: l.id, name: l.name, note: `${lessons(l, true)} of ${lessons(l)}`, part: lessons(l, true) / lessons(l), here: l === here })),
  ]
  const percent = percentOf(done, all) // under 1% a count says more than “0%”
  const go = done || next?.started ? 'Continue' : 'Start'
  const none = done ? 'You’ve finished every lesson that’s open. More are coming soon.' : 'The first lessons are coming soon.'
  return (
    <main className="ov">
      <div className="ov-top">
        <div>
          <p className="ov-hi">Hi {name.trim().split(/\s+/)[0]}</p>
          <h1>Welcome to <em>your road</em></h1>
          {next ? (
            <>
              <p>{go === 'Start' ? 'Start here' : 'Next'}: <b>{next.title}</b>{next.minutes && <> ({next.minutes}&nbsp;min)</>}</p>
              <div className="ov-links">
                <Link className="ov-go" to="/lesson/$slug" params={{ slug: next.lessonId }}>{go}</Link>
                <a href="#welcome">Watch the welcome</a>
                <a href={`#${levels[0].id}`}>See the first place</a>
              </div>
            </>
          ) : <p>{none}</p>}
        </div>
        <div className="ov-scene" aria-hidden="true" dangerouslySetInnerHTML={{ __html: scene }} />
        <Curve fill="var(--tdk)" />
      </div>
      <RoadBar stops={stops}><b>{percent ? `${percent}%` : done}</b><span>{percent ? `${done} of ` : 'of '}{all} lessons</span><small>done</small></RoadBar>
      <Welcome />
      {levels.map((l, i) => <Place key={l.id} level={l} at={i} last={i === levels.length - 1} here={l === here} next={next?.lessonId} active={active?.id} label={go === 'Start' ? 'Start here' : go} />)}
      <div className="ov-side">
        <h2>Side paths for your life</h2>
        <p>Extra paths next to the main road, for where you are in life.</p>
        <ul>{sidePaths.map((s) => <li key={s}>{s}</li>)}</ul>
      </div>
      <div className="ov-end">
        <h2>One small step at a time</h2>
        <p>You don’t need to finish the whole road. {next ? <>{go} with <b>{next.title}</b></> : none}</p>
        {next && <Link className="ov-go" to="/lesson/$slug" params={{ slug: next.lessonId }}>{go}</Link>}
        <img src={evening} alt="" loading="lazy" width={1440} height={330} />
      </div>
    </main>
  )
}

const lessons = (l: OverviewLevel, done = false) => l.modules.reduce((n, m) => n + m.lessons.filter((x) => !done || x.done).length, 0)
const PLAY = <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M19 15.5v17a2 2 0 003 1.7l13.5-8.5a2 2 0 000-3.4L22 13.8a2 2 0 00-3 1.7z" fill="#0B1B32" /></svg>


function Welcome() {
  return (
    <Band id="welcome" className="hello" ground="#fff" road="M50 0V20C50 40 62 36 62 52S50 74 50 86V100" mark={PLAY} picture={
      <Video url="https://www.youtube.com/watch?v=KXWVNfcklgc&t=4s" title="The welcome video" note="5 min" picture={welcome} />
    }>
      <h2>Welcome</h2>
      <p className="ov-level">Before you start</p>
      <p className="ov-intro">See what we’re trying to do and how this road works.</p>
      <ul className="ov-ticks">
        <li>What this place is for</li>
        <li>How you learn, experiment and grow</li>
        <li>What you’ll learn along the way</li>
      </ul>
    </Band>
  )
}

type PlaceProps = { level: OverviewLevel; at: number; last: boolean; here: boolean; next?: string; active?: string; label: string }
function Place({ level: l, at, last, here, next, active, label }: PlaceProps) {
  const [open, setOpen] = useState(here) // phones only: wider screens always show the modules
  const done = lessons(l, true), all = lessons(l)
  const { ground, night } = lookOf(l.id)
  return (
    <Band id={l.id} className={`${at % 2 ? 'flip' : ''} ${night} ${done === all ? 'walked' : ''}`} ground={ground} road={bend(at, last)} mark={all && done === all ? '✓' : l.number} here={here}
      picture={<Picture of={l.id} />}>
      <h2>{l.name}</h2>
      <p className="ov-level">Level {l.number}: {l.title}</p>
      <p className="ov-intro">{l.intro}</p>
      {here || done
        ? <Meter here={here} done={done} all={all} />
        : <p className="ov-facts"><span>{l.outcome}</span><b>{l.modules.length} modules, {all} lessons</b></p>}
      <button className="ov-show" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Hide' : 'See'} the {l.modules.length} modules</button>
      <ol className={open ? 'ov-modules on' : 'ov-modules'}>{l.modules.map((m, i) => (
        <Module key={m.id} id={m.id === active ? 'now' : undefined} title={m.title} number={i + 1} open={m.open} next={next}
          lessons={m.lessons.map((x) => ({ ...x, note: x.id === next ? label : x.done ? 'Done' : x.minutes ? `${x.minutes} min` : null }))} />
      ))}</ol>
    </Band>
  )
}
