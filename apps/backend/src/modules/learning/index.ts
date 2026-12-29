import { road, sidePaths } from '@pfg/content'
import { type Lesson, modules } from '@pfg/content/lessons'
import type { Overview } from '@pfg/contracts'
import { Hono } from 'hono'
import { lessonPage, mark } from './lesson.ts'

const lesson = (t: Lesson) => ({ id: t.id, title: t.shortTitle ?? t.title, minutes: t.durationMinutes })

/** The course overview. It is the same for everyone until progress is saved. */
function overview(): Overview {
  const levels: Overview['levels'] = []
  for (const { level, module: m } of modules) {
    if (levels.at(-1)?.id !== level.id) {
      const { intro, outcome } = road[level.number - 1]
      levels.push({ ...level, intro, outcome, modules: [] })
    }
    levels.at(-1)!.modules.push({
      id: m.id, number: `${level.number}.${m.number}`, title: m.title, problem: m.problem, open: m.open === true, lessons: m.topics.map(lesson),
    })
  }
  const first = levels.flatMap((l) => l.modules).find((m) => m.open)?.lessons[0]
  return { next: first ? { lessonId: first.id, title: first.title, minutes: first.minutes } : null, levels, sidePaths }
}

// Gives the app the course from packages/content. An answer leaves only after the person has answered.
// This is the module's front door: other code imports only this file.
export const learning = new Hono()
  .get('/', (c) => c.json(overview()))
  .get('/lessons/:id', (c) => {
    const page = lessonPage(c.req.param('id'))
    return page ? c.json(page) : c.json({ error: 'not-found' }, 404)
  })
  .post('/lessons/:id/questions/:questionId', async (c) => {
    const body = (await c.req.json().catch(() => null)) as { answers?: unknown } | null
    const marked = mark(c.req.param('id'), c.req.param('questionId'), body?.answers)
    if (marked === undefined) return c.json({ error: 'not-found' }, 404)
    return marked ? c.json(marked) : c.json({ error: 'wrong-field' }, 400)
  })
