import Link from 'next/link'
import { Guide, Says, Sums, Taps, guideMeta } from '@/components/Guide'
import { GuideDemo } from '@/components/GuideDemo'

export const metadata = guideMeta('how-much-to-retire')

// words and sums from Module 05.2, checked in lib/guides.test.ts
const STEPS: [string, string][] = [['You need each month today', '₹40,000'], ['Each month in 25 years, if prices rise 6% a year', '₹1.7 lakh'], ['Months to cover: 25 years × 12', '300']]
const SMALLER: [string, string][] = [
  ['PF and pension', 'Look at your PF balance, and any pension from work, NPS or the government. That money is already part of the pot.'],
  ['Rent or part-time work', 'Money that keeps coming in means you take less from the pot. ₹10,000 a month at today’s prices makes this example’s pot a quarter smaller.'],
  ['A home you own', 'No rent and no EMI makes your monthly needs smaller. Try to finish loans before you stop work.'],
  ['Working a little longer', 'Each extra year gives you one more year to save, and one less year to pay for.'],
  ['Growth above price rises', 'If your savings grow faster than prices, you need less. That usually means some risk, so don’t count on it.'],
]
const MISTAKES: [string, string][] = [
  ['Using today’s prices', '₹40,000 won’t buy the same things in 25 years. Always add price rises.'],
  ['Forgetting health costs', 'They often go up with age. Keep health insurance going, and some money apart for what it doesn’t pay.'],
  ['Taking out PF when you change jobs', 'It feels like a bonus, but you lose the years of growth ahead of it.'],
  ['Planning for too few years', 'Many people live past 85. For a couple, plan for the one who may live longer.'],
]

export default function Page() {
  return (
    <Guide slug="how-much-to-retire" demo={<GuideDemo kind="retire" />} next={['compound-interest', 'health-insurance']}
      answer={<>Take what you need each month, <b>add price rises, then count the years</b> you won’t be working. Slide for a first guess. The number looks big, but you may already have part of it.</>}>
      <section>
        <h2>How the sum works</h2>
        <p>A made-up example: someone aged 35 who wants to stop at 60, and plans until 85.</p>
        <Sums caption="An example of money needed to retire" rows={STEPS} total={['Pot at 60', 'About ₹5.15 crore']} />
        <p>In today’s prices, that’s ₹1.2 crore: ₹40,000 × 300 months. It sounds smaller, but it buys the same things.</p>
        <p>We assumed that after 60, savings grow only as fast as prices. That’s a careful guess, not a forecast.</p>
      </section>
      <section>
        <h2>What will you need each month?</h2>
        <p>Start with what you spend now. Then change it:</p>
        <ul>
          <li><b>Goes down:</b> travel to work, children’s school fees, EMIs that are finished.</li>
          <li><b>Goes up:</b> medicine, health insurance, help at home.</li>
          <li><b>Stays:</b> food, bills, repairs, festivals and family.</li>
        </ul>
      </section>
      <section>
        <h2>What makes the number smaller?</h2>
        <Taps items={SMALLER} />
      </section>
      <section>
        <h2>How do I get there?</h2>
        <ol>
          <li>Fill your <Link href="/guides/emergency-fund">emergency fund</Link> and clear card dues.</li>
          <li>Start with an amount you can keep up, even if it’s small.</li>
          <li>Raise it when your pay goes up.</li>
          <li>Look at the plan once a year. Prices, health and family change.</li>
        </ol>
        <p>Starting early means putting in less each month, because of <Link href="/guides/compound-interest">compound interest</Link>. As you get close to 60, keep the money you’ll need in the next few years somewhere safe. A big fall just after you stop work hurts the most.</p>
        <Says name="Thomas">A price and a date turned my “one day” into a monthly amount.</Says>
      </section>
      <section>
        <h2>Mistakes to avoid</h2>
        <Taps items={MISTAKES} />
      </section>
      <section>
        <h2>Is this enough to plan with?</h2>
        <p>It’s a first guess. Tax, pensions and your health can change it a lot. Before a big decision, talk to an adviser registered with SEBI.</p>
      </section>
    </Guide>
  )
}
