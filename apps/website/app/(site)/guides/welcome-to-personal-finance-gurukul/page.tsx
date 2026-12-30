import { Link } from '@/components/Link'
import type { CSSProperties } from 'react'
import { Art } from '@/components/Art'
import { ForSearch, guideMeta } from '@/components/Guide'
import { GuideFrame } from '@/components/GuideFrame'
import { Play } from '@/components/Site'
import { DoubleIt, PayDay, Ride, type Stop } from '@/components/WelcomeStory'
import road from '@/lib/road.json'
import { WELCOME } from '@/lib/share'

const SLUG = 'welcome-to-personal-finance-gurukul'
export const metadata = guideMeta(SLUG)

// The welcome video as a story to play. Its spoken words: docs/Lessons/00 Welcome/v0/PFG_Channel_Intro_Jhamman_16x9_1080p_script.md
// Where the video promises something that isn't ready, this says so
const TAUGHT = ['Maths', 'Science', 'Job skills']
const NOT = ['Manage a salary', 'Handle a loan', 'Build an emergency fund', 'Invest responsibly']
// what the friends say comes from docs/Lessons/00 Welcome/v3/PFG_What_We_Offer_script.md
const SAYS: [string | undefined, string][] = [
  ['Arnav', 'I discover where my money goes.'],
  ['Meera', 'I learn how money grows and shrinks.'],
  ['Farida', 'I compare my options before investing.'],
  ['Gurpreet', 'I prepare for life’s unexpected moments.'],
  ['Thomas', 'I plan for my family’s future.'],
  [undefined, 'Where knowledge helps you make your own choices.'],
]
const NEVER = ['Overnight wealth', 'Guaranteed returns', 'Random stock tips']
const GET = [
  ['money-checklist', 'My Finance Check', 'See what to fix first, in about 5 minutes. Free, and your answers stay in your browser.', '/finance-check'],
  ['find-government-schemes', 'Money guides', 'Short answers to everyday questions, with something to try in most of them.', '/guides'],
  ['welcome-videos', 'Short videos', 'The plan: a lesson every third day, and a recap every Friday.', 'https://www.youtube.com/@PersonalFinanceGurukul?sub_confirmation=1'],
]
const step = (i: number) => ({ '--i': i }) as CSSProperties

export default function Page() {
  const stops: Stop[] = road.map((p, i) => ({
    name: p.name, what: p.outcome, who: SAYS[i][0], says: SAYS[i][1],
    picture: i === 1 ? <Art name="road-2" /> : i === 2 ? <Art name="road-3" /> : <img src={`/art/road-${i + 1}.svg`} alt="" width={560} height={356} />,
  }))
  return (
    <>
      <ForSearch slug={SLUG} />
      <GuideFrame here={SLUG} recommended={['50-30-20-rule', 'emergency-fund', 'compound-interest', 'track-your-spending', 'health-insurance']}>
        <div className="v-all">
          <section className="nv v-card v-hook">
            <Link className="gx" href="/guides"><span aria-hidden="true">✕</span> Close, see all guides</Link>
            <DoubleIt />
          </section>

          <section className="nv v-card v-hello">
            <div className="v-two">
              <div>
                <h2>We make money <em>make sense.</em></h2>
                <p className="v-way"><span>Learn</span><span>Experiment</span><span>Grow</span></p>
                <p className="lead">You’ve watched fifty finance videos. A week later you’ve forgotten them, and nothing has changed. So here, you don’t only watch. You try.</p>
              </div>
              <a className="vp" href={WELCOME} target="_blank" rel="noreferrer" aria-label="Play on YouTube: the welcome video, 5 min">
                <img src="/art/welcome.jpg" alt="" width={1000} height={562} />
                <span><Play />Watch the video<small>5 min</small></span>
              </a>
            </div>
            <Art name="hero" />
          </section>

          <section className="v-card v-school">
            <h2 className="v-in">School taught us this.</h2>
            <ul className="v-yes">{TAUGHT.map((t, i) => <li key={t} className="v-in" style={step(i)}>{t}</li>)}</ul>
            <h2 className="v-in"><em>Nobody taught us this.</em></h2>
            <ul className="v-no">{NOT.map((t, i) => <li key={t} className="v-in" style={step(i)}>{t}</li>)}</ul>
            <p className="lead v-in">It isn’t your fault. Money is taught with hard words, and too often by someone selling a product.</p>
          </section>

          <section className="v-card v-cream">
            <h2>It’s Rahul’s payday.</h2>
            <p className="lead">He earns ₹60,000 a month and never misses a bill. Pay them for him, and see what’s left.</p>
            <PayDay />
            <small>Rahul is a made-up example.</small>
          </section>

          <section className="v-mid">
            <h2 className="v-in">So we built a road. <em>All aboard!</em></h2>
            <p className="lead v-in">Six places. Simple rules first, complex products later. Keep scrolling to ride with the friends. The first lesson is open.</p>
          </section>
          <Ride stops={stops} />

          <section className="nv v-card" id="get">
            <h2 className="v-in">What you’ll never get from us.</h2>
            <ul className="v-never">{NEVER.map((t, i) => <li key={t} className="v-in" style={step(i)}><s>{t}</s></li>)}</ul>
            <p className="lead v-in">Don’t follow anyone blindly, and that includes us. We show you the reason behind each choice. You decide.</p>
          </section>

          <section className="v-free">
            <h2 className="v-in">What you get, <em>free, today.</em></h2>
            <ul className="gl">{GET.map(([icon, name, line, link], i) => (
              <li key={name} className="v-in" style={step(i)}><img src={`/art/guide/${icon}.svg`} alt="" loading="lazy" width={120} height={90} /><h3><Link href={link}>{name}</Link></h3><p>{line}</p></li>
            ))}</ul>
          </section>

          <section className="nv v-card v-start">
            <h2>You don’t need to be an expert. <em>Just start.</em></h2>
            <p className="lead">Five minutes. One clear first step.</p>
            <div className="cta"><Link className="btn" href="/finance-check">Check my finances</Link><Link href="/welcome">See what each module teaches</Link></div>
          </section>
          <small>For learning only. Not investment advice. Examples use assumed rates and are not a promise of returns.</small>
        </div>
      </GuideFrame>
    </>
  )
}
