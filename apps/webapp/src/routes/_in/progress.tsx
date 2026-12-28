import { createFileRoute } from '@tanstack/react-router'
import { ComingPage } from '@/components/ComingPage'

export const Route = createFileRoute('/_in/progress')({
  head: () => ({ meta: [{ title: 'My progress | PersonalFinanceGurukul' }] }),
  component: () => <ComingPage title="My progress" about="Finished lessons and scores go here." />,
})
