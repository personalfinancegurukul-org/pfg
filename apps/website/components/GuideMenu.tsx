'use client'
import { Link } from '@/components/Link'
import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { GROUPS, type Group } from '@/lib/group-names'

export type Item = { slug: string; group: Group; title: string }

/** The topics. On /guides each one jumps to its block of cards, and the one on screen is marked. On a guide each opens to show its guides. Searching lists the guides on both. On a phone it opens from a button. */
export function GuideMenu({ items, here }: { items: Item[]; here?: string }) {
  const [open, setOpen] = useState(false)
  const [text, setText] = useState('')
  const [block, setBlock] = useState<Group>() // the topic on screen, on /guides
  const close = () => flushSync(() => setOpen(false)) // at once: on a phone the open menu pushes the blocks down, so a jump would land too low
  const box = useRef<HTMLElement>(null) // the list: only this part scrolls, the search above it stays
  const words = text.toLowerCase().split(/\s+/).filter(Boolean)
  const found = items.filter((g) => words.every((w) => `${g.title} ${g.slug} ${GROUPS[g.group][1]}`.toLowerCase().includes(w)))
  const current = items.find((g) => g.slug === here)?.group
  useEffect(() => {
    // scrolls only the menu, not the page
    const link = box.current?.querySelector<HTMLElement>('[aria-current]')
    const list = box.current
    if (!link || !list) return
    const seen = link.offsetTop >= list.scrollTop && link.offsetTop + link.offsetHeight <= list.scrollTop + list.clientHeight
    if (!seen) list.scrollTop = link.offsetTop - list.clientHeight / 2
  }, [here, block])
  useEffect(() => {
    if (here) return
    const blocks = [...document.querySelectorAll<HTMLElement>('.gb')]
    const see = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      const line = window.innerHeight * 0.35
      setBlock((atEnd ? blocks.at(-1) : blocks.findLast((b) => b.getBoundingClientRect().top < line))?.id as Group | undefined)
    }
    see()
    window.addEventListener('scroll', see, { passive: true })
    window.addEventListener('resize', see)
    return () => { window.removeEventListener('scroll', see); window.removeEventListener('resize', see) }
  }, [here])
  return (
    <div className="gm">
      <button type="button" className="gmb" aria-expanded={open} aria-controls="topics" onClick={() => setOpen(!open)}>{block ? <span><i>Topic:</i> {GROUPS[block][1]}</span> : 'All topics and search'}</button>
      <div id="topics" className={open ? 'gmo on' : 'gmo'}>
        <div className="gmf"><input type="search" aria-label="Find a guide" placeholder="Find a guide" value={text} onChange={(e) => setText(e.target.value)} /></div>
        <nav aria-label="Money guides by topic" ref={box}>
          <Link href="/guides" className="gma" aria-current={here || block ? undefined : 'page'} onClick={() => { close(); if (!here) window.scrollTo(0, 0) }}>All guides</Link>
          {(Object.keys(GROUPS) as Group[]).map((id) => {
            const guides = found.filter((g) => g.group === id)
            if (!here && !words.length) return guides.length > 0 && (
              <a key={id} href={`#${id}`} className="gmt" aria-current={id === block ? 'true' : undefined} onClick={close}>{GROUPS[id][1]} <i>{guides.length}</i></a>
            )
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
