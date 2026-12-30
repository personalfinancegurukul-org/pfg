import Link from 'next/link'
import { Guide, Says, Sums, Taps, guideMeta } from '@/components/Guide'
import { PickDemo } from '@/components/PickDemo'

export const metadata = guideMeta('nominee-or-legal-heir')

// Read in the pages listed at the end on 30 December 2026. A lawyer should check any change
const SPLIT: [string, string][] = [['Wife', '₹3,00,000'], ['Son', '₹3,00,000'], ['Daughter', '₹3,00,000']]
const MISTAKES: [string, string][] = [
  ['Thinking a nominee form is a will', 'It isn’t. The form tells the bank who to pay. A will says who should own what you leave.'],
  ['Naming one child and expecting them to share', 'It can work, but it can also start a fight. Give each person a share in the form, or write a will.'],
  ['Letting the form and the will disagree', 'If they name different people, the family may end up in court. Update both together.'],
  ['Forgetting after a big change', 'A wedding, a divorce, a birth or a death can change who your heirs are. Look at both again.'],
]
const ASK: [string, string][] = [
  ['Can one person be both?', 'Yes, and it’s common. A wife can be the nominee and also one of the heirs. She then keeps her own share and passes on the rest.'],
  ['What if there is no will?', 'The law decides who the heirs are and how much each gets. It depends on the family and on which succession law applies to them. A lawyer can tell you.'],
  ['Can the bank refuse to pay the nominee because the heirs object?', 'Not just because they object. But if a court has told the bank to stop, it must wait.'],
  ['Are PPF, EPF and mutual funds the same?', 'Each has its own rules, so don’t assume. Check the nominee form for each one, and ask a lawyer who would own the money.'],
]

export default function Page() {
  return (
    <Guide slug="nominee-or-legal-heir" demo={<PickDemo kind="heir" />} next={['bank-account-nominee', 'forgotten-bank-account']}
      answer={<>A nominee is the person who <b>receives</b> the money first. A legal heir is a person who has a <b>right to own</b> it. Often they’re the same person, but not always. Tap to see how it works.</>}>
      <section>
        <h2>What’s the difference?</h2>
        <p><b>Nominee:</b> the name you write in the bank’s form. It lets the bank pay someone quickly.</p>
        <p><b>Legal heir:</b> someone who has a right to what you leave, by your will or by law if there’s no will.</p>
        <p>So the nominee is like a person who collects a parcel for the whole house. Collecting it doesn’t make it theirs.</p>
      </section>
      <section>
        <h2>An example</h2>
        <p>A made-up family: a father has ₹9 lakh in the bank. Years ago, he named his brother as the nominee. He leaves a will that gives his wife and two children equal shares.</p>
        <p>The bank pays the brother. But he can’t keep the money. The will gives it to these three:</p>
        <Sums caption="How the will in this example shares ₹9,00,000" rows={SPLIT} total={['In all', '₹9,00,000']} />
        <p>If the brother refuses, the family may have to go to court. One updated form could have saved them the trouble.</p>
      </section>
      <section>
        <h2>Is it the same for everything?</h2>
        <p><b>Bank money and FDs:</b> the nominee receives it for the heirs. RBI makes banks say this to the nominee in writing.</p>
        <p><b>Shares:</b> the same idea. In December 2023, the Supreme Court said a nominee doesn’t become the full owner, and the heirs keep their rights.</p>
        <p><b>Life insurance:</b> different. If you insured your own life and named your parent, husband, wife or child, the law says that person is entitled to the money. There are exceptions.</p>
      </section>
      <section>
        <h2>What you can do this week</h2>
        <ol>
          <li>List your accounts, FDs, shares and policies, with the nominee for each.</li>
          <li>Ask yourself: is this the person I want to receive it?</li>
          <li>Change any old name. See <Link href="/guides/bank-account-nominee">how to check your bank nominee</Link>.</li>
          <li>If you want to choose who owns what, ask a lawyer about a will.</li>
          <li>Tell your family where the list is kept. Leave out PINs and passwords.</li>
        </ol>
        <Says name="Gurpreet">I checked my nominees and my will on the same day. Now both say the same thing.</Says>
      </section>
      <section>
        <h2>Mistakes to avoid</h2>
        <Taps items={MISTAKES} />
      </section>
      <section>
        <h2>Questions people ask</h2>
        <Taps items={ASK} />
      </section>
      <section>
        <h2>Where these rules come from</h2>
        <p>We read these pages on 30 December 2026:</p>
        <ul>
          <li><a href="https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=12901&Mode=0" target="_blank" rel="noreferrer">RBI: claims after a customer dies</a> (26 September 2025)</li>
          <li><a href="https://api.sci.gov.in/supremecourt/2017/3101/3101_2017_7_1501_49073_Judgement_14-Dec-2023.pdf" target="_blank" rel="noreferrer">Supreme Court: nominees and shares</a> (14 December 2023, PDF)</li>
          <li><a href="https://www.advocatekhoj.com/library/bareacts/insurance/39.php" target="_blank" rel="noreferrer">Insurance Act, section 39</a> (a copy on a law website)</li>
        </ul>
        <p>This is general information, not legal advice.</p>
      </section>
    </Guide>
  )
}
