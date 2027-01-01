import type { Metadata } from 'next'
import { Manrope } from 'next/font/google'
import type { ReactNode } from 'react'
import { ContactForm } from '@/components/Contact'
import { HelpButton } from '@/components/HelpButton'
import { MoneyCheck } from '@/components/MoneyCheck'
import { Visit } from '@/components/Visit'
import { Visitors } from '@/components/Visitors'
import { SHARE, SITE } from '@/lib/share'
import '../globals.css'

const manrope = Manrope({ subsets: ['latin', 'latin-ext'], variable: '--font-manrope' }) // latin-ext has the ₹ sign

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  alternates: { canonical: './' }, // each page names its own address as the main one
  openGraph: SHARE,
  title: { default: 'Personal finance in simple words | PersonalFinanceGurukul', template: '%s | PersonalFinanceGurukul' },
  description: 'See how ready you are for a bad month, what to fix first and your money style. Free and in simple words, for adults in India. Not investment advice.',
}

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={manrope.variable} data-scroll-behavior="smooth">
      <body>
        {children}
        <MoneyCheck />
        <HelpButton />
        <ContactForm />
        <Visit />
        <Visitors />
      </body>
    </html>
  )
}
