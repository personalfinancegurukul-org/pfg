import type { Article } from './index.ts'

const CARDS: [string, string, string] = ['RBI: rules for credit cards and debit cards', 'https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13155', 'updated 1 October 2026']

export const loans: Record<string, Article> = {
  'credit-card-minimum-due': {
    group: 'loans', title: 'Minimum due: the credit card trap', end: 'the credit card trap', art: 'evening', covers: 'T063',
    about: 'Paying only the minimum keeps the late fee away, but interest runs on the rest and on new spending. See the cost of a ₹20,000 bill.',
    answer: 'The minimum keeps the late fee away. **It doesn’t stop the interest.** The rest of the bill keeps growing, and even new spending starts to cost interest. Tap to compare.',
    demo: { ask: 'Your bill is ₹20,000. What do you pay?', picks: [
      { button: 'All of it', says: 'Interest: ₹0.', list: ['The bill is done', 'New spending stays free until its due date'], note: 'This is the only free way to use a card.' },
      { button: '₹2,000 a month', says: 'Over a year, and about ₹5,000 more.', list: ['It takes 13 months', 'You pay about ₹25,000 in all'], note: 'Assumed: 3.5% a month, and nothing new bought on the card.' },
      { button: 'Only the minimum', says: 'After a year, you still owe ₹16,300.', list: ['You’ve paid about ₹11,300 by then', 'The bill went down by only ₹3,700'], note: 'Assumed: the minimum is 5%, interest is 3.5% a month, and nothing new is bought.' },
    ] },
    parts: [
      ['Two numbers on your bill', ['**Total due:** everything you owe. Pay this and there’s no interest.', '**Minimum due:** the smallest amount that keeps your bill from being called late. It’s often about 5%.'], 'RBI makes banks print a warning on the bill: paying only the minimum can stretch it over months or years, with interest building on interest.'],
      ['The part people miss', 'A card gives you some free days between buying and paying. If you carry over **any** part of last month’s bill, those free days stop. Then even today’s groceries cost interest from the start.'],
      ['Already stuck? A way out', { steps: ['Stop using the card for now. Use UPI or cash.', 'Pay as much as you can above the minimum, every month.', 'Have two cards? Pay the minimum on both, and all the extra on the one with the higher rate.', 'Ask the bank to turn the bill into monthly payments at a lower rate. Ask for the full cost first.', 'When it’s cleared, set the card to pay the **total** due by itself.'] }],
      ['How high is the interest?', 'Many cards charge around 3% to 4% a month. That’s about 36% to 48% a year, even before interest on interest. Yours is printed on the bill.'],
    ],
    says: ['Arnav', 'The app said “minimum due ₹1,000” in big letters. I thought that was the bill!'],
    mistakes: [['Setting automatic payment to “minimum”', 'Check the setting in your app. Choose “total amount due”.'], ['Taking cash out with a credit card', 'There are usually no free days for cash, and there’s a fee too.'], ['Using a new card to pay the old one', 'It moves the debt. It doesn’t make it smaller.']],
    asks: [['Does paying the minimum hurt my credit score?', 'It isn’t reported as late. But owing a lot compared with your limit can pull the score down.'], ['Can the bank charge interest on its own late fees?', 'No. RBI doesn’t allow interest on unpaid fees and taxes.'], ['I can’t even pay the minimum. What now?', 'Call the bank before the due date and ask what it can offer. Don’t wait for the calls to start.']],
    sources: [CARDS],
    next: ['missed-card-payment', 'compound-interest'],
  },
  'missed-card-payment': {
    group: 'loans', title: 'Missed a credit card payment?', end: 'card payment?', art: 'style-1', covers: 'T064',
    about: 'Pay it today. Up to three days late, the bank can’t charge a late fee or report you. See what happens after that and how to stop it.',
    answer: 'Pay it today, even a part. **If you’re three days late or less**, the bank can’t charge a late fee or report you for it. Tap to see where you stand.',
    demo: { ask: 'How late are you?', picks: [
      { button: '3 days or less', says: 'Pay now. No late fee.', list: ['The bank can’t report it as late', 'You may still pay some interest'], note: 'RBI gives you these three days.' },
      { button: '4 to 30 days', says: 'There’s a fee, and it can be reported.', list: ['Late fee, counted from the due date', 'Interest on what you owe', 'Your credit score can drop'], note: 'Pay at least the minimum today, then the rest quickly.' },
      { button: 'Over a month', says: 'Call the bank and make a plan.', list: ['Each month makes it worse', 'Ask for a plan in writing'], note: 'The longer it goes on, the harder new loans become.' },
    ] },
    parts: [
      ['What it costs', ['**Late fee:** a fixed amount from the bank’s list, plus tax.', '**Interest:** on the unpaid amount, and the free days on new spending stop.', '**Your record:** lenders tell the credit companies, and other banks can see it.']],
      ['Do this today', { steps: ['Pay the total. If you can’t, pay at least the minimum.', 'Check in the app that the payment has arrived.', 'If you’ve always paid on time, ask the bank to take back the late fee. Some do.', 'Look at the next bill for interest you didn’t expect.'] }],
      ['So it doesn’t happen again', ['Set up automatic payment of the total due.', 'Ask the bank to move your bill date to just after your salary. RBI lets you change it at least once.', 'Keep the bill amount aside as you spend.']],
    ],
    says: ['Farida', 'My salary comes on the 1st, and my bill was due on the 28th. I moved the date. Problem gone.'],
    mistakes: [['Paying on the last evening', 'Some payments take a day or two to arrive. Pay two or three days early.'], ['Thinking a small amount doesn’t matter', 'Even ₹50 left unpaid can bring interest and a mark on your record.'], ['Ignoring the bank’s calls', 'You have more choices early on than after three months.']],
    asks: [['Will one late payment ruin my score?', 'It can pull it down, but paying on time after that builds it up again over months.'], ['Is the late fee on my whole bill?', 'It should be on what’s still unpaid after the due date, not on the whole bill.'], ['The bill was wrong. Must I pay?', 'Tell the bank at once, in writing, and ask what to pay meanwhile. It must explain the charge.']],
    sources: [CARDS],
    next: ['credit-card-minimum-due', 'close-credit-card'],
  },
  'close-credit-card': {
    group: 'loans', title: 'Should you close an old credit card?', end: 'old credit card?', art: 'learn', covers: 'T065 T066',
    about: 'If it has a yearly fee you don’t use, probably. If it’s free and old, maybe not. See how to decide and how fast the bank must close it.',
    answer: 'It depends on what it costs you. If you ask, the bank must close it **within seven working days**, once your dues are paid. Tap what fits your card.',
    demo: { ask: 'What is your old card like?', picks: [
      { button: 'Has a fee, not used', says: 'Closing it makes sense.', list: ['First ask if they’ll drop the fee', 'If not, pay the dues and close it'], note: 'The fee usually costs more than any small effect on your score.' },
      { button: 'Free, and very old', says: 'You could keep it.', list: ['A long, clean record can help your score', 'Use it once in a while and pay it in full'], note: 'After a year without use, the bank may start to close it.' },
      { button: 'It tempts me', says: 'Close it.', list: ['Peace of mind is worth more than a score'], note: 'Your score can recover. Debt is harder.' },
    ] },
    parts: [
      ['Is the yearly fee worth it?', 'Write down what you really got from the card last year: money back, lounge visits, discounts. A made-up example: the fee is ₹1,500 and you got ₹900 back. You paid ₹600 to own a card.', 'Don’t count points you never used.'],
      ['What about the credit score?', 'Closing a card lowers your total limit. If you owe the same on the other cards, you now use a bigger part of your limit, and the score can dip.', 'An example: you owe ₹20,000 with limits of ₹1,00,000 in all. That’s 20%. Close a card with a ₹50,000 limit and it’s 40%. If you pay your bills in full each month, this matters less.'],
      ['How to close it', { steps: ['Use up or note your points. Ask what happens to them.', 'Move any automatic payments to another card.', 'Pay everything, and check that the amount due is ₹0.', 'Ask the bank to close it, by its app, helpline or email. Note the date.', 'Wait for the message that says it’s closed. Then cut the card in pieces.', 'Look at your credit report after a month or two.'] }, 'If the bank takes longer than seven working days and you owe nothing, it must pay you ₹500 for each day of delay.'],
    ],
    says: ['Gurpreet', 'Two cards sat in my drawer, and both took a fee every year. Not any more.'],
    mistakes: [['Cutting the card and thinking it’s closed', 'The account stays open, and so does the yearly fee.'], ['Leaving a few rupees unpaid', 'The bank can’t close it, and interest goes on.'], ['Closing it just before asking for a home loan', 'Wait until the loan is done, in case your score dips.']],
    asks: [['Can the bank refuse?', 'Not if you’ve paid all your dues.'], ['Must I send a letter by post?', 'No. The bank must offer easier ways too, such as its helpline or email.'], ['I never asked for this card. What now?', 'Banks aren’t allowed to send cards nobody asked for. Don’t switch it on, and complain to the bank.']],
    sources: [CARDS],
    next: ['credit-card-minimum-due', 'missed-card-payment'],
  },
}
