import { ARTICLES } from './articles/index.ts'
import type { Group } from './group-names.ts'
// The guides for people who search for a money question. A new one goes in lib/articles, which app/(site)/guides/[slug] shows. The first twelve have a line here and their own page.
// title and about are what Google shows; end is the part of the title in mint
// Its picture is public/art/guide/SLUG.svg: draw one in docs/design/source/guide_icons.py
// group is one of GROUPS in group-names.ts. /guides shows the groups in this order and leaves out a group with no guides yet
type Card = { group: Group; title: string; end: string; about: string }
const PAGES = {
  'welcome-to-personal-finance-gurukul': { group: 'start', title: 'Welcome to Personal Finance Gurukul', end: 'Personal Finance Gurukul', about: 'Our welcome video as a short read: the Rule of 72, why we exist, what we teach, what you get for free and what to do first. For adults in India.' },
  'bank-account-nominee': { group: 'family', title: 'Bank account nominee: why and how', end: 'why and how', about: 'A nominee is the person your bank can pay if you die. See what your family needs with and without one, and how to check yours today. For India.' },
  'nominee-or-legal-heir': { group: 'family', title: 'Nominee or legal heir: who gets it?', end: 'who gets it?', about: 'The nominee receives the money, but may not own it. See how it works for bank money, shares and life insurance in India, and why a will matters.' },
  'forgotten-bank-account': { group: 'invest', title: 'How to find a forgotten bank account', end: 'bank account', about: 'Money in an old account is still yours, even after 10 years. Search on RBI’s free UDGAM website and claim it from your bank, step by step.' },
  'wrong-upi-payment': { group: 'bank', title: 'Sent money to the wrong UPI ID?', end: 'wrong UPI ID?', about: 'Tell your UPI app and your bank today. What to do for a wrong person, a failed payment or a scam, and where to complain in India.' },
  'auto-sweep': { group: 'bank', title: 'What is auto sweep in a bank?', end: 'in a bank?', about: 'The bank moves extra savings into an FD by itself, and brings it back when you need it. See how much would move and what to ask first.' },
  'manage-monthly-salary': { group: 'habits', title: 'How to manage your monthly salary', end: 'monthly salary', about: 'Give every rupee a job before the month begins: needs, yearly costs, savings, then fun. A simple plan with a ₹30,000 example, for adults in India.' },
  '50-30-20-rule': { group: 'habits', title: 'The 50/30/20 rule, in rupees', end: 'in rupees', about: 'Half your take-home pay for needs, 30% for wants and 20% for savings. See it for your own salary, and how to change it when rent is high.' },
  'emergency-fund': { group: 'habits', title: 'How much emergency fund do I need?', end: 'do I need?', about: 'Three months of costs, or six if others depend on you. Work out your number, where to keep the money and how to build it slowly. For India, in simple words.' },
  'compound-interest': { group: 'invest', title: 'How does compound interest work?', end: 'work?', about: 'Your interest starts to earn interest too. See how it grows savings slowly, then fast, and why the same thing makes card dues so costly.' },
  'mutual-funds': { group: 'invest', title: 'Mutual funds explained for beginners', end: 'for beginners', about: 'Many people put money in one pot and a manager invests it. Learn about NAV, costs, risk and what to check first. No tips on what to buy.' },
  'health-insurance': { group: 'insurance', title: 'Health insurance basics in India', end: 'in India', about: 'What a policy pays, what it doesn’t, and the words to know: sum insured, waiting period, co-pay, room rent limit and cashless. In simple words.' },
  'how-much-to-retire': { group: 'retire', title: 'How much money do I need to retire?', end: 'to retire?', about: 'Start with what you spend today, add price rises, and count the years. Work out a first guess for India with a simple slider. No promises.' },
} satisfies Record<string, Card>
/** Has a finance expert read the guides? Until then Google is asked to skip them, and they aren't in the sitemap. The pages work and are in the menu. */
export const CHECKED = false
export const GUIDES: Record<string, Card> = { ...PAGES, ...ARTICLES }
export type Slug = string
/** The big card of each topic on /guides: the best guide to start with. A topic that isn't here shows its first guide. */
export const BEST: Partial<Record<Group, Slug>> = { bank: 'bank-app-settings', family: 'check-all-nominees', invest: 'mutual-funds', tax: 'ctc-and-in-hand', schemes: 'find-government-schemes' }
/** Five guides to read after this one: the chosen ones first, then others on its topic. */
export const recommend = (slug: Slug, next: Slug[]) =>
  [...new Set([...next, ...Object.keys(GUIDES).filter((s) => s !== slug && GUIDES[s].group === GUIDES[slug].group)])].slice(0, 5)
