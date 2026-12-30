'use client'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { GROUPS, type Group } from '@/lib/group-names'

const STEP = 9
export type Tile = { slug: string; group: Group; title: string; art: string; line: string }

/** Every guide as a tile, under its group. Nine show at first, nine more each time the end comes into view. The rest are hidden, not missing, so Google still finds their links. */
export function GuideList({ tiles }: { tiles: Tile[] }) {
  const groups = (Object.keys(GROUPS) as Group[]).map((id) => ({ id, guides: tiles.filter((g) => g.group === id) })).filter((g) => g.guides.length)
  const [only, setOnly] = useState<Group>()
  const [shown, setShown] = useState(STEP)
  const end = useRef<HTMLButtonElement>(null)
  const more = () => setShown((n) => n + STEP)
  const pick = (id?: Group) => { setOnly(id); setShown(STEP) }
  const total = groups.reduce((n, g) => n + (!only || g.id === only ? g.guides.length : 0), 0)
  useEffect(() => {
    if (!end.current) return
    const see = new IntersectionObserver(([e]) => e.isIntersecting && more())
    see.observe(end.current)
    return () => see.disconnect()
  }, [shown, only])
  let before = 0
  return (
    <>
      <div className="glf" role="group" aria-label="Choose a topic">
        <button type="button" aria-pressed={!only} onClick={() => pick()}>All</button>
        {groups.map(({ id, guides }) => <button key={id} type="button" aria-pressed={only === id} onClick={() => pick(id)}>{GROUPS[id][0]} <span>{guides.length}</span></button>)}
      </div>
      {groups.map(({ id, guides }) => {
        const out = !!only && only !== id
        const from = before
        if (!out) before += guides.length
        return (
          <section key={id} hidden={out || from >= shown}>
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
      {shown < total && <button ref={end} type="button" className="btn glm" onClick={more}>Show more guides</button>}
    </>
  )
}
