import { Link } from '@tanstack/react-router'
import type { CSSProperties } from 'react'
import lock from './art/lock.svg'
import test from './art/test.svg'
import { percentOf } from './Band'
import './road.css'

/** One lamp for each lesson, lit when it is done (from v9 page 02). Unlit, it still shows where the flame goes: the bowl alone looked like a circle cut in half. */
export function Lamp({ lit }: { lit: boolean }) {
  return (
    <svg viewBox="0 0 60 60" aria-hidden="true">
      <path d="M30 4C40 18 40 28 30 32C20 28 20 18 30 4z" {...(lit ? { fill: '#D7A94B' } : { fill: '#fff', stroke: '#8FA3B5', strokeWidth: 3, strokeLinejoin: 'round' })} />
      <path d="M4 34H56C54 50 42 56 30 56S6 50 4 34z" fill={lit ? '#087F78' : '#B7C6D2'} /><path d="M30 34H56C54 50 42 56 30 56z" fill={lit ? '#0B1B32' : '#8FA3B5'} opacity={lit ? '.35' : '.6'} />
    </svg>
  )
}

type Props = { title: string; number: number; open: boolean; next?: string; id?: string; shown?: boolean; testNote?: string; lessons: { id: string; title: string; soon: boolean; done: boolean; locked: boolean; subtitle?: string | null; note?: string | null }[] }
/** Every module opens to show its lessons. The circle has its number until the first lesson is done, then the percent. Open, it also shows the lamps. They are links once the module is ready and the lesson before is done. */
export function Module({ title, number, open, next, id, shown, testNote, lessons }: Props) {
  const done = lessons.filter((x) => x.done).length
  const all = done === lessons.length
  const now = lessons.some((x) => x.id === next)
  return (
    <li id={id} className={!open ? 'soon' : all ? 'done' : now ? 'now' : undefined}>
      <details open={now || shown || !!id}>
        <summary className="ov-module"><i aria-hidden="true" style={{ '--part': `${(done / lessons.length) * 100}%` } as CSSProperties}>{done ? `${percentOf(done, lessons.length)}%` : number}</i><span>{title}<small>{done && !all ? `${done} of ${lessons.length} done` : `${all ? 'All ' : ''}${lessons.length} lessons${all ? ' done' : ''}`}{!open && <em className="coming-soon">Coming soon</em>}</small>{(now || (done > 0 && !all)) && <span className="ov-lamps" aria-hidden="true">{lessons.map((x, i) => <Lamp key={x.id} lit={i < done} />)}</span>}</span></summary>
        <ol className="ov-lessons">
          {lessons.map((x, i) => (
            <li key={x.id} className={x.id === next ? 'next' : x.done ? 'done' : open && x.soon ? 'later' : open && x.locked ? 'locked' : undefined}>
              {open && x.soon ? <p><b>{x.title}</b><em className="coming-soon">Coming soon</em></p> : open && x.locked ? <p><b>{x.title}</b><img src={lock} alt={i ? `Locked. Opens after lesson ${i}` : 'Locked. Opens after the module before it'} /></p> : open ? <Link to="/lesson/$slug" params={{ slug: x.id }}><b>{x.title}{x.subtitle && <span>{x.subtitle}</span>}</b><small>{x.note}</small></Link> : <p>{x.title}</p>}
            </li>
          ))}
        </ol>
        {open && <p className="ov-test"><img src={test} alt="" /><span><b>Module test</b>{testNote && <small>{testNote}</small>}</span><em className="coming-soon">Coming soon</em></p>}
      </details>
    </li>
  )
}
