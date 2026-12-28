import { createFileRoute } from '@tanstack/react-router'
import { ComingPage } from '@/components/ComingPage'

export const Route = createFileRoute('/road')({
  head: () => ({ meta: [{ title: 'What you’ll learn | PersonalFinanceGurukul' }] }),
  component: () => <ComingPage title="What you’ll learn" about="All the modules and topics go here." />,
})
