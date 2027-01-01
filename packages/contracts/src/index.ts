// The data formats that the apps and the backend agree on.
// Add new fields freely. Never rename or remove one that is still in use.

/** GET /api/v1/status */
export type Status = { ok: boolean }

/** POST /api/v1/contact/messages, from the website's “Talk to us” window. Answers 204, 400 with wrong-field, 429 when too many came, or 502 when the email couldn't go. */
export type ContactMessage = { about: 'question' | 'mistake' | 'topic'; name: string; email: string; phone?: string; message: string; website: string } // phone: empty for most people. website: a hidden box people never see. Only robots fill it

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
  open: boolean // at least one lesson is open. false shows "Coming soon"
  lessons: { id: string; title: string; minutes: number | null; soon: boolean; done: boolean; locked: boolean; subtitle: string | null }[] // soon: not open for anyone yet. locked: the lesson before it isn't done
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
export type LessonProgress = { id: string; title: string; minutes: number | null; soon: boolean; done: boolean; locked: boolean; questions: number; answered: number; right: number; learned: { takeaway: string; action: string } | null } // learned: once it is done

/** GET /api/v1/learn/lessons/:id. Holds no answers. Answers 404 while it is closed, and 403 with Locked until the lesson before it is done. */
export type Locked = { error: 'locked'; first: { id: string; title: string } } // first: the one they can do now
/** An open lesson. */
export type LessonPage = {
  id: string
  number: number
  title: string
  subtitle: string | null // a smaller line under the title
  minutes: number | null
  module: { number: string; title: string; lessons: number; others: number } // others: how many other lessons of it are done
  videos: { title: string; url: string | null; sample: boolean; picture: string | null }[] // null until the video is ready: show keyPoints. A sample stands in for it
  story: Story | null // the practice, between the video and the quiz
  keyPoints: string[]
  concepts: { name: string; explanation: string }[]
  questions: Question[]
  answered: { id: string; right: boolean; last: (Marked & { answers: number[] | null }) | null }[] // by this person. right: in any try. last: the latest try, marked. Its answers are null when we didn't save what they picked
  play: TwoBars | null // extra: the lesson is done without it
  tank: Tank | null // the same, as a water tank: they guess first, then see
  financeCheck: boolean // instead of a tool of its own, the lesson ends with My Finance Check on the website
  playgrounds: string[] // tools that aren't ready yet
  takeaway: string
  action: string
  next: { id: string; title: string } | null
}
/** A real-life problem to play: the problem, a small game, a choice, then what to remember. Its words and numbers are in the lesson's JSON. Icons and scenes are file names in the web app's lesson/art. */
export type Story = {
  helper: 'meera' | 'farida' | 'gurpreet' | 'thomas' // Arnav always leads
  scene: string
  decides?: 'meera' // who walks to the door. Arnav, if nobody is named
  note?: string // a small line under the doors: what the numbers are based on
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
  | { kind: 'pay'; piles: [Pile, Pile]; cards: Bill[]; short: Line; night: Line; late: Bill; end: Line } // the late bill comes at night and is paid from the second pile
  | { kind: 'sort'; buckets: { id: string; name: string; wrong: string }[]; cards: (Card & { about: string; bucket: string; why: string })[] }
  | { kind: 'scale'; sides: { owns: string; owes: string; none: string }; cards: (Bill & { side: 'owns' | 'owes' | null; why: string })[]; end: Line }
  | { kind: 'trim'; need: number; cards: (Bill & { no?: string })[]; end: Line } // no: why this one can't be cut
  | { kind: 'chain'; jar: { name: string; from: number; to: number }; first: Card & { ask: string; why: Line }; cards: (Card & { ask: string; options: [string, string]; answer: number; why: Line; again: string })[]; end: Line; sum: string } // dominoes: pick what happens next, and it falls. sum: what the jar lost, as a sum
  | { kind: 'news'; cards: { from: string; headline: string; text: string; ask: string; bills: Bent[]; end: string }[] } // something happens: guess what it changes at home, then see
  | { kind: 'signs'; cards: (Card & { read: string; healthy: boolean; why: string; again: string })[] }
)
type Bent = Card & { turns: 'up' | 'good' | 'maybe' | 'same'; says: string; why: string } // says: the few words on the card. good: it rises, and that helps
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
/** A water tank: how many months their savings would last. They guess, give two amounts, and the cover lifts. */
export type Tank = { friend: 'meera'; ask: string; need: TankSlide; have: TankSlide; more: TankSlide }
type TankSlide = { id: string; ask: string; label: string; note: string; start: number; max: number; step: number }
export type Question =
  | { id: string; type: 'choice'; question: string; clue: string | null; options: string[] } // clue: a hint for someone who tries it again. Never the answer
  | { id: string; type: 'sort'; question: string; clue: string | null; hint: string; choices: string[]; items: string[]; icons: { choices: string[]; items: string[] } | null } // icons: a drawing for each, by name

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
