import type { Metadata } from 'next'
import Link from 'next/link'
import { Curve, Footer, Nav } from '@/components/Site'
import { GUIDES } from '@/lib/guides'

export const metadata: Metadata = {
  title: 'Money guides in simple words',
  description: 'Short guides for adults in India: bank nominees, salary, the 50/30/20 rule, emergency fund, compound interest, mutual funds, health insurance and retirement.',
}

export default function Guides() {
  return (
    <>
      <header className="nv top">
        <div className="w">
          <Nav />
          <div className="crumb">
            <h1>Money guides. <em>One question each.</em></h1>
            <p className="lead">Short answers, something to try and no hard words. Free, with nothing to sign up for.</p>
          </div>
        </div>
        <Curve fill="#fff" />
      </header>
      <main className="w">
        <ul className="gl">
          {Object.entries(GUIDES).map(([slug, g]) => (
            <li key={slug}>
              <img src={`/art/${g.art}.svg`} alt="" loading="lazy" width={120} height={90} />
              <div><h2><Link href={`/guides/${slug}`}>{g.title}</Link></h2><p>{g.about.split('. ')[0].replace(/\.$/, '')}.</p></div>
            </li>
          ))}
        </ul>
      </main>
      <Curve fill="var(--navy)" />
      <Footer />
    </>
  )
}
