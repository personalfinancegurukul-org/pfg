import { Guide, Says, Sums, Taps, guideMeta } from '@/components/Guide'
import { TankDemo } from '@/components/TankDemo'

export const metadata = guideMeta('emergency-fund')

// words and sums from Module 01.4; the 3 and 6 months are the rules of My Finance Check (lib/health.ts), so change both
const COSTS: [string, string][] = [['Rent', '₹8,000'], ['Food', '₹5,000'], ['EMIs and insurance', '₹4,000'], ['Travel, bills and medicine', '₹3,000']]
const MISTAKES: [string, string][] = [
  ['Spending it on wants', 'A sale or a new phone isn’t an emergency. A lost job or a hospital bill is.'],
  ['Investing it to earn more', 'Prices can fall in the same week you need the money. Then you have less than you planned.'],
  ['Locking it away', 'If it takes weeks to get the money out, it can’t help you today.'],
  ['Never filling it again', 'Used some? That’s what it’s for. Start refilling it from your next pay.'],
  ['Forgetting to update it', 'When your rent or EMI goes up, your number goes up too. Check it once a year.'],
]

export default function Page() {
  return (
    <Guide slug="emergency-fund" demo={<TankDemo />} next={['manage-monthly-salary', 'health-insurance']}
      answer={<>Enough to pay for <b>3 months</b> of needs. Aim for <b>6 months</b> if others depend on you, or your pay changes from month to month. Slide to see how long your money would last today.</>}>
      <section>
        <h2>What is an emergency fund?</h2>
        <p>Money you keep only for a sudden problem, like a lost job or a hospital bill. It pays for rent, food, EMIs and medicine, so one bad month doesn’t turn into a year of loans.</p>
      </section>
      <section>
        <h2>Work out your number</h2>
        <p>Add up only what you must pay each month. Leave out eating out, shopping and trips.</p>
        <Sums caption="An example of one month’s needs" rows={COSTS} total={['Needs for one month', '₹20,000']} />
        <p>For 3 months: ₹20,000 × 3 = <b>₹60,000</b>.<br />For 6 months: ₹20,000 × 6 = <b>₹1,20,000</b>.</p>
        <p>These are made-up figures. Put in your own.</p>
      </section>
      <section>
        <h2>Three months or six?</h2>
        <p><b>Three</b> can be enough if your pay is the same every month and nobody depends on it.</p>
        <p><b>Six</b> is safer if you have children or parents to look after, run a business, do gig work, or have no income now. If someone at home is often ill, or your job feels shaky, keep more.</p>
        <p>These are common rules of thumb, not laws. Any amount is better than none.</p>
        <Says name="Gurpreet">I started with one small jar. In good months I fill it, and in slow months it carries me.</Says>
      </section>
      <section>
        <h2>Build it in small steps</h2>
        <p>Six months can feel impossible, so don’t start there.</p>
        <ol>
          <li>Save one month of needs first.</li>
          <li>Then go for three months.</li>
          <li>Then six, if you need it.</li>
        </ol>
        <p>Say you’re ₹1,00,000 short and save ₹3,000 a month. You’d get there in about 34 months. Set the transfer for the day after your pay comes in. A bonus or a gift gets you there sooner.</p>
        <p>Have card dues? They usually grow much faster than savings do. Keep a small amount for a bad day, then clear the dues first.</p>
      </section>
      <section>
        <h2>Where to keep it</h2>
        <p>Somewhere safe, quick to reach and separate from your daily spending. What it earns comes last.</p>
        <ul>
          <li>A second savings account, used for nothing else.</li>
          <li>A fixed deposit you can break. Ask what you lose if you break it early.</li>
          <li>A little cash at home, for a day when cards and UPI don’t work.</li>
        </ul>
        <p>Shares, gold and anything with a lock-in are not good places for this money.</p>
      </section>
      <section>
        <h2>Five common mistakes</h2>
        <Taps items={MISTAKES} />
      </section>
    </Guide>
  )
}
