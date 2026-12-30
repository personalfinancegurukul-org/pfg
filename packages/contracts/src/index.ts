// The data formats that the apps and the backend agree on.
// Add new fields freely. Never rename or remove one that is still in use.

/** GET /api/v1/status */
export type Status = { ok: boolean }

/** GET /api/v1/auth/me. Answers 401 when nobody is logged in. */
export type Me = { id: string; name: string; email: string; language: 'en' | 'hi' }

/** GET /api/v1/learn. The course overview, with what this person has done. */
export type Overview = {
  /** The lesson behind the big button. Null when every open lesson is done, or none is open. */
  next: { lessonId: string; title: string; minutes: number | null; started: boolean } | null
  levels: OverviewLevel[]
  sidePaths: string[] // extra paths beside the road, names only for now
}
export type OverviewLevel = { id: string; number: number; name: string; title: string; intro: string; outcome: string; modules: OverviewModule[] }
export type OverviewModule = {
  id: string
  number: string // '1.1'
  title: string
  problem: string
  open: boolean // false shows "Coming soon"
  lessons: { id: string; title: string; minutes: number | null; done: boolean }[]
}

/** GET /api/v1/learn/progress. What this person has done, for My Progress. */
export type MyProgress = {
  days: number // days they learned
  next: Overview['next']
  places: ProgressPlace[]
}
export type ProgressPlace = {
  id: string
  number: number
  name: string
  title: string
  lessons: number
  done: number
  modules: { id: string; number: number; title: string; lessons: LessonProgress[] }[] // the open ones
}
/** right counts questions they got fully right in their best try. */
export type LessonProgress = { id: string; title: string; minutes: number | null; done: boolean; questions: number; answered: number; right: number }

/** GET /api/v1/learn/lessons/:id. Holds no answers. Answers 404 while its module is closed. */
export type LessonPage = {
  id: string
  number: number
  title: string
  minutes: number | null
  module: { number: string; title: string; lessons: number }
  videos: { title: string; url: string | null; sample: boolean }[] // null until the video is ready: show keyPoints. A sample stands in for it
  story: Story | null // comes before the main points and the quiz
  keyPoints: string[]
  concepts: { name: string; explanation: string }[]
  questions: Question[]
  answered: { id: string; right: boolean }[] // by this person, in any try
  play: TwoBars | null // extra: the lesson is done without it
  playgrounds: string[] // tools that aren't ready yet
  takeaway: string
  action: string
  next: { id: string; title: string } | null
}
/** A real-life problem to play: the problem, a small game, a choice, then what to remember. Its words and numbers are in the lesson's JSON. Icons and scenes are file names in the web app's lesson/art. */
export type Story = {
  helper: 'meera' | 'farida' | 'gurpreet' | 'thomas' // Arnav always leads
  scene: string
  title: string
  chat: [string, string] // Arnav, then the helper
  start: string // the words on the button
  play: Game
  ask: string
  choices: { icon: string; text: string; changes: Change[]; then: string }[] // none is wrong
  remember: string
}
export type Change = { name: string; from: number | string; to: number | string; feels: 'better' | 'harder' | 'same' } // a number is rupees
export type Line = [string, string] // bold words, then the rest
type Card = { icon: string; name: string }
type Bill = Card & { amount: number }
export type Game = { title: string; hint: Line } & (
  | { kind: 'pay'; piles: [Pile, Pile]; cards: Bill[]; short: Line; late: Bill; end: Line } // the late bill is paid from the second pile
  | { kind: 'sort'; buckets: { id: string; name: string; wrong: string }[]; cards: (Card & { about: string; bucket: string; why: string })[] }
  | { kind: 'scale'; sides: { owns: string; owes: string; none: string }; cards: (Bill & { side: 'owns' | 'owes' | null; why: string })[]; end: Line }
  | { kind: 'trim'; need: number; cards: (Bill & { no?: string })[]; end: Line } // no: why this one can't be cut
  | { kind: 'signs'; cards: (Card & { read: string; healthy: boolean; why: string; again: string })[] }
)
type Pile = { name: string; amount: number }
export type GameOf<K extends Game['kind']> = Extract<Game, { kind: K }>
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
export type Question =
  | { id: string; type: 'choice'; question: string; options: string[] }
  | { id: string; type: 'sort'; question: string; hint: string; choices: string[]; items: string[]; icons: { choices: string[]; items: string[] } | null } // icons: a drawing for each, by name

/** POST /api/v1/learn/lessons/:id/questions/:questionId. A choice sends one number, sorting one for each item. */
export type Answer = { answers: number[] }
/** The right numbers and the reasons, in the same order as the answers. */
export type Marked = { right: number[]; why: string[]; score: number } // score is a percent

/** POST /api/v1/tracking/visits. One for each visit, never who it was. The backend adds the time, device and place. */
export type Visit = {
  page: string // the first page they opened, without ? or #
  from: string | null // the site they came from: youtube.com
  source: string | null // utm_source, medium and campaign from a link we shared
  medium: string | null
  campaign: string | null
}
