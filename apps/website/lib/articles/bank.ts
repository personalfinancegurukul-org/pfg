import type { Article } from './index.ts'

const BANKS: [string, string, string] = ['RBI: how banks must treat customers', 'https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=13140', '2025']

export const bank: Record<string, Article> = {
  'minimum-balance-charges': {
    group: 'bank', title: 'Minimum balance: can banks charge?', end: 'can banks charge?', art: 'place-2', covers: 'T024',
    about: 'Yes, but only after a warning and a month to fix it, and never below zero. See the RBI rules and how to open an account with no minimum.',
    answer: 'Yes, but only after **a warning and one full month** to put it right. The charge must match how much you were short, and it can’t push your account below zero.',
    demo: { ask: 'What happened?', picks: [
      { button: 'I got a warning', says: 'You have a month to fix it.', list: ['Bring the balance back up in that time', 'Then there should be no charge'], note: 'The bank must warn you by SMS, email or letter.' },
      { button: 'Charged, no warning', says: 'Ask for the money back.', list: ['Tell the bank it didn’t warn you', 'Ask for a complaint number'], note: 'After 30 days without a fair answer, go to RBI’s Ombudsman. It’s free.' },
      { button: 'I can’t keep that much', says: 'Ask for a basic account.', list: ['No minimum balance at all', 'Free ATM card and passbook'], note: 'Every bank must offer it. It’s called a BSBD account.' },
    ] },
    parts: [
      ['What is a minimum balance?', 'Some accounts ask you to keep a certain amount in them. Often it’s an **average** over the month or three months, so one low day may be fine.', 'A made-up example: your bank asks for an average of ₹10,000, and yours was ₹6,000. You were ₹4,000 short. If the charge is 5% of what’s missing, you’d pay ₹200, plus tax.'],
      ['What the bank must do', ['Tell you the minimum and the charges when you open the account.', 'Tell you **a month before** it changes them.', 'Warn you when you’re short, and wait at least a month.', 'Charge in line with how much was missing.', 'Never take the account below zero with this charge.']],
      ['Pay nothing at all', { steps: ['Look up your account type and its minimum, in the app or on the website.', 'If you have old accounts you don’t need, close them. Each one may have its own minimum.', 'Left a job? Ask if your salary account now needs a minimum.', 'If it’s hard to keep the amount, ask to change to a basic (BSBD) account.'] }],
      ['The free basic account', 'No minimum balance, no limit on money coming in, a free ATM card, net banking, at least 25 cheque leaves a year, and a passbook or monthly statement. It’s for everyone, not only for people with a low income.', 'You can have only one of these, across all banks.'],
    ],
    says: ['Arnav', 'Three old accounts, three minimums. I closed two and saved my chai money.'],
    mistakes: [['Leaving an old salary account open', 'Once the salary stops, the bank may treat it like any other account, with a minimum.'], ['Looking only at today’s balance', 'If the rule is an average, a high balance today may not make up for three low weeks.'], ['Not reading the bank’s SMS', 'The warning is often a plain message that’s easy to miss.']],
    asks: [['Do all banks charge?', 'No. Some have dropped it. Check the list of charges on your bank’s website.'], ['The account isn’t used any more. Can they charge?', 'Not once the bank has marked it inoperative, after two years without use.'], ['Is a scholarship account safe?', 'Yes. Accounts for government scholarships must be free of a minimum balance.']],
    sources: [BANKS],
    next: ['auto-sweep', 'forgotten-bank-account'],
  },
}
