import type { Story, Tank, TwoBars } from '@pfg/contracts'
import m1_1 from './modules/1.1-financial-situation.json' with { type: 'json' }
import m1_2 from './modules/1.2-salary.json' with { type: 'json' }
import m1_3 from './modules/1.3-first-savings.json' with { type: 'json' }
import m1_4 from './modules/1.4-emergency-fund.json' with { type: 'json' }
import m1_5 from './modules/1.5-banking.json' with { type: 'json' }
import m1_6 from './modules/1.6-debt.json' with { type: 'json' }
import m1_7 from './modules/1.7-credit-score.json' with { type: 'json' }
import m1_8 from './modules/1.8-money-habits.json' with { type: 'json' }
import m2_1 from './modules/2.1-value-of-money.json' with { type: 'json' }
import m2_2 from './modules/2.2-interest.json' with { type: 'json' }
import m2_3 from './modules/2.3-compounding.json' with { type: 'json' }
import m2_4 from './modules/2.4-rules-of-thumb.json' with { type: 'json' }
import m2_5 from './modules/2.5-inflation.json' with { type: 'json' }
import m2_6 from './modules/2.6-time-value.json' with { type: 'json' }
import m2_7 from './modules/2.7-risk-and-return.json' with { type: 'json' }
import m2_8 from './modules/2.8-money-maths.json' with { type: 'json' }
import m3_1 from './modules/3.1-investing-basics.json' with { type: 'json' }
import m3_2 from './modules/3.2-stock-market.json' with { type: 'json' }
import m3_3 from './modules/3.3-company-analysis.json' with { type: 'json' }
import m3_4 from './modules/3.4-mutual-funds.json' with { type: 'json' }
import m3_5 from './modules/3.5-sip.json' with { type: 'json' }
import m3_6 from './modules/3.6-debt-investments.json' with { type: 'json' }
import m3_7 from './modules/3.7-gold-and-alternatives.json' with { type: 'json' }
import m3_8 from './modules/3.8-portfolio.json' with { type: 'json' }
import m4_1 from './modules/4.1-protection-basics.json' with { type: 'json' }
import m4_2 from './modules/4.2-health-insurance.json' with { type: 'json' }
import m4_3 from './modules/4.3-life-insurance.json' with { type: 'json' }
import m4_4 from './modules/4.4-accident-cover.json' with { type: 'json' }
import m4_5 from './modules/4.5-vehicle-and-home-insurance.json' with { type: 'json' }
import m4_6 from './modules/4.6-insurance-claims.json' with { type: 'json' }
import m4_7 from './modules/4.7-scams.json' with { type: 'json' }
import m4_8 from './modules/4.8-protection-plan.json' with { type: 'json' }
import m5_1 from './modules/5.1-financial-goals.json' with { type: 'json' }
import m5_2 from './modules/5.2-retirement.json' with { type: 'json' }
import m5_3 from './modules/5.3-home-buying.json' with { type: 'json' }
import m5_4 from './modules/5.4-family-goals.json' with { type: 'json' }
import m5_5 from './modules/5.5-tax.json' with { type: 'json' }
import m5_6 from './modules/5.6-estate-planning.json' with { type: 'json' }
import m5_7 from './modules/5.7-financial-independence.json' with { type: 'json' }
import m5_8 from './modules/5.8-financial-plan.json' with { type: 'json' }
import m6_1 from './modules/6.1-behavioural-finance.json' with { type: 'json' }
import m6_2 from './modules/6.2-market-cycles.json' with { type: 'json' }
import m6_3 from './modules/6.3-evaluating-investments.json' with { type: 'json' }
import m6_4 from './modules/6.4-portfolio-review.json' with { type: 'json' }
import m6_5 from './modules/6.5-money-decisions.json' with { type: 'json' }
import m6_6 from './modules/6.6-case-studies.json' with { type: 'json' }
import m6_7 from './modules/6.7-mistakes-and-recovery.json' with { type: 'json' }
import m6_8 from './modules/6.8-lifelong-learning.json' with { type: 'json' }

// The lessons with their quiz answers, so only the backend may import this file. The website uses index.ts.
// These types list only what the code uses so far. Each file in modules/ has more.
export type Lesson = {
  id: string
  open?: true // people can take it. Without this it says “Coming soon”
  number: number
  title: string
  shortTitle: string | null
  subtitle?: string // a second, smaller line under the short title
  durationMinutes: number | null
  keyPoints: string[]
  takeaway: string
  action: string
  stages: Stage[]
}
export type Stage =
  | { type: 'watch'; items: { id: string; title: string; video: string; picture?: string }[]; story?: Story } // video is a link, or 'upcoming'. picture: our own cover, a file in the web app's lesson/art/covers
  | { type: 'quiz'; concepts: { id: string; name: string; explanation: string }[]; items: QuizItem[] }
  | { type: 'play'; items: { id: string; tool: string; title: string; twoBars?: TwoBars; tank?: Tank; inStory?: boolean }[] } // inStory: the story's game does this. With neither, a tool says "Coming soon"
export type QuizItem =
  | { id: string; type: 'choice'; question: string; clue?: string; options: string[]; answer: number; why: string }
  | { id: string; type: 'sort'; question: string; clue?: string; hint: string; choices: string[]; items: { text: string; answer: number; why: string }[]; icons?: { choices: string[]; items: string[] } }
  | { id: string; type: 'open'; question: string; answer: string } // waits for options, so it isn't shown
export type ModuleFile = {
  level: { id: string; number: number; name: string; title: string }
  /** `"open": true` on a lesson in the JSON lets people in. A module without an open lesson says "Coming soon". */
  module: { id: string; number: number; title: string; problem: string; topics: Lesson[] }
}

/** All 48 modules, in the order of the road. Listed by name, so the live build includes them and the backend restarts when one changes. */
export const modules = [
  m1_1, m1_2, m1_3, m1_4, m1_5, m1_6, m1_7, m1_8,
  m2_1, m2_2, m2_3, m2_4, m2_5, m2_6, m2_7, m2_8,
  m3_1, m3_2, m3_3, m3_4, m3_5, m3_6, m3_7, m3_8,
  m4_1, m4_2, m4_3, m4_4, m4_5, m4_6, m4_7, m4_8,
  m5_1, m5_2, m5_3, m5_4, m5_5, m5_6, m5_7, m5_8,
  m6_1, m6_2, m6_3, m6_4, m6_5, m6_6, m6_7, m6_8,
] as unknown as ModuleFile[]
