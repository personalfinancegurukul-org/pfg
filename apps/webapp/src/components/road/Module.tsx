import { Link } from '@tanstack/react-router'
import type { CSSProperties } from 'react'
import test from './art/test.svg'
import { percentOf } from './Band'
import './road.css'

/** One lamp for each lesson, lit when it is done (from v9 page 02). */
function Lamp({ lit }: { lit: boolean }) {
  return (
    <svg viewBox="0 0 60 60" aria-hidden="true">
      {lit && <path d="M30 4C40 18 40 28 30 32C20 28 20 18 30 4z" fill="#D7A94B" />}
      <path d="M4 34H56C54 50 42 56 30 56S6 50 4 34z" fill={lit ? '#087F78' : '#DCE5EB'} /><path d="M30 34H56C54 50 42 56 30 56z" fill={lit ? '#0B1B32' : '#C3D2DE'} opacity=".35" />
    </svg>
  )
}

type Props = { title: string; number: number; open: boolean; next?: string; id?: string; testNote?: string; lessons: { id: string; title: string; done: boolean; note?: string | null }[] }
/** Every module opens to show its lessons. The circle has its number until the first lesson is done, then the percent. Open, it also shows the lamps. They are links once the module is ready. */
export function Module({ title, number, open, next, id, testNote = 'Coming soon', lessons }: Props) {
  const done = lessons.filter((x) => x.done).length
  const all = done === lessons.length
  const now = lessons.some((x) => x.id === next)
  return (
    <li id={id} className={!open ? 'soon' : all ? 'done' : now ? 'now' : undefined}>
      <details open={now}>
        <summary className="ov-module"><i aria-hidden="true" style={{ '--part': `${(done / lessons.length) * 100}%` } as CSSProperties}>{done ? `${percentOf(done, lessons.length)}%` : number}</i><span>{title}<small>{done && !all ? `${done} of ${lessons.length} done` : `${all ? 'All ' : ''}${lessons.length} lessons${all ? ' done' : ''}`}{!open && <em>Coming soon</em>}</small>{(now || (done > 0 && !all)) && <span className="ov-lamps" aria-hidden="true">{lessons.map((x, i) => <Lamp key={x.id} lit={i < done} />)}</span>}</span></summary>
        <ol className="ov-lessons">
          {lessons.map((x) => (
            <li key={x.id} className={x.id === next ? 'next' : x.done ? 'done' : undefined}>
              {open ? <Link to="/lesson/$slug" params={{ slug: x.id }}><b>{x.title}</b><small>{x.note}</small></Link> : <p>{x.title}</p>}
            </li>
          ))}
        </ol>
        {open && <p className="ov-test"><img src={test} alt="" /><span><b>Module test</b><small>{testNote}</small></span></p>}
      </details>
    </li>
  )
}
