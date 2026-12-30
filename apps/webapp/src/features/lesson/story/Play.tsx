import type { Story } from '@pfg/contracts'
import { Pay } from './Pay'
import { Scale } from './Scale'
import { Signs } from './Signs'
import { Sort } from './Sort'
import { Trim } from './Trim'

/** Opens the game a story names. */
export function Play({ story, ...rest }: { story: Story; fill: (part: number) => void; done: () => void }) {
  const p = { ...rest, helper: story.helper }
  const g = story.play
  if (g.kind === 'pay') return <Pay game={g} {...p} />
  if (g.kind === 'sort') return <Sort game={g} {...p} />
  if (g.kind === 'scale') return <Scale game={g} {...p} />
  if (g.kind === 'trim') return <Trim game={g} {...p} />
  return <Signs game={g} {...p} />
}
