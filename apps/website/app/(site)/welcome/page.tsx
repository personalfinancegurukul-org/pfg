import type { Metadata } from 'next'
import { Link } from '@/components/Link'
import { CheckButton } from '@/components/MoneyCheck'
import { Curve, Footer, Nav, Play } from '@/components/Site'
import { GAINS } from '@/lib/gains'
import { GUIDES } from '@/lib/guides'
import road from '@/lib/road.json'
import { WELCOME } from '@/lib/share'

export const metadata: Metadata = {
  title: 'Start here: your welcome guide',
  description: 'New to Personal Finance Gurukul? See what you get, what each of the 48 modules will teach you, how the journey looks and what to do first.',
}

const YOUTUBE = 'https://www.youtube.com/@PersonalFinanceGurukul'
// [icon, name, what it gives, link]
const NOW = [
  ['welcome-lessons', 'The first lesson', 'A real problem, a small game and a choice. A few minutes. You need a free account.', '/learn/sign-up'],
  ['money-checklist', 'My Finance Check', 'See what to fix first, in about 5 minutes. Your answers stay in your browser.', '/finance-check'],
  ['find-government-schemes', 'Money guides', `${Object.values(GUIDES).filter((g) => g.group !== 'start').length} short answers to everyday questions, from UPI to tax.`, '/guides'],
  ['welcome-videos', 'Videos', 'Short stories with five friends, on our YouTube channel.', YOUTUBE],
]
const SOON = [
  ['welcome-lessons', 'More lessons', 'We add them place by place, starting at Home.'],
  ['mutual-funds', 'Practice with pretend money', 'Try a budget or an investment, and see what happens. Nothing real is lost.'],
  ['welcome-progress', 'Module tests', 'A short test after each module, so you know what has stuck.'],
]
const WAY = [
  ['meera', 'Learn', 'Start with a story about a real worry. The proper words come later.'],
  ['farida', 'Experiment', 'Try the idea with pretend money, and make your mistakes there.'],
  ['thomas', 'Grow', 'Use it on your own money, one small step at a time.'],
]
const STEPS: [string, string, string, string][] = [
  ['Today, 5 minutes', 'Do My Finance Check. It shows the one thing to fix first.', '/finance-check', 'Check my finances'],
  ['This week', 'Read one money guide about that thing, and try one idea from it.', '/guides', 'Find a guide'],
  ['Every week', 'Watch one short video, or read one more guide. One is enough.', YOUTUBE, 'Open our channel'],
  ['When you’re ready', 'Sign up free and start at Home, the first place on the road.', '/learn/sign-up', 'Sign up free'],
]
const ASK = [
  ['Do I need to know anything first?', 'No. We start from “where does my salary go?” and explain each new word when it comes.'],
  ['Will you tell me what to buy?', 'No. We explain how things work and what to check. You decide. For advice made for you, speak to a SEBI-registered adviser.'],
  ['Do I have to go in order?', 'No. The road goes from easy to hard, but you can go straight to the place you need.'],
  ['Can you see my numbers?', 'No. What you type in My Finance Check stays in your browser. We never see it.'],
]

function Tiles({ items }: { items: string[][] }) {
  return (
    <ul className="gl">
      {items.map(([icon, name, line, link]) => (
        <li key={name}>
          <img src={`/art/guide/${icon}.svg`} alt="" loading="lazy" width={120} height={90} />
          <h3>{link ? <Link href={link}>{name}</Link> : name}</h3>
          <p>{line}</p>
        </li>
      ))}
    </ul>
  )
}

export default function Welcome() {
  return (
    <>
      <header className="nv top">
        <div className="w">
          <Nav />
          <div className="hg hs">
            <div>
              <h1>New here? <em>Start with this.</em></h1>
              <p className="lead">Personal Finance Gurukul teaches adults in India how money works, in simple words. This page shows what you get and what to do first.</p>
              <div className="cta"><a className="btn" href="#first">Show me what to do first</a><a href="#journey" style={{ color: 'var(--mint)' }}>What will I learn?</a></div>
            </div>
            <div>
            <a className="vp wv" href={WELCOME} target="_blank" rel="noreferrer" aria-label="Play on YouTube: the welcome video, 5 min">
              <img src="/art/welcome.jpg" alt="" width={1000} height={562} />
              <span><Play />Watch the welcome video<small>5 min</small></span>
            </a>
            <p className="wr">New: <Link href="/guides/welcome-to-personal-finance-gurukul">Play the story</Link></p>
            </div>
          </div>
        </div>
        <Curve fill="#fff" />
      </header>
      <main>
        <section className="w wp" id="get">
          <h2>What you get</h2>
          <p className="lead">We teach. We don’t sell, and we don’t give tips on what to buy.</p>
          <h3 className="glh">Ready today, free</h3>
          <Tiles items={NOW} />
          <h3 className="glh">Coming soon</h3>
          <Tiles items={SOON} />
        </section>
        <Curve fill="var(--navy)" />
        <section className="nv aim">
          <div className="w">
            <h2>How you’ll learn. <em>Three small steps.</em></h2>
            <ul className="trio">{WAY.map(([who, t, d]) => (
              <li key={who}><img src={`/art/face-${who}.svg`} alt="" loading="lazy" width={132} height={132} /><h3>{t}</h3><p>{d}</p></li>
            ))}</ul>
          </div>
        </section>
        <div style={{ background: 'var(--navy)' }}><Curve fill="var(--cream)" /></div>
        <section className="jr wp" id="journey">
          <div className="w fg">
            <div>
              <h2>Your journey: one road, six places.</h2>
              <p className="lead">Each place has eight modules. Tap a place to see what you’ll be able to do after each one.</p>
              <p className="facts"><span className="chip">The first lesson is open</span></p>
              <img className="wt" src="/art/train.svg" alt="" loading="lazy" />
            </div>
            <ol className="mc">{road.map((place, i) => (
              <li key={place.name}>
                <details>
                  <summary><span className="sr" aria-hidden="true">{i + 1}</span><span>{place.name}: {place.outcome.toLowerCase()}<small>{place.modules.length} modules on {place.title.toLowerCase()}</small></span></summary>
                  <ol className="nx wm8">{place.modules.map((m, j) => <li key={m.title}>{m.title}<small>{GAINS[i][j]}</small></li>)}</ol>
                  <Link className="wa" href={`/road#place-${i + 1}`}>See every topic in {place.name}</Link>
                </details>
              </li>
            ))}</ol>
          </div>
        </section>
        <div style={{ background: 'var(--cream)' }}><Curve fill="#fff" /></div>
        <section className="w wp" id="first">
          <h2>How to use it. <em>One small step a week.</em></h2>
          <ol className="ws">{STEPS.map(([when, what, link, name], i) => (
            <li key={when}><span className="sr" aria-hidden="true">{i + 1}</span><div><h3>{when}</h3><p>{what}</p><Link href={link}>{name}</Link></div></li>
          ))}</ol>
        </section>
        <section className="w wp">
          <h2>Good to know</h2>
          {ASK.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
        </section>
      </main>
      <Curve fill="var(--navy)" />
      <section className="nv end">
        <div className="w">
          <h2>Ready? Take the first step.</h2>
          <p className="lead">It takes about 5 minutes. Good guesses are fine.</p>
          <Link className="btn" href="/finance-check">Check my finances</Link>
          <p style={{ marginTop: 16 }}><CheckButton link>Or find my money style</CheckButton></p>
        </div>
        <img className="scene" src="/art/evening.svg" alt="" loading="lazy" />
        <div style={{ background: 'var(--tdk)' }}><Curve fill="var(--navy)" /></div>
      </section>
      <Footer />
    </>
  )
}
