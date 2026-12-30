import type { Metadata } from 'next'
import { HowItWorks } from '@/components/HowItWorks'

export const metadata: Metadata = {
  title: 'How it works',
  description: 'See the whole journey before you join: pick a place, learn one idea, answer a few questions and watch your progress grow.',
}

export default function Page() { return <HowItWorks /> }
