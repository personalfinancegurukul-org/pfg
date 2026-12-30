import type { Metadata } from 'next'
import { GuideList } from '@/components/GuideList'
import { Curve, Footer, Nav } from '@/components/Site'
import { GUIDES } from '@/lib/guides'

const tiles = Object.entries(GUIDES).map(([slug, { group, title, art, about }]) => ({ slug, group, title, art, line: about.split('. ')[0].replace(/\.$/, '') + '.' }))

export const metadata: Metadata = {
  title: 'Money guides in simple words',
  description: 'Short guides for adults in India: bank nominees, old accounts, UPI, salary, the 50/30/20 rule, emergency fund, compound interest, mutual funds, health insurance and retirement.',
}

export default function Guides() {
  return (
    <>
      <header className="nv top">
        <div className="w">
          <Nav />
          <div className="crumb gh">
            <h1>Money guides. <em>One question each.</em></h1>
            <p className="lead">Short answers, something to try and no hard words. Free, with nothing to sign up for.</p>
          </div>
        </div>
        <Curve fill="#fff" />
      </header>
      <main className="w">
        <GuideList tiles={tiles} />
      </main>
      <Curve fill="var(--navy)" />
      <Footer />
    </>
  )
}
