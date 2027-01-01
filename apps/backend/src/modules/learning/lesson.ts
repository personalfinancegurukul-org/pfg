import { type Lesson, type QuizItem, modules } from '@pfg/content/lessons'
import type { LessonPage, Marked, Question } from '@pfg/contracts'
import type { Item } from '../progress/index.ts'

/** A lesson that is open, with its module, or undefined. */
function find(id: string) {
  const file = modules.find((f) => f.module.topics.some((t) => t.id === id && t.open))
  const at = file?.module.topics.findIndex((t) => t.id === id) ?? -1
  return file && { file, at, lesson: file.module.topics[at] }
}

const quizOf = (l: Lesson) => l.stages.flatMap((s) => (s.type === 'quiz' ? s.items : []))

/** Names each field to send, so an answer can't slip out with a new field in the JSON. */
function question(q: QuizItem): Question[] {
  if (q.type === 'choice') return [{ id: q.id, type: q.type, question: q.question, clue: q.clue ?? null, options: q.options }]
  if (q.type === 'sort') return [{ id: q.id, type: q.type, question: q.question, clue: q.clue ?? null, hint: q.hint, choices: q.choices, items: q.items.map((i) => i.text), icons: q.icons ?? null }]
  return []
}

/** A lesson is done when every question is answered, right or wrong. Without questions it can't be done yet. */
export function isDone(l: Lesson, items: Item[]) {
  const questions = quizOf(l).flatMap(question)
  return questions.length > 0 && questions.every((q) => items.some((i) => i.lessonId === l.id && i.itemId === q.id))
}

/** True when this answer finishes the lesson for the first time. items: what they had done before it. */
export function finishes(lessonId: string, itemId: string, items: Item[]) {
  const lesson = find(lessonId)?.lesson
  return !!lesson && !isDone(lesson, items) && isDone(lesson, [...items, { lessonId, itemId, score: null, answers: null }])
}

/**
 * Lessons open one after another (the user, 31 December 2026): each when the one before it on the road is done, with any score.
 * A lesson they have already begun stays open. Gives null when it is open, or the lesson they can do now.
 */
export function lockOf(id: string, items: Item[]): { id: string; title: string } | null {
  const lessons = modules.flatMap((f) => f.module.topics).filter((t) => t.open)
  const isOpen = (i: number) => i <= 0 || items.some((x) => x.lessonId === lessons[i].id) || isDone(lessons[i - 1], items)
  let at = lessons.findIndex((t) => t.id === id)
  if (isOpen(at)) return null
  while (!isOpen(at)) at--
  return { id: lessons[at].id, title: lessons[at].shortTitle ?? lessons[at].title }
}

/** How many questions a lesson has, how many they answered, and how many they got fully right in their best try. */
export function countOf(l: Lesson, items: Item[]) {
  const questions = quizOf(l).flatMap(question)
  const answered = items.filter((i) => i.lessonId === l.id && questions.some((q) => q.id === i.itemId))
  return { questions: questions.length, answered: answered.length, right: answered.filter((i) => i.score === 100).length }
}

/** Stands in for every lesson video that isn't ready (the user's choice, 30 December 2026). Before launch, make it null: those lessons then show only the main points. */
const SAMPLE_VIDEO: string | null = 'https://www.youtube.com/watch?v=KXWVNfcklgc&t=4s'

export function lessonPage(id: string, items: Item[]): LessonPage | undefined {
  const found = find(id)
  if (!found) return undefined
  const { file: { level, module: m }, at, lesson: t } = found
  const next = m.topics[at + 1]?.open ? m.topics[at + 1] : null
  const questions = quizOf(t).flatMap(question)
  const tools = t.stages.flatMap((s) => (s.type === 'play' ? s.items : []))
  return {
    id: t.id,
    number: t.number,
    title: t.shortTitle ?? t.title,
    subtitle: t.subtitle ?? null,
    minutes: t.durationMinutes,
    module: { number: `${level.number}.${m.number}`, title: m.title, lessons: m.topics.length, others: m.topics.filter((x) => x.id !== id && x.open && isDone(x, items)).length },
    videos: t.stages.flatMap((s) => (s.type === 'watch' ? s.items.map((v) => (v.video === 'upcoming' ? { title: v.title, url: SAMPLE_VIDEO, sample: true, picture: null } : { title: v.title, url: v.video, sample: false, picture: v.picture ?? null })) : [])),
    story: t.stages.flatMap((s) => (s.type === 'watch' && s.story ? [s.story] : []))[0] ?? null,
    keyPoints: t.keyPoints,
    concepts: t.stages.flatMap((s) => (s.type === 'quiz' ? s.concepts.map((c) => ({ name: c.name, explanation: c.explanation })) : [])),
    questions,
    answered: items.filter((i) => i.lessonId === id && questions.some((q) => q.id === i.itemId)).map((i) => {
      const marked = mark(id, i.itemId, i.answers) // empty for answers from before we saved them, or when the question has changed since
      const key = keyOf(id, i.itemId) // they have answered, so they may see it
      return { id: i.itemId, right: i.score === 100, last: marked ? { answers: i.answers, ...marked } : key ? { answers: null, right: key.right, why: key.why, score: i.score ?? 0 } : null }
    }),
    play: tools.find((p) => p.twoBars)?.twoBars ?? null,
    tank: tools.find((p) => p.tank)?.tank ?? null,
    financeCheck: tools.some((p) => p.tool === 'finance-check'),
    playgrounds: tools.filter((p) => !p.twoBars && !p.tank && !p.inStory && p.tool !== 'finance-check').map((p) => p.title),
    takeaway: t.takeaway,
    action: t.action,
    next: next ? { id: next.id, title: next.shortTitle ?? next.title } : null,
  }
}

/** The right answers of a question and the reasons. Send it only to someone who has answered. */
function keyOf(lessonId: string, questionId: string) {
  const found = find(lessonId)
  const q = found && quizOf(found.lesson).find((x) => x.id === questionId)
  if (!q || q.type === 'open') return undefined
  const parts = q.type === 'choice' ? [q] : q.items
  return { right: parts.map((p) => p.answer), why: parts.map((p) => p.why), choices: q.type === 'choice' ? q.options.length : q.choices.length }
}

/** Marks one question. Undefined when there is no such question, null when the answers don't fit it. */
export function mark(lessonId: string, questionId: string, answers: unknown): Marked | null | undefined {
  const key = keyOf(lessonId, questionId)
  if (!key) return undefined
  const { right, why, choices } = key
  const fits = Array.isArray(answers) && answers.length === right.length && answers.every((a) => Number.isInteger(a) && a >= 0 && a < choices)
  if (!fits) return null
  return { right, why, score: Math.round((right.filter((r, i) => r === answers[i]).length / right.length) * 100) }
}
