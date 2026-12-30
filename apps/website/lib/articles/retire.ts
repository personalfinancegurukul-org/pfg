import type { Article } from './index.ts'

// Read in the Gazette on 30 December 2026. EPFO's board agreed on 19 November 2026 to ease the withdrawal rules (10% to stay, a 2-month wait). Change these once that is in the Gazette
const EPF: [string, string, string] = ['EPF Scheme, 2026 (Gazette of India, PDF)', 'https://egazette.gov.in/WriteReadData/2026/273957.pdf', '29 June 2026']
const EPS: [string, string, string] = ['Employees’ Pension Scheme, 2026 (Gazette of India, PDF)', 'https://egazette.gov.in/WriteReadData/2026/273951.pdf', '29 June 2026']
const EDLI: [string, string, string] = ['PF insurance scheme (EDLI), 2026 (Gazette of India, PDF)', 'https://egazette.gov.in/WriteReadData/2026/273942.pdf', '29 June 2026']
const LIMIT: [string, string, string] = ['Wage limit of ₹25,000 (Gazette of India, PDF)', 'https://egazette.gov.in/WriteReadData/2026/276299.pdf', '17 September 2026']

export const retire: Record<string, Article> = {
  'epf-nomination': {
    group: 'retire', title: 'EPF nominee: who can you add?', end: 'who can you add?', art: 'road-6', covers: 'T002 T052',
    about: 'If you have a family, your PF nominee must be from your family. A nominee you named before your wedding no longer counts. See what to do.',
    answer: 'Your PF can go to your family quickly if you name them. But **a nominee you named before your wedding stops counting** once you marry. Tap to see what applies to you.',
    demo: { ask: 'Which one are you?', picks: [
      { button: 'Not married', says: 'It depends on who your family is.', list: ['Parents who depend on you count as family, so name them', 'With no family under the rules, you can name anyone'], note: 'Name again as soon as you marry.' },
      { button: 'Just married', says: 'Name your nominee again.', list: ['Your old nomination no longer counts', 'Add your husband or wife on the PF website'], note: 'This is so even if you had named your parents.' },
      { button: 'Married for years', says: 'Check who is on it.', list: ['See if you ever changed it after the wedding', 'Add your children too, if you want'], note: 'You can choose how much each person gets.' },
    ] },
    parts: [
      ['Who counts as family?', 'The PF rules have their own list. In short:', ['your husband or wife', 'a child under 18, a child up to 21 who is studying and depends on you, and an unmarried daughter', 'a child of any age who can’t earn because of an illness or disability', 'parents who depend on you, and for a woman, her husband’s parents too'], 'A brother or sister counts only in a few cases: you’re unmarried, your parents have died, and they’re under 18 and depend on you.'],
      ['Add or change your nominee', { steps: ['Log in to EPFO’s member website with your UAN, the 12-digit PF number on your payslip.', 'Open the part for e-nomination.', 'Add your family, then choose who gets what share.', 'Sign it online with your Aadhaar and OTP. **Without this last step, it isn’t done.**', 'Save the page that shows it’s complete.'] }, 'You can change it any time.'],
      ['If there is no nominee', 'The PF money still goes to your family, in equal shares, to the people on the list above. If there’s nobody on it, it goes to the person who has a legal right to it.', 'Once EPFO has all the papers, it must pay within 20 days.'],
      ['Your family may get more than the PF', ['**Insurance:** if a member dies while working, after 12 months in a row in a job, the family can get between ₹2.5 lakh and ₹7 lakh. You pay nothing for it.', '**Pension:** the husband or wife can get a monthly pension, and so can young children.'], 'Many families don’t know this. Tell yours.'],
    ],
    says: ['Arnav', 'I had named my father on my first day at work, years ago. I never knew a wedding changes that.'],
    mistakes: [['Leaving it to the office', 'Your employer can’t choose for you. You have to do it, on the website.'], ['Stopping before the online signature', 'If you don’t sign with the OTP, the form is only saved. It isn’t filed.'], ['Naming a friend when you have a family', 'That nomination doesn’t count.']],
    asks: [['Can I name my working brother?', 'Not if you have a family under the PF rules. He can be named only if you have none.'], ['Can I name two people?', 'Yes. You choose the share for each one.'], ['What if my nominee dies before me?', 'Their share comes back to you, and you can name someone else for it.'], ['Can a child be a nominee?', 'Yes. You can also name an adult from the family to receive the money for them.']],
    sources: [EPF, EDLI, ['Who counts as family (Upstox, a news page quoting the Code)', 'https://upstox.com/news/personal-finance/latest-updates/just-married-is-it-mandatory-to-nominate-your-spouse-under-epf-scheme-2026/article-196433/', '7 July 2026']],
    next: ['check-all-nominees', 'transfer-old-pf'],
  },
  'transfer-old-pf': {
    group: 'retire', title: 'Changed jobs? Move your old PF', end: 'Move your old PF', art: 'train', covers: 'T044 T045',
    about: 'Your PF is yours when you leave a job. Moving it keeps your savings and your years for pension together. Here is how to check it.',
    answer: 'Your PF doesn’t disappear when you leave a job. **Moving it to your new job is usually better than taking it out.** It keeps growing, and your years for a pension add up.',
    demo: { ask: 'What would you do with your old PF?', picks: [
      { button: 'Move it', says: 'Everything stays together.', list: ['The full amount goes on earning interest', 'Your years at both jobs are counted'], note: 'It can happen by itself, but check.' },
      { button: 'Leave it', says: 'It’s still yours, but easy to forget.', list: ['It goes on earning interest for now', 'Old phone numbers make it hard to reach later'], note: 'Move it when you can.' },
      { button: 'Take it out', says: 'You start again from zero.', list: ['You lose the growth on that money', 'With a new job, you usually can’t take all of it'], note: 'Tax can be taken if you withdraw early.' },
    ] },
    parts: [
      ['One number for life', 'You have one PF number, called a **UAN**. Each new job adds a new account under it. So after three jobs, you may have three accounts under one UAN.', 'Give your UAN to every new employer. Don’t let them make a second one.'],
      ['Does it move by itself?', 'Often, yes. EPFO can move it on its own once it knows for sure who you are. For that, your Aadhaar must be linked to your UAN, and your old employer must have entered your last working day.', 'It doesn’t work for everyone yet, so look.'],
      ['Check it in five minutes', { steps: ['Log in to EPFO’s member website or the UMANG app.', 'Open your passbook. Look at each old job.', 'Is there still money in an old account? Ask for a transfer on the website.', 'Is the leaving date missing? Ask your old employer to add it.', 'Look again after a few weeks.'] }],
      ['Why your years matter', 'You need **10 years** of service for the PF pension. Four years in one job and six in another make ten, if they’re joined. Take the pension part out in between, and the count starts again.'],
    ],
    says: ['Farida', 'I found money from two old jobs. Joined together, it was more than I thought.'],
    mistakes: [['Taking it out to buy something', 'A small amount today could have grown for 20 or 30 years. See our guide on compound interest.'], ['Having two UANs', 'Ask EPFO or your employer to join them.'], ['Changing your phone number and not telling EPFO', 'The OTP goes to the old number, and you can’t log in.']],
    asks: [['Is there a fee to move it?', 'No. Don’t pay anyone who says there is.'], ['My new company has no PF. What now?', 'The money stays yours. Keep your phone number and bank details up to date.'], ['Does the old account earn interest?', 'Yes. The interest stops only in some cases, such as when nobody claims it for three years after you retire at 55 or later, or move abroad for good.']],
    sources: [EPF, EPS, ['Automatic PF transfer (Outlook Money, a news page)', 'https://www.outlookmoney.com/retirement/pension/changing-jobs-epfo-now-allows-automatic-pf-transfers', '']],
    next: ['withdraw-pf-early', 'eps-pension'],
  },
  'withdraw-pf-early': {
    group: 'retire', title: 'Can I take out my PF early?', end: 'my PF early?', art: 'place-5', covers: 'T047',
    about: 'Yes, for some needs, after 12 months as a member. But a quarter of the money must stay. See the rules from June 2026 in simple words.',
    answer: 'Yes, for some needs. After 12 months as a member you can take out **up to three quarters**. The last quarter must stay, so you still have something for old age.',
    demo: { ask: 'What do you need it for? Say you have ₹4,00,000.', picks: [
      { button: 'Illness', says: 'You can take up to ₹3,00,000.', list: ['For you or your family', 'After 12 months as a member'], note: '₹1,00,000, which is 25%, must stay.' },
      { button: 'Studies or a wedding', says: 'You can take up to ₹3,00,000.', list: ['Studies: up to 10 times in all', 'A wedding: up to 5 times in all'], note: 'For you or your family, after 12 months as a member.' },
      { button: 'A home', says: 'You can take up to ₹3,00,000.', list: ['To buy, build or repair, or to repay a home loan', 'Up to 5 times in all'], note: 'After 12 months as a member.' },
      { button: 'I lost my job', says: '₹3,00,000 now, the rest later.', list: ['Most of it can come out soon', 'The rest after 12 months without a PF job'], note: 'Some cases are faster, such as being laid off.' },
    ] },
    parts: [
      ['The two simple rules', ['**12 months:** you must have been a member for a year in all, over all your jobs. If you leave a job before that, you can still take the three quarters.', '**25% stays:** a quarter of your balance can’t be taken out while you’re still working.'], 'There’s also a “special circumstances” choice, up to twice in a financial year.'],
      ['When you can take all of it', ['you retire at 55 or later', 'you can no longer work because of illness or disability', 'you move abroad for good, or for a job there', 'your employer lets you go to cut jobs, or you leave under a retirement scheme', 'you’ve had no PF job for 12 months in a row'], 'A woman who resigns to get married doesn’t have to wait the 12 months.'],
      ['This may change soon', 'On 19 November 2026, EPFO’s board agreed to make this easier: only 10% would have to stay, and the wait would be 2 months in place of 12. **It isn’t the rule yet.** The government has to publish it first. Look at EPFO’s website before you apply.'],
      ['Before you take it', { steps: ['Use your emergency money first, if you have some.', 'Take only what you need, not all you’re allowed.', 'Ask if tax will be cut. It can be, if you’ve worked for less than five years.', 'Apply on EPFO’s member website. Never through an agent.'] }],
    ],
    says: ['Gurpreet', 'I nearly took it all out for a new phone. My older self would never have forgiven me.'],
    mistakes: [['Using PF for things that can wait', 'A sale ends in a week. You may live 25 years after you stop working.'], ['Paying an agent', 'It’s free on EPFO’s website. Agents may also ask for your OTP. Never share it.'], ['Trusting an old video', 'The rules changed in June 2026. Check the date of anything you watch or read.']],
    asks: [['How long does it take?', 'EPFO must pay within 20 days of getting a complete claim.'], ['What is the smallest amount?', '₹1,000.'], ['Is taking out PF a loan?', 'No. You don’t pay it back. But that money stops growing for you.']],
    sources: [EPF, ['EPFO’s board meeting of 19 November 2026 (Legal 500, a law website)', 'https://www.legal500.com/intelligence/india/employment-and-hr/epfos-240th-board-meeting-what-the-new-pf-withdrawal-rules-mean-for-employers-and-exempted-pf-trusts', '']],
    next: ['transfer-old-pf', 'emergency-fund'],
  },
  'eps-pension': {
    group: 'retire', title: 'What is the EPS pension in your PF?', end: 'in your PF?', art: 'bench', covers: 'T046',
    about: 'Part of your employer’s PF money goes to a monthly pension. You need 10 years of service. See how much it could be, with a simple sum.',
    answer: 'Part of what your employer pays for your PF goes into a pension called **EPS**. After 10 years of service, it can pay you every month from the age of 58.',
    demo: { ask: 'How long have you worked with PF?', picks: [
      { button: 'Under 10 years', says: 'No monthly pension yet.', list: ['Keep your years when you change jobs', 'You can ask for a paper that proves them'], note: 'The paper is called a scheme certificate.' },
      { button: '14 years', says: 'About ₹3,000 a month.', list: ['₹15,000 × 14 years ÷ 70 = ₹3,000'], note: 'If your pay for pension is ₹15,000. A made-up example.' },
      { button: '19 years', says: 'About ₹4,071 a month.', list: ['₹15,000 × 19 years ÷ 70 = ₹4,071'], note: 'If your pay for pension is ₹15,000. A made-up example.' },
    ] },
    parts: [
      ['How the sum works', '**Pay for pension × years ÷ 70**', ['“Pay for pension” is your average pay over the last 60 months of service, up to a limit.', 'The limit is ₹25,000 a month since 17 September 2026. For earlier years, the lower limit of that time is used.', 'If you complete 20 years, two more years are added.']],
      ['When can it start?', ['**At 58:** the full amount.', '**From 50:** you can start early, but you lose 4% for each year before 58.', '**Up to 60:** if you wait, you gain 4% for each full year.'], 'The lowest pension is ₹1,000 a month. Starting early can make it less.'],
      ['It also protects your family', 'If a member dies, the husband or wife can get a pension, and children too. This is possible even if the member had paid in for only one month and was still working.'],
      ['Is it enough?', 'For most people, no. Even ₹4,000 a month doesn’t cover rent and food. Treat it as a small help, and build your own savings beside it.'],
    ],
    says: ['Thomas', 'Mine will pay the electricity bill and the milk. The rest I had to build myself.'],
    mistakes: [['Taking out the pension part at each job change', 'Your years go back to zero. You may never reach 10.'], ['Thinking PF and pension are the same', 'PF is a pot of money. The pension is a monthly payment, and there’s no pot to take out.']],
    asks: [['Do I pay into EPS?', 'The money comes out of your employer’s part of the PF, not from yours.'], ['Does EPS earn interest like PF?', 'No. Your pension depends on your pay and your years, not on interest.'], ['I left before 10 years. Do I lose it?', 'No. You can take a one-time amount, usually after 36 months without a payment into it, or ask for a scheme certificate and keep your years.'], ['Where do I see it?', 'Your PF passbook has a column for the pension payments.']],
    sources: [EPS, LIMIT],
    next: ['transfer-old-pf', 'how-much-to-retire'],
  },
}
