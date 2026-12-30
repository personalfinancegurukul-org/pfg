import type { Article } from './index.ts'

const SMALL: [string, string, string] = ['Government Savings Promotion General Rules, 2018 (National Savings Institute, PDF)', 'https://www.nsiindia.gov.in/writereaddata/FileUploads/genralruleEnglish.pdf', '']
const SEBI: [string, string, string] = ['SEBI: nominees for demat accounts and mutual funds (PDF)', 'https://www.sebi.gov.in/sebi_data/attachdocs/jun-2026/1780397706130.pdf', '29 May 2026']
const EPF: [string, string, string] = ['EPF Scheme, 2026 (Gazette of India, PDF)', 'https://egazette.gov.in/WriteReadData/2026/273957.pdf', '29 June 2026']
const BANK: [string, string, string] = ['RBI: nominees for accounts and lockers', 'https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12919&Mode=0', '28 October 2025']

export const family: Record<string, Article> = {
  'ppf-nominee': {
    group: 'family', title: 'PPF nominee: why you need one', end: 'why you need one', art: 'grow', covers: 'T003',
    about: 'You can name up to four people for your PPF. Without a nominee, a family may need a court paper for more than ₹5 lakh. See how it works.',
    answer: 'You can name up to **four people** for your PPF. Without a nominee, your family may need a paper from a court. After 15 years of saving, that’s a hard way to end. Tap to compare.',
    demo: { ask: 'Is there a nominee on the PPF?', picks: [
      { button: 'Yes', says: 'One form and the proof of death.', list: ['The nominee fills in Form 11', 'They add the death certificate', 'The bank or post office pays them'], note: 'If there are more nominees, each gets their share.' },
      { button: 'No, up to ₹5 lakh', says: 'More papers, and usually a wait.', list: ['The claim form and death certificate', 'The original passbook', 'Three signed statements about the claim'], note: 'This way opens six months after the death, if there’s no will or court paper.' },
      { button: 'No, over ₹5 lakh', says: 'The family needs a court paper.', list: ['A succession certificate from a court', 'The claim form, death certificate and passbook'], note: 'This can take months and cost money.' },
    ] },
    parts: [
      ['It’s the same for other small savings', 'These rules also cover the other government savings schemes at the post office or bank, such as NSC and the senior citizens’ scheme. Each account needs its own nominee.'],
      ['Add or change a nominee', { steps: ['Look at your PPF passbook or statement. Is there a name?', 'If not, ask your bank or post office for **Form 10**. Some banks let you do it online.', 'Write up to four names and a share for each. With no shares, everyone gets the same.', 'For a child, name an adult who will receive the money for them.', 'Ask for proof that it’s been recorded.'] }],
      ['What the nominee can’t do', 'They can’t go on using your PPF as their own. They claim the balance, and the account ends.', 'And being a nominee may not make them the owner. The legal heirs may have a right to the money. See our guide on nominees and legal heirs.'],
    ],
    says: ['Thomas', 'My PPF is older than my son. I checked it last week. No nominee! Fixed in one visit.'],
    mistakes: [['Thinking the bank account’s nominee also covers the PPF', 'It doesn’t. The PPF is a separate account with its own form.'], ['Not telling anyone it exists', 'Write down which bank or post office has it, and tell someone you trust.'], ['Leaving the name of someone who has died', 'If all your nominees have died, there’s no nominee any more.']],
    asks: [['Can I change the nominee later?', 'Yes. Fill in Form 10 again.'], ['Is a witness needed?', 'Only if you use a thumbprint. Then two people must sign.'], ['What if one of my nominees dies before me?', 'Their share goes to the others you named.']],
    sources: [SMALL],
    next: ['nominee-or-legal-heir', 'check-all-nominees'],
  },
  'demat-mutual-fund-nominee': {
    group: 'family', title: 'Nominee for shares and mutual funds', end: 'and mutual funds', art: 'style-3', covers: 'T005 T015',
    about: 'You can name up to three people for a demat account or mutual fund. The rules changed on 1 September 2026. See how to add one online.',
    answer: 'You can name up to **three people** for a demat account or a mutual fund folio. You only need their name and how they’re related to you. It’s online, and it takes a few minutes.',
    demo: { ask: 'What kind of account is it?', picks: [
      { button: 'New, only in my name', says: 'Name someone, or say no in writing.', list: ['You must choose one of the two', 'You can change your mind later'], note: 'For accounts opened on or after 1 September 2026.' },
      { button: 'Old, only in my name', says: 'Add a nominee now.', list: ['You’ll get reminders twice a year if there’s none', 'The app will also remind you when you log in'], note: 'The same simple form works for old accounts.' },
      { button: 'Joint', says: 'A nominee is your choice.', list: ['Everyone on the account must agree', 'This is so even if one person can use it alone'], note: 'It still helps, in case both of you die.' },
    ] },
    parts: [
      ['What you have to fill in', ['the person’s name', 'how they’re related to you', 'their date of birth, if they’re under 18'], 'Phone number, email, ID and share are up to you. But **add the phone number**: then someone can call them.'],
      ['How the shares work', 'You can say how much each person gets. If you don’t, it’s split equally.', 'When you die, the nominees can keep the account going together, or each can open their own.'],
      ['Do it today', { steps: ['Open your broker’s app or the mutual fund’s website.', 'Look for “Nominee” in your profile.', 'Add the names and confirm with the OTP.', 'Save the message that says it’s done. They have to give you one.', 'Do the same for every demat account and every fund company.'] }],
      ['How the family claims', 'They tell the broker or fund company, and give the death certificate and their own details. With no nominee, the heirs may have to bring legal or court papers, and it takes longer.', 'Unclaimed investments can in the end move to a government fund. The family can still claim from there, but it’s a long road.'],
    ],
    says: ['Meera', 'Three funds, three nominees, ten minutes. My tea was still warm.'],
    mistakes: [['Believing old articles that say ten nominees', 'That was an earlier plan. It’s three since 1 September 2026.'], ['Thinking the nominee becomes the owner', 'The Supreme Court said in 2023 that for shares, the legal heirs keep their rights. If it matters who owns them, write a will.'], ['Choosing “no nominee” just to finish the form faster', 'It takes one minute more to add a name.']],
    asks: [['Do I need a witness?', 'Not if you sign or do it online. With a thumbprint, two people must sign.'], ['How often can I change it?', 'As often as you like.'], ['Will my account be blocked without a nominee?', 'SEBI’s new rules speak of reminders, not of blocking the account.']],
    sources: [SEBI, ['Supreme Court: nominees and shares (PDF)', 'https://api.sci.gov.in/supremecourt/2017/3101/3101_2017_7_1501_49073_Judgement_14-Dec-2023.pdf', '14 December 2023']],
    next: ['nominee-or-legal-heir', 'mutual-funds'],
  },
  'check-all-nominees': {
    group: 'family', title: 'Check all your nominees in one go', end: 'in one go', art: 'road-1', covers: 'T007 T008 T010 T150',
    about: 'Bank, PF, PPF, shares and insurance each have their own nominee. Use this short list to check them all, and see when to change a name.',
    answer: 'One nominee doesn’t cover everything. **Each account, fund and policy has its own.** Tap to see what each one allows, then go down the list once.',
    demo: { ask: 'What are you checking?', picks: [
      { button: 'Bank and FD', says: 'Up to four people.', list: ['Together with shares, or one after another', 'Lockers: only one after another'], note: 'Look for “Nomination Registered” in the passbook.' },
      { button: 'PF', says: 'Family only, if you have one.', list: ['Name them again after your wedding', 'You choose the shares'], note: 'Do it on EPFO’s member website.' },
      { button: 'PPF', says: 'Up to four people.', list: ['One form at the bank or post office', 'The same for other post office savings'], note: 'It’s called Form 10.' },
      { button: 'Shares and funds', says: 'Up to three people.', list: ['Name and relation are enough', 'Do it for each demat account and fund company'], note: 'The limit is three since 1 September 2026.' },
    ] },
    parts: [
      ['The list', { steps: ['Every bank account and FD', 'Your bank locker', 'PF, for each UAN', 'PPF and post office savings', 'NPS', 'Demat accounts and mutual funds', 'Each life insurance policy', 'Accident cover, also from your job or bank card'] }, 'Write the nominee’s name beside each one. An empty space is your next job.'],
      ['When to look again', ['after a wedding or a divorce', 'after a child is born', 'after someone in the family dies', 'when you change jobs', 'once a year, on a day you’ll remember']],
      ['After a wedding', 'Two things to know:', ['Your **PF nominee has to be named again**. The old one stops counting.', 'If you change your name, update your ID first, then the bank, then the rest. Names that don’t match slow down a claim.']],
      ['Can they be different people?', 'Yes. You can name your wife for the bank, your son for the PPF and your mother for a policy. Only the PF has a list of who is allowed.', 'But a nominee may not be the owner in the end. If you want to decide who owns what, ask a lawyer about a will.'],
    ],
    says: ['Farida', 'I do it on my birthday. One chai, one list, done for the year.'],
    mistakes: [['Checking only the bank', 'For many families, the PF and the insurance are the biggest amounts.'], ['Keeping the list to yourself', 'A list nobody can find helps nobody. Tell one person where it is.'], ['Writing passwords on the list', 'Names of banks and companies are enough. Leave out PINs, passwords and OTPs.']],
    asks: [['How long does it take?', 'Most of it is online. Plan an hour, and maybe one visit to the bank.'], ['Must my nominee sign?', 'Usually not. But tell them, so they know what to do.'], ['Can a friend be a nominee?', 'For a bank account or a fund, yes. For the PF, only if you have no family under its rules.']],
    sources: [BANK, EPF, SMALL, SEBI],
    next: ['bank-account-nominee', 'epf-nomination', 'demat-mutual-fund-nominee'],
  },
}
