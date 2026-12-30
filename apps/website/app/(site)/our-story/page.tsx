import type { Metadata } from 'next'
import Link from 'next/link'
import { Art } from '@/components/Art'
import { Friends } from '@/components/Friends'
import { CheckButton } from '@/components/MoneyCheck'
import { Curve, Footer, Nav } from '@/components/Site'
import { WorryStory } from '@/components/WorryStory'

export const metadata: Metadata = {
  title: 'Our story',
  description: 'Why Personal Finance Gurukul exists, who the five friends are and how they make money easy to understand.',
}

const CHAT = [
  ['Arnav', 'It’s only the 20th, and my salary is gone. Again!'],
  ['Gurpreet', 'Again? My friend, that happens to all of us!'],
  ['Thomas', 'At school we learned maths, science and history. But how to manage a salary? Not one class.'],
  ['Farida', 'And the big words! NAV, CAGR, XIRR. I got lost.'],
  ['Meera', 'And too often, the person explaining it is also selling it.'],
]
const AIM = [
  ['meera', 'Understand it', 'Meera turns big words into kitchen numbers.'],
  ['farida', 'Try it safely', 'Farida tests an idea with pretend money first.'],
  ['thomas', 'Decide for yourself', 'Thomas won’t tell you what to do. He helps you think.'],
]
const FOCUS = ['Everyday problems before big theory', 'Beginners first, whatever you earn', 'Indian examples, in rupees', 'Practice, not just watching', 'Staying safe from scams']
export default function OurStory() {
  return (
    <>
      <header className="nv hero">
        <div className="w">
          <Nav />
          <div className="crumb">
            <h1>We learned maths. <em>Nobody taught us money.</em></h1>
            <p className="lead">So five friends are learning it together, and you’re invited. Personal Finance Gurukul is a <a href="https://www.youtube.com/@PersonalFinanceGurukul" target="_blank" rel="noreferrer" style={{ color: 'var(--mint)' }}>YouTube channel</a> and a website for adults in India.</p>
          </div>
        </div>
        <Art name="hero" />
        <Curve fill="#fff" />
      </header>
      <main>
        <section className="pad">
          <div className="w fg">
            <div>
              <h2>It began with a missing salary.</h2>
              <p className="lead">Five friends talk every day in one group chat. One evening, Arnav sent this.</p>
              <p className="lead">Maybe you’ve had the same chat. It isn’t because you’re bad with money. Most of us were simply never shown.</p>
            </div>
            <ul className="chat" aria-label="The friends’ group chat">
              {CHAT.map(([name, text]) => (
                <li key={name}>
                  <img src={`/art/face-${name.toLowerCase()}.svg`} alt="" loading="lazy" width={56} height={56} />
                  <p><b>{name}</b>{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <Curve fill="var(--navy)" />

        <section className="nv aim">
          <div className="w">
            <h2>Don’t just learn about money. <em>Learn to handle it.</em></h2>
            <p className="lead">That’s our aim, and the friends help you get there.</p>
            <ul className="trio">
              {AIM.map(([who, t, d]) => (
                <li key={who}>
                  <img src={`/art/face-${who}.svg`} alt="" loading="lazy" width={132} height={132} />
                  <h3>{t}</h3>
                  <p>{d}</p>
                </li>
              ))}
            </ul>
            <div className="why">
              <img src="/art/place-0.svg" alt="" loading="lazy" width={490} height={325} />
              <div>
                <h3>Why “Gurukul”?</h3>
                <p className="lead">Long ago, a gurukul was a teacher’s home where students lived and learned from daily life. We learn about money the same way: from salaries, shops and families.</p>
              </div>
            </div>
          </div>
        </section>
        <div style={{ background: 'var(--navy)' }}><Curve fill="var(--cream)" /></div>

        <section className="jr">
          <div className="w">
            <h2>Meet the friends you’ll learn with.</h2>
            <p className="lead">They don’t lecture. Each one has a worry, makes mistakes and works it out in front of you. Tap a friend.</p>
            <Friends />
            <p className="note">The five are characters we made up. Their worries are everyday ones.</p>
          </div>
        </section>
        <div style={{ background: 'var(--cream)', paddingTop: 20 }}><Curve fill="#fff" /></div>

        <section className="pad" style={{ paddingTop: 20 }}>
          <div className="w">
            <h2>Watch one worry get solved.</h2>
            <p className="lead">Every lesson will follow these five steps. Play through them with the friends.</p>
            <WorryStory />
          </div>
        </section>
        <Curve fill="var(--wash)" />

        <section className="tc">
          <div className="w tg">
            <div>
              <h2>Where we focus.</h2>
              <ul>
                {FOCUS.map((p) => (
                  <li key={p}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                    {p}
                  </li>
                ))}
              </ul>
              <p className="lead" style={{ marginBottom: 40 }}>What you won’t find: tips on what to buy, promises of returns, or anyone making you feel small for asking.</p>
            </div>
            <img src="/art/bench.svg" alt="Thomas and Arnav talking by a park bench" loading="lazy" width={620} height={345} />
          </div>
        </section>

      </main>
      <div style={{ background: 'var(--wash)' }}><Curve fill="var(--navy)" /></div>
      <section className="nv end">
        <div className="w">
          <h2>How will we know it worked?</h2>
          <p className="lead">Not by counting views. It works when you can explain an idea in your own words and use it on your own money.</p>
          <p className="lead">Lessons open soon. You can do these today:</p>
          <div className="cta" style={{ justifyContent: 'center', marginTop: 0 }}>
            <CheckButton>Take the Money Style Quiz</CheckButton>
            <Link href="/finance-check" style={{ color: 'var(--mint)' }}>Check my finances</Link>
            <Link href="/road" style={{ color: 'var(--mint)' }}>See what you’ll learn</Link>
          </div>
        </div>
        <img className="scene" src="/art/evening.svg" alt="" loading="lazy" />
        <div style={{ background: 'var(--tdk)' }}><Curve fill="var(--navy)" /></div>
      </section>
      <Footer />
    </>
  )
}
