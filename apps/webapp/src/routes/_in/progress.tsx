import { createFileRoute } from '@tanstack/react-router'
import { Progress } from '@/features/progress/Progress'

export const Route = createFileRoute('/_in/progress')({
  head: () => ({ meta: [{ title: 'My progress | PersonalFinanceGurukul' }] }),
  component: Progress,
})
