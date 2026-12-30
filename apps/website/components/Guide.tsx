import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { GUIDES, type Slug } from '@/lib/guides'
import { SITE } from '@/lib/share'
import { Curve, Footer, Nav } from './Site'

export const guideMeta = (slug: Slug): Metadata => ({ title: GUIDES[slug].title, description: GUIDES[slug].about })

/** One guide: the short answer and a slider on top, then the details. next: guides to read after it. */
export function Guide({ slug, answer, demo, next, children }: { slug: Slug; answer: ReactNode; demo: ReactNode; next: Slug[]; children: ReactNode }) {
  const { title, end, about } = GUIDES[slug]
  const us = { '@type': 'Organization', name: 'Personal Finance Gurukul', url: SITE }
  const forSearch = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Article', headline: title, description: about, inLanguage: 'en-IN', image: `${SITE}/opengraph-image.png`, mainEntityOfPage: `${SITE}/guides/${slug}`, author: us, publisher: us },
      { '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ['Money guides', '/guides'], [title, `/guides/${slug}`]].map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + path })) },
    ],
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(forSearch) }} />
      <header className="nv top">
        <div className="w">
          <Nav />
          <div className="hg hs">
            <div>
              <Link className="gx" href="/guides"><span aria-hidden="true">✕</span> Close, see all guides</Link>
              <h1>{title.slice(0, -end.length)}<em>{end}</em></h1>
              <p className="lead">{answer}</p>
            </div>
            {demo}
          </div>
        </div>
        <Curve fill="#fff" />
      </header>
      <main className="w prv gd">
        {children}
        <section>
          <h2>What about the rest of your money?</h2>
          <p>My Finance Check shows what to fix first. It takes 5 minutes, and your answers stay in your browser.</p>
          <div className="cta"><Link className="btn" href="/finance-check">Check my finances</Link><Link href="/finance-check#sample">See a sample result</Link></div>
        </section>
        <section>
          <h2>Read next</h2>
          <ul>{next.map((s) => <li key={s}><Link href={`/guides/${s}`}>{GUIDES[s].title}</Link></li>)}<li><Link href="/guides">All money guides</Link></li></ul>
        </section>
        <small>For learning only. Not investment advice. Rules are as of December 2026 and can change.</small>
      </main>
      <Curve fill="var(--navy)" />
      <Footer />
    </>
  )
}

/** A small table of amounts with a total. */
export function Sums({ caption, rows, total }: { caption: string; rows: [string, string][]; total: [string, string] }) {
  return (
    <table>
      <caption className="vh">{caption}</caption>
      <tbody>{rows.map(([what, much]) => <tr key={what}><th scope="row">{what}</th><td>{much}</td></tr>)}</tbody>
      <tfoot><tr><th scope="row">{total[0]}</th><td>{total[1]}</td></tr></tfoot>
    </table>
  )
}

/** What a friend says, in the words already used elsewhere on the site. */
export function Says({ name, children }: { name: string; children: ReactNode }) {
  return <div className="sy"><img src={`/art/face-${name.toLowerCase()}.svg`} alt="" loading="lazy" width={72} height={72} /><p><b>{name}</b>{children}</p></div>
}

/** Questions that open on a tap. */
export function Taps({ items }: { items: [string, string][] }) {
  return items.map(([t, d]) => <details key={t}><summary>{t}</summary><p>{d}</p></details>)
}
