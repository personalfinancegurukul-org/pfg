import type { Overview } from '@pfg/contracts'

export const overview = {
  queryKey: ['learn'],
  queryFn: async (): Promise<Overview> => {
    const reply = await fetch('/api/v1/learn')
    if (!reply.ok) throw new Error('The backend did not answer')
    return reply.json()
  },
  staleTime: 60_000,
  retry: 1,
}
