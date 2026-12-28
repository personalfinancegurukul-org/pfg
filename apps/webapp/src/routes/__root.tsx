import brand from '@pfg/brand/brand.css?url'
import logo from '@pfg/brand/logo.svg'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { HeadContent, Link, Scripts, createRootRoute } from '@tanstack/react-router'
import { type ReactNode, useState } from 'react'
import learn from '@/styles/learn.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'PersonalFinanceGurukul | Learn' },
    ],
    links: [
      { rel: 'stylesheet', href: brand },
      { rel: 'stylesheet', href: learn },
      { rel: 'icon', href: logo },
    ],
  }),
  shellComponent: Document,
  notFoundComponent: () => (
    <main className="wrap">
      <h1>We can’t find that page</h1>
      <p><Link to="/">Go to your learning</Link></p>
    </main>
  ),
})

function Document({ children }: { children: ReactNode }) {
  const [client] = useState(() => new QueryClient())
  return (
    <html lang="en-IN">
      <head><HeadContent /></head>
      <body>
        <QueryClientProvider client={client}>
          {children}
        </QueryClientProvider>
        <Scripts />
      </body>
    </html>
  )
}
