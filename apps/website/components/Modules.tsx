'use client'
import { useEffect, useState, type ReactNode } from 'react'

/** A place's modules. Phones show them on a tap; wider screens always show them (see .mods in globals.css). */
export function Modules({ place, count, children }: { place: string; count: number; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  useEffect(() => { if (location.hash === `#${place}`) setOpen(true) }, [place])
  return (
    <>
      <button className="ad" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Hide' : 'See'} the {count} modules</button>
      <div className={open ? 'mods on' : 'mods'}>{children}</div>
    </>
  )
}
