'use client'
import { useState } from 'react'

type Pick = { button: string; says: string; list: string[]; note: string }
// Each fact here is also in its guide, with the official page it came from: change both
const DEMOS = {
  nominee: {
    ask: 'Is there a nominee on the account?',
    picks: [
      { button: 'No', says: 'The family may need 6 papers.', list: ['Claim form', 'Death certificate', 'ID and address proof', 'A signed promise to repay the bank if the claim is wrong', 'A no-objection letter from other heirs, if any', 'Proof of who the legal heirs are'], note: 'For up to ₹15 lakh (₹5 lakh in a co-operative bank), with no will and no dispute. Above that, the bank can ask for more.' },
      { button: 'Yes', says: 'The family needs 3 papers.', list: ['Claim form', 'Death certificate', 'The nominee’s ID and address proof'], note: 'For any amount in the account.' },
    ],
  },
  heir: {
    ask: 'What did the person leave?',
    picks: [
      { button: 'Bank money', says: 'The nominee holds it for the heirs.', list: ['The bank pays the nominee', 'The heirs can ask for their share'], note: 'The same person can be both nominee and heir.' },
      { button: 'Shares', says: 'The nominee holds them for the heirs.', list: ['The shares move to the nominee first', 'The heirs keep their right to them'], note: 'The Supreme Court said so in December 2023.' },
      { button: 'Life insurance', says: 'A close family nominee can usually keep it.', list: ['This means a parent, husband, wife or child', 'Anyone else may hold it for the heirs'], note: 'There are exceptions, so ask a lawyer if the family disagrees.' },
    ],
  },
  forgotten: {
    ask: 'When was the account last used?',
    picks: [
      { button: 'Under 2 years ago', says: 'It should work as usual.', list: ['Log in or visit the branch', 'Make one small payment to keep it active'], note: 'Check that your phone number and address are right.' },
      { button: '2 to 10 years ago', says: 'It’s asleep, and waking it is free.', list: ['Take your ID and address proof to any branch of that bank', 'Ask them to make the account active again'], note: 'The bank calls this an “inoperative” account.' },
      { button: 'Over 10 years ago', says: 'RBI’s fund has the money. It’s still yours.', list: ['Search for it on RBI’s UDGAM website', 'Claim it from your bank, not from RBI'], note: 'Searching is free. Never pay anyone to “release” your money.' },
    ],
  },
  upi: {
    ask: 'What happened?',
    picks: [
      { button: 'Paid the wrong person', says: 'Tell your app and your bank now.', list: ['Report the payment in your UPI app', 'Call your bank with the transaction number', 'Ask it to contact the other person’s bank'], note: 'The other person usually has to agree to send it back.' },
      { button: 'Payment failed, money gone', says: 'It should come back by itself.', list: ['Sent to a person: by the next day', 'Paid to a shop: within 5 days'], note: 'If it’s later than that, you should get ₹100 for each day of delay.' },
      { button: 'Someone tricked me', says: 'Call 1930 right away.', list: ['Call your bank too, and ask it to block payments', 'Report it at cybercrime.gov.in'], note: 'Every minute matters. Don’t wait for the next day.' },
    ],
  },
} satisfies Record<string, { ask: string; picks: Pick[] }>

/** The box at the top of a guide: tap an answer, see what it means. All answers take the same space, so the page doesn't jump. */
export function PickDemo({ kind }: { kind: keyof typeof DEMOS }) {
  const { ask, picks }: { ask: string; picks: Pick[] } = DEMOS[kind]
  const [on, setOn] = useState(0)
  return (
    <div className="demo">
      <p className="q">{ask}</p>
      <div className="opts">{picks.map((p, i) => <button key={p.button} type="button" aria-pressed={i === on} onClick={() => setOn(i)}>{p.button}</button>)}</div>
      <div className="ppr">
        {picks.map((p, i) => (
          <div key={p.button} className={i === on ? undefined : 'off'}>
            <p className="r">{p.says}</p>
            <ul>{p.list.map((l) => <li key={l}>{l}</li>)}</ul>
            <small>{p.note}</small>
          </div>
        ))}
      </div>
    </div>
  )
}
