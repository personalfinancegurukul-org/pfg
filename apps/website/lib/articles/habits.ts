import type { Article } from './index.ts'

export const habits: Record<string, Article> = {
  'track-your-spending': {
    group: 'habits', title: 'Where does my salary go each month?', end: 'go each month?', art: 'full-arnav', covers: 'T093',
    about: 'Track one month in four simple groups and you will see it. With a ₹50,000 example, and a way that takes one minute a day.',
    answer: 'Most people guess their spending and guess too low. Write it down for **one month, in four groups**. Then you’ll know, and you can change one thing.',
    demo: { ask: 'Salary ₹50,000. Tap a group to see a made-up month.', picks: [
      { button: 'Must pay', says: '₹27,000', list: ['Rent ₹15,000, food ₹8,000', 'Travel ₹2,500, bills ₹1,500'], note: 'More than half. That’s normal in a big city.' },
      { button: 'Small things', says: '₹9,000', list: ['Food orders ₹4,200, chai and snacks ₹1,800', 'Cabs ₹1,600, apps ₹1,400'], note: 'This is the group that surprises people.' },
      { button: 'Big things', says: '₹6,000', list: ['A phone EMI of ₹3,000', 'A gift and a train ticket for ₹3,000'], note: 'Different each month, but there’s always something.' },
      { button: 'What’s left', says: '₹8,000', list: ['This is what you could save', 'If you don’t move it, it gets spent'], note: '27,000 + 9,000 + 6,000 + 8,000 = 50,000' },
    ] },
    parts: [
      ['One minute a day', { steps: ['Open a note on your phone.', 'Each night, write what you spent and one letter: M for must, S for small, B for big.', 'On Sunday, add up each letter.', 'At the end of the month, write the three totals beside your salary.'] }],
      ['What to do with it', 'Pick **one** thing to change, not ten. If food orders are ₹4,200, try half. That’s ₹2,100 a month, or ₹25,200 a year.', 'Move that money to savings on salary day, or it’ll go somewhere else.'],
      ['Do you need an app?', 'No. A note works. Apps that read your messages or bank account see a lot about you, so read what they do with it.'],
    ],
    says: ['Arnav', 'I said I spend ₹1,000 on food orders. The note said ₹4,200. The note was right.'],
    mistakes: [['Trying to be perfect', 'If you forget a day, go on. Nearly right is enough.'], ['Making twenty groups', 'You’ll stop in a week. Three or four are plenty.']],
    asks: [['Do I have to do it forever?', 'No. One month now, and one month each year to check.'], ['My income changes every month. Does it work?', 'Yes. Plan with your lowest month, and save more in the good ones.']],
    sources: [], next: ['manage-monthly-salary', 'stop-auto-debits'],
  },
  'how-much-in-savings-account': {
    group: 'habits', title: 'How much to keep in savings?', end: 'in savings?', art: 'place-3', covers: 'T096',
    about: 'About one month of costs, plus what goes out soon. See where the rest could sit, with a simple example. No product tips.',
    answer: 'Keep about **one month of costs**, plus anything you’ll pay soon. The rest can work harder somewhere safe, and still be there when you need it.',
    demo: { ask: 'When will you need the money?', picks: [
      { button: 'This month', says: 'Savings account.', list: ['Rent, food, EMIs, bills', 'And a little extra'], note: 'It’s for paying, not for growing.' },
      { button: 'In a bad month', says: 'Your emergency money.', list: ['An FD you can break, or auto sweep', 'Not in shares'], note: 'You should be able to get it within a day or two.' },
      { button: 'After some years', says: 'That’s for your goals.', list: ['See our guides on saving and investing', 'The longer you wait, the more choices you have'], note: 'Prices rise, so money left idle buys less each year.' },
    ] },
    parts: [
      ['An example', 'Monthly costs are ₹30,000, and a school fee of ₹12,000 is due soon. Keep ₹42,000 in the account. If you have ₹1,50,000 there, ₹1,08,000 could move.', 'What does it change? At a made-up 2.5%, ₹1,08,000 earns ₹2,700 a year. At a made-up 6%, it earns ₹6,480.'],
      ['Too little is a problem too', 'A failed EMI or a low balance can cost you a fee. If you’re often close to zero, keep a cushion of a few thousand and pretend it isn’t there.'],
      ['How safe is it?', 'If a bank fails, a government body called DICGC covers up to **₹5 lakh** for each person in each bank, savings and FDs together. If you have more, think about a second bank.'],
    ],
    says: ['Meera', 'One month in the account, the rest in FDs. My money has a home and an office.'],
    mistakes: [['Leaving a bonus there for a year', 'It earns little, and it’s easy to spend.'], ['Locking up everything', 'If all of it is tied up, a small problem becomes a loan.']],
    asks: [['Is ₹1 lakh too much?', 'It depends on your costs. If you spend ₹80,000 a month, it’s fine.'], ['Should it all be in one account?', 'Many people like two: one for spending, one for saving.']],
    sources: [['DICGC: cover for bank deposits', 'https://www.dicgc.org.in/', '']], next: ['two-bank-accounts', 'auto-sweep'],
  },
  'two-bank-accounts': {
    group: 'habits', title: 'Two bank accounts, one simple trick', end: 'one simple trick', art: 'style-2', covers: 'T098',
    about: 'Salary comes into one account and spending money moves to the other. When it is gone, it is gone. See how to set it up in a day.',
    answer: 'Let the salary come into one account, and send only your **spending money** to another. When that one is empty, you stop. No counting needed.',
    demo: { ask: 'Salary ₹40,000. Which account is it for?', picks: [
      { button: 'Account 1', says: 'Salary, bills and savings.', list: ['₹40,000 comes in', '₹20,000 for rent, EMI and bills', '₹8,000 to savings'], note: 'No card and no UPI on this one, if you can.' },
      { button: 'Account 2', says: '₹12,000 to spend.', list: ['Food, travel, fun', 'Your UPI and card are linked here'], note: 'That’s ₹3,000 a week. Send it weekly if a month is too long.' },
    ] },
    parts: [
      ['Set it up', { steps: ['Pick a second account with no minimum balance.', 'Link your UPI and card to that one only.', 'On salary day, send the spending money across by itself.', 'Leave the first account alone.'] }],
      ['Why it works', 'You always see one honest number: what’s left to spend. With one account, the rent money looks like it’s yours until the day it leaves.'],
      ['When it isn’t for you', 'If you already track your spending and it goes well, one account is simpler. And don’t open five. Each one needs a nominee, a password and a look each month.'],
    ],
    says: ['Gurpreet', 'Account two is empty on the 24th. So we eat at home, and we live.'],
    mistakes: [['Taking “just a little” from account 1', 'Then it’s one account again. If you need it each month, raise the spending money.'], ['Forgetting the minimum balance', 'Ask before you open it.']],
    asks: [['Two banks or one?', 'Either works. A different bank makes it a bit harder to dip into savings, and that helps.'], ['What about my partner?', 'Many couples use a third, shared account for the home.']],
    sources: [], next: ['manage-monthly-salary', 'couples-and-money'],
  },
  'money-checklist': {
    group: 'habits', title: 'A money checklist: month and year', end: 'month and year', art: 'road-1', covers: 'T100 T101',
    about: 'Five minutes a month and one hour a year keep your money in order. A short list to copy, and what to change after a raise, wedding or child.',
    answer: '**Five minutes a month, one hour a year.** That’s enough to keep most things in order. Pick a date you’ll remember, and copy the list.',
    demo: { ask: 'When?', picks: [
      { button: 'Every month', says: '5 minutes', list: ['Look at the bank statement', 'Pay the full card bill', 'Check that savings moved'], note: 'The day after your salary is a good day.' },
      { button: 'Every year', says: '1 hour', list: ['Nominees and phone numbers', 'Insurance: is it still enough?', 'Raise your savings if your pay went up'], note: 'Your birthday, or the first week of April.' },
      { button: 'After big news', says: 'That same week', list: ['Wedding, baby, new job, new home, a death', 'Nominees, insurance and your plan'], note: 'Life changed, so the papers should too.' },
    ] },
    parts: [
      ['The yearly hour', { steps: ['Write down what you have and what you owe. Compare it with last year.', 'Is your emergency money still three months of costs?', 'Is your life and health cover still enough?', 'Check the nominee on every account.', 'Get your free credit report.', 'Close what you don’t use.', 'Choose one goal for the year.'] }],
      ['When something changes', ['**A raise:** send half of it to savings before you get used to it.', '**A wedding:** PF nominee again, and other nominees, and talk about money.', '**A child:** more life cover, add them to the health policy.', '**A new job:** move your PF, and don’t rely only on office health cover.']],
      ['Made-up example of a raise', 'Pay goes up by ₹4,000 a month. Save ₹2,000, enjoy ₹2,000. You still live better than last year, and you save ₹24,000 more a year.'],
    ],
    says: ['Farida', 'My birthday gift to myself is one hour with my money. Then cake.'],
    mistakes: [['Looking at investments every day', 'It makes you nervous and changes nothing. Once in a few months is enough.'], ['Making a plan and never opening it again', 'That’s what the date is for. Put it in your phone.']],
    asks: [['I’ve never done this. Where do I start?', 'With this month’s bank statement. The rest can wait a week.'], ['Is there a quick test?', 'Yes. My Finance Check takes 5 minutes and shows what to fix first.']],
    sources: [], next: ['check-all-nominees', 'check-bank-statement'],
  },
  'medical-emergency': {
    group: 'habits', title: 'Ready for a medical emergency?', end: 'medical emergency?', art: 'road-4', covers: 'T102',
    about: 'You need three things: health cover, cash for the first day and papers you can find at night. Check your family in five minutes.',
    answer: 'A hospital asks for money before it asks how you are. You need three things: **health cover, cash for the first day, and papers you can find at night**.',
    demo: { ask: 'The bill is ₹1,50,000. What do you have?', picks: [
      { button: 'Cover and savings', says: 'You pay a little, and go on.', list: ['Insurance pays most of it', 'Savings pay for what isn’t covered'], note: 'Some items are never covered, so keep cash too.' },
      { button: 'Only savings', says: 'The bill is paid, the savings are gone.', list: ['Years of saving can go in a week', 'You start again from zero'], note: 'Health cover protects your savings.' },
      { button: 'Neither', says: 'It becomes a loan.', list: ['On a card at 3.5% a month', '₹1,50,000 costs ₹5,250 in the first month alone'], note: 'Assumed rate. This is what we want to avoid.' },
    ] },
    parts: [
      ['The first hour', { steps: ['Go to the nearest good hospital. Don’t search for the cheapest.', 'Tell the insurance desk you have a policy. Show the card.', 'Someone at home calls the insurance company’s helpline.', 'Keep every bill and report.'] }],
      ['Get ready this week', ['the health card as a photo in two phones', 'the helpline and policy number on the fridge', 'one hospital nearby that works with your insurer', 'at least ₹25,000 you can get at night', 'each person’s blood group and medicines']],
      ['No cover yet?', 'See if you can use a government scheme, such as Ayushman Bharat, on its website. And don’t wait until someone is ill to buy a policy. Then it’s often too late.'],
    ],
    says: ['Gurpreet', 'It was 2 at night, and I had the card in my phone. That was one thing less to be afraid of.'],
    mistakes: [['Keeping the papers in a locked drawer', 'And only one person knows where the key is.'], ['Trusting only the office cover', 'It ends when the job ends.']],
    asks: [['How much should I keep?', 'Three months of costs is a good first goal. See our guide on emergency money.'], ['Can I use a credit card?', 'For a day or two, yes, if you can pay it all back when the bill comes.']],
    sources: [], next: ['health-insurance', 'emergency-fund'],
  },
}
