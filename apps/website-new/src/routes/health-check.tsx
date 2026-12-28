import { createFileRoute } from '@tanstack/react-router'
import { ComingPage } from '@/components/ComingPage'

export const Route = createFileRoute('/health-check')({
  head: () => ({ meta: [{ title: 'Money health check | PersonalFinanceGurukul' }] }),
  component: () => <ComingPage title="Money health check" about="The questions and the report go here. Amounts never leave the browser." />,
})
