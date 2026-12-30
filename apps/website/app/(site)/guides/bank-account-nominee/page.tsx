import { Guide, Says, Sums, Taps, guideMeta } from '@/components/Guide'
import { PickDemo } from '@/components/PickDemo'

export const metadata = guideMeta('bank-account-nominee')

// Every rule here was read in the official pages listed under "Where these rules come from" on 30 December 2026: look again before changing them
const SHARES: [string, string][] = [['Wife, 50%', '₹5,00,000'], ['Son, 25%', '₹2,50,000'], ['Daughter, 25%', '₹2,50,000']]
const MISTAKES: [string, string][] = [
  ['Thinking the family will just know', 'They may not know the account exists. Tell one person you trust which banks you use. Never share your PIN, password or OTP.'],
  ['Leaving an old name there', 'Many people named a parent years ago and never looked again. Check after a wedding, a birth, a divorce or a death.'],
  ['Checking only one account', 'Each account and FD can have its own nominee. Look at all of them, and your locker too.'],
  ['Using a nominee in place of a will', 'A nominee helps the bank pay quickly. A will says who should own the money. You may need both.'],
]
const ASK: [string, string][] = [
  ['Do I have to add a nominee?', 'No. The bank must offer it, but can’t refuse or delay your account because you said no. It may ask you to say so in writing.'],
  ['We have a joint account. Do we still need one?', 'Yes, it helps. In an “either or survivor” account, the money goes to the person still living. A nominee’s turn comes only after all the account holders have died.'],
  ['What if one of my nominees dies before me?', 'If you gave each person a share, only that person’s share is left without a nominee. If you named people in order, the next one takes the place. Either way, update the form.'],
  ['How long does the bank take to pay?', 'At most 15 days after it has all the papers. If the bank is late and it’s the bank’s fault, it must pay extra interest.'],
  ['Is it the same for PPF, EPF, insurance or mutual funds?', 'No. Each has its own nominee form and its own rules. This guide is about bank accounts, FDs and lockers.'],
]

export default function Page() {
  return (
    <Guide slug="bank-account-nominee" demo={<PickDemo kind="nominee" />} next={['nominee-or-legal-heir', 'forgotten-bank-account']}
      answer={<>A nominee is the person the bank can pay if you die. Without one, your family <b>can still claim the money</b>, but with more papers, at a very hard time. Tap to see the difference.</>}>
      <section>
        <h2>What does a nominee do?</h2>
        <p>Say a father has ₹10 lakh in his bank account, and he dies. His family knows about the money. But the bank can’t hand it to anyone who asks.</p>
        <p>If he named a nominee, the bank knows who to pay. It checks the papers and pays that person. It must not ask for a court paper or a guarantor, whatever the amount.</p>
      </section>
      <section>
        <h2>Does the nominee own the money?</h2>
        <p><b>Not always.</b> The bank pays the nominee, who receives the money on behalf of the legal heirs. Legal heirs are the people who have a right to it by law or by a will. They can still ask the nominee for their share.</p>
        <p>Often the nominee is also an heir, like a wife, husband or child. If you want the money to go to certain people, ask a lawyer about a will.</p>
      </section>
      <section>
        <h2>You can name up to four people</h2>
        <p>Since 1 November 2025, a bank account or FD can have up to four nominees. There are two ways:</p>
        <ul>
          <li><b>Together:</b> each person gets a share. The shares must add up to 100%.</li>
          <li><b>One after another:</b> the second person’s turn comes only if the first has died, and so on.</li>
        </ul>
        <p>A made-up example of sharing ₹10,00,000:</p>
        <Sums caption="An example of ₹10,00,000 shared between three nominees" rows={SHARES} total={['100%', '₹10,00,000']} />
        <p>For a locker, only “one after another” is allowed.</p>
      </section>
      <section>
        <h2>Check yours today</h2>
        <ol>
          <li>Open your passbook or bank statement. Look for the words <b>“Nomination Registered”</b> and a name.</li>
          <li>Nothing there, or an old name? Ask your branch for the nomination form. Many banks also let you do it in their app or website.</li>
          <li>Fill in the names, and the shares if you choose more than one person.</li>
          <li>Keep the bank’s reply. It must confirm within three working days, even if you don’t ask.</li>
          <li>Do the same for every account, FD and locker.</li>
        </ol>
        <Says name="Thomas">I checked my old FD. The nominee was my father, who died years ago. One form fixed it.</Says>
      </section>
      <section>
        <h2>If there is no nominee</h2>
        <p>The money isn’t lost. For up to ₹15 lakh (₹5 lakh in a co-operative bank), RBI has a simpler way, if there’s no will and no dispute. The family gives:</p>
        <ul>
          <li>the claim form, the death certificate, and ID and address proof</li>
          <li>a signed promise to repay the bank if the claim turns out to be wrong</li>
          <li>a no-objection letter from any heirs who aren’t claiming</li>
          <li>a legal heir certificate, or a signed statement about the heirs from someone who knows the family well and whom the bank accepts</li>
        </ul>
        <p>For bigger amounts, the bank can ask for more, such as a succession certificate from a court. A bank may also set a higher limit than this.</p>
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
        <p>We read these official pages on 30 December 2026:</p>
        <ul>
          <li><a href="https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=12919&Mode=0" target="_blank" rel="noreferrer">RBI: nominees for accounts and lockers</a> (28 October 2025)</li>
          <li><a href="https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=12901&Mode=0" target="_blank" rel="noreferrer">RBI: claims after a customer dies</a> (26 September 2025)</li>
          <li><a href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=2181734" target="_blank" rel="noreferrer">Finance Ministry: up to four nominees</a> (23 October 2025)</li>
        </ul>
        <p>This is general information, not legal advice.</p>
      </section>
    </Guide>
  )
}
