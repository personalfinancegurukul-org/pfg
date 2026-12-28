import brand from '@pfg/brand/brand.css?url'
import logo from '@pfg/brand/logo.svg'
import { HeadContent, Link, Scripts, createRootRoute } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { SiteFooter, SiteNav } from '@/components/SiteFrame'
import site from '@/styles/site.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'PersonalFinanceGurukul | Make money make sense' },
      { name: 'description', content: 'Free, simple money lessons and safe practice for adults in India. For learning only. Not investment advice.' },
    ],
    links: [
      { rel: 'stylesheet', href: brand },
      { rel: 'stylesheet', href: site },
      { rel: 'icon', href: logo },
    ],
  }),
  shellComponent: Document,
  notFoundComponent: () => (
    <main className="wrap">
      <h1>We can’t find that page</h1>
      <p><Link to="/">Go to the home page</Link></p>
    </main>
  ),
})

function Document({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN">
      <head><HeadContent /></head>
      <body>
        <SiteNav />
        {children}
        <SiteFooter />
        <Scripts />
      </body>
    </html>
  )
}
