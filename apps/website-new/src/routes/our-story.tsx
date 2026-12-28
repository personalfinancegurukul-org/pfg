import { createFileRoute } from '@tanstack/react-router'
import { ComingPage } from '@/components/ComingPage'

export const Route = createFileRoute('/our-story')({
  head: () => ({ meta: [{ title: 'Our story | PersonalFinanceGurukul' }] }),
  component: () => <ComingPage title="Our story" about="Why we exist and the five friends go here." />,
})
