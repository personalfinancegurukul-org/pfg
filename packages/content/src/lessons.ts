import { readdirSync } from 'node:fs'

// The lessons with their quiz answers, so only the backend may import this file. The website uses index.ts.
// These types list only what the code uses so far. Each file in modules/ has more.
export type Lesson = {
  id: string
  number: number
  title: string
  shortTitle: string | null
  durationMinutes: number | null
  keyPoints: string[]
  takeaway: string
  action: string
  stages: Stage[]
}
export type Stage =
  | { type: 'watch'; items: { id: string; title: string; video: string }[]; story?: Story } // video is a link, or 'upcoming'
  | { type: 'quiz'; concepts: { id: string; name: string; explanation: string }[]; items: QuizItem[] }
  | { type: 'play'; items: { id: string; tool: string; title: string; twoBars?: TwoBars }[] } // without its numbers, a tool says "Coming soon"
/** A chat between two friends, then numbers to tap through until the video is ready. `bar` is 0 for the first bar, 1 for the second. */
export type Story = {
  title: string
  chat: { who: 'arnav' | 'meera' | 'farida' | 'gurpreet' | 'thomas'; text: string }[] // the lead speaks first, then one helper
  next: string // each `next` is the words on the button
  heading: string
  bars: [string, string]
  steps: { say: string; fresh?: boolean; lines: { text: string; bar: 0 | 1; amount: number }[]; next: string }[] // fresh starts again from nothing
}
/** A tool with sliders: one pile, less another. In `below`, {gap} becomes the amount missing. */
export type TwoBars = {
  title: string
  lead: string
  result: string
  bars: [string, string]
  inputs: { id: string; label: string; bar: 0 | 1; start: number; max: number; step: number }[]
  below: string
  zero: string
  above: string
  reset: string
}
export type QuizItem =
  | { id: string; type: 'choice'; question: string; options: string[]; answer: number; why: string }
  | { id: string; type: 'sort'; question: string; hint: string; choices: string[]; items: { text: string; answer: number; why: string }[] }
  | { id: string; type: 'open'; question: string; answer: string } // waits for options, so it isn't shown
export type ModuleFile = {
  level: { id: string; number: number; name: string; title: string }
  /** `"open": true` in the JSON lets people in. Without it the module says "Coming soon". */
  module: { id: string; number: number; open?: boolean; title: string; problem: string; topics: Lesson[] }
}

const folder = new URL('./modules/', import.meta.url)
const files = readdirSync(folder).filter((f) => f.endsWith('.json')).sort() // 1.1 to 6.8

/** All 48 modules, in the order of the road. Imported, not read, so the backend restarts when a file changes. */
export const modules: ModuleFile[] = await Promise.all(
  files.map(async (f) => (await import(new URL(f, folder).href, { with: { type: 'json' } })).default),
)
