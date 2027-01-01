import type { ReactNode } from 'react'
import { Visit } from '@/components/Visit'
import { Visitors } from '@/components/Visitors'

// Its own root layout: this page's short class names clash with globals.css.
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth">
      <body>
        {children}
        <Visit />
        <Visitors /> {/* counts that the page was opened, never an answer */}
      </body>
    </html>
  )
}
