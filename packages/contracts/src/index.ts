// The data formats that the apps and the backend agree on.
// Add new fields freely. Never rename or remove one that is still in use.

/** GET /api/v1/status */
export type Status = { ok: boolean }

/** GET /api/v1/auth/me. Answers 401 when nobody is logged in. */
export type Me = { id: string; name: string; email: string; language: 'en' | 'hi' }

/** GET /api/v1/learn. The course overview. */
export type Overview = {
  /** The lesson behind the big button, or null when no module is open. */
  next: { lessonId: string; title: string; minutes: number | null } | null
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
  lessons: { id: string; title: string; minutes: number | null }[]
}

/** GET /api/v1/learn/lessons/:id. Holds no answers. Answers 404 while its module is closed. */
export type LessonPage = {
  id: string
  number: number
  title: string
  minutes: number | null
  module: { number: string; title: string; lessons: number }
  videos: { title: string; url: string | null }[] // null until the video is ready: show keyPoints
  keyPoints: string[]
  concepts: { name: string; explanation: string }[]
  questions: Question[]
  playgrounds: string[]
  takeaway: string
  action: string
  next: { id: string; title: string } | null
}
export type Question =
  | { id: string; type: 'choice'; question: string; options: string[] }
  | { id: string; type: 'sort'; question: string; hint: string; choices: string[]; items: string[] }

/** POST /api/v1/learn/lessons/:id/questions/:questionId. A choice sends one number, sorting one for each item. */
export type Answer = { answers: number[] }
/** The right numbers and the reasons, in the same order as the answers. */
export type Marked = { right: number[]; why: string[] }

/** POST /api/v1/tracking/visits. One for each visit, never who it was. The backend adds the time, device and place. */
export type Visit = {
  page: string // the first page they opened, without ? or #
  from: string | null // the site they came from: youtube.com
  source: string | null // utm_source, medium and campaign from a link we shared
  medium: string | null
  campaign: string | null
}
