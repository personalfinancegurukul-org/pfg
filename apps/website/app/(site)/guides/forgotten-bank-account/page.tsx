import { Guide, Says, Taps, guideMeta } from '@/components/Guide'
import { PickDemo } from '@/components/PickDemo'

export const metadata = guideMeta('forgotten-bank-account')

// Read in RBI's pages listed at the end on 30 December 2026
const WHERE: [string, string][] = [
  ['Old papers', 'Passbooks, cheque books, debit cards and FD receipts. Look in the cupboard where your parents keep theirs too.'],
  ['Old jobs', 'Each job may have opened a salary account for you. Write down every employer and city.'],
  ['Email and SMS', 'Search for “account statement”, “debit card” and the names of banks.'],
  ['College and childhood', 'Many people had a student account, or one their parents opened for them.'],
]
const ASK: [string, string][] = [
  ['Will the bank charge me to wake up an old account?', 'No. RBI doesn’t allow a charge for that. It also doesn’t allow a penalty for a low balance while the account is asleep.'],
  ['Did my savings earn interest all this time?', 'A savings account keeps earning interest while it’s asleep. After 10 years, when the money goes to RBI’s fund, different rules apply. Ask your bank.'],
  ['How long does it take?', 'The bank must deal with your request within three working days of getting all your papers.'],
  ['Can I search for a parent who has died?', 'Yes. Search with their name and details. If you’re the nominee or a legal heir, claim it at the bank with the death certificate.'],
  ['My bank isn’t on UDGAM. What now?', 'In March 2024, 30 banks were on it, with about 90% of this money by value. For any other bank, look on its own website or ask a branch.'],
  ['My old bank has a new name. Where do I go?', 'Many banks have merged. Go to the bank that took over yours. It has the old records.'],
]

export default function Page() {
  return (
    <Guide slug="forgotten-bank-account" demo={<PickDemo kind="forgotten" />} next={['bank-account-nominee', 'nominee-or-legal-heir']}
      answer={<>Old account from a first job or another city? <b>The money is still yours</b>, even after 10 years. What you do next depends on how long ago you used it. Tap to see.</>}>
      <section>
        <h2>What happens to an account you don’t use?</h2>
        <ul>
          <li><b>After 2 years</b> with no payment in or out by you, the bank marks it “inoperative”. Think of it as asleep.</li>
          <li><b>After 10 years</b>, the bank moves the money to a fund kept by RBI. You can still claim it, at your bank.</li>
        </ul>
        <p>Old FDs that nobody collects for 10 years go there too.</p>
      </section>
      <section>
        <h2>Make a list first</h2>
        <Taps items={WHERE} />
      </section>
      <section>
        <h2>Search on UDGAM</h2>
        <p>UDGAM is RBI’s free website for finding money left in banks for 10 years or more.</p>
        <ol>
          <li>Open <a href="https://udgam.rbi.org.in/unclaimed-deposits/#/login" target="_blank" rel="noreferrer">udgam.rbi.org.in</a>. Type the address yourself, so you don’t land on a fake site.</li>
          <li>Register with your name and mobile number.</li>
          <li>Type the account holder’s name and choose the banks.</li>
          <li>Add one more detail: PAN, voter ID, driving licence, passport number or date of birth. If you have none of these, use the address.</li>
          <li>If something shows up, note the number beside it, and read how that bank handles claims.</li>
        </ol>
        <p>UDGAM only helps you search. It never pays you, and neither does RBI.</p>
      </section>
      <section>
        <h2>Get your money</h2>
        <ol>
          <li>Go to any branch of that bank. It doesn’t have to be your old one.</li>
          <li>Take your ID, address proof, PAN and anything old, like a passbook.</li>
          <li>Ask to make the account active, or to close it and pay you.</li>
          <li>Get a receipt for your request.</li>
        </ol>
        <p>Some banks can also check your ID on a video call.</p>
        <Says name="Meera">My first job’s account still had ₹4,000 in it. One list and one visit, and it was back with me.</Says>
      </section>
      <section>
        <h2>Watch out for fake helpers</h2>
        <p>If someone calls and says, “We found your money, pay a small fee”, stop. Searching is free, and waking up an account is free. Never share an OTP, PIN or password.</p>
      </section>
      <section>
        <h2>Questions people ask</h2>
        <Taps items={ASK} />
      </section>
      <section>
        <h2>Where these rules come from</h2>
        <p>We read these official pages on 30 December 2026:</p>
        <ul>
          <li><a href="https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12589&Mode=0" target="_blank" rel="noreferrer">RBI: accounts nobody uses, and money nobody claims</a> (1 January 2024)</li>
          <li><a href="https://www.rbi.org.in/commonman/english/scripts/FAQs.aspx?Id=3579" target="_blank" rel="noreferrer">RBI: questions about UDGAM</a> (March 2024)</li>
        </ul>
      </section>
    </Guide>
  )
}
