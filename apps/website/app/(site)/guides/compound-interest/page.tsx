import { Guide, Sums, Taps, guideMeta } from '@/components/Guide'
import { GuideDemo } from '@/components/GuideDemo'

export const metadata = guideMeta('compound-interest')

// words and sums from Module 02.3, checked in lib/guides.test.ts
const YEARS: [string, string][] = [['Start', '₹1,00,000'], ['After year 1: 8% of ₹1,00,000', '+ ₹8,000'], ['After year 2: 8% of ₹1,08,000', '+ ₹8,640'], ['After year 3: 8% of ₹1,16,640', '+ ₹9,331']]
const MISTAKES: [string, string][] = [
  ['Believing a high, steady return', 'If someone promises a high return every month with no risk, step back. That’s how many scams begin.'],
  ['Forgetting that prices rise too', 'If your money grows 6% and prices also rise 6%, you can buy the same as before, not more.'],
  ['Stopping when money is tight', 'Put in less for a while if you can. A break costs you the money you didn’t add, and the growth it would have earned.'],
  ['Only looking at one number', 'Try the same sum with lower growth. A plan that works only when everything goes well isn’t a safe plan.'],
]

export default function Page() {
  return (
    <Guide slug="compound-interest" demo={<GuideDemo kind="grow" />} next={['mutual-funds', 'how-much-to-retire']}
      answer={<>You earn interest on your money. Next year, <b>you earn interest on that interest too</b>. It starts slowly and speeds up, so time matters most.</>}>
      <section>
        <h2>See it year by year</h2>
        <p>Say you keep ₹1,00,000 where it earns 8% a year, and never take anything out:</p>
        <Sums caption="₹1,00,000 growing at 8% a year" rows={YEARS} total={['After 3 years', '₹1,25,971']} />
        <p>The rate stayed the same, but each year added more. With simple interest, every year would add only ₹8,000.</p>
        <p>After 10 years, simple interest makes it ₹1,80,000. Compound interest makes it about ₹2,16,000.</p>
      </section>
      <section>
        <h2>Why starting early helps so much</h2>
        <p>Two made-up people each save ₹2,000 a month until they turn 55. We assumed 9% growth a year.</p>
        <ul>
          <li>Asha starts at 25. She puts in ₹7.2 lakh and ends with about <b>₹36.6 lakh</b>.</li>
          <li>Ravi starts at 35. He puts in ₹4.8 lakh and ends with about <b>₹13.4 lakh</b>.</li>
        </ul>
        <p>Asha put in only ₹2.4 lakh more. The rest of the gap came from ten extra years. Starting late? Starting today still beats next year.</p>
      </section>
      <section>
        <h2>A quick way to guess: 72</h2>
        <p>Divide 72 by the yearly rate. That’s about how many years your money takes to double. At 8%, 72 ÷ 8 = 9 years. At 6%, 12 years.</p>
      </section>
      <section>
        <h2>It works against you too</h2>
        <p>Card dues grow the same way, only much faster. Say you owe ₹10,000 at 3.5% a month and pay nothing. In a year it’s about ₹15,100, even before late fees and tax.</p>
        <p>So if you have card dues, clearing them usually comes before investing.</p>
      </section>
      <section>
        <h2>Is it a promise?</h2>
        <p>No. A bank FD tells you its rate at the start. Shares and mutual funds don’t: some years go up, some go down, and you can lose money. The figures here only show how the sum works.</p>
      </section>
      <section>
        <h2>Mistakes to avoid</h2>
        <Taps items={MISTAKES} />
      </section>
    </Guide>
  )
}
