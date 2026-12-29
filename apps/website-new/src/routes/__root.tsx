import logo from '@pfg/brand/logo.svg'
import { HeadContent, Outlet, Scripts, createRootRoute } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { Link } from '@/components/Link'
import { Curve, Footer, Nav } from '@/components/Site'
import { useCountVisit } from '@/lib/visit'
import site from '@/styles/site.css?url'

// No styles here: the website's are in _site, because the finance check's short class names clash with them.
export const Route = createRootRoute({
  head: () => ({
    meta: [{ charSet: 'utf-8' }, { name: 'viewport', content: 'width=device-width, initial-scale=1' }],
    links: [{ rel: 'icon', href: logo }],
  }),
  shellComponent: Document,
  component: () => { useCountVisit(); return <Outlet /> },
  notFoundComponent: () => (
    <>
      <link rel="stylesheet" href={site} />
      <header className="nv top"><div className="w"><Nav /></div><Curve fill="#fff" /></header>
      <main className="soon w">
        <h1>We can’t find that page</h1>
        <div className="cta"><Link className="btn" href="/">Go to the home page</Link></div>
      </main>
      <Curve fill="var(--navy)" />
      <Footer />
    </>
  ),
})

function Document({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN">
      <head><HeadContent /></head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
