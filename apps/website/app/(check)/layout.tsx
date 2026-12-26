import type { ReactNode } from 'react'

// Its own root layout: this page's short class names clash with globals.css.
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  )
}
