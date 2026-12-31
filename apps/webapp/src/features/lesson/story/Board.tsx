import type { Story } from '@pfg/contracts'
import { createContext, type ReactNode, useContext, useEffect, useRef } from 'react'
import { Bottom } from '../Bottom'
import { FRIENDS } from '../friends'
import { icon } from '../pictures'
import { type Message, Say } from '../Say'

/** What every game gets. fill moves the stage's bar, from 0 to 1. */
export type GameProps<G> = { game: G; helper: Story['helper']; fill: (part: number) => void; done: () => void }

export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** Does something a little later, unless the game has closed by then. */
export function useLater() {
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])
  return (what: () => void, ms: number) => void timers.current.push(setTimeout(what, calm() ? 0 : ms))
}

/** Starts the game from the beginning. Play gives it, so no game has to pass it on. */
export const StartOver = createContext(() => {})

type BoardProps = {
  title: string
  count: string
  part: number
  fill: (part: number) => void
  helper: Story['helper']
  nods: number // the friend gives a small hop when this grows
  message: Message
  about?: string // one line about the thing in play
  next?: () => void // set when the game is over
  button?: { text: string; off?: boolean; press: () => void } // the main button while the game goes on
  table?: 'navy' | 'shop'
  place?: 'day' | 'night' // a scene of its own, without the friend at the table
  children: ReactNode
}
/** The screen all the games share: the task on top, the friend and the game in the middle, the message below. */
export function Board({ title, count, part, fill, helper, nods, message, about, next, button: act, table, place, children }: BoardProps) {
  const friend = useRef<HTMLImageElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const over = !!next
  const startOver = useContext(StartOver)
  useEffect(() => fill(part), [part])
  useEffect(() => { if (nods && !calm()) friend.current?.animate([{ transform: 'none' }, { transform: 'translateY(-9px)' }, { transform: 'none' }], 450) }, [nods])
  useEffect(() => { if (over) button.current?.focus({ preventScroll: true }) }, [over])
  return (
    <>
      <div className="gm-top"><h2>{title}</h2><b>{count}</b>{part > 0 && <button className="gm-over" onClick={startOver} aria-label="Start over"><i aria-hidden="true">↻</i><span>Start over</span></button>}</div>
      <div className="gm-scene" data-table={table} data-place={place}>
        {table === 'shop' && <div className="gm-shelf" aria-hidden="true">{[4, 11, 62, 70, 84, 91].map((x, i) => <i key={x} className={i % 3 === 1 ? 'low' : undefined} style={{ left: `${x}%` }} />)}</div>}
        {!place && <><div className="gm-friend"><img ref={friend} src={FRIENDS[helper].full} alt="" /></div><div className="gm-table" /></>}
        {children}
      </div>
      <div className="gm-dock">
        <img className="gm-teller" src={FRIENDS[place ? helper : 'arnav'].full} alt="" />{/* computers only: there is room */}
        {about && !over && <p className="gm-about" aria-live="polite">{about}</p>}
        <Say {...message} />
        {act && !over && <Bottom><button className="ls-go" aria-disabled={act.off} onClick={act.press}>{act.text}</button></Bottom>}
        {over && <Bottom><button ref={button} className="ls-go" onClick={next}>Now you choose</button></Bottom>}
      </div>
    </>
  )
}

export const Icon = ({ name }: { name: string }) => <img src={icon(name)} alt="" />
