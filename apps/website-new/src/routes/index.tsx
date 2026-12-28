import { createFileRoute } from '@tanstack/react-router'
import { ComingPage } from '@/components/ComingPage'

export const Route = createFileRoute('/')({
  component: () => <ComingPage title="Make money make sense" about="The landing page goes here." />,
})
