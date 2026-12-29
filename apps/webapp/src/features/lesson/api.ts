import type { Answer, LessonPage, Marked } from '@pfg/contracts'
import type { QueryClient } from '@tanstack/react-query'

/** One lesson, or null when it doesn't exist or isn't open yet. */
export const lesson = (id: string) => ({
  queryKey: ['learn', 'lesson', id],
  queryFn: async (): Promise<LessonPage | null> => {
    const reply = await fetch(`/api/v1/learn/lessons/${encodeURIComponent(id)}`)
    if (reply.status === 404) return null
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
export function remember(queries: QueryClient, lessonId: string, id: string, right: boolean) {
  queries.setQueryData<LessonPage | null>(lesson(lessonId).queryKey, (l) => {
    if (!l) return l
    const before = l.answered.find((a) => a.id === id)
    return { ...l, answered: [...l.answered.filter((a) => a.id !== id), { id, right: right || !!before?.right }] }
  })
  queries.invalidateQueries({ queryKey: ['learn'], exact: true, refetchType: 'none' })
}
