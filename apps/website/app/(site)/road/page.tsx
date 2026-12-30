import type { Metadata } from 'next'
import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'
import { Art } from '@/components/Art'
import { CheckButton } from '@/components/MoneyCheck'
import { Modules } from '@/components/Modules'
import { RoadBar } from '@/components/RoadBar'
import { Curve, Footer, Nav, Play } from '@/components/Site'
import { WELCOME } from '@/lib/share'
import road from '@/lib/road.json'

export const metadata: Metadata = {
  title: 'What you’ll learn',
  description: 'The plan for our free money lessons, opening soon: six places, 48 modules and 397 short topics, from your first budget to big decisions.',
}

const GROUND = ['#E7FAF1', '#FFF3D6', '#BFEEDD', '#122945', '#E6EDF2', '#0B1B32']
const NIGHT = [3, 5]
const topics = (p: (typeof road)[number]) => p.modules.reduce((n, m) => n + m.topics.length, 0)
const STOPS = [
  { id: 'welcome', name: 'Welcome', note: '5 min video' },
  ...road.map((p, i) => ({ id: `place-${i + 1}`, name: p.name, note: `${topics(p)} topics` })),
]
const SIDE = ['Increase your earning ability', 'Students aged 18 and over', 'Couples and families', 'Self-employed people', 'Senior citizens']

// the road swings the other way in every second section, and ends at the last one
function path(i: number) {
  const a = i % 2 ? 71 : 29, b = 100 - a
  return i < 5
    ? `M50 0V12C50 20 ${a} 18 ${a} 26C${a} 34 50 32 50 40V48C50 58 ${b} 56 ${b} 67C${b} 78 50 76 50 86V100`
    : `M50 0V10C50 17 ${a} 15 ${a} 23C${a} 32 50 30 50 42`
}

type BandProps = { id: string; className?: string; ground: string; d: string; mark: ReactNode; picture: ReactNode; children: ReactNode }
function Band({ id, className = '', ground, d, mark, picture, children }: BandProps) {
  return (
    <section className={`bd ${className}`} id={id} style={{ '--b': ground } as CSSProperties}>
      <Curve fill={ground} />
      <div className="bi">
        <svg className="rln" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d={d} /><path d={d} /></svg>
        <div className="w">
          <div className="tx">{children}</div>
          <span className="rmark" aria-hidden="true">{mark}</span>
          <div className="pc">{picture}</div>
        </div>
      </div>
    </section>
  )
}

export default function Road() {
  return (
    <>
      <header className="nv top rtop">
        <div className="w">
          <Nav />
          <div className="rhg">
            <div>
              <p className="kick">What you’ll learn</p>
              <h1>One road. <em>Six places.</em></h1>
              <p className="lead"><span className="chip">Lessons coming soon</span> This is the plan: 48 modules and 397 short topics, from your first budget to big decisions. You can do these today:</p>
              <div className="cta"><Link className="btn s" href="/finance-check">Check my finances</Link><a href="#welcome">Watch the welcome</a><CheckButton link>Find my money style</CheckButton></div>
            </div>
            <div className="rsc" aria-hidden="true"><Art name="road-scene" /></div>
          </div>
        </div>
        <Curve fill="var(--tdk)" />
      </header>
      <RoadBar stops={STOPS}><b>397</b>topics in all</RoadBar>
      <main>
        <Band id="welcome" ground="#fff" d="M50 0V20C50 40 62 36 62 52S50 74 50 86V100" mark={<Play />} picture={
          <a className="vp" href={WELCOME} target="_blank" rel="noreferrer" aria-label="Play on YouTube: the welcome video, 5 min">
            <img src="/art/welcome.jpg" alt="" width={1000} height={562} />
            <span><Play />Play on YouTube<small>5 min</small></span>
          </a>
        }>
          <h2>Welcome</h2>
          <h3>Before you start</h3>
          <p className="lead">See what we’re trying to do and how this road works.</p>
          <ul className="wl">{['What this place is for', 'How you learn, experiment and grow', 'What you’ll learn along the way'].map((t) => (
            <li key={t}><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>{t}</li>
          ))}</ul>
        </Band>
        {road.map((p, i) => (
          <Band key={p.name} id={`place-${i + 1}`} ground={GROUND[i]} d={path(i)} mark={<b>{i + 1}</b>}
            className={`${i % 2 ? 'rv' : ''} ${NIGHT.includes(i) ? 'night' : ''}`}
            picture={i === 1 ? <Art name="road-2" /> : i === 2 ? <Art name="road-3" /> : <img className="pl" src={`/art/road-${i + 1}.svg`} alt="" loading="lazy" width={560} height={356} />}>
            <h2>{p.name}</h2>
            <h3>Level {i + 1}: {p.title}</h3>
            <p className="lead">{p.intro}</p>
            <p className="facts"><span className="chip">{p.outcome}</span><b>{p.modules.length} modules, {topics(p)} topics</b></p>
            <Modules place={`place-${i + 1}`} count={p.modules.length}>
              <ol className="mc">{p.modules.map((m, j) => (
                <li key={m.title}>
                  <details>
                    <summary><span className="sr" aria-hidden="true">{j + 1}</span><span>{m.title}<small>{m.topics.length} topics</small></span></summary>
                    <ol className="nx">{m.topics.map((t) => <li key={t}>{t}</li>)}</ol>
                  </details>
                </li>
              ))}</ol>
            </Modules>
          </Band>
        ))}
        <section className="nv side">
          <div className="w">
            <h2>Side paths for your life</h2>
            <p className="lead">Extra paths next to the main road, for where you are in life.</p>
            <ul>{SIDE.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </section>
      </main>
      <section className="nv end">
        <div className="w">
          <h2>Not sure where to start?</h2>
          <p className="lead">Six questions. Two minutes. One clear next step.</p>
          <CheckButton>Take the Money Style Quiz</CheckButton>
        </div>
        <img className="scene" src="/art/evening.svg" alt="" loading="lazy" />
        <div style={{ background: 'var(--tdk)' }}><Curve fill="var(--navy)" /></div>
      </section>
      <Footer />
    </>
  )
}
