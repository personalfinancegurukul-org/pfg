import type { Metadata } from 'next'
import { GuideList } from '@/components/GuideList'
import { Curve, Footer, Nav } from '@/components/Site'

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
          <div className="crumb">
            <h1>Money guides. <em>One question each.</em></h1>
            <p className="lead">Short answers, something to try and no hard words. Free, with nothing to sign up for.</p>
          </div>
        </div>
        <Curve fill="#fff" />
      </header>
      <main className="w">
        <GuideList />
      </main>
      <Curve fill="var(--navy)" />
      <Footer />
    </>
  )
}
