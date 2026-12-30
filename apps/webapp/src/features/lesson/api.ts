import type { Answer, LessonPage, Locked, Marked } from '@pfg/contracts'
import type { QueryClient } from '@tanstack/react-query'

/** One lesson, null when it doesn't exist or its module is closed, or Locked when another one comes first. */
export const lesson = (id: string) => ({
  queryKey: ['learn', 'lesson', id],
  queryFn: async (): Promise<LessonPage | Locked | null> => {
    const reply = await fetch(`/api/v1/learn/lessons/${encodeURIComponent(id)}`)
    if (reply.status === 404) return null
    if (reply.status === 403) return reply.json()
    if (!reply.ok) throw new Error('The backend did not answer')
    return reply.json()
  },
  staleTime: 60_000,
  retry: 1,
})

export async function check(lessonId: string, questionId: string, answers: number[]): Promise<Marked> {
  const reply = await fetch(`/api/v1/learn/lessons/${lessonId}/questions/${questionId}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ answers } satisfies Answer),
  })
  if (!reply.ok) throw new Error('The backend did not answer')
  return reply.json()
}

/** The backend has saved an answer. This keeps the pages already opened in step with it. */
export function remember(queries: QueryClient, lessonId: string, id: string, answers: number[], marked: Marked) {
  queries.setQueryData<LessonPage | Locked | null>(lesson(lessonId).queryKey, (l) => {
    if (!l || 'error' in l) return l
    const before = l.answered.find((a) => a.id === id)
    return { ...l, answered: [...l.answered.filter((a) => a.id !== id), { id, right: marked.score === 100 || !!before?.right, last: { answers, ...marked } }] }
  })
  queries.invalidateQueries({ queryKey: ['learn'], exact: true, refetchType: 'none' })
}
