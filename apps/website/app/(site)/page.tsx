import { Link } from '@/components/Link'
import { Art } from '@/components/Art'
import { ContactButton } from '@/components/Contact'
import { LeakyBucket } from '@/components/LeakyBucket'
import { CheckButton } from '@/components/MoneyCheck'
import { Curve, Footer, Join, Nav } from '@/components/Site'
import { TryIt } from '@/components/TryIt'
import { SITE } from '@/lib/share'
import road from '@/lib/road.json'

const FRIENDS = [
  ['Arnav', 'Delhi', 'My salary never lasts.'],
  ['Meera', 'Tamil Nadu', 'Prices keep rising.'],
  ['Farida', 'Hyderabad', 'Should I take this loan?'],
  ['Gurpreet', 'Punjab', 'My pay changes every month.'],
  ['Thomas', 'Mumbai', 'Will my savings last?'],
]
const PROMISES = [['free', 'Free lessons, tools and quizzes'], ['private', 'No bank details, ever'], ['choose', 'No tips on what to buy'], ['words', 'Every new word explained']]
const PARTS = [
  ['The leaking pipe', 'Card dues you didn’t clear', 'Arnav, a Free Spirit, paid only the minimum. The drip never stopped.'],
  ['The heavy sacks', 'Your loans and EMIs', 'Farida, a Bold Builder, has slow months at her shop. Her EMI doesn’t.'],
  ['The umbrella', 'Health and life insurance', 'Meera, a Steady Keeper, had a policy. She’d never read what it covers.'],
  ['The water tank', 'Money for sudden trouble', 'Gurpreet, a mix of styles, fills his in good months, for the slow ones.'],
  ['The garden and kites', 'Investments and goals', 'Thomas, a Long Planner, said “one day” for years. Then he set a date.'],
]
// the six places on the road, in a few words
const PLACES = ['Budget, savings, loans', 'Prices and interest', 'Shares, funds, gold', 'Insurance and scams', 'Children, tax, retirement', 'The whole picture']
// each friend with their part of the house, cut out of the wide drawing for phones
const CROPS = ['0 -290 260 320', '320 -262 250 300', '570 -404 350 444', '870 -268 290 310', '1180 -404 260 444']
// the friend who asks, the question and the answer
const FAQ = [
  ['meera', 'Who sees my numbers?', 'Only you. The sums happen in your browser. Nothing is sent to us, and your answers go when you close or reload the page.'],
  ['arnav', 'I’m starting from zero. Is that okay?', 'Yes. Step one begins with where your money goes each month.'],
  ['thomas', 'Is it really free?', 'Yes. Every lesson, practice tool and quiz is free. We don’t ask for card details.'],
  ['farida', 'Are the lessons open?', 'The first one is. Sign up free and start at Home. We add more as we finish them.'],
  ['gurpreet', 'Do I need to use real money?', 'No. The practice uses pretend money, and My Finance Check only asks for good guesses.'],
  ['thomas', 'Who is it for?', 'Adults aged 18 and over in India, whatever you earn.'],
  ['arnav', 'What is My Finance Check?', 'Seven short parts about your home and money. You see what to fix first, why it matters and what to learn next. About 5 minutes.'],
  ['meera', 'What is the Money Style Quiz?', 'Six quick questions. You see your money style today and what to learn first. Styles are habits, so they can change. This one doesn’t ask what you earn.'],
]

// tells search engines who runs the site
const ABOUT = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization', '@id': `${SITE}/#us`, name: 'Personal Finance Gurukul', alternateName: 'PersonalFinanceGurukul', url: SITE, logo: `${SITE}/art/logo.svg`,
      sameAs: ['https://www.youtube.com/@PersonalFinanceGurukul', 'https://www.instagram.com/personalfinancegurukul/'],
    },
    { '@type': 'WebSite', name: 'Personal Finance Gurukul', url: SITE, inLanguage: 'en-IN', publisher: { '@id': `${SITE}/#us` } },
  ],
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ABOUT) }} />
      <header className="nv lb-hero" id="top">
        <div className="w">
          <Nav />
          <LeakyBucket />
        </div>
        <Art name="hero" />
        <Curve fill="var(--cream)" />
      </header>
      <main>
        <section className="six" id="road">
          <h2>Then learn to fix it, one place at a time.</h2>
          <p className="lead">Six places cover your whole money life. The first lesson is open, and more are on the way.</p>
          <Art name="map" />
          <ol>
            {road.map((p, i) => (
              <li key={p.name}>
                <Link href="/road">
                  <span className="pic">{i === 1 ? <Art name="place-1" /> : <img src={`/art/place-${i}.svg`} alt="" />}</span>
                  <b>{i + 1}. {p.name.replace('The Market', 'Market')}</b>
                  <i>{PLACES[i]}</i>
                </Link>
              </li>
            ))}
          </ol>
          <div className="w">
            <div className="cta"><Link className="btn" href="/road">See the whole road</Link></div>
            <Join />
          </div>
        </section>
        <div>{/* on phones the button bar (.go) stays on screen inside this box, so it never covers the first screen or the road */}
        <div style={{ background: 'var(--cream)' }}><Curve fill="var(--navy)" /></div>

        <section className="nv tr5" id="five">
          <div className="w">
            <h2>Five friends. <em>One train.</em></h2>
            <p className="lead">They share food, stories and money worries, and help each other out. You’ll learn along with them. <Link href="/our-story" style={{ color: 'var(--mint)', fontWeight: 700 }}>Read our story</Link></p>
          </div>
          <div className="tw" tabIndex={0} role="group" aria-label="The five friends">
            <div>
              <img className="trn" src="/art/train.svg" alt="A train. Arnav, Meera, Farida, Gurpreet and Thomas each look out of a window" loading="lazy" width={1440} height={400} />
              <ol>
                {FRIENDS.map(([name, place, says]) => (
                  <li key={name}><b>{name}</b><i>{place}</i><span>{says}</span></li>
                ))}
              </ol>
            </div>
          </div>
        </section>
        <div style={{ background: 'var(--navy)' }}><Curve fill="var(--wash)" /></div>

        <section className="tc" id="house">
          <div className="w">
            <h2>Think of your money as a house.</h2>
            <p className="lead">You only notice a weak spot when it rains. Five friends each found theirs. The check helps you find yours: what to fix first, why it matters and one step to take today.</p>
          </div>
          <div className="tw hz" tabIndex={0} role="group" aria-label="The five parts of a money house">
            <div>
              <Art name="house" />
              <ol>
                {PARTS.map(([part, means, story], i) => (
                  <li key={part}><svg className="ph" viewBox={CROPS[i]} aria-hidden="true"><use href="#house-scene" /></svg><b>{part}</b><i>{means}</i><span>{story}</span></li>
                ))}
              </ol>
            </div>
          </div>
          <div className="w">
            <div className="cta dk" style={{ justifyContent: 'center' }}>
              <Link className="btn" href="/finance-check">Check my finances</Link>
            </div>
            <p className="like">Which friend are you most like? <CheckButton link>Find my money style</CheckButton></p>
          </div>
          <div style={{ paddingTop: 40 }}><Curve fill="#fff" /></div>
        </section>

        <section className="pad" id="how" style={{ paddingTop: 20 }}>
          <div className="w">
            <h2>Learn. Experiment. Grow.</h2>
            <p className="lead ty-lead">This is how a lesson works. Try a small piece of the first one.</p>
            <TryIt />
          </div>
        </section>
        <Curve fill="var(--wash)" />

        <section className="tc">
          <div className="w tg say">
            <div>
              <h2>We teach.<br />We don’t sell.</h2>
              <ul>
                {PROMISES.map(([icon, p]) => <li key={p}><img src={`/art/promise-${icon}.svg`} alt="" loading="lazy" width={52} height={52} />{p}</li>)}
              </ul>
            </div>
            <div className="talk">
              <p><b>Arnav</b>Just tell me what to buy!</p>
              <p><b>Thomas</b>First learn how it works. Then you decide.</p>
              <img src="/art/bench.svg" alt="Arnav and Thomas talking by a park bench" loading="lazy" width={620} height={345} />
            </div>
          </div>
          <Curve fill="var(--cream)" />
        </section>

        <section className="qa">
          <div className="w">
            <div className="qa-who">
              <h2>Good questions.</h2>
              <p>No question is too small.</p>
              <img src="/art/full-farida.svg" alt="Farida smiling, with a pencil and a notebook" loading="lazy" width={220} height={355} />
            </div>
            <div>
              {FAQ.map(([who, q, a], i) => (
                <details key={q} name="questions" open={i === 0}><summary><img src={`/art/face-${who}.svg`} alt="" loading="lazy" width={48} height={48} /><span>{q}</span></summary><p>{a}</p></details>
              ))}
              <p className="qa-more">Didn’t find yours? <ContactButton about="question" className="lk">Write to us</ContactButton></p>
            </div>
          </div>
        </section>
        <div className="go"><Link className="btn" href="/finance-check">Check my finances</Link></div>
        </div>
      </main>
      <div style={{ background: 'var(--cream)' }}><Curve fill="var(--navy)" /></div>
      <section className="nv end">
        <div className="w">
          <h2>Find your weak spot before the rain does.</h2>
          <p className="lead">Seven short parts. One clear place to start.</p>
          <Link className="btn" href="/finance-check">Check my finances</Link>
        </div>
        <img className="scene" src="/art/evening.svg" alt="" loading="lazy" />
        <div style={{ background: 'var(--tdk)' }}><Curve fill="var(--navy)" /></div>
      </section>
      <Footer />
    </>
  )
}
