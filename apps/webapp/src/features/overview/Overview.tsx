import type { OverviewLevel, OverviewModule } from '@pfg/contracts'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'
import { type CSSProperties, useState } from 'react'
import { overview } from './api'
import home from './art/road-1.svg'
import market from './art/road-2.svg?raw'
import bank from './art/road-3.svg?raw'
import shelter from './art/road-4.svg'
import family from './art/road-5.svg'
import hilltop from './art/road-6.svg'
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

  const { next, levels } = data
  const here = levels.find((l) => l.modules.some((m) => m.lessons.some((x) => x.id === next?.lessonId)))
  return (
    <main className="ov">
      <div className="ov-top">
        <div>
          <p className="ov-hi">Hi {name.trim().split(/\s+/)[0]}</p>
          <h1>Welcome to <em>your road</em></h1>
          {next ? (
            <>
              <p>Start here: <b>{next.title}</b>{next.minutes && <> ({next.minutes}&nbsp;min)</>}</p>
              <Link className="ov-go" to="/lesson/$slug" params={{ slug: next.lessonId }}>Start</Link>
            </>
          ) : <p>The first lessons are coming soon.</p>}
        </div>
        <div className="ov-scene" aria-hidden="true" dangerouslySetInnerHTML={{ __html: scene }} />
        <Curve fill="var(--tdk)" />
      </div>
      <RoadBar levels={levels} here={here?.id} />
      {levels.map((l, i) => <Place key={l.id} level={l} at={i} last={i === levels.length - 1} here={l === here} next={next?.lessonId} />)}
      <div className="ov-end">
        <h2>One small step at a time</h2>
        <p>You don’t need to finish the whole road. {next ? <>Start with <b>{next.title}</b></> : 'The first lessons are coming soon.'}</p>
        {next && <Link className="ov-go" to="/lesson/$slug" params={{ slug: next.lessonId }}>Start</Link>}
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

type PlaceProps = { level: OverviewLevel; at: number; last: boolean; here: boolean; next?: string }
function Place({ level: l, at, last, here, next }: PlaceProps) {
  const [open, setOpen] = useState(here) // phones only: wider screens always show the modules
  const { ground, night, picture, drawing } = PLACES[l.id] ?? { ground: '#fff' }
  const road = bend(at, last)
  return (
    <section id={l.id} className={`ov-place${at % 2 ? ' flip' : ''}${night ? ' night' : ''}`} style={{ '--ground': ground } as CSSProperties}>
      <Curve fill={ground} />
      <div className="ov-ground">
        <svg className="ov-line" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d={road} /><path d={road} /></svg>
        <div className="ov-text">
          <h2>{l.name}</h2>
          <p className="ov-level">Level {l.number}: {l.title}</p>
          <p className="ov-intro">{l.intro}</p>
          <p className="ov-facts">{here && <span>You’re here</span>}<b>{l.modules.length} modules, {l.modules.reduce((n, m) => n + m.lessons.length, 0)} lessons</b></p>
          <button className="ov-show" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Hide' : 'See'} the {l.modules.length} modules</button>
          <ol className={open ? 'ov-modules on' : 'ov-modules'}>{l.modules.map((m, i) => <Module key={m.id} module={m} number={i + 1} next={next} />)}</ol>
        </div>
        <span className={here ? 'ov-mark here' : 'ov-mark'} aria-hidden="true"><b>{l.number}</b></span>
        <div className="ov-picture" aria-hidden="true">
          {drawing ? <div dangerouslySetInnerHTML={{ __html: drawing }} /> : picture && <img src={picture} alt="" loading="lazy" width={560} height={356} />}
        </div>
      </div>
    </section>
  )
}

function Module({ module: m, number, next }: { module: OverviewModule; number: number; next?: string }) {
  const title = <><i aria-hidden="true">{number}</i><span>{m.title}<small>{m.lessons.length} lessons{!m.open && <em>Coming soon</em>}</small></span></>
  if (!m.open) return <li className="soon"><div className="ov-module">{title}</div></li>
  return (
    <li>
      <details open={m.lessons.some((x) => x.id === next)}>
        <summary className="ov-module">{title}</summary>
        <ol className="ov-lessons">
          {m.lessons.map((x) => (
            <li key={x.id} className={x.id === next ? 'next' : undefined}>
              <Link to="/lesson/$slug" params={{ slug: x.id }}><b>{x.title}</b><small>{x.id === next ? 'Start here' : x.minutes && `${x.minutes} min`}</small></Link>
            </li>
          ))}
        </ol>
      </details>
    </li>
  )
}
