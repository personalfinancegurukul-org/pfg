import type { Metadata } from 'next'
import { Manrope } from 'next/font/google'
import type { ReactNode } from 'react'
import { MoneyCheck } from '@/components/MoneyCheck'
import '../globals.css'

const manrope = Manrope({ subsets: ['latin', 'latin-ext'], variable: '--font-manrope' }) // latin-ext has the ₹ sign

// The live web address; shared links need it to find app/opengraph-image.png.
// Netlify fills in URL with the site's main address, and it follows when a custom one is added there.
const address = process.env.NETLIFY && process.env.URL

export const metadata: Metadata = {
  metadataBase: address ? new URL(address) : undefined,
  openGraph: { siteName: 'PersonalFinanceGurukul', type: 'website', locale: 'en_IN' },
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
