import type { ReactNode } from 'react'
import { Visit } from '@/components/Visit'

// Its own root layout: this page's short class names clash with globals.css.
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth">
      <body>{children}<Visit /></body>
    </html>
  )
}
