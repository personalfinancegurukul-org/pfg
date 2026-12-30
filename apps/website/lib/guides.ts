import { ARTICLES } from './articles/index.ts'
import type { Group } from './group-names.ts'
// The guides for people who search for a money question. A new one goes in lib/articles, which app/(site)/guides/[slug] shows. The first twelve have a line here and their own page.
// title and about are what Google shows; end is the part of the title in mint; art is the picture on /guides
// group is one of GROUPS in group-names.ts. /guides shows the groups in this order and leaves out a group with no guides yet
type Card = { group: Group; title: string; end: string; art: string; about: string }
const PAGES = {
  'bank-account-nominee': { group: 'family', title: 'Bank account nominee: why and how', end: 'why and how', art: 'road-5', about: 'A nominee is the person your bank can pay if you die. See what your family needs with and without one, and how to check yours today. For India.' },
  'nominee-or-legal-heir': { group: 'family', title: 'Nominee or legal heir: who gets it?', end: 'who gets it?', art: 'bench', about: 'The nominee receives the money, but may not own it. See how it works for bank money, shares and life insurance in India, and why a will matters.' },
  'forgotten-bank-account': { group: 'invest', title: 'How to find a forgotten bank account', end: 'bank account', art: 'style-1', about: 'Money in an old account is still yours, even after 10 years. Search on RBI’s free UDGAM website and claim it from your bank, step by step.' },
  'wrong-upi-payment': { group: 'bank', title: 'Sent money to the wrong UPI ID?', end: 'wrong UPI ID?', art: 'style-0', about: 'Tell your UPI app and your bank today. What to do for a wrong person, a failed payment or a scam, and where to complain in India.' },
  'auto-sweep': { group: 'bank', title: 'What is auto sweep in a bank?', end: 'in a bank?', art: 'style-2', about: 'The bank moves extra savings into an FD by itself, and brings it back when you need it. See how much would move and what to ask first.' },
  'manage-monthly-salary': { group: 'habits', title: 'How to manage your monthly salary', end: 'monthly salary', art: 'place-0', about: 'Give every rupee a job before the month begins: needs, yearly costs, savings, then fun. A simple plan with a ₹30,000 example, for adults in India.' },
  '50-30-20-rule': { group: 'habits', title: 'The 50/30/20 rule, in rupees', end: 'in rupees', art: 'grow', about: 'Half your take-home pay for needs, 30% for wants and 20% for savings. See it for your own salary, and how to change it when rent is high.' },
  'emergency-fund': { group: 'habits', title: 'How much emergency fund do I need?', end: 'do I need?', art: 'place-3', about: 'Three months of costs, or six if others depend on you. Work out your number, where to keep the money and how to build it slowly. For India, in simple words.' },
  'compound-interest': { group: 'invest', title: 'How does compound interest work?', end: 'work?', art: 'road-6', about: 'Your interest starts to earn interest too. See how it grows savings slowly, then fast, and why the same thing makes card dues so costly.' },
  'mutual-funds': { group: 'invest', title: 'Mutual funds explained for beginners', end: 'for beginners', art: 'place-2', about: 'Many people put money in one pot and a manager invests it. Learn about NAV, costs, risk and what to check first. No tips on what to buy.' },
  'health-insurance': { group: 'insurance', title: 'Health insurance basics in India', end: 'in India', art: 'road-4', about: 'What a policy pays, what it doesn’t, and the words to know: sum insured, waiting period, co-pay, room rent limit and cashless. In simple words.' },
  'how-much-to-retire': { group: 'retire', title: 'How much money do I need to retire?', end: 'to retire?', art: 'place-4', about: 'Start with what you spend today, add price rises, and count the years. Work out a first guess for India with a simple slider. No promises.' },
} satisfies Record<string, Card>
export const GUIDES: Record<string, Card> = { ...PAGES, ...ARTICLES }
export type Slug = string
/** Five guides to read after this one: the chosen ones first, then others on its topic. */
export const recommend = (slug: Slug, next: Slug[]) =>
  [...new Set([...next, ...Object.keys(GUIDES).filter((s) => s !== slug && GUIDES[s].group === GUIDES[slug].group)])].slice(0, 5)
