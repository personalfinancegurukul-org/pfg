import Link from 'next/link'
import { Guide, Says, Sums, Taps, guideMeta } from '@/components/Guide'
import { GuideDemo } from '@/components/GuideDemo'

export const metadata = guideMeta('manage-monthly-salary')

// words and sums from Modules 01.2 and 01.3
const PLAN: [string, string][] = [['Rent, EMIs and bills', '₹12,800'], ['Groceries and travel', '₹6,500'], ['Set aside for yearly costs', '₹1,500'], ['Savings', '₹3,000'], ['Fun and everything else', '₹6,200']]
const LEAKS: [string, string][] = [
  ['Apps you forgot', 'Look at the automatic payments in your bank or UPI app. Stop the ones you haven’t opened in two months.'],
  ['Late fees', 'Set a reminder three days before each bill is due, or let the bank pay it for you.'],
  ['Delivery fees', 'Add up one month of delivery fees and extra charges. The total often surprises people.'],
  ['A pay rise that disappears', 'When your pay goes up, decide where half of the extra goes before it reaches you. If not, spending quietly grows to match.'],
]

export default function Page() {
  return (
    <Guide slug="manage-monthly-salary" demo={<GuideDemo kind="daily" />} next={['50-30-20-rule', 'emergency-fund']}
      answer={<>Give every rupee a job <b>on the day your pay comes in</b>. Pay for needs, put savings away, then spend the rest without worry. First, see where the small amounts go.</>}>
      <section>
        <h2>Why does it run out so early?</h2>
        <p>We remember the big things, like rent and EMIs. We forget the small ones: tea, snacks, an auto, a delivery fee. An auto at ₹150, twenty times a month, is ₹3,000.</p>
        <p>So start by looking, not cutting. For seven days, write down every spend. Your UPI app already has most of the list.</p>
        <Says name="Arnav">Mine was gone by the 20th. I only found out where when I wrote it all down.</Says>
      </section>
      <section>
        <h2>Make a plan in six steps</h2>
        <ol>
          <li>Start with the pay that reaches your bank, not the bigger number in your offer letter.</li>
          <li>Take out what you can’t skip: rent, EMIs, school fees and bills.</li>
          <li>Add food and travel. Use what you really spent last month.</li>
          <li>Set aside a little for costs that come once a year.</li>
          <li>Choose your savings now, before the fun.</li>
          <li>What’s left is yours to enjoy.</li>
        </ol>
        <p>Here is a made-up example with ₹30,000 a month:</p>
        <Sums caption="An example plan for a month" rows={PLAN} total={['Pay for the month', '₹30,000']} />
      </section>
      <section>
        <h2>Is it a need or a want?</h2>
        <p>Ask one question: what happens if I skip it for a month? If it hurts your health, safety or work, it’s a need. If life goes on, a little less fun, it’s a want.</p>
        <p>Some things are both. A basic phone plan is a need. The costlier plan with extras is a want. Wants aren’t bad: plan for them.</p>
      </section>
      <section>
        <h2>Get ready for yearly costs</h2>
        <p>Insurance, school fees and festivals feel like a surprise, but they come every year. Add them up and divide by 12. If they come to ₹18,000 a year, keep ₹1,500 aside each month.</p>
      </section>
      <section>
        <h2>Save first, not last</h2>
        <p>Set an automatic transfer for the day after your pay comes in, to a separate account. In a hard month, send less. Don’t stop, because the habit matters more than the amount.</p>
        <p>Not sure how much to save? <Link href="/guides/50-30-20-rule">The 50/30/20 rule</Link> gives you a place to start.</p>
      </section>
      <section>
        <h2>Find the small leaks</h2>
        <p>A leak is money that goes out again and again and gives you little. Close the two biggest first.</p>
        <Taps items={LEAKS} />
      </section>
    </Guide>
  )
}
