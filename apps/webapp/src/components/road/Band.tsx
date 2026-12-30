import type { CSSProperties, ReactNode } from 'react'
import home from './art/road-1.svg'
import market from './art/road-2.svg?raw'
import bank from './art/road-3.svg?raw'
import shelter from './art/road-4.svg'
import family from './art/road-5.svg'
import hilltop from './art/road-6.svg'
import './road.css'

// How each place looks, by level ID. The market and the bank have words, so they go inside the page to use its font.
const PLACES: Record<string, { ground: string; night?: boolean; picture?: string; drawing?: string }> = {
  home: { ground: '#E7FAF1', picture: home },
  market: { ground: '#FFF3D6', drawing: market },
  'bank-street': { ground: '#BFEEDD', drawing: bank },
  shelter: { ground: '#122945', night: true, picture: shelter },
  'family-house': { ground: '#E6EDF2', picture: family },
  hilltop: { ground: '#0B1B32', night: true, picture: hilltop },
}

/** The place's picture, or nothing. */
export function Picture({ of }: { of: string }) {
  const { picture, drawing } = PLACES[of] ?? {}
  return drawing ? <div aria-hidden="true" dangerouslySetInnerHTML={{ __html: drawing }} /> : picture ? <img src={picture} alt="" loading="lazy" width={560} height={356} /> : null
}
export const lookOf = (id: string) => ({ ground: PLACES[id]?.ground ?? '#fff', night: PLACES[id]?.night ? 'night' : '' })

export function Curve({ fill }: { fill: string }) {
  return <svg className="ov-curve" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 70C240 0 460 0 720 48S1220 108 1440 24V101H0z" fill={fill} /></svg>
}

/** The road swings the other way in every second place, and ends at the last one's marker. */
export function bend(i: number, last: boolean) {
  const a = i % 2 ? 71 : 29, b = 100 - a
  return last
    ? `M50 0V15C50 38 ${a} 34 ${a} 54S50 74 50 100`
    : `M50 0V12C50 20 ${a} 18 ${a} 26C${a} 34 50 32 50 40V48C50 58 ${b} 56 ${b} 67C${b} 78 50 76 50 86V100`
}

/** Rounded down, so 100% always means finished. */
export const percentOf = (done: number, all: number) => Math.floor((done / all) * 100)

/** How much of a place is done: the label, the count and a bar. */
export function Meter({ here, done, all }: { here: boolean; done: number; all: number }) {
  const percent = percentOf(done, all)
  return (
    <>
      <p className="ov-facts"><span className={here ? undefined : 'mint'}>{here ? 'You’re here' : done === all ? 'Finished' : 'Started'}</span><b>{done} of {all} lessons done</b></p>
      <p className="ov-meter"><i aria-hidden="true"><u style={{ width: `${(done / all) * 100}%` }} /></i>{percent > 0 && <b>{percent}%</b>}</p>
    </>
  )
}

type BandProps = { id: string; className?: string; ground: string; road: string; mark: ReactNode; here?: boolean; tip?: ReactNode; picture: ReactNode; aside?: ReactNode; children: ReactNode }
/** One stretch of the road: words on one side, the marker, a picture on the other. */
export function Band({ id, className = '', ground, road, mark, here, tip, picture, aside, children }: BandProps) {
  return (
    <section id={id} className={`ov-place ${className}`} style={{ '--ground': ground } as CSSProperties}>
      <Curve fill={ground} />
      <div className="ov-ground">
        <svg className="ov-line" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d={road} /><path d={road} /></svg>
        {tip}
        <div className="ov-text">{children}</div>
        <span className={here ? 'ov-mark here' : 'ov-mark'} aria-hidden="true"><b>{mark}</b></span>
        <div className="ov-picture">{picture}</div>
        {aside && <div className="ov-aside">{aside}</div>}
      </div>
    </section>
  )
}
