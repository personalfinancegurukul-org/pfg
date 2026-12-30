import type { Metadata } from 'next'
import { HealthCheck } from '@/components/HealthCheck'
import { Footer } from '@/components/Site'

export const metadata: Metadata = {
  title: 'Money health check',
  description: 'Ten short steps about your home and money. See what to fix first, why it matters and how to start. Free, no sign-up, and your answers stay with you.',
  robots: { index: false }, // the older version: people searching should land on My Finance Check
}

export default function Page() {
  return (
    <>
      <HealthCheck />
      <Footer />
    </>
  )
}
