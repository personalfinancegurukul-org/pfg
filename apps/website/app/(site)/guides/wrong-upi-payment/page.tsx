import { Guide, Says, Taps, guideMeta } from '@/components/Guide'
import { PickDemo } from '@/components/PickDemo'

export const metadata = guideMeta('wrong-upi-payment')

// Read in the pages listed at the end on 30 December 2026. NPCI's own page couldn't be opened, so nothing here is said to come from it
const BEFORE: [string, string][] = [
  ['Read the name, not only the number', 'Your app shows a name before you pay. If it isn’t the person you expect, stop.'],
  ['Scan or pick from contacts', 'Typing is where most slips happen. One wrong digit can be a stranger.'],
  ['Send ₹1 first', 'For a big amount to someone new, send ₹1 and ask if it arrived. Then send the rest.'],
  ['Set a daily limit', 'Many apps and banks let you lower your UPI limit. Then a slip stays small.'],
]
const ASK: [string, string][] = [
  ['Can the bank just take the money back?', 'Usually not. You approved the payment with your PIN, so the bank asks the other person first.'],
  ['The other person says no. What can I do?', 'Keep every message and receipt. You can send a written request, and a lawyer can tell you if a legal notice makes sense for the amount.'],
  ['A stranger sent me money by mistake. Should I send it back?', 'Don’t send it to a number they give you. It can be a trick. Tell your bank, and let the bank return it.'],
  ['When can I complain to RBI?', 'If your bank hasn’t answered in 30 days, or you’re unhappy with the answer. For some payments the time can be longer. It’s free.'],
]

export default function Page() {
  return (
    <Guide slug="wrong-upi-payment" demo={<PickDemo kind="upi" />} next={['forgotten-bank-account', 'manage-monthly-salary']}
      answer={<>Act fast: <b>tell your UPI app and your bank today</b>. You may get it back, but it often depends on the person who received it. First, tap what happened to you.</>}>
      <section>
        <h2>Do these five things now</h2>
        <ol>
          <li>Take a screenshot of the payment. You need the date, the amount and the transaction number (UTR).</li>
          <li>Open that payment in your UPI app and look for “help” or “report a problem”. Say it went to the wrong person.</li>
          <li>Call your bank, using the number on your card or on its website. Give the same details.</li>
          <li>Ask the bank to contact the other person’s bank, and to give you a complaint number.</li>
          <li>If you know the person, ask politely for the money back.</li>
        </ol>
        <Says name="Arnav">One wrong digit, and ₹500 went to a stranger. Now I read the name before I tap Pay.</Says>
      </section>
      <section>
        <h2>Wrong person, or a failed payment?</h2>
        <p>These are different problems.</p>
        <ul>
          <li><b>Wrong person:</b> the payment worked. The money is in someone else’s account, so they usually have to agree to return it.</li>
          <li><b>Failed payment:</b> money left your account but never arrived. The banks must return it: by the next day if you sent it to a person, or within 5 days if you paid a shop. After that, they owe you ₹100 for each day of delay.</li>
        </ul>
      </section>
      <section>
        <h2>If it was a trick</h2>
        <p>Did someone push you to pay, or say you’d get money by scanning a code? That’s fraud, not a mistake.</p>
        <p>Call <b>1930</b> at once, then your bank. You can also report it at <a href="https://cybercrime.gov.in" target="_blank" rel="noreferrer">cybercrime.gov.in</a>. The sooner you call, the better the chance of stopping the money.</p>
        <p>Remember: you never need your UPI PIN to <b>receive</b> money.</p>
      </section>
      <section>
        <h2>If your bank doesn’t help</h2>
        <p>Complain to the bank in writing first. If you get no answer in 30 days, or a bad one, you can go to the RBI Ombudsman for free at <a href="https://cms.rbi.org.in" target="_blank" rel="noreferrer">cms.rbi.org.in</a>. Do it within the next 90 days. For help with the steps, call 14448.</p>
        <p>The Ombudsman looks at whether your bank did its job. It can’t make a stranger pay you.</p>
      </section>
      <section>
        <h2>Stop it happening again</h2>
        <Taps items={BEFORE} />
      </section>
      <section>
        <h2>Questions people ask</h2>
        <Taps items={ASK} />
      </section>
      <section>
        <h2>Where these facts come from</h2>
        <p>We read these pages on 30 December 2026:</p>
        <ul>
          <li><a href="https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=11693&Mode=0" target="_blank" rel="noreferrer">RBI: how fast failed payments must be returned</a> (2019)</li>
          <li><a href="https://www.rbi.org.in/commonman/Upload/English/FAQs/PDFs/RBIOS01072026.pdf" target="_blank" rel="noreferrer">RBI: questions about the Ombudsman</a> (July 2026, PDF)</li>
          <li><a href="https://www.utkarsh.bank.in/blogs/sent-upi-money-to-the-wrong-person-heres-what-to-do-next" target="_blank" rel="noreferrer">A bank’s own steps for a wrong UPI payment</a></li>
        </ul>
        <p>Steps for a wrong payment differ between apps and banks, so follow what yours tells you.</p>
      </section>
    </Guide>
  )
}
