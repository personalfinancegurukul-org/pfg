import { type Lesson, type QuizItem, modules } from '@pfg/content/lessons'
import type { LessonPage, Marked, Question } from '@pfg/contracts'
import type { Item } from '../progress/index.ts'

/** A lesson people may open, with its module, or undefined. */
function find(id: string) {
  const file = modules.find((f) => f.module.open && f.module.topics.some((t) => t.id === id))
  const at = file?.module.topics.findIndex((t) => t.id === id) ?? -1
  return file && { file, at, lesson: file.module.topics[at] }
}

const quizOf = (l: Lesson) => l.stages.flatMap((s) => (s.type === 'quiz' ? s.items : []))

/** Names each field to send, so an answer can't slip out with a new field in the JSON. */
function question(q: QuizItem): Question[] {
  if (q.type === 'choice') return [{ id: q.id, type: q.type, question: q.question, options: q.options }]
  if (q.type === 'sort') return [{ id: q.id, type: q.type, question: q.question, hint: q.hint, choices: q.choices, items: q.items.map((i) => i.text), icons: q.icons ?? null }]
  return []
}

/** A lesson is done when every question is answered, right or wrong. Without questions it can't be done yet. */
export function isDone(l: Lesson, items: Item[]) {
  const questions = quizOf(l).flatMap(question)
  return questions.length > 0 && questions.every((q) => items.some((i) => i.lessonId === l.id && i.itemId === q.id))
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
  const next = m.topics[at + 1]
  const questions = quizOf(t).flatMap(question)
  const tools = t.stages.flatMap((s) => (s.type === 'play' ? s.items : []))
  return {
    id: t.id,
    number: t.number,
    title: t.shortTitle ?? t.title,
    minutes: t.durationMinutes,
    module: { number: `${level.number}.${m.number}`, title: m.title, lessons: m.topics.length },
    videos: t.stages.flatMap((s) => (s.type === 'watch' ? s.items.map((v) => (v.video === 'upcoming' ? { title: v.title, url: SAMPLE_VIDEO, sample: true } : { title: v.title, url: v.video, sample: false })) : [])),
    story: t.stages.flatMap((s) => (s.type === 'watch' && s.story ? [s.story] : []))[0] ?? null,
    keyPoints: t.keyPoints,
    concepts: t.stages.flatMap((s) => (s.type === 'quiz' ? s.concepts.map((c) => ({ name: c.name, explanation: c.explanation })) : [])),
    questions,
    answered: items.filter((i) => i.lessonId === id && questions.some((q) => q.id === i.itemId)).map((i) => ({ id: i.itemId, right: i.score === 100 })),
    play: tools.find((p) => p.twoBars)?.twoBars ?? null,
    playgrounds: tools.filter((p) => !p.twoBars && !p.inStory).map((p) => p.title),
    takeaway: t.takeaway,
    action: t.action,
    next: next ? { id: next.id, title: next.shortTitle ?? next.title } : null,
  }
}

/** Marks one question. Undefined when there is no such question, null when the answers don't fit it. */
export function mark(lessonId: string, questionId: string, answers: unknown): Marked | null | undefined {
  const found = find(lessonId)
  const q = found && quizOf(found.lesson).find((x) => x.id === questionId)
  if (!q || q.type === 'open') return undefined
  const parts = q.type === 'choice' ? [q] : q.items
  const choices = q.type === 'choice' ? q.options.length : q.choices.length
  const fits = Array.isArray(answers) && answers.length === parts.length && answers.every((a) => Number.isInteger(a) && a >= 0 && a < choices)
  if (!fits) return null
  const good = parts.filter((p, i) => p.answer === answers[i]).length
  return { right: parts.map((p) => p.answer), why: parts.map((p) => p.why), score: Math.round((good / parts.length) * 100) }
}
