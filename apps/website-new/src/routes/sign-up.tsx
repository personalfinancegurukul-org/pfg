import { createFileRoute } from '@tanstack/react-router'
import { Moved, movedHead } from '@/components/Moved'

export const Route = createFileRoute('/sign-up')({
  head: () => movedHead('/learn/sign-up'),
  component: () => <Moved to="/learn/sign-up" />, // written out here, or the build skips this page
})
