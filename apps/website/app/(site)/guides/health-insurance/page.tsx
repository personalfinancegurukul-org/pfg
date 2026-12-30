import Link from 'next/link'
import { Guide, Says, Taps, guideMeta } from '@/components/Guide'
import { GuideDemo } from '@/components/GuideDemo'

export const metadata = guideMeta('health-insurance')

// words and sums from Module 04.2. The rules (36 months, one and three hours, 70 and over) were checked on 30 December 2026: look again before changing them
const WORDS: [string, string][] = [
  ['Sum insured', 'The most the policy pays in one year. If the bill is ₹8 lakh and your cover is ₹5 lakh, you pay at least ₹3 lakh.'],
  ['Premium', 'What you pay to keep the policy. It goes up with age and with more cover. The cheapest one isn’t always the best.'],
  ['Waiting period', 'Time you must wait before some illnesses are covered. For an illness you already had, it can be up to 36 months. Some policies ask for less.'],
  ['Co-pay', 'A share of every bill that you pay. With a 20% co-pay, you pay ₹40,000 of a ₹2 lakh bill.'],
  ['Deductible', 'A fixed amount you pay first. The policy starts paying after that.'],
  ['Room rent limit', 'The most it pays for a room each day. If you take a costlier room, the insurer may pay less of the whole bill, not only the room.'],
  ['Exclusions', 'Things the policy never pays for. Read this list before you buy.'],
]
const MISTAKES: [string, string][] = [
  ['Hiding an illness', 'Tell them everything, even if the price goes up. A hidden illness can get your claim refused when you need it most.'],
  ['Depending only on cover from work', 'It usually ends when the job does. Changing jobs or stopping work can leave your family with none.'],
  ['Waiting until you’re older', 'It costs more with age, and an illness you get in the meantime may have a waiting period.'],
  ['Missing the renewal date', 'You could lose the waiting time you’ve already finished. Set a reminder a month before.'],
]

export default function Page() {
  return (
    <Guide slug="health-insurance" demo={<GuideDemo kind="bill" />} next={['emergency-fund', 'how-much-to-retire']}
      answer={<>You pay a smaller amount each year. If someone goes to hospital, the insurer pays the covered costs, <b>up to a limit</b>. Slide to see what would be left for you to pay.</>}>
      <section>
        <h2>Why people buy it</h2>
        <p>One long hospital stay can use up years of savings, or push a family into debt. Insurance doesn’t stop the illness. It keeps the bill from becoming a second problem.</p>
        <Says name="Meera">I sat down with our policy and one cup of tea. Now I know who it covers and for how much.</Says>
      </section>
      <section>
        <h2>One for each, or one to share?</h2>
        <p><b>Individual:</b> each person has their own cover.</p>
        <p><b>Family floater:</b> everyone shares one cover. It can cost less, but one big bill can use it all up for the year. Older parents are often better on their own policy, because the oldest person’s age raises the price.</p>
      </section>
      <section>
        <h2>How much cover?</h2>
        <p>There’s no single right number. My Finance Check uses ₹5 lakh as a simple starting point. In a big city, or for a family, many people want more. Ask a hospital near you what a week there costs.</p>
        <p>A top-up policy can add cover above a limit, often for less than one big policy.</p>
      </section>
      <section>
        <h2>Seven words in every policy</h2>
        <Taps items={WORDS} />
      </section>
      <section>
        <h2>Two ways to claim</h2>
        <p><b>Cashless:</b> the insurer pays the hospital. The hospital sends a request, and the insurer should answer within one hour. When you leave, it should answer the final bill within three hours. Not every hospital has a tie-up, so check the list first.</p>
        <p><b>Reimbursement:</b> you pay, then ask for the money back. Keep every bill, report and prescription.</p>
      </section>
      <section>
        <h2>Is there a free government scheme?</h2>
        <p>Ayushman Bharat (PM-JAY) gives eligible families up to ₹5 lakh of hospital cover a year. Everyone aged 70 or over can apply, whatever they earn. Check yours at <a href="https://nha.gov.in/PM-JAY" target="_blank" rel="noreferrer">nha.gov.in</a>. Some states have their own schemes, and some workers are covered by ESIC.</p>
      </section>
      <section>
        <h2>Mistakes to avoid</h2>
        <Taps items={MISTAKES} />
      </section>
      <section>
        <h2>Do this today</h2>
        <p>Find your policy, or ask HR. Write down who is covered, for how much, and until when. Then compare it with <Link href="/guides/emergency-fund">your emergency money</Link>, which pays for what insurance doesn’t.</p>
        <p>The insurance regulator explains your rights at <a href="https://policyholder.gov.in" target="_blank" rel="noreferrer">policyholder.gov.in</a>.</p>
      </section>
    </Guide>
  )
}
