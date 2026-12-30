import type { Article } from './index.ts'
import { PPF, RATES } from './links.ts'

export const retire2: Record<string, Article> = {
  'check-epf-balance': {
    group: 'retire', title: 'Check your PF balance in 2 minutes', end: 'in 2 minutes', art: 'style-2', covers: 'T043',
    about: 'Use the UMANG app, EPFO’s website, an SMS or a missed call. See what to look for and what to do if your employer did not pay in.',
    answer: 'Give a **missed call to 9966044425** from the phone number linked to your PF, and the balance comes by SMS. To see every month, open the passbook.',
    demo: { ask: 'How do you want to check?', picks: [
      { button: 'Missed call', says: '9966044425', list: ['From your registered number', 'It cuts by itself, then an SMS comes'], note: 'Your UAN must be active and linked to your ID.' },
      { button: 'SMS', says: 'Send EPFOHO UAN ENG to 7738299899', list: ['For Hindi, write HIN instead of ENG'], note: 'A normal SMS charge may apply.' },
      { button: 'App or website', says: 'See the full passbook.', list: ['UMANG app, then EPFO', 'Or the passbook on EPFO’s website, with your UAN'], note: 'This is the best one. You see each month.' },
    ] },
    parts: [
      ['What to look for', { steps: ['Is there an entry for every month you worked?', 'Is there a part from you and a part from your employer?', 'Does your part match your payslip?', 'Is last year’s interest there?', 'Do you see old jobs that were never moved?'] }],
      ['A month is missing', 'It can take some weeks to show. If more than two months are missing, ask HR in writing. If it was cut from your salary but never paid in, complain on EPFO’s website, under grievances.'],
      ['Why is the employer’s part smaller?', 'Part of what your employer pays goes to your pension (EPS). It’s shown in its own column.'],
    ],
    says: ['Meera', 'I check it in April and October. It’s the only balance that has never gone down.'],
    mistakes: [['Giving your UAN and OTP to an agent', 'Checking is free. You don’t need help from strangers.'], ['Only looking at the total', 'A missing month hides inside a big number.']],
    asks: [['I don’t know my UAN. Where is it?', 'On your payslip, or ask HR.'], ['When does the interest come?', 'Once a year, and often some months late. You don’t lose any.']],
    sources: [['How to check a PF balance (Policybazaar, a seller’s page)', 'https://www.policybazaar.com/life-insurance/pension-plans/articles/epf-balance-check/', '']], next: ['transfer-old-pf', 'epf-nomination'],
  },
  'ppf-or-fd': {
    group: 'retire', title: 'What is PPF? Is it better than FD?', end: 'better than FD?', art: 'grow', covers: 'T048 T049',
    about: 'PPF is locked for 15 years and tax-free. An FD is flexible and taxed. See both with ₹60,000 a year, and which one suits which goal.',
    answer: 'PPF is a government savings account for **15 years, with tax-free interest**. An FD is open to you sooner, but the interest is taxed. Many people use both.',
    demo: { ask: 'You save ₹60,000 a year for 15 years.', picks: [
      { button: 'PPF', says: 'About ₹16.3 lakh', list: ['You paid in ₹9 lakh', 'No tax on the interest'], note: 'Assumed: 7.1% for all 15 years. The rate can change every three months.' },
      { button: 'FD', says: 'About ₹13.8 lakh', list: ['You paid in ₹9 lakh', 'After tax of 20.8% on the interest'], note: 'Assumed: 6.5% before tax. With no tax to pay, the gap is much smaller.' },
    ] },
    parts: [
      ['How PPF works', ['Pay in ₹500 to ₹1,50,000 a year.', 'It runs for 15 full financial years.', 'You can borrow from it from the third to the sixth year.', 'You can take out part of it each year from the seventh.', 'After 15 years, close it, or go on in blocks of five years.', 'Open it at a bank or post office. Only one for each person.']],
      ['Which one for what?', ['**Money you may need soon:** FD.', '**A trip in two years:** FD.', '**Old age, or a small child’s college:** PPF fits.', '**Money you’re tempted to touch:** PPF. The lock helps you.']],
      ['A small trick with dates', 'PPF counts the lowest balance between the 5th and the end of the month. Pay in **before the 5th**, and that month counts.'],
    ],
    says: ['Thomas', 'Fifteen years sounded like forever. Then it was over, and I was glad.'],
    mistakes: [['Putting emergency money in PPF', 'You can’t get it all when you need it.'], ['Forgetting to pay ₹500 in a year', 'The account goes to sleep. You’ll pay a small fine to wake it.']],
    asks: [['Do I save tax by paying in?', 'Only in the old tax system. The interest is tax-free in both.'], ['Is the rate fixed?', 'No. The government looks at it every three months. Check today’s rate.']],
    sources: [PPF, RATES], next: ['ppf-nominee', 'nps-pension'],
  },
  'nps-pension': {
    group: 'retire', title: 'What is NPS, and who is it for?', end: 'who is it for?', art: 'bench', covers: 'T050 T141',
    about: 'A pension account you pay into until 60. See how much you get in cash and how much as a pension, with the rules changed in December 2025.',
    answer: 'NPS is a pension account. You pay in while you work, and it’s invested for you. At 60, **at least 20% must buy a monthly pension**, and the rest can be cash.',
    demo: { ask: 'You’re 60. How much is in it?', picks: [
      { button: '₹6 lakh', says: 'You can take all of it.', list: ['₹8 lakh or less: no pension needed'], note: 'You can still choose a pension if you like.' },
      { button: '₹20 lakh', says: 'Up to ₹16 lakh in cash.', list: ['At least ₹4 lakh buys a pension', 'It pays you every month for life'], note: 'For people outside government jobs.' },
      { button: 'I don’t need it yet', says: 'Leave it until you’re 85.', list: ['It stays invested', 'It can go up or down'], note: 'You can also take it out in parts.' },
    ] },
    parts: [
      ['Is it for you?', ['**Yes, maybe:** you work for yourself, or your job has no pension.', '**Yes, maybe:** your employer offers to pay into it. That part saves tax in the new system too.', '**Not yet:** you have card dues or no emergency money.', '**No:** you’ll need the money before 60.']],
      ['Where does the money go?', 'Into shares, company bonds and government bonds. You choose how much of each, or let it change with your age. So **the end amount isn’t promised**.'],
      ['Tax at the end', 'You can take up to 80% in cash, but the tax law so far frees only 60%. The part in between may be taxed. The pension itself counts as income. Ask before you take it out.'],
      ['Starting', { steps: ['Use the official website or your bank.', 'Have PAN, Aadhaar and a bank account ready.', 'Choose how it’s invested.', 'Add a nominee.', 'Pay in by itself each month, on salary day.'] }],
    ],
    says: ['Gurpreet', 'No company gives me a pension. So I’m my own company. The boss is strict.'],
    mistakes: [['Putting in only to save tax', 'It’s locked for a long time. Do it for old age, or not at all.'], ['Thinking the pension grows with prices', 'Many pensions stay the same for life. ₹10,000 will buy less in 15 years.']],
    asks: [['Can I take money out before 60?', 'A part, for things like illness, a home or a child’s studies, a few times.'], ['NPS or PF?', 'They’re not rivals. PF is steadier, NPS moves with the market.']],
    sources: [['NPS rules from December 2025, explained by PensionBazaar (a seller)', 'https://www.pensionbazaar.com/nps/pfrda-nps-reform/', '']], next: ['atal-pension', 'track-retirement-savings'],
  },
  'track-retirement-savings': {
    group: 'retire', title: 'Add up your retirement savings', end: 'retirement savings', art: 'road-6', covers: 'T051',
    about: 'PF, PPF, NPS and the rest on one page, once a year. A simple table to copy, and three questions that show if you are on the way.',
    answer: 'Once a year, write everything you’ve saved for old age on **one page**, and add it up. It takes 15 minutes, and it tells you if you’re on your way.',
    demo: { ask: 'A made-up page. Tap a line.', picks: [
      { button: 'PF', says: '₹4,20,000', list: ['From the EPFO passbook', 'Old jobs moved in?'], note: 'Often the biggest one, and the most forgotten.' },
      { button: 'PPF', says: '₹2,10,000', list: ['From the bank’s app or passbook'], note: 'Note the year when it ends.' },
      { button: 'NPS and funds', says: '₹1,70,000', list: ['From the NPS website and your fund statement'], note: 'This part goes up and down. Don’t panic.' },
      { button: 'Together', says: '₹8,00,000', list: ['Last year it was ₹6,50,000', 'So ₹1,50,000 more'], note: '4,20,000 + 2,10,000 + 1,70,000 = 8,00,000' },
    ] },
    parts: [
      ['Make your page', { steps: ['One line for each: name, amount, date, nominee.', 'Add only what’s really for old age. The emergency money isn’t.', 'Write last year’s total beside it.', 'Put it in your family folder.'] }],
      ['Three questions', ['Is it more than last year, and by how much?', 'Does my yearly saving grow when my pay grows?', 'At today’s costs, how many years would this pay for?'], 'In the example, with costs of ₹4,00,000 a year, ₹8,00,000 is two years. At 35 that’s a start. At 55 it’s a warning.'],
      ['If you’re behind', 'Most people are. Raise your saving by 1% or 2% of your pay each year. You’ll hardly feel it.'],
    ],
    says: ['Thomas', 'I wrote the first page at 45. It was a short page. It got better.'],
    mistakes: [['Counting the house you live in', 'You can’t eat a wall. Count it only if you’ll sell or rent it.'], ['Checking every week', 'Once a year is enough. This is slow money.']],
    asks: [['How much do I need?', 'See our guide “How much do I need to retire?”. It starts with your own costs.'], ['Is there one website for all of it?', 'Not for everything. The page on paper is still the simplest.']],
    sources: [], next: ['how-much-to-retire', 'check-epf-balance'],
  },
}
