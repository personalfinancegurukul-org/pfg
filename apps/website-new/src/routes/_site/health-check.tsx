import { createFileRoute } from '@tanstack/react-router'
import { HealthCheck } from '@/components/HealthCheck'
import { Footer } from '@/components/Site'
import { page } from '@/lib/page'

export const Route = createFileRoute('/_site/health-check')({
  head: () => page('Money health check', 'Ten short steps about your home and money. See what to fix first, why it matters and how to start. Free, no sign-up, and your answers stay with you.'),
  component: Page,
})

function Page() {
  return (
    <>
      <HealthCheck />
      <Footer />
    </>
  )
}
