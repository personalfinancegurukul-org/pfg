import { createFileRoute } from '@tanstack/react-router'
import { Moved, movedHead } from '@/components/Moved'

export const Route = createFileRoute('/finance-check.html')({
  head: () => movedHead('/finance-check'),
  component: () => <Moved to="/finance-check" />, // written out here, or the build skips this page
})
