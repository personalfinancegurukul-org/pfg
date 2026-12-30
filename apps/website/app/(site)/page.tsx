import Link from 'next/link'
import { Art } from '@/components/Art'
import { CheckButton } from '@/components/MoneyCheck'
import { Curve, Footer, Nav } from '@/components/Site'
import { TankDemo } from '@/components/TankDemo'
import { Today } from '@/components/Today'
import { SITE } from '@/lib/share'
import road from '@/lib/road.json'

const FRIENDS = [
  ['Arnav', 'Delhi', 'My salary never lasts.'],
  ['Meera', 'Tamil Nadu', 'Prices keep rising.'],
  ['Farida', 'Hyderabad', 'Should I take this loan?'],
  ['Gurpreet', 'Punjab', 'My pay changes every month.'],
  ['Thomas', 'Mumbai', 'Will my savings last?'],
]
const PROMISES = ['Free, now and when lessons open', 'No bank details, ever', 'No tips on what to buy', 'Every new word explained']
const PARTS = [
  ['The leaking pipe', 'Card dues you didn’t clear', 'Arnav, a Free Spirit, paid only the minimum. The drip never stopped.'],
  ['The heavy sacks', 'Your loans and EMIs', 'Farida, a Bold Builder, has slow months at her shop. Her EMI doesn’t.'],
  ['The umbrella', 'Health and life insurance', 'Meera, a Steady Keeper, had a policy. She’d never read what it covers.'],
  ['The water tank', 'Money for sudden trouble', 'Gurpreet, a mix of styles, fills his in good months, for the slow ones.'],
  ['The garden and kites', 'Investments and goals', 'Thomas, a Long Planner, said “one day” for years. Then he set a date.'],
]
// what each place on the road stands for, and who explains it
const PLACES: [string, string[], string][] = [
  ['Where your money comes in and goes out: budget, savings, bank, loans.', ['Arnav'], 'I write down what I spend. Now my salary lasts the month.'],
  ['Where prices keep rising. See why, and how savings can grow.', ['Meera'], 'I ask why the price went up. Then I plan for next year’s price.'],
  ['Where people put money to grow: shares, funds, FDs and gold.', ['Farida'], 'I compare before I make a move. I ask what I could lose, too.'],
  ['Your cover for a bad day: insurance, and spotting scams.', ['Gurpreet'], 'I get my umbrella before it rains, not after.'],
  ['Your big plans: a home, children, tax and retirement.', ['Thomas'], 'I give every plan a price and a date.'],
  ['The top of the road. You see the whole picture and decide for yourself.', ['Arnav', 'Meera', 'Farida', 'Gurpreet', 'Thomas'], 'We stop, look at everything, then decide.'],
]
// each friend with their part of the house, cut out of the wide drawing for phones
const CROPS = ['0 -290 260 320', '320 -262 250 300', '570 -404 350 444', '870 -268 290 310', '1180 -404 260 444']
const FAQ = [
  ['Who sees my numbers?', 'Only you. The sums happen in your browser. Nothing is sent to us, and your answers go when you close or reload the page.'],
  ['I’m starting from zero. Is that okay?', 'Yes. Step one begins with where your money goes each month.'],
  ['Is it really free?', 'Yes. My Finance Check and the quiz are free, and the lessons will be too. We don’t ask for card details.'],
  ['When do the lessons open?', 'Soon. We’re still making them. Until then, do My Finance Check, find your money style or watch us on YouTube.'],
  ['Do I need to use real money?', 'No. The practice uses pretend money, and My Finance Check only asks for good guesses.'],
  ['Who is it for?', 'Adults aged 18 and over in India, whatever you earn.'],
  ['What is My Finance Check?', 'Seven short parts about your home and money. You see what to fix first, why it matters and what to learn next. About 5 minutes.'],
  ['What is the Money Style Quiz?', 'Six quick questions. You see your money style today and what to learn first. Styles are habits, so they can change. This one doesn’t ask what you earn.'],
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
      <header className="nv hero" id="top">
        <div className="w">
          <Nav />
          <div className="hg hs">
            <div>
              <h1>If your income stopped today, <em>how long would you be okay?</em></h1>
              <p className="lead">Salary, business, rent or pension: check how ready you are, and what to fix first.</p>
              <div className="cta">
                <Link className="btn" href="/finance-check">Check my finances</Link>
                <span style={{ flexBasis: '100%' }}>Free. 5 minutes. No sign-up. Nobody else sees your numbers.</span>
              </div>
            </div>
            <TankDemo />
          </div>
        </div>
        <Art name="hero" />
        <Curve fill="var(--navy)" />
      </header>
      <main>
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
          <div style={{ paddingTop: 40 }}><Curve fill="var(--cream)" /></div>
        </section>

        <section className="jr" id="road">
          <div className="w">
            <h2>One road. Six places.</h2>
            <p className="lead">Each place is one part of your money life. A friend shows you around. Lessons open soon.</p>
          </div>
          <div className="mw" tabIndex={0} role="group" aria-label="The six places on the learning road">
            <div>
              <Art name="map" />
              <ol className="lab">
                {road.map((p, i) => {
                  const [means, who, says] = PLACES[i]
                  return (
                    <li key={p.name}>
                      <div className="ph">{i === 1 ? <Art name="place-1" /> : <img src={`/art/place-${i}.svg`} alt="" loading="lazy" />}</div>
                      <b>{i + 1}. {p.name.replace('The Market', 'Market')}</b>
                      <span>{means}</span>
                      <div className="sq">
                        <div>{who.map((n) => <img key={n} src={`/art/face-${n.toLowerCase()}.svg`} alt="" loading="lazy" width={44} height={44} />)}</div>
                        <p><strong>{who.length > 1 ? 'All five' : who[0]}</strong> {says}</p>
                      </div>
                    </li>
                  )
                })}
              </ol>
            </div>
          </div>
          <div className="w">
            <div className="cta" style={{ justifyContent: 'center' }}>
              <Link className="btn" href="/road">See the whole road</Link>
            </div>
          </div>
        </section>
        <div style={{ background: 'var(--cream)', paddingTop: 20 }}><Curve fill="#fff" /></div>

        <section className="pad" id="how" style={{ paddingTop: 20 }}>
          <div className="w">
            <h2>Learn. Experiment. Grow.</h2>
            <p className="lead">This is how each lesson will work. We’re making them now.</p>
            <ul className="mv">
              <li>
                <img src="/art/learn.svg" alt="" loading="lazy" width={480} height={400} />
                <div>
                  <h3>Learn one idea</h3>
                  <p className="lead">A short video with an everyday example. Five to fifteen minutes.</p>
                </div>
              </li>
              <li>
                <Art name="experiment" />
                <div>
                  <h3>Experiment safely</h3>
                  <p className="lead">Make choices with pretend money and see what happens.</p>
                </div>
              </li>
              <li>
                <img src="/art/grow.svg" alt="" loading="lazy" width={480} height={400} />
                <div>
                  <h3>Grow step by step</h3>
                  <p className="lead">See what you know now, and what to try next.</p>
                </div>
              </li>
            </ul>
            <Today />
          </div>
        </section>
        <Curve fill="var(--wash)" />

        <section className="tc">
          <div className="w tg">
            <div>
              <h2>We teach.<br />We don’t sell.</h2>
              <ul>
                {PROMISES.map((p) => (
                  <li key={p}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <img src="/art/bench.svg" alt="Thomas and Arnav talking by a park bench" loading="lazy" width={620} height={345} />
          </div>
        </section>

        <section className="pad">
          <div className="w fg">
            <h2>Good questions.</h2>
            <div>
              {FAQ.map(([q, a], i) => (
                <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>
              ))}
            </div>
          </div>
        </section>
        <div className="go"><Link className="btn" href="/finance-check">Check my finances</Link></div>
      </main>
      <Curve fill="var(--navy)" />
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
