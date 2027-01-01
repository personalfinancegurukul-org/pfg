import { road, sidePaths } from '@pfg/content'
import { type Lesson, modules } from '@pfg/content/lessons'
import type { Locked, MyProgress, Overview } from '@pfg/contracts'
import type { AuthEnv } from '@platform/auth'
import { Hono, type Context } from 'hono'
import type { Item, Progress } from '../progress/index.ts'
import { countOf, finishes, isDone, lessonPage, lockOf, mark } from './lesson.ts'

/** A closed lesson never counts as done. The answers of someone who took it stay saved, and count again when it opens. */
const lesson = (t: Lesson, items: Item[]) => ({ id: t.id, title: t.shortTitle ?? t.title, minutes: t.durationMinutes, soon: !t.open, done: !!t.open && isDone(t, items), locked: !!lockOf(t.id, items), subtitle: t.subtitle ?? null })

/** The lesson they are in the middle of, or the first one on the road that isn't done. */
function nextOf(levels: Overview['levels'], items: Item[]): Overview['next'] {
  const left = levels.flatMap((l) => l.modules).flatMap((m) => m.lessons).filter((x) => !x.soon && !x.done)
  const next = left.find((x) => x.id === items[0]?.lessonId) ?? left[0]
  return next ? { lessonId: next.id, title: next.title, minutes: next.minutes, started: items.some((i) => i.lessonId === next.id) } : null
}

/** The course, with what this person has done. */
function overview(items: Item[]): Overview {
  const levels: Overview['levels'] = []
  for (const { level, module: m } of modules) {
    if (levels.at(-1)?.id !== level.id) {
      const { intro, outcome } = road[level.number - 1]
      levels.push({ ...level, intro, outcome, modules: [] })
    }
    levels.at(-1)!.modules.push({
      id: m.id, number: `${level.number}.${m.number}`, title: m.title, problem: m.problem, open: m.topics.some((x) => x.open), lessons: m.topics.map((x) => lesson(x, items)),
    })
  }
  return { next: nextOf(levels, items), levels, sidePaths }
}

function progressOf(x: Lesson, items: Item[]) {
  const about = lesson(x, items)
  return { ...about, ...countOf(x, x.open ? items : []), learned: about.done ? { takeaway: x.takeaway, action: x.action } : null }
}

/** What one person has done: every place on the road, and its open modules lesson by lesson. */
function myProgress(items: Item[], days: number): MyProgress {
  const { levels, next } = overview(items)
  return {
    days,
    next,
    places: levels.map((l) => {
      const lessons = l.modules.flatMap((m) => m.lessons)
      return {
        id: l.id, number: l.number, name: l.name, title: l.title, lessons: lessons.length, done: lessons.filter((x) => x.done).length,
        modules: modules.filter((f) => f.level.id === l.id && f.module.topics.some((x) => x.open)).map(({ module: m }) => ({ id: m.id, number: m.number, title: m.title, lessons: m.topics.map((x) => progressOf(x, items)) })),
      }
    }),
  }
}

/** count: told when a lesson is opened or finished for the first time. */
export const learningRoutes = (progress: Progress, count: (what: 'started' | 'completed', lessonId: string, c: Context<AuthEnv>) => void = () => {}) =>
  new Hono<AuthEnv>()
    .get('/', async (c) => c.json(overview(await progress.of(c.get('user').id))))
    .get('/progress', async (c) => {
      const { id } = c.get('user')
      const [items, days] = await Promise.all([progress.of(id), progress.days(id)])
      return c.json(myProgress(items, days))
    })
    .get('/lessons/:id', async (c) => {
      const items = await progress.of(c.get('user').id)
      const first = lockOf(c.req.param('id'), items)
      if (first) return c.json({ error: 'locked', first } satisfies Locked, 403)
      const page = lessonPage(c.req.param('id'), items)
      if (!page) return c.json({ error: 'not-found' }, 404)
      if (!items.some((i) => i.lessonId === page.id)) count('started', page.id, c) // someone with answers began earlier
      return c.json(page)
    })
    // An answer leaves only after the person has answered, and their score is saved.
    .post('/lessons/:id/questions/:questionId', async (c) => {
      const { id: lessonId, questionId: itemId } = c.req.param()
      const body = (await c.req.json().catch(() => null)) as { answers?: unknown } | null
      const marked = mark(lessonId, itemId, body?.answers)
      if (marked === undefined) return c.json({ error: 'not-found' }, 404)
      if (!marked) return c.json({ error: 'wrong-field' }, 400)
      const before = await progress.of(c.get('user').id)
      const first = lockOf(lessonId, before)
      if (first) return c.json({ error: 'locked', first } satisfies Locked, 403)
      await progress.save(c.get('user').id, { lessonId, itemId, score: marked.score, answers: body!.answers as number[] })
      if (finishes(lessonId, itemId, before)) count('completed', lessonId, c)
      return c.json(marked)
    })
