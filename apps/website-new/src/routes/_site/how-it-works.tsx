import { createFileRoute } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { Link } from '@/components/Link'
import { Curve, Footer, Nav } from '@/components/Site'
import { useMember } from '@/lib/member'
import { page } from '@/lib/page'

export const Route = createFileRoute('/_site/how-it-works')({
  head: () => page('How it works', 'See the whole journey before you join: pick a place, learn one idea, answer a few questions and watch your progress grow.'),
  component: HowItWorks,
})

/** A picture of the real app on a phone, in public/how. When one of those pages changes, take its picture again. */
const screen = (name: string, alt: string) => <img className="shot" src={`/how/${name}.webp`} alt={alt} loading="lazy" width={780} height={1140} />

type Stop = { title: string; text: string; more?: ReactNode; soon?: boolean; picture: ReactNode }
const STOPS: Stop[] = [
  {
    title: 'Pick a place',
    text: 'Your road has six places, from Home to The Hilltop. Start at Home, or look around first.',
    more: <Link href="/road">See the whole road</Link>,
    picture: screen('road', 'Riya’s road, with a Start button and Arnav waving outside a house'),
  },
  {
    title: 'Open a module',
    text: 'Each module takes one real-life money problem. The first one has five short lessons.',
    picture: screen('module', 'The module “Understand your financial situation” with its five lessons'),
  },
  {
    title: 'Learn one idea',
    text: 'A lesson takes about 8 to 10 minutes: a real money problem, a small game, your choice and the main points. The videos are coming soon.',
    picture: screen('lesson', 'A game in the lesson “Are you financially healthy?”: Rohan’s bills to pay, with Thomas helping'),
  },
  {
    title: 'Answer a few questions',
    text: 'You see the right answer and the reason each time. You can try again as often as you like.',
    picture: screen('quiz', 'A question with the right answer marked and the reason below it'),
  },
  {
    title: 'Try it with numbers',
    text: 'Move the sliders and see what changes. Some lessons have this now, and more are coming. Your amounts are never saved.',
    picture: screen('play', 'Sliders for what Rohan owns and owes, with his net worth above them'),
  },
  {
    title: 'See how far you’ve come',
    text: 'Each lesson you finish gets a tick. Log in on any phone or computer and carry on.',
    picture: screen('progress', 'Two of the five lessons are ticked, and the next one says Continue'),
  },
  {
    title: 'Take the module test',
    text: 'A few questions on the whole module. 70% is a pass, and you can take it again.',
    soon: true,
    picture: <img src="/art/grow.svg" alt="" loading="lazy" width={470} height={400} />,
  },
]

/** The learner's journey, stop by stop, from docs/design/v9/15-flow-map.html. It shows only what is built, and says so when it isn't. */
function HowItWorks() {
  const member = useMember()
  const join = member ? <Link className="btn" href="/learn/">Continue learning</Link> : <Link className="btn" href="/learn/sign-up">Create a free account</Link>
  return (
    <>
      <header className="nv top how-top">
        <div className="w">
          <Nav />
          <div className="crumb">
            <h1>One journey, <em>start to finish.</em></h1>
            <p className="lead">Follow Riya, a new learner, and see what you’ll do before you join.</p>
          </div>
        </div>
        <img className="scene" src="/art/evening.svg" alt="" />
        <Curve fill="var(--cream)" />
      </header>
      <main className="jr how">
        <div className="w">
          <h2>Seven stops. One idea at a time.</h2>
          <p className="lead">Six are open today. One is coming soon.</p>
          <ol>
            {STOPS.map((s, i) => (
              <li key={s.title} className={s.soon ? 'later' : undefined}>
                <span className="no" aria-hidden="true">{i + 1}</span>
                <div className="tx">
                  {s.soon && <span className="chip">Coming soon</span>}
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  {s.more}
                </div>
                <div className="pc">{s.picture}</div>
              </li>
            ))}
          </ol>
          <p className="note">Riya is a made-up learner. The pictures are from the real app.</p>
        </div>
      </main>
      <div style={{ background: 'var(--cream)' }}><Curve fill="var(--navy)" /></div>
      <section className="nv end">
        <div className="w">
          <h2>Ready for your first stop?</h2>
          <p className="lead">It’s free, and we never ask for your bank details.</p>
          <div className="cta" style={{ justifyContent: 'center', marginTop: 0 }}>
            {join}
            <Link href="/road" style={{ color: 'var(--mint)' }}>See what you’ll learn</Link>
          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}
