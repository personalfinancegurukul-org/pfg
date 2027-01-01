import type { CSSProperties } from 'react'
import { GROUPS, type Group } from '@/lib/group-names'
import { BEST, GUIDES } from '@/lib/guides'
import { GuideCard } from './GuideCard'

/** The last cards of a block are wider, so it never ends in a hole. In three columns, two cards stand beside each row of the big one, three rows at most, and then three in a row. In two columns only an odd last card is wider (`odd`). */
const sizeOf = (i: number, small: number) => {
  const last = i === small - 1, left = small % 3
  const wider = small < 6 ? last && small % 2 && 'rest' : i >= small - left && (left === 1 ? 'wide' : 'half')
  return [wider, last && small % 2 && 'odd'].filter((x) => typeof x === 'string')
}

/** Every guide under its topic: one big card, the best to start with, then small ones. The menu links to each block by its id. */
export function GuideList() {
  return (Object.keys(GROUPS) as Group[]).map((id) => {
    const all = Object.keys(GUIDES).filter((s) => GUIDES[s].group === id)
    if (!all.length) return null
    const best = BEST[id] ?? all[0]
    const rest = all.filter((s) => s !== best)
    return (
      <section key={id} id={id} className="gb" aria-labelledby={`${id}-name`}>
        <h2 id={`${id}-name`}>{GROUPS[id][1]}</h2>
        <ul className={rest.length ? 'gcs' : 'gcs one'} style={{ '--rows': Math.min(3, Math.ceil(rest.length / 2)) || 1 } as CSSProperties}>
          <GuideCard slug={best} sizes={['big']} />
          {rest.map((s, i) => <GuideCard key={s} slug={s} sizes={sizeOf(i, rest.length)} />)}
        </ul>
      </section>
    )
  })
}
