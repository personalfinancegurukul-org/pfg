import type { Article } from './index.ts'
import { CREDIT, PREPAY } from './links.ts'

export const loans2: Record<string, Article> = {
  'check-credit-score': {
    group: 'loans', title: 'Check your credit score for free', end: 'for free', art: 'style-3', covers: 'T067 T068 T112',
    about: 'Each credit company must give you one free full report a year. See how to get it, what lowers a score and how to fix a mistake.',
    answer: 'You can get **one free full report a year from each credit company**. It shows every loan and card in your name, and checking it yourself doesn’t lower your score.',
    demo: { ask: 'Your score has dropped. What happened?', picks: [
      { button: 'Late payment', says: 'The most common reason.', list: ['Pay it now', 'Then pay on time for some months'], note: 'Automatic payment stops it from happening again.' },
      { button: 'Card almost full', says: 'You’re using too much of your limit.', list: ['₹45,000 owed on a ₹50,000 limit is 90%', 'Try to stay under about 30%'], note: 'That’s a common guide, not a rule.' },
      { button: 'Many applications', says: 'It looks like you need money badly.', list: ['Each lender you ask looks at your report', 'Ask fewer, and wait between them'], note: 'Looking at your own report doesn’t count.' },
      { button: 'A loan that isn’t mine', says: 'A mistake, or fraud.', list: ['Complain to the credit company and the lender', 'If it’s fraud, call 1930 too'], note: 'This is why you should look once a year.' },
    ] },
    parts: [
      ['Get your report', { steps: ['Go to the website of a credit company: CIBIL, Experian, Equifax or CRIF High Mark.', 'Look for the free yearly report. Skip the paid plans.', 'Enter your details and the OTP.', 'Read the names of all lenders. Do you know each one?', 'Look at one company every three months. That way you check four times a year, for free.'] }],
      ['What is a score?', 'A number from 300 to 900. It tells a lender how likely you are to pay on time. About 750 and above usually helps. A higher score can mean a cheaper loan.'],
      ['Found a mistake?', 'Report it to the credit company on its website, with proof. They have **30 days** to sort it out. After that, you should get ₹100 for each day of delay.'],
    ],
    says: ['Arnav', 'There was a loan for a fridge. I don’t own a fridge that nice.'],
    mistakes: [['Paying someone to “repair” your score', 'Nobody can remove a true entry. Only paying on time helps.'], ['Never having any credit', 'No history can also mean no score. A card you pay in full builds one.']],
    asks: [['How long does it take to improve?', 'Usually some months of paying on time. Bad entries fade slowly.'], ['Do all four show the same number?', 'No. Each works it out in its own way, so small differences are normal.']],
    sources: [CREDIT], next: ['missed-card-payment', 'loan-guarantor'],
  },
  'personal-loan-or-card-loan': {
    group: 'loans', title: 'Personal loan or credit card loan?', end: 'credit card loan?', art: 'style-0', covers: 'T069',
    about: 'Compare the total you pay back, not the EMI. A ₹1 lakh example with three choices, and four questions to ask before you borrow.',
    answer: 'Don’t compare EMIs. **Compare the total you pay back.** A personal loan is usually much cheaper than leaving the money on your card.',
    demo: { ask: 'You need ₹1,00,000 for one year.', picks: [
      { button: 'Personal loan, 14%', says: 'You pay back about ₹1,07,700.', list: ['EMI about ₹8,980'], note: 'Assumed rate. Add the fee: 2% is ₹2,000 more.' },
      { button: 'Card EMI, 18%', says: 'You pay back about ₹1,10,000.', list: ['EMI about ₹9,170'], note: 'Assumed rate. There’s tax on the interest and often a fee.' },
      { button: 'Left on the card, 42%', says: 'You pay back about ₹1,24,200.', list: ['If you pay about ₹10,350 a month'], note: 'Assumed 3.5% a month. This is the most expensive way.' },
    ] },
    parts: [
      ['Four questions before you borrow', { steps: ['How much do I pay back in total, with all fees and tax?', 'What does it cost to pay it off early?', 'Is the money cut from the loan before I get it?', 'Can I still pay the EMI if I lose my job for two months?'] }, 'By RBI’s rules, the lender must give you a one-page **Key Facts Statement** with the yearly cost (APR). Compare that number.'],
      ['Is there something cheaper?', ['a loan against your own FD', 'a gold loan, if you’re sure you can repay', 'an advance from your employer', 'waiting three months and saving']],
      ['A trap: the longer loan', '₹1,00,000 at 14% for one year costs about ₹7,700 in interest. For three years, the EMI falls to about ₹3,420, but the interest is about ₹23,000.'],
    ],
    says: ['Meera', '“Only ₹3,420 a month!” they said. I asked for how many months. They went quiet.'],
    mistakes: [['Taking the biggest loan they offer', 'Borrow what you need, not what they allow.'], ['Using loan apps you’ve never heard of', 'Check on RBI’s website who the real lender is.']],
    asks: [['Does the loan hurt my score?', 'Asking many lenders can. Paying on time helps.'], ['Is “no cost EMI” really free?', 'Often not. See our guide on EMI or paying in full.']],
    sources: [], next: ['emi-or-full-payment', 'credit-card-minimum-due'],
  },
  'prepay-home-loan': {
    group: 'loans', title: 'Pay a home loan early: is it wise?', end: 'is it wise?', art: 'place-0', covers: 'T070 T131',
    about: 'No charge on floating loans since January 2026. See what one extra payment of ₹2 lakh saves, and whether to cut the years or the EMI.',
    answer: 'Yes, you can, and for a floating-rate loan taken by a person for a home, **the bank can’t charge you for it**. An early extra payment saves the most.',
    demo: { ask: '₹30 lakh, 20 years, 8.5%. You pay ₹2 lakh extra after year 2.', picks: [
      { button: 'Do nothing', says: 'Interest in all: about ₹32.5 lakh', list: ['EMI ₹26,035 for 20 years'], note: 'More than you borrowed.' },
      { button: 'Fewer years', says: 'You save about ₹6.3 lakh.', list: ['Same EMI', 'Done about 2 years and 8 months sooner'], note: 'Assumed: the rate stays at 8.5%.' },
      { button: 'Smaller EMI', says: 'You save about ₹1.9 lakh.', list: ['EMI falls by about ₹1,810', 'The end date stays the same'], note: 'Choose this only if the EMI is too heavy.' },
    ] },
    parts: [
      ['Why early is better', 'In the first years, most of each EMI is interest. Anything extra goes straight to the loan itself, and you never pay interest on that part again.'],
      ['Before you do it', { steps: ['Pay off cards and personal loans first. They cost much more.', 'Keep your emergency money. You can’t easily get it back from a house.', 'Ask the bank: “Please keep the EMI and cut the years.” Get it in writing.', 'Ask for a new schedule and check it.'] }],
      ['The rule on charges', 'For loans with a **floating** rate to individuals, not for business, there’s no charge for paying early. It applies to loans given or renewed from 1 January 2026, and banks already followed the same for older home loans. With a **fixed** rate, there may be a charge. Read your papers.'],
    ],
    says: ['Farida', 'One bonus, one payment, almost three years less. I can’t think of a better bonus.'],
    mistakes: [['Putting in every rupee you have', 'Then the next hospital bill goes on a card at 42%.'], ['Not saying what you want', 'Some banks lower the EMI if you don’t ask.']],
    asks: [['Is investing better than paying early?', 'Nobody knows in advance. Paying early gives a sure saving. Investing may give more, or less.'], ['Is there a smallest amount?', 'The rules set no waiting time. Ask your bank about the smallest payment.']],
    sources: [PREPAY], next: ['home-loan-balance-transfer', 'emergency-fund'],
  },
  'emi-or-full-payment': {
    group: 'loans', title: 'EMI or full price: what’s cheaper?', end: 'what’s cheaper?', art: 'style-2', covers: 'T071',
    about: 'A ₹30,000 phone on EMI can cost ₹2,000 to ₹3,000 more. See why no cost EMI is not always free, and when an EMI is fine.',
    answer: 'Paying in full is almost always cheaper. With **“no cost EMI”**, look for the discount you lose, the fee and the tax. Tap to compare a ₹30,000 phone.',
    demo: { ask: 'How do you pay for a ₹30,000 phone?', picks: [
      { button: 'In full', says: '₹28,500', list: ['With a ₹1,500 discount', 'And it’s yours'], note: 'A made-up offer. Ask in the shop.' },
      { button: '“No cost” EMI', says: 'About ₹30,650', list: ['₹5,000 a month for 6 months', 'Fee of ₹300, and tax on the hidden interest and fee'], note: 'You also lose the ₹1,500 discount.' },
      { button: 'Normal EMI, 16%', says: 'About ₹32,660', list: ['About ₹2,722 a month for 12 months'], note: 'Assumed rate. There may be a fee too.' },
    ] },
    parts: [
      ['How can “no cost” cost something?', 'The bank still charges interest. The shop takes the same amount off the price, so it looks like zero. But you pay tax on that interest, often a fee, and you miss the cash discount.'],
      ['When an EMI is fine', ['you need it for work or health, not for fun', 'the total is close to the cash price', 'all your EMIs together are well under a third of your pay', 'you still have emergency money']],
      ['The other way round', { steps: ['Pay the EMI to yourself first: ₹5,000 a month.', 'After six months you have ₹30,000.', 'Often the phone is cheaper by then.', 'Pay in full and take the discount.'] }],
    ],
    says: ['Arnav', 'I saved for six months. By then the phone was ₹4,000 cheaper, and I almost didn’t want it.'],
    mistakes: [['Asking “can I pay the EMI?”', 'Ask “would I pay this price in cash?”'], ['Having five small EMIs', '₹2,000 five times is ₹10,000 a month.']],
    asks: [['Can I return a phone bought on EMI?', 'Yes, by the shop’s rules. Check that the bank stops the EMI. The fee often isn’t returned.'], ['Does an EMI affect my score?', 'It’s a loan. Paying on time helps, paying late hurts.']],
    sources: [], next: ['personal-loan-or-card-loan', 'track-your-spending'],
  },
  'loan-guarantor': {
    group: 'loans', title: 'Asked to sign as a loan guarantor?', end: 'a loan guarantor?', art: 'bench', covers: 'T072',
    about: 'If they do not pay, you must. It is on your credit record too. What to ask before you sign, and kind ways to say no.',
    answer: 'You’re not just helping with a form. **If they don’t pay, you have to.** The loan can show on your credit record too, and make your own loan harder.',
    demo: { ask: 'Your friend’s loan is ₹5 lakh. What happens to you?', picks: [
      { button: 'They pay on time', says: 'Mostly nothing.', list: ['But a bank may count it when you ask for a loan'], note: 'For as long as their loan runs.' },
      { button: 'They pay late', says: 'Your record can suffer too.', list: ['You may not even hear about it', 'Check your credit report'], note: 'Ask to see their payments every few months.' },
      { button: 'They stop paying', says: 'The bank can ask you for all of it.', list: ['What’s left, with interest and fees', 'It doesn’t have to wait until it has tried everything with them'], note: 'And the friendship is at risk too.' },
    ] },
    parts: [
      ['Three questions before you sign', { steps: ['Could I pay this whole loan myself?', 'Would I give this person the same money as a gift?', 'Do I need a loan of my own in the next years?'] }, 'If one answer is wrong, don’t sign.'],
      ['How to say no kindly', ['“I’ve promised my family not to sign for anyone.”', '“I can’t sign, but I can help you with ₹5,000.”', '“Let’s look for a smaller loan together.”']],
      ['Already signed?', ['Get a copy of the papers.', 'Ask your friend to share the payment messages.', 'Look at your credit report twice a year.', 'You can ask the bank to let you go, but it will usually want another guarantor.']],
    ],
    says: ['Gurpreet', 'I signed for a cousin. I paid eleven EMIs for a car I never sat in.'],
    mistakes: [['Signing because it’s “only a formality”', 'It’s a promise the bank can take to court.'], ['Thinking it ends when you fall out', 'It ends when the loan is paid.']],
    asks: [['Is a guarantor the same as a co-borrower?', 'No. A co-borrower owes from day one. A guarantor pays when the borrower doesn’t. But both can end up paying everything.'], ['Can I get my money back from my friend?', 'By law you can ask for it. In real life, it’s hard.']],
    sources: [['What a guarantor owes, explained by iPleaders (a law blog)', 'https://blog.ipleaders.in/everything-need-know-contract-guarantee/', '']], next: ['check-credit-score', 'loans-after-death'],
  },
}
