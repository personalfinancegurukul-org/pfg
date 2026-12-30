import type { Metadata } from 'next'
import { GuideFrame } from '@/components/GuideFrame'
import { GuideList } from '@/components/GuideList'
import { CHECKED, GUIDES } from '@/lib/guides'

const tiles = Object.entries(GUIDES).map(([slug, { group, title, about }]) => ({ slug, group, title, line: about.split('. ')[0].replace(/\.$/, '') + '.' }))
// Good first reads for anyone
const START = ['track-your-spending', 'emergency-fund', 'check-all-nominees', 'bank-app-settings', 'money-checklist']

export const metadata: Metadata = {
  title: 'Money guides in simple words',
  robots: { index: CHECKED },
  description: 'Short guides for adults in India on salary, bank accounts, scams, nominees, insurance, loans, PF and pension, investing, tax, buying a home and government schemes.',
}

export default function Guides() {
  return (
    <GuideFrame recommended={START}>
      <div className="gp nv">
        <h1>Money guides. <em>One question each.</em></h1>
        <p className="lead">Short answers, something to try and no hard words. Free, with nothing to sign up for.</p>
      </div>
      <GuideList tiles={tiles} />
    </GuideFrame>
  )
}
