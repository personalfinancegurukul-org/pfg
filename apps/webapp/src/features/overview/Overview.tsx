import type { OverviewLevel, OverviewModule } from '@pfg/contracts'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'
import { type CSSProperties, type ReactNode, useEffect, useState } from 'react'
import { overview } from './api'
import home from './art/road-1.svg'
import market from './art/road-2.svg?raw'
import bank from './art/road-3.svg?raw'
import shelter from './art/road-4.svg'
import family from './art/road-5.svg'
import hilltop from './art/road-6.svg'
import test from './art/test.svg'
import welcome from './art/welcome.jpg'
import evening from '@/art/evening.svg'
import scene from '@/art/scene.svg?raw' // its trees and houses run on past its edges, which an <img> would cut
import { RoadBar } from './RoadBar'
import './overview.css'

// How each place looks, by level ID. The market and the bank have words, so they go inside the page to use its font.
const PLACES: Record<string, { ground: string; night?: boolean; picture?: string; drawing?: string }> = {
  home: { ground: '#E7FAF1', picture: home },
  market: { ground: '#FFF3D6', drawing: market },
  'bank-street': { ground: '#BFEEDD', drawing: bank },
  shelter: { ground: '#122945', night: true, picture: shelter },
  'family-house': { ground: '#E6EDF2', picture: family },
  hilltop: { ground: '#0B1B32', night: true, picture: hilltop },
}

/** The first page after login: one big button, then the road. Looks like /road on the website. */
export function Overview({ name }: { name: string }) {
  const { data, isError } = useQuery(overview)
  const queries = useQueryClient()
  const ready = !!data
  // /learn/#now is the module they are on. The router looks for it before the lessons are here, so look again.
  useEffect(() => { if (ready && location.hash === '#now') document.getElementById('now')?.scrollIntoView() }, [ready])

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

function Curve({ fill }: { fill: string }) {
  return <svg className="ov-curve" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 70C240 0 460 0 720 48S1220 108 1440 24V101H0z" fill={fill} /></svg>
}

/** The road swings the other way in every second place, and ends at the last one's marker. */
function bend(i: number, last: boolean) {
  const a = i % 2 ? 71 : 29, b = 100 - a
  return last
    ? `M50 0V15C50 38 ${a} 34 ${a} 54S50 74 50 100`
    : `M50 0V12C50 20 ${a} 18 ${a} 26C${a} 34 50 32 50 40V48C50 58 ${b} 56 ${b} 67C${b} 78 50 76 50 86V100`
}

/** Rounded down, so 100% always means finished. */
const percentOf = (done: number, all: number) => Math.floor((done / all) * 100)
const lessons = (l: OverviewLevel, done = false) => l.modules.reduce((n, m) => n + m.lessons.filter((x) => !done || x.done).length, 0)
const PLAY = <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M19 15.5v17a2 2 0 003 1.7l13.5-8.5a2 2 0 000-3.4L22 13.8a2 2 0 00-3 1.7z" fill="#0B1B32" /></svg>

type BandProps = { id: string; className?: string; ground: string; road: string; mark: ReactNode; here?: boolean; picture: ReactNode; children: ReactNode }
/** One stretch of the road: words on one side, the marker, a picture on the other. */
function Band({ id, className = '', ground, road, mark, here, picture, children }: BandProps) {
  return (
    <section id={id} className={`ov-place ${className}`} style={{ '--ground': ground } as CSSProperties}>
      <Curve fill={ground} />
      <div className="ov-ground">
        <svg className="ov-line" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d={road} /><path d={road} /></svg>
        <div className="ov-text">{children}</div>
        <span className={here ? 'ov-mark here' : 'ov-mark'} aria-hidden="true"><b>{mark}</b></span>
        <div className="ov-picture">{picture}</div>
      </div>
    </section>
  )
}

function Welcome() {
  return (
    <Band id="welcome" className="hello" ground="#fff" road="M50 0V20C50 40 62 36 62 52S50 74 50 86V100" mark={PLAY} picture={
      // opens YouTube itself: playing it here would mean changing the privacy page first
      <a className="ov-video" href="https://www.youtube.com/watch?v=KXWVNfcklgc" target="_blank" rel="noreferrer" aria-label="Play on YouTube: the welcome video, 5 min">
        <img src={welcome} alt="" width={1000} height={562} />
        <span>{PLAY}Play on YouTube<small>5 min</small></span>
      </a>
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
  const { ground, night, picture, drawing } = PLACES[l.id] ?? { ground: '#fff' }
  return (
    <Band id={l.id} className={`${at % 2 ? 'flip' : ''} ${night ? 'night' : ''} ${done === all ? 'walked' : ''}`} ground={ground} road={bend(at, last)} mark={all && done === all ? '✓' : l.number} here={here}
      picture={drawing ? <div aria-hidden="true" dangerouslySetInnerHTML={{ __html: drawing }} /> : picture && <img src={picture} alt="" loading="lazy" width={560} height={356} />}>
      <h2>{l.name}</h2>
      <p className="ov-level">Level {l.number}: {l.title}</p>
      <p className="ov-intro">{l.intro}</p>
      {here || done
        ? <><p className="ov-facts"><span className={here ? undefined : 'mint'}>{here ? 'You’re here' : done === all ? 'Finished' : 'Started'}</span><b>{done} of {all} lessons done</b></p><p className="ov-meter"><i aria-hidden="true"><u style={{ width: `${(done / all) * 100}%` }} /></i>{percentOf(done, all) > 0 && <b>{percentOf(done, all)}%</b>}</p></>
        : <p className="ov-facts"><span>{l.outcome}</span><b>{l.modules.length} modules, {all} lessons</b></p>}
      <button className="ov-show" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Hide' : 'See'} the {l.modules.length} modules</button>
      <ol className={open ? 'ov-modules on' : 'ov-modules'}>{l.modules.map((m, i) => <Module key={m.id} module={m} number={i + 1} next={next} active={m.id === active} label={label} />)}</ol>
    </Band>
  )
}

/** One lamp for each lesson, lit when it is done (from v9 page 02). */
function Lamp({ lit }: { lit: boolean }) {
  return (
    <svg viewBox="0 0 60 60" aria-hidden="true">
      {lit && <path d="M30 4C40 18 40 28 30 32C20 28 20 18 30 4z" fill="#D7A94B" />}
      <path d="M4 34H56C54 50 42 56 30 56S6 50 4 34z" fill={lit ? '#087F78' : '#DCE5EB'} /><path d="M30 34H56C54 50 42 56 30 56z" fill={lit ? '#0B1B32' : '#C3D2DE'} opacity=".35" />
    </svg>
  )
}

/** Every module opens to show its lessons. The circle has its number until the first lesson is done, then the percent. Open, it also shows the lamps. They are links once the module is ready. */
function Module({ module: m, number, next, active, label }: { module: OverviewModule; number: number; next?: string; active: boolean; label: string }) {
  const done = m.lessons.filter((x) => x.done).length
  const all = done === m.lessons.length
  const now = m.lessons.some((x) => x.id === next)
  return (
    <li id={active ? 'now' : undefined} className={!m.open ? 'soon' : all ? 'done' : now ? 'now' : undefined}>
      <details open={now}>
        <summary className="ov-module"><i aria-hidden="true" style={{ '--part': `${(done / m.lessons.length) * 100}%` } as CSSProperties}>{done ? `${percentOf(done, m.lessons.length)}%` : number}</i><span>{m.title}<small>{done && !all ? `${done} of ${m.lessons.length} done` : `${all ? 'All ' : ''}${m.lessons.length} lessons${all ? ' done' : ''}`}{!m.open && <em>Coming soon</em>}</small>{(now || (done > 0 && !all)) && <span className="ov-lamps" aria-hidden="true">{m.lessons.map((x, i) => <Lamp key={x.id} lit={i < done} />)}</span>}</span></summary>
        <ol className="ov-lessons">
          {m.lessons.map((x) => (
            <li key={x.id} className={x.id === next ? 'next' : x.done ? 'done' : undefined}>
              {m.open
                ? <Link to="/lesson/$slug" params={{ slug: x.id }}><b>{x.title}</b><small>{x.id === next ? label : x.done ? 'Done' : x.minutes && `${x.minutes} min`}</small></Link>
                : <p>{x.title}</p>}
            </li>
          ))}
        </ol>
        {m.open && <p className="ov-test"><img src={test} alt="" /><span><b>Module test</b><small>Coming soon</small></span></p>}
      </details>
    </li>
  )
}
