'use client'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { GROUPS, type Group } from '@/lib/group-names'

const STEP = 9
export type Tile = { slug: string; group: Group; title: string; art: string; line: string }

/** Every guide as a tile, under its group. Nine show at first, nine more each time the end comes into view. The rest are hidden, not missing, so Google still finds their links. */
export function GuideList({ tiles }: { tiles: Tile[] }) {
  const groups = (Object.keys(GROUPS) as Group[]).map((id) => ({ id, guides: tiles.filter((g) => g.group === id) })).filter((g) => g.guides.length)
  const [shown, setShown] = useState(STEP)
  const end = useRef<HTMLButtonElement>(null)
  const more = () => setShown((n) => n + STEP)
  useEffect(() => {
    if (!end.current) return
    const see = new IntersectionObserver(([e]) => e.isIntersecting && more())
    see.observe(end.current)
    return () => see.disconnect()
  }, [shown])
  let before = 0
  return (
    <>
      {groups.map(({ id, guides }) => {
        const from = before
        before += guides.length
        return (
          <section key={id} hidden={from >= shown}>
            <h2 className="glh">{GROUPS[id][1]}</h2>
            <ul className="gl">
              {guides.map(({ slug, title, art, line }, i) => (
                <li key={slug} hidden={from + i >= shown}>
                  <img src={`/art/${art}.svg`} alt="" loading="lazy" width={240} height={150} />
                  <h3><Link href={`/guides/${slug}`}>{title}</Link></h3>
                  <p>{line}</p>
                </li>
              ))}
            </ul>
          </section>
        )
      })}
      {shown < tiles.length && <button ref={end} type="button" className="btn glm" onClick={more}>Show more guides</button>}
    </>
  )
}
