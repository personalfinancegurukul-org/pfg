import type { MyProgress } from '@pfg/contracts'

export const myProgress = {
  queryKey: ['learn', 'progress'],
  queryFn: async (): Promise<MyProgress> => {
    const reply = await fetch('/api/v1/learn/progress')
    if (!reply.ok) throw new Error('The backend did not answer')
    return reply.json()
  },
  retry: 1, // asked again on each visit, so it is never behind
}
