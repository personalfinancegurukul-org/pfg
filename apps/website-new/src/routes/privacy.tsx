import { createFileRoute } from '@tanstack/react-router'
import { ComingPage } from '@/components/ComingPage'

export const Route = createFileRoute('/privacy')({
  head: () => ({ meta: [{ title: 'Privacy | PersonalFinanceGurukul' }] }),
  component: () => <ComingPage title="Privacy" about="This must be written before we track visits or open accounts." />,
})
