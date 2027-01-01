import type { CSSProperties } from 'react'
import { Link } from '@/components/Link'
import { LINES } from '@/lib/guide-lines'
import { GUIDES, type Slug } from '@/lib/guides'
import { tintOf } from '@/lib/guide-tint'

/** One guide as a card: a picture, a title and one short line. The rules are in docs/standards.html, “Cards”. */
export function GuideCard({ slug, sizes = [], heading: Title = 'h3' }: { slug: Slug; sizes?: string[]; heading?: 'h3' | 'p' }) {
  return (
    <li className={['gc', ...sizes.map((s) => `gc-${s}`)].join(' ')} style={{ '--t': tintOf(slug) } as CSSProperties}>
      <div className="gcp"><img src={`/art/guide/${slug}.svg`} alt="" loading="lazy" width={120} height={90} /></div>
      <div className="gcw">
        <Title className="gct"><Link href={`/guides/${slug}`}>{GUIDES[slug].title}</Link></Title>
        <p className="gcl">{LINES[slug]}</p>
      </div>
    </li>
  )
}
