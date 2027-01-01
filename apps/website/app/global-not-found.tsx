import type { Metadata } from 'next'
import { Manrope } from 'next/font/google'
import { ContactForm } from '@/components/Contact'
import { Link } from '@/components/Link'
import { Curve, Footer, Nav } from '@/components/Site'
import './globals.css'

const manrope = Manrope({ subsets: ['latin', 'latin-ext'], variable: '--font-manrope' })

export const metadata: Metadata = { title: 'We can’t find that page | PersonalFinanceGurukul' }

/** For an address that doesn't exist. It has its own html, because the site has two root layouts. */
export default function NotFound() {
  return (
    <html lang="en-IN" className={manrope.variable}>
      <body>
        <header className="nv top"><div className="w"><Nav /></div><Curve fill="#fff" /></header>
        <main className="soon w">
          <h1>We can’t find that page</h1>
          <div className="cta"><Link className="btn" href="/">Go to the home page</Link></div>
        </main>
        <Curve fill="var(--navy)" />
        <Footer />
        <ContactForm />
      </body>
    </html>
  )
}
