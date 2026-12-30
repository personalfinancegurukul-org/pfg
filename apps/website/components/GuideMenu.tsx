'use client'
import { Link } from '@/components/Link'
import { useEffect, useRef, useState } from 'react'
import { GROUPS, type Group } from '@/lib/group-names'

export type Item = { slug: string; group: Group; title: string }

/** Every topic with its guides under it. On a phone it opens from a button. */
export function GuideMenu({ items, here }: { items: Item[]; here?: string }) {
  const [open, setOpen] = useState(false)
  const [text, setText] = useState('')
  const box = useRef<HTMLDivElement>(null)
  const words = text.toLowerCase().split(/\s+/).filter(Boolean)
  const found = items.filter((g) => words.every((w) => `${g.title} ${g.slug} ${GROUPS[g.group][1]}`.toLowerCase().includes(w)))
  const current = items.find((g) => g.slug === here)?.group
  useEffect(() => {
    // scrolls only the menu, not the page
    const link = box.current?.querySelector<HTMLElement>('[aria-current]')
    if (link && box.current) box.current.scrollTop = link.offsetTop - box.current.clientHeight / 2
  }, [here])
  return (
    <div className="gm">
      <button type="button" className="gmb" aria-expanded={open} aria-controls="topics" onClick={() => setOpen(!open)}>All topics and search</button>
      <div id="topics" className={open ? 'gmo on' : 'gmo'} ref={box}>
        <div className="gmf"><input type="search" aria-label="Find a guide" placeholder="Find a guide" value={text} onChange={(e) => setText(e.target.value)} /></div>
        <nav aria-label="Money guides by topic">
          <Link href="/guides" className="gma" aria-current={here ? undefined : 'page'} onClick={() => setOpen(false)}>All guides</Link>
          {(Object.keys(GROUPS) as Group[]).map((id) => {
            const guides = found.filter((g) => g.group === id)
            return guides.length > 0 && (
              <details key={id} open={words.length > 0 || id === current}>
                <summary><span>{GROUPS[id][1]} <i>{guides.length}</i></span></summary>
                <ul>{guides.map(({ slug, title }) => <li key={slug}><Link href={`/guides/${slug}`} aria-current={slug === here ? 'page' : undefined} onClick={() => setOpen(false)}>{title}</Link></li>)}</ul>
              </details>
            )
          })}
        </nav>
        {!found.length && <p role="status">No guide found. Try one word, such as “loan”.</p>}
      </div>
    </div>
  )
}
