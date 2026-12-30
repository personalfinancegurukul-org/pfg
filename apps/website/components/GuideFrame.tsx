import { Link } from '@/components/Link'
import type { ReactNode } from 'react'
import { GUIDES, type Slug } from '@/lib/guides'
import { GuideMenu } from './GuideMenu'
import { Curve, Footer, Nav } from './Site'

const items = Object.entries(GUIDES).map(([slug, { group, title }]) => ({ slug, group, title }))

/** Money guides: the topics on the left, the page in the middle, recommended guides on the right. */
export function GuideFrame({ here, recommended, children }: { here?: Slug; recommended: Slug[]; children: ReactNode }) {
  return (
    <>
      <header className="nv gt"><div className="w"><Nav /></div></header>
      <div className="gs">
        <GuideMenu items={items} here={here} />
        <main>{children}</main>
        <aside aria-label="Recommended">
          <section>
            <h2>Recommended</h2>
            <ul>{recommended.map((s) => <li key={s}><img src={`/art/guide/${s}.svg`} alt="" loading="lazy" width={64} height={48} /><Link href={`/guides/${s}`}>{GUIDES[s].title}</Link></li>)}</ul>
          </section>
          <section>
            <h2>What about the rest of your money?</h2>
            <p>My Finance Check shows what to fix first. It takes 5 minutes, and your answers stay in your browser.</p>
            <Link className="btn s" href="/finance-check">Check my finances</Link>
            <Link className="gsl" href="/finance-check#sample">See a sample result</Link>
          </section>
        </aside>
      </div>
      <Curve fill="var(--navy)" />
      <Footer />
    </>
  )
}
