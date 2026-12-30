import type { Article } from './index.ts'
import { REFUND, SAATHI } from './links.ts'

export const safe2: Record<string, Article> = {
  'sim-swap-scam': {
    group: 'safe', title: 'SIM swap: when your phone goes dead', end: 'your phone goes dead', art: 'evening', covers: 'T104',
    about: 'A thief gets a new SIM with your number, and your OTPs go to them. See the warning sign and what to do in the first ten minutes.',
    answer: 'Your phone suddenly has **no signal**, but others around you do. Someone may have taken over your number to get your OTPs. Act in minutes, not hours.',
    demo: { ask: 'What do you see?', picks: [
      { button: 'No signal at all', says: 'Call your phone company from another phone.', list: ['Ask: was a new SIM made for my number?', 'If yes, ask them to block it'], note: 'Then call your bank and ask it to block everything.' },
      { button: 'An SMS about a new SIM', says: 'Say no at once, if you didn’t ask.', list: ['Reply or call as the message says', 'Use the number you know, not a link'], note: 'You may have only a short time.' },
      { button: 'All fine', says: 'Get ready now.', list: ['Set a SIM PIN', 'See which numbers are in your name'], note: 'It takes five minutes on sancharsaathi.gov.in.' },
    ] },
    parts: [
      ['How it works', { steps: ['The thief learns your name, number and date of birth, often from you.', 'They ask for a new SIM with your number, saying the old one is lost.', 'Your SIM stops. Theirs starts.', 'They ask your bank for a new password, and the OTP comes to them.'] }],
      ['If it happens', { steps: ['Phone company: block the SIM.', 'Bank: block cards, UPI and net banking.', '1930 or cybercrime.gov.in: report it.', 'Then change your email password, because other passwords can be reset through it.'] }],
      ['Make it harder for them', ['Don’t tell callers your date of birth, SIM number or OTP.', 'Turn on email alerts, so you hear about payments even without a signal.', 'Use a daily limit in your bank app.', 'Look up the numbers in your name once in a while.']],
    ],
    says: ['Meera', 'No signal for an hour? I used to enjoy the peace. Now I check.'],
    mistakes: [['Thinking “the network will come back”', 'Ask someone nearby with the same company. If theirs works, call.'], ['Sending the long number on your SIM to a “helper”', 'No real helper needs it.']],
    asks: [['Does it happen with eSIMs too?', 'Yes. Never scan or share an eSIM code that someone sends you.'], ['Will I get the money back?', 'Tell the bank within five days. See our guide on stolen money.']],
    sources: [SAATHI, REFUND], next: ['money-stolen-from-bank', 'bank-app-settings'],
  },
  'fake-bank-messages': {
    group: 'safe', title: 'Is this bank message fake?', end: 'message fake?', art: 'road-5', covers: 'T107 T103 T108',
    about: 'It hurries you, has a link, or asks for a PIN or OTP. Learn the signs, five things never to share, and why to refuse screen-sharing apps.',
    answer: 'If a message **hurries you, has a link, or asks for a PIN, OTP or password**, treat it as fake. Don’t tap. Open your bank’s own app and look there.',
    demo: { ask: 'Fake or real?', picks: [
      { button: '“KYC ends today”', says: 'Fake.', list: ['It hurries you and has a link', 'Banks don’t block you within hours by SMS'], note: 'Unsure? Call the number on your card.' },
      { button: '“₹2,000 spent”', says: 'It could be real. Don’t tap, check.', list: ['Open your bank’s app and look', 'Not yours? Call the bank'], note: 'Fake alerts have a link “if this wasn’t you”.' },
      { button: '“Install this app”', says: 'Fake.', list: ['It lets a stranger see your screen', 'They can read your OTP as it arrives'], note: 'No bank needs to see your screen.' },
    ] },
    parts: [
      ['Five things you never share', ['your PIN, for card or UPI', 'an OTP', 'your password', 'the three digits on the back of the card', 'your screen'], '**Your bank will never ask for them.** Not on the phone, not by message, not “just to check”.'],
      ['Why screen sharing is so dangerous', 'You see a helpful person. They see everything: your balance, your PIN as you type and your OTP. With some apps they can even tap for you.', 'If you’ve installed one, switch off the internet, remove the app, then call the bank from another phone.'],
      ['What to do with a fake message', { steps: ['Don’t tap and don’t reply.', 'Take a screenshot.', 'Report it on sancharsaathi.gov.in, under Chakshu.', 'Delete it and block the sender.'] }, 'If you’ve already lost money, call **1930** instead.'],
    ],
    says: ['Thomas', '“Dear customer, your account will be blocked.” I said, dear thief, please go ahead.'],
    mistakes: [['Trusting it because it sits beside real messages', 'Senders’ names can be faked, so a fake can land in the same thread.'], ['Reading out “only the last digits”', 'An OTP is only digits. All of them matter.']],
    asks: [['I tapped the link but typed nothing. Am I safe?', 'Probably, but don’t install anything it offered, and watch your account for some days.'], ['I typed my password. What now?', 'Change it in the real app now, and call the bank.']],
    sources: [SAATHI, REFUND], next: ['money-stolen-from-bank', 'digital-arrest-scam'],
  },
  'protect-your-aadhaar': {
    group: 'safe', title: 'Protect your Aadhaar from misuse', end: 'from misuse', art: 'style-1', covers: 'T111',
    about: 'Lock your fingerprints and see where your Aadhaar was used, for free. Show only the last four digits when you can. Here is how.',
    answer: 'You can **lock your fingerprint and eye scan**, so nobody can use them, and see where your Aadhaar was used. Both are free on UIDAI’s website or app.',
    demo: { ask: 'What do you want to do?', picks: [
      { button: 'Lock it', says: 'Lock your fingerprint and eye scan.', list: ['Log in to myAadhaar with an OTP', 'Choose to lock biometrics'], note: 'Unlock it for a few minutes when you need it.' },
      { button: 'See who used it', says: 'Open the authentication history.', list: ['It shows the date and which office asked', 'Look for ones you don’t know'], note: 'Unknown entry? Call UIDAI on 1947.' },
      { button: 'Give a copy', says: 'Give a masked one.', list: ['It shows only the last four digits', 'Download it from UIDAI’s website'], note: 'Write on the copy what it’s for, and the date.' },
    ] },
    parts: [
      ['What can someone do with it?', 'With only the number, not much. The danger is a **copy** together with your phone number and signature. It can be used to ask for a SIM or a loan in your name.'],
      ['Three habits', ['Give a copy only when it’s really needed. Ask if another ID will do.', 'Don’t send it on WhatsApp groups or leave it at a photocopy shop.', 'Keep your phone number in Aadhaar up to date, or you can’t lock anything.']],
      ['Check for loans in your name', 'Once a year, get your free credit report. If there’s a loan you never took, tell the lender and the credit company at once.'],
    ],
    says: ['Farida', 'The hotel wanted a copy. I gave the one with four digits. Nobody complained.'],
    mistakes: [['Locking it and forgetting', 'Then your fingerprint fails at the ration shop or bank. Unlock it first.'], ['Searching for “Aadhaar update” and tapping an advert', 'Type uidai.gov.in yourself. There are many fake sites.']],
    asks: [['Is it safe to link Aadhaar to my bank?', 'It’s common, and the bank uses it to know who you are. The link doesn’t show anyone your balance.'], ['Do I need to pay?', 'No. Locking, the history and the masked copy are free.']],
    sources: [['UIDAI, the Aadhaar authority (steps read in a guide by Saaph, as UIDAI’s site didn’t open for us)', 'https://saaph.in/blog/lock-aadhaar-biometrics-check-history', '']], next: ['check-credit-score', 'fake-bank-messages'],
  },
}
