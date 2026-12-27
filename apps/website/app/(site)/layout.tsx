import type { Metadata } from 'next'
import { Manrope } from 'next/font/google'
import type { ReactNode } from 'react'
import { MoneyCheck } from '@/components/MoneyCheck'
import { SHARE } from '@/lib/share'
import '../globals.css'

const manrope = Manrope({ subsets: ['latin', 'latin-ext'], variable: '--font-manrope' }) // latin-ext has the ₹ sign

export const metadata: Metadata = {
  openGraph: SHARE,
  title: { default: 'PersonalFinanceGurukul | Make money make sense', template: '%s | PersonalFinanceGurukul' },
  description: 'Free, simple money lessons and safe practice for adults in India. For learning only. Not investment advice.',
}

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={manrope.variable} data-scroll-behavior="smooth">
      <body>
        {children}
        <MoneyCheck />
      </body>
    </html>
  )
}
