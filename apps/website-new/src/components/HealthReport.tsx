import { useEffect } from 'react'
import { Link } from '@/components/Link'
import { ADVICE, CARD_RATE, PRICE_RISE, assess, count, lasts, type Answers, type Point } from '@/lib/health'
import { MoneyHouse } from './MoneyHouse'
import { Curve, Nav } from './Site'

const FIGURE: Record<string, string> = { Arnav: 'style-0', Meera: 'style-1', Farida: 'style-2', Thomas: 'style-3', Gurpreet: 'gurpreet-full' }
const PLACES = ['at Home', 'at the Market', 'at Bank Street', 'at the Shelter', 'at the Family House', 'at the Hilltop']

function Problem({ point, open }: { point: Point; open: boolean }) {
  const a = ADVICE[point.key]
  return (
    <li className="pb">
      <img src={`/art/${FIGURE[a.friend]}.svg`} alt="" width={240} height={358} />
      <details className="pt" open={open}>
        <summary><h3>{point.title}</h3></summary>
        <div>
          <p className="y">{point.why}</p>
          <blockquote><b>{a.friend}</b>{a.says}</blockquote>
          <dl className="hw">
            <div><dt>Do today</dt><dd>{a.today}</dd></div>
            <div><dt>Learn</dt><dd><Link href={`/road#place-${a.place + 1}`}>{a.lesson}</Link>, {PLACES[a.place]}</dd></div>
            <div className="dk"><dt>Practise</dt><dd>{a.tool} <small>Opens soon</small></dd></div>
          </dl>
        </div>
      </details>
    </li>
  )
}

export function HealthReport({ answers, sample, onBack }: { answers: Answers; sample: boolean; onBack: () => void }) {
  const { points, months, house } = assess(answers)
  const [fix, care, good] = (['fix', 'care', 'good'] as const).map((s) => points.filter((p) => p.status === s))
  const found = [fix.length && `${count(fix.length, 'thing')} to fix first`, care.length && `${care.length} to work on next`, good.length && `${good.length} going well`].filter(Boolean)
  const summary = found.length > 1 ? `${found.slice(0, -1).join(', ')} and ${found.at(-1)}` : found[0]
  const { name } = answers
  // the report only ever opens in the browser, so the screen's width is known: phones get one open point, the rest on a tap
  const wide = matchMedia('(min-width: 641px)').matches
  useEffect(() => {
    const openAll = () => document.querySelectorAll<HTMLDetailsElement>('.pt').forEach((d) => { d.open = true })
    addEventListener('beforeprint', openAll)
    return () => removeEventListener('beforeprint', openAll)
  }, [])
  return (
    <>
      <header className="nv top">
        <div className="w">
          <Nav />
          <div className="rt">
            <div>
              {months > 0
                ? <h1 tabIndex={-1}>{name ? `${name}, your` : 'Your'} money would last <em>{months >= 99 ? 'a long time' : lasts(months)}</em> if your income stopped today.</h1>
                : <h1 tabIndex={-1}>{name ? `${name}, if` : 'If'} your income stopped today, <em>you’d have nothing to fall back on.</em></h1>}
              <p className="lead">It’s raining on {sample ? `${name}’s` : 'your'} money house. We found {summary}.</p>
              <div className="cta np">
                <a className="btn" href="#points">{fix.length ? 'See what to fix first' : 'See the report'}</a>
                <button className="lk" onClick={onBack}>{sample ? 'Do my own check' : 'Change my answers'}</button>
              </div>
              {sample && <p className="smp">This is a sample. {name} is made up.</p>}
            </div>
            <MoneyHouse house={house} rain label="The money house on a rainy day" />
          </div>
        </div>
        <Curve fill="#fff" />
      </header>
      <main className="rp" id="points">
        {fix.length > 0 && (
          <section className="w">
            <h2>Fix {fix.length === 1 ? 'this' : 'these'} first</h2>
            <p className="lead">{fix.length === 1 ? 'Start here.' : 'Start with the first one. You don’t have to do it all this week.'}</p>
            <ol>{fix.map((p, i) => <Problem key={p.key} point={p} open={wide || !i} />)}</ol>
          </section>
        )}
        {care.length > 0 && (
          <>
            <Curve fill="var(--wash)" />
            <div className="tc">
              <section className="w">
                <h2>{fix.length ? 'Then work' : 'Work'} on {care.length === 1 ? 'this' : 'these'}</h2>
                <ol>{care.map((p, i) => <Problem key={p.key} point={p} open={wide || (!fix.length && !i)} />)}</ol>
              </section>
              <Curve fill="#fff" />
            </div>
          </>
        )}
        {good.length > 0 && (
          <section className="w">
            <h2>What’s holding up well</h2>
            <ul className="lt">
              {good.map((p) => (
                <li key={p.key}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                  <span>{p.title}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
        <section className="w">
          <p className="hn">Lessons and practice tools open soon. Until then, each link shows where the lesson is on the road.</p>
          <details>
            <summary>How we worked this out</summary>
            <ul>
              <li>Costs are your monthly spending, plus the people who depend on you, plus EMIs.</li>
              <li>Money left each month: aim for ₹20 of every ₹100.</li>
              <li>Emergency money: 3 months of costs with a steady salary and no one depending on you. Otherwise 6.</li>
              <li>EMIs: comfortable up to ₹30 of every ₹100, risky above ₹40.</li>
              <li>Card dues: we assumed {CARD_RATE}% a month. If you pay in full, aim to use under 30% of your limit.</li>
              <li>Health cover: we used ₹5 lakh as a starting point.</li>
              <li>Life cover: up to 10 years of income until you’re 60, or what you owe if that’s more. It only counts if someone depends on you or you have loans.</li>
              <li>Goals: today’s cost shared over the months left. We assumed savings grow only as fast as prices, {PRICE_RISE}% a year.</li>
              <li>Investing: aim for ₹10 of every ₹100. From age 60 we only check that you have some.</li>
            </ul>
          </details>
          <p className="hn">These are simple starting points, and your own needs may be different. For learning only. Not investment advice.</p>
          <div className="cta np">
            <button className="btn" onClick={() => print()}>Print or save as PDF</button>
            <Link className="lk" href="/road">See the whole road</Link>
          </div>
          <p className="hn np">We don’t keep a copy. This report is gone when you close or reload the page.</p>
        </section>
      </main>
      <Curve fill="var(--navy)" />
    </>
  )
}
