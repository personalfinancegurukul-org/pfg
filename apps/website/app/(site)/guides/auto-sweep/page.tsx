import { Guide, Says, Sums, Taps, guideMeta } from '@/components/Guide'
import { GuideDemo } from '@/components/GuideDemo'

export const metadata = guideMeta('auto-sweep')

// The example's limits are those on SBI's page on 30 December 2026, also in lib/guide-sums.ts. The page doesn't name the bank in the text, so it isn't read as a tip
const MOVE: [string, string][] = [['Stays in savings', '₹35,000'], ['Moves to an FD', '₹45,000']]
const CHECK: [string, string][] = [
  ['The limit', 'How much must be in savings before any money moves? In our example, it’s ₹50,000.'],
  ['How much stays', 'Is what stays in savings enough for your bills and EMIs?'],
  ['Taking it out early', 'What rate do you get, and is there a penalty? Ask for a simple example in rupees.'],
  ['Which FD is broken first', 'Often it’s the newest one, so your older ones keep growing. Some banks let you choose.'],
  ['How long the FD runs', 'It may be a year or more. Does it start again by itself at the end?'],
]
const ASK: [string, string][] = [
  ['Is it the same as an FD?', 'Nearly. The money sits in an FD, but the bank opens and breaks it for you.'],
  ['Will my EMI or UPI payment fail?', 'The bank should bring money back when your savings fall short. Ask yours if this works for every kind of payment, UPI too.'],
  ['Do I pay tax on the interest?', 'FD interest counts as income, so you may have to. The bank may also take some tax (TDS) before it pays you.'],
  ['Is the money safe?', 'Deposit insurance covers up to ₹5 lakh for each person in each bank. That counts your savings, FDs and interest together.'],
  ['Should my emergency fund be here?', 'It can suit one, because you can reach the money quickly. Check the early withdrawal rule first.'],
]

export default function Page() {
  return (
    <Guide slug="auto-sweep" demo={<GuideDemo kind="sweep" />} next={['emergency-fund', 'compound-interest']}
      answer={<>When your savings account goes over a set limit, the bank <b>moves the extra into an FD</b> by itself. When you need it, the money comes back. Slide to see how much would move.</>}>
      <section>
        <h2>How it works</h2>
        <p>Say you have ₹80,000 in savings. Your bank’s limit is ₹50,000, and it always leaves at least ₹35,000 in savings.</p>
        <Sums caption="How ₹80,000 is split by auto sweep" rows={MOVE} total={['Your money', '₹80,000']} />
        <p>The limits are from one big bank in December 2026. Yours may be different.</p>
      </section>
      <section>
        <h2>How does it come back?</h2>
        <p>This is called reverse sweep. Say you have ₹35,000 in savings, and a ₹45,000 payment is due. You’re ₹10,000 short.</p>
        <p>The bank breaks ₹10,000 from the FD. The other ₹35,000 stays there and keeps its rate. The part you took out earns less, because it left early.</p>
      </section>
      <section>
        <h2>Is it worth it?</h2>
        <p><b>It can help</b> if extra money often sits in your savings account for months.</p>
        <p><b>It may not</b> if your balance goes up and down every week. The FD keeps breaking, and you gain very little.</p>
        <p>Say the FD earns 6% a year and savings earn 2.5%. On ₹45,000, that’s about ₹1,575 more in a year, before tax. These rates are made up, so use your bank’s.</p>
        <Says name="Farida">Before I said yes, I asked one thing: what happens if I take it out early?</Says>
      </section>
      <section>
        <h2>Five things to ask your bank</h2>
        <Taps items={CHECK} />
      </section>
      <section>
        <h2>How to turn it on</h2>
        <ol>
          <li>Look in your bank’s app or website for “auto sweep”, “sweep-in” or “multi option deposit”.</li>
          <li>Can’t find it? Ask your branch. It may need a different type of savings account.</li>
          <li>Read the limit, the FD’s length and the early withdrawal rule.</li>
          <li>Check after a week that the right amount moved.</li>
        </ol>
      </section>
      <section>
        <h2>Questions people ask</h2>
        <Taps items={ASK} />
      </section>
      <section>
        <h2>Where these facts come from</h2>
        <p>We read these pages on 30 December 2026:</p>
        <ul>
          <li><a href="https://sbi.bank.in/web/personal-banking/investments-deposits/deposits/mod" target="_blank" rel="noreferrer">The bank in our example: how its sweep works</a></li>
          <li><a href="https://www.dicgc.org.in/guide-to-deposit-insurance" target="_blank" rel="noreferrer">DICGC: a guide to deposit insurance</a></li>
        </ul>
        <p>We use one bank only to show how it works. It isn’t a suggestion to choose it.</p>
      </section>
    </Guide>
  )
}
