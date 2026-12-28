import { createFileRoute } from '@tanstack/react-router'
import { ComingPage } from '@/components/ComingPage'

export const Route = createFileRoute('/_in/')({
  head: () => ({ meta: [{ title: 'Your learning | PersonalFinanceGurukul' }] }),
  component: () => <ComingPage title="Your learning" about="The learner’s next step goes here." />,
})
