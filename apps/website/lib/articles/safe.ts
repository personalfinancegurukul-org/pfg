import type { Article } from './index.ts'

const REFUND: [string, string, string] = ['RBI: refunds after fraud, for payments from 1 January 2027', 'https://www.rbi.org.in/Scripts/BS_CircularIndexDisplay.aspx?Id=13543', 'June 2026']
const ARREST: [string, string, string] = ['Home Ministry: alert on “digital arrest”', 'https://pib.gov.in/PressReleasePage.aspx?PRID=2020570', '14 May 2024']

export const safe: Record<string, Article> = {
  'money-stolen-from-bank': {
    group: 'safe', title: 'Money stolen from your bank account?', end: 'your bank account?', art: 'full-arnav-worried', covers: 'T106 T110',
    about: 'Call your bank and 1930 at once. From 1 January 2027, RBI has new refund rules, and the first five days matter most. See what to do.',
    answer: 'Call your bank and **1930** right now, then read on. From 1 January 2027 there are new refund rules, and **reporting within five days** matters a lot. Tap to see what you could get back.',
    demo: { ask: 'How did the money go?', picks: [
      { button: 'The bank’s fault', says: 'You should get all of it back.', list: ['For example, the bank’s system failed', 'It counts even if you didn’t report it first'], note: 'The bank has to prove it, not you.' },
      { button: 'Nobody’s fault here', says: 'All of it, if you tell the bank in 5 days.', list: ['For example, card details stolen somewhere else', 'After 5 days, it depends on the bank’s own policy'], note: 'The 5 days include weekends and holidays.' },
      { button: 'I was tricked', says: 'You may get part of it back.', list: ['85% of the loss, up to ₹25,000', 'Only if you lost ₹50,000 or less', 'Only once in your life'], note: 'You must tell both the bank and 1930 within 5 days.' },
    ] },
    parts: [
      ['Do this now', { steps: ['Call your bank’s number, from the back of your card or its own app. Ask it to block your card, UPI and net banking.', 'Call **1930**, the government’s cyber fraud helpline. Or report it at cybercrime.gov.in.', 'Write down both complaint numbers and the time.', 'Change your banking password and PIN, from a phone you trust.', 'Keep the messages and screenshots. Don’t delete anything.'] }],
      ['How much could come back if you were tricked?', 'Two made-up examples under the new rule:', ['**You lost ₹20,000.** 85% is ₹17,000. You could get ₹17,000.', '**You lost ₹40,000.** 85% is ₹34,000, but the limit is ₹25,000. You could get ₹25,000.'], 'If some of the money is recovered first, the sum is done on what’s still lost. This help is only for frauds in the first year of the rule.'],
      ['What the bank has to do', ['stop more money from leaving your account', 'give you a complaint number', 'show that it was your mistake, if it says so', 'answer within 45 days, or 60 if the money went abroad'], 'Any money that goes **after** you’ve told the bank is the bank’s loss, not yours. That’s why the first call matters.'],
      ['If the bank says no', 'Ask for the reason in writing. If you don’t agree, or 30 days pass without an answer, you can complain to RBI’s Ombudsman for free at cms.rbi.org.in.'],
    ],
    says: ['Meera', 'I called at 11 at night, still shaking. They blocked the card in two minutes. Just call.'],
    mistakes: [['Waiting until Monday', 'Thieves move money within minutes. The helpline works at night too.'], ['Searching online for the bank’s number', 'Fake numbers show up in searches. Use the one on your card.'], ['Feeling too ashamed to report it', 'It happens to careful people every day. If you stay silent, you get nothing back.'], ['Paying someone who promises to recover it', 'That is often the same thieves again.']],
    asks: [['It happened before 1 January 2027. What now?', 'Older rules apply, and they also reward reporting fast. Call the bank and 1930 in the same way.'], ['I shared my OTP. Is it hopeless?', 'No. Report it. Being tricked is what the “up to ₹25,000” help is for.'], ['Do I need a police report?', 'Start with 1930 and the bank. They’ll tell you if more is needed.']],
    sources: [REFUND],
    next: ['digital-arrest-scam', 'wrong-upi-payment'],
  },
  'digital-arrest-scam': {
    group: 'safe', title: 'Digital arrest: it’s always a scam', end: 'it’s always a scam', art: 'style-0', covers: 'T105',
    about: 'No police officer can arrest you on a video call. See how the trick works, what to say, and what to do if you have already paid.',
    answer: 'A “police officer” on a video call says you’re under arrest and must pay. **It’s a trick, every time.** Nobody can arrest you over a call. Tap to see what to do.',
    demo: { ask: 'Where are you now?', picks: [
      { button: 'On the call', says: 'Hang up. You’re allowed to.', list: ['Don’t send money', 'Don’t show your ID or bank details', 'Call someone in your family'], note: 'If you’re unsure, ring your local police station yourself.' },
      { button: 'I’ve paid', says: 'Call 1930 and your bank now.', list: ['Tell them the time and the amount', 'Report it at cybercrime.gov.in too'], note: 'The sooner you call, the better the chance to stop the money.' },
      { button: 'It’s my parent', says: 'Go to them, or keep them on the phone.', list: ['Ask them to put the other call down', 'Tell them they’ve done nothing wrong'], note: 'The caller will tell them not to talk to anyone.' },
    ] },
    parts: [
      ['How the trick works', { steps: ['Someone calls. A parcel in your name has drugs in it, they say, or a relative has been in an accident or is in custody.', 'They move you to a video call. You see a uniform and an office that looks real.', 'They say you must stay on camera and tell nobody.', 'They ask for money to “settle the case” or to “check” your account.'] }, 'The uniform is a costume, and the office is a studio.'],
      ['Three signs it’s fake', ['You must **pay or transfer money** to be cleared.', 'You must **keep it secret**, even from your family.', 'You must **stay on the call**, sometimes for hours or days.'], 'Real police don’t work like this.'],
      ['What to say', '“I will come to the police station myself.” Then hang up.', 'You don’t need to be polite, and you don’t need to explain.'],
      ['Tell your parents today', 'These callers often pick older people who live alone. Agree on one rule at home: if anyone asks for money and secrecy, we call each other first.'],
    ],
    says: ['Thomas', 'He said I was under arrest. I said, wonderful, please come and have tea. He hung up.'],
    mistakes: [['Staying to argue', 'They do this all day, and they’re good at it. Hang up.'], ['Believing them because they know your name or Aadhaar', 'Such details leak and are sold. Knowing them proves nothing.'], ['Sending “just a little” to end it', 'Then they know you’ll pay, and they ask for more.']],
    asks: [['Can police call me on the phone?', 'They can call. But they can’t arrest you on a video call or ask for money to drop a case.'], ['They sent a letter with a stamp. Is it real?', 'Such letters are easy to fake. Show it at your local police station.'], ['Which names do they use?', 'The police, CBI, the Narcotics department, RBI and the Enforcement Directorate, among others.']],
    sources: [ARREST, ['Home Ministry: what is being done about digital arrest', 'https://pib.gov.in/PressReleasePage.aspx?PRID=2114750', '25 March 2025']],
    next: ['money-stolen-from-bank', 'wrong-upi-payment'],
  },
}
