'use client'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { GUIDES } from '@/lib/guides'

const STEP = 9
const all = Object.entries(GUIDES)

/** Every guide as a tile. Nine show at first, nine more each time the end comes into view. The rest are hidden, not missing, so Google still finds their links. */
export function GuideList() {
  const [shown, setShown] = useState(STEP)
  const end = useRef<HTMLButtonElement>(null)
  const more = () => setShown((n) => n + STEP)
  useEffect(() => {
    if (!end.current) return
    const see = new IntersectionObserver(([e]) => e.isIntersecting && more())
    see.observe(end.current)
    return () => see.disconnect()
  }, [shown])
  return (
    <>
      <ul className="gl">
        {all.map(([slug, g], i) => (
          <li key={slug} hidden={i >= shown}>
            <img src={`/art/${g.art}.svg`} alt="" loading="lazy" width={240} height={150} />
            <h2><Link href={`/guides/${slug}`}>{g.title}</Link></h2>
            <p>{g.about.split('. ')[0].replace(/\.$/, '')}.</p>
          </li>
        ))}
      </ul>
      {shown < all.length && <button ref={end} type="button" className="btn glm" onClick={more}>Show more guides</button>}
    </>
  )
}
