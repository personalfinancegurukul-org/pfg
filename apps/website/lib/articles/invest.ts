import type { Article } from './index.ts'

export const invest: Record<string, Article> = {
  'find-old-mutual-funds': {
    group: 'invest', title: 'Find old mutual funds you forgot', end: 'you forgot', art: 'evening', covers: 'T075',
    about: 'Changed your phone, email or address? Search with your PAN on MITRA for free. See how to find them and get your name back on them.',
    answer: 'There’s a free search called **MITRA** on mfcentral.com. It looks for mutual funds that nobody has touched for **ten years**. You need your PAN, old email or phone number.',
    demo: { ask: 'What do you remember?', picks: [
      { button: 'My PAN was on it', says: 'Ask for one statement of all funds.', list: ['On mfcentral.com, with your PAN and an OTP'], note: 'It shows newer ones too, not only the old.' },
      { button: 'It’s very old', says: 'Use MITRA.', list: ['Search with name, old email, phone or PAN', 'It tells you which fund company to ask'], note: 'Before 2007, funds often had no PAN.' },
      { button: 'It was my father’s', says: 'Search with his details.', list: ['Then ask the fund company for the claim form', 'You’ll need the death certificate'], note: 'Look for old letters and yearly statements too.' },
    ] },
    parts: [
      ['Get it back', { steps: ['Search and note the fund company and the folio number.', 'Write to the company, or visit it with your PAN and ID.', 'Update your phone, email, address and bank.', 'Complete the KYC, if they ask.', 'Add a nominee.', 'Then decide: keep it or sell it. There’s no hurry.'] }],
      ['Why it was lost', ['a new phone or email', 'a move, so letters came back', 'the agent who sold it is gone', 'it was in cash or by cheque, long ago']],
      ['Is the money still there?', 'Yes. If it wasn’t sold, it stayed invested all these years. It may have grown or fallen. If a payment to you didn’t arrive, it’s kept for you, and you can claim it.'],
    ],
    says: ['Thomas', 'I found ₹5,000 from 1998. It had been busier than I was.'],
    mistakes: [['Paying an agent a share of it', 'The search and the claim are free.'], ['Typing your PAN into any “find your money” site', 'Go to mfcentral.com yourself.']],
    asks: [['Nothing came up. Is it gone?', 'Not surely. Try your old email, old phone number, and another spelling of your name.'], ['Do I pay tax?', 'Only when you sell, on the profit.']],
    sources: [['SEBI’s search for old mutual funds (Tribune, a newspaper)', 'https://www.tribuneindia.com/news/business/sebi-launches-platform-to-help-investors-trace-inactive-mf-folios', ''], ['MF Central', 'https://www.mfcentral.com/', '']], next: ['one-investment-statement', 'demat-mutual-fund-nominee'],
  },
  'unclaimed-insurance': {
    group: 'invest', title: 'Is there insurance money for you?', end: 'money for you?', art: 'road-5', covers: 'T076',
    about: 'Every insurer must let you search for unclaimed money on its website. See how to look for your own or a parent’s old policy, for free.',
    answer: 'Insurance companies hold money that nobody has asked for. **Every insurer has a free search on its website.** You need a name and a date of birth, or the policy number.',
    demo: { ask: 'Whose policy is it?', picks: [
      { button: 'Mine', says: 'It may have ended.', list: ['Policies end, and the cheque goes to your old address', 'Search on the insurer’s website'], note: 'Try your name as it was then.' },
      { button: 'A parent who died', says: 'Search with their name and birth date.', list: ['Then ask for the claim form', 'Look for premiums in old bank statements'], note: 'See our guide on claiming life insurance.' },
      { button: 'I don’t know the company', says: 'Start with IRDAI’s list.', list: ['bimabharosa.irdai.gov.in links to each insurer’s search', 'Begin with the big and old ones'], note: 'It takes an evening, and it’s free.' },
    ] },
    parts: [
      ['Where to look for clues', ['old bank statements and passbooks', 'tax papers, as premiums were often listed', 'calendars and diaries from insurance companies', 'the employer, for group cover', 'the home loan papers']],
      ['Found something?', { steps: ['Write down the policy number and the amount.', 'Ask the company what papers it needs.', 'Give your ID and bank details, at the company’s own office or website.', 'Note the date. Complain if you hear nothing for a month.'] }],
      ['What happens after ten years?', 'The money moves to a government fund for older people. **You can still claim it** through the insurance company, for up to 25 years. So don’t think it’s too late.'],
    ],
    says: ['Farida', 'My grandmother had a policy in a biscuit tin. Under the buttons.'],
    mistakes: [['Believing a call: “You have ₹4 lakh, pay a fee first”', 'It’s a scam. No insurer asks you to pay to get your money.'], ['Searching one spelling only', 'Try Mohammed, Mohammad and Md.']],
    asks: [['Which amounts are listed?', 'Insurers have to show ₹1,000 and more.'], ['What if the company has a new name?', 'The new one took over the old policies. IRDAI’s list helps.']],
    sources: [['Finding unclaimed insurance money (Upstox News)', 'https://upstox.com/news/personal-finance/insurance/how-to-find-and-claim-your-unclaimed-insurance-amounts-key-fa-qs-answered/article-186403', ''], ['IRDAI: Bima Bharosa', 'https://bimabharosa.irdai.gov.in/', '']], next: ['life-insurance-claim', 'unclaimed-dividends'],
  },
  'one-investment-statement': {
    group: 'invest', title: 'See all investments in one place', end: 'in one place', art: 'style-3', covers: 'T077 T078',
    about: 'A free statement called CAS lists your mutual funds, shares and bonds together, by PAN. See how to get it and what to check in it.',
    answer: 'There’s a free paper called **CAS**. It lists the mutual funds, shares and bonds you hold with your PAN, across all companies. It comes by email.',
    demo: { ask: 'What do you have?', picks: [
      { button: 'A demat account', says: 'NSDL or CDSL sends it.', list: ['Shares, bonds and funds together', 'Each month in which something happened, or else twice a year'], note: 'Search your email for “consolidated account statement”.' },
      { button: 'Only mutual funds', says: 'Ask on mfcentral.com.', list: ['Enter your PAN and the OTP', 'Choose the detailed statement'], note: 'It comes from CAMS and KFintech, who keep the records.' },
      { button: 'FDs, PF or gold', says: 'They’re not in it.', list: ['Write them on your own page'], note: 'See our guide on putting your papers in order.' },
    ] },
    parts: [
      ['Five things to check', { steps: ['Do I know every line?', 'Is anything missing? It may be under another PAN or have none.', 'Is the nominee there for each?', 'Are my phone and email right?', 'Do I have five funds that all do the same thing?'] }],
      ['Opening the file', 'It’s a PDF with a password. Usually it’s your PAN in capital letters. The email says so.'],
      ['It’s also a safety check', 'If something was sold and you didn’t do it, you’ll see it here. Write to your broker or fund company the same day, and to SEBI on its SCORES website if they don’t help.'],
    ],
    says: ['Arnav', 'I thought I had two funds. I have seven. Apparently I say yes a lot.'],
    mistakes: [['Deleting the email because it looks boring', 'It’s the best page about your money you’ll get all month.'], ['Forwarding it to an “adviser” you don’t know', 'It shows all you own.']],
    asks: [['Is it really free?', 'Yes.'], ['My wife and I invest together. Is it one statement?', 'It goes by the PAN of the first holder. So each of you may get your own.']],
    sources: [['CDSL: questions about the CAS', 'https://www.cdslindia.com/cas/FAQ.html', ''], ['SEBI for investors: the CAS', 'https://investor.sebi.gov.in/consolidated_account_statement.html', '']], next: ['organise-investment-records', 'find-old-mutual-funds'],
  },
  'unclaimed-dividends': {
    group: 'invest', title: 'Get back old shares and dividends', end: 'shares and dividends', art: 'train', covers: 'T079 T140',
    about: 'Dividends nobody claims for 7 years go to a government fund, IEPF, with the shares. You can claim them back for free. See the steps.',
    answer: 'If a dividend isn’t claimed for **seven years in a row**, the money and the shares go to a government fund called IEPF. **They’re still yours.** You can claim them, free of charge.',
    demo: { ask: 'How long has it been?', picks: [
      { button: 'Under 7 years', says: 'Ask the company.', list: ['Write to its registrar (RTA)', 'Update your bank details, so the next one arrives'], note: 'The company’s website has a list of unpaid dividends.' },
      { button: 'Over 7 years', says: 'Claim it from IEPF.', list: ['Search by name on the IEPF website', 'Fill in form IEPF-5 online'], note: 'There’s no fee for the form.' },
      { button: 'Paper shares', says: 'They must become digital.', list: ['Open a demat account', 'Ask the registrar how to convert them'], note: 'Old papers can be worth a lot. Don’t throw them away.' },
    ] },
    parts: [
      ['Claiming from IEPF', { steps: ['Get your papers from the company first: it confirms that it’s yours.', 'Fill in form IEPF-5 on the government’s website.', 'Send the signed papers to the company’s nodal officer.', 'The company checks them and sends a report.', 'The shares come to your demat account and the money to your bank.'] }, 'It can take many months. Keep the number of your claim.'],
      ['Is it from a parent?', 'You can claim as nominee or heir. The company tells you which papers it needs. Do this first, and IEPF after it.'],
      ['Stop it from happening again', ['one bank account for all dividends', 'the right phone, email and address', 'a nominee', 'look at your CAS twice a year']],
    ],
    says: ['Thomas', 'My father bought ten shares and told nobody. We found them behind a photo of him.'],
    mistakes: [['Giving 20% to a “recovery agent”', 'You can do it yourself. If you want help, pay a fixed fee to someone you know.'], ['Sending the originals without a copy', 'Scan everything first.']],
    asks: [['Will I get the dividends of all these years?', 'You can claim what was moved to the fund for you.'], ['The company doesn’t exist any more. What now?', 'It may have a new name or belong to another one. Search the old name on the stock exchange’s website.']],
    sources: [['Claiming from IEPF, step by step (RTI Wiki)', 'https://righttoinformation.wiki/claim-unclaimed-shares-dividends-iepf-5-india', '']], next: ['one-investment-statement', 'demat-mutual-fund-nominee'],
  },
  'organise-investment-records': {
    group: 'invest', title: 'Put your investment papers in order', end: 'in order', art: 'learn', covers: 'T081 T082',
    about: 'One page that shows all you have, what each part is for and where the papers are. Six columns to copy, and what to keep for how long.',
    answer: 'You need **one page and one folder**. The page says what you have and what it’s for. The folder has the proof. An hour now saves days later.',
    demo: { ask: 'What goes on the page?', picks: [
      { button: 'What and where', says: '“PPF, State Bank, Pune”', list: ['Name, company, last four digits', 'No passwords'], note: 'One line for each.' },
      { button: 'What it’s for', says: '“Tara’s college, 2036”', list: ['Every investment needs a job', 'No job? Ask why you have it'], note: 'This also stops you from selling in a panic.' },
      { button: 'Who gets it', says: '“Nominee: Meera”', list: ['Check it, don’t guess', 'Write down when you checked'], note: 'The most often empty column.' },
    ] },
    parts: [
      ['The six columns', { steps: ['What it is', 'Where it is', 'How much, and on which date', 'What it’s for, and when', 'The nominee', 'Where the paper or login is (not the password)'] }],
      ['What to keep', ['**Until you sell, and some years after:** proof of what you paid. You need it for tax.', '**For at least seven years:** tax returns and their papers.', '**Always:** property papers, policies that still run, your will.', '**Throw away:** monthly statements, once you have the yearly one.']],
      ['Too many small things?', 'A made-up example: nine funds, three demat accounts and four FDs, for ₹3 lakh in all. Fewer are easier to watch. But look at tax and exit fees before you sell anything.'],
    ],
    says: ['Meera', 'If it doesn’t fit on one page, I have too many. That’s my whole system.'],
    mistakes: [['Keeping it only in your head', 'Your head isn’t a folder your family can open.'], ['Making a perfect sheet and never updating it', 'Twice a year is enough. Write the date on top.']],
    asks: [['Is an app better?', 'It’s handy, but it may see all you own, and it can close. Keep your own page too.'], ['Digital or paper?', 'Both. Scan the important ones and lock the folder.']],
    sources: [], next: ['family-money-folder', 'one-investment-statement'],
  },
}
