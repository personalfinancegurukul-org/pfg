'use client'
import { useState } from 'react'

// RBI's claim rules of 26 September 2025, paragraphs 9 and 10(a): the same papers are listed in the bank-account-nominee guide
const WITH = ['Claim form', 'Death certificate', 'The nominee’s ID and address proof']
const WITHOUT = ['Claim form', 'Death certificate', 'ID and address proof', 'A signed promise to repay the bank if the claim is wrong', 'A no-objection letter from other heirs, if any', 'Proof of who the legal heirs are']

/** The papers a family needs, with and without a nominee. */
export function NomineeDemo() {
  const [named, setNamed] = useState(false)
  const papers = named ? WITH : WITHOUT
  return (
    <div className="demo">
      <p className="q">Is there a nominee on the account?</p>
      <div className="opts">
        <button type="button" aria-pressed={named} onClick={() => setNamed(true)}>Yes</button>
        <button type="button" aria-pressed={!named} onClick={() => setNamed(false)}>No</button>
      </div>
      <div className="ppr" aria-live="polite">
        <p className="r">{named ? 'The family needs 3 papers.' : 'The family may need 6 papers.'}</p>
        <ul>{papers.map((p) => <li key={p}>{p}</li>)}</ul>
      </div>
      <small>{named ? 'For any amount in the account.' : 'For up to ₹15 lakh (₹5 lakh in a co-operative bank), with no will and no dispute. Above that, the bank can ask for more.'}</small>
    </div>
  )
}
