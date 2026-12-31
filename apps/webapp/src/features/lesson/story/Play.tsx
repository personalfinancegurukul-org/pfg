import type { Story } from '@pfg/contracts'
import { useState } from 'react'
import { StartOver } from './Board'
import { Chain } from './Chain'
import { News } from './News'
import { Pay } from './Pay'
import { Scale } from './Scale'
import { Signs } from './Signs'
import { Sort } from './Sort'
import { Trim } from './Trim'

type Props = { story: Story; fill: (part: number) => void; done: () => void }
/** Opens the game a story names. A new round is a new game. */
export function Play(props: Props) {
  const [round, setRound] = useState(0)
  return <StartOver value={() => setRound(round + 1)}><Game key={round} {...props} /></StartOver>
}

function Game({ story, ...rest }: Props) {
  const p = { ...rest, helper: story.helper }
  const g = story.play
  if (g.kind === 'chain') return <Chain game={g} {...p} />
  if (g.kind === 'news') return <News game={g} {...p} />
  if (g.kind === 'pay') return <Pay game={g} {...p} />
  if (g.kind === 'sort') return <Sort game={g} {...p} />
  if (g.kind === 'scale') return <Scale game={g} {...p} />
  if (g.kind === 'trim') return <Trim game={g} {...p} />
  return <Signs game={g} {...p} />
}
