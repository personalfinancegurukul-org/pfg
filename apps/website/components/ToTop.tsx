'use client'
import { useEffect, useState } from 'react'

/** A round button on the right that goes back to the top. It comes after two screens of scrolling, so short pages never show it. */
export function ToTop() {
  const [on, setOn] = useState(false)
  useEffect(() => {
    const look = () => setOn(window.scrollY > window.innerHeight * 2)
    look()
    window.addEventListener('scroll', look, { passive: true })
    return () => window.removeEventListener('scroll', look)
  }, [])
  // the button goes away at the top, so the keyboard starts again from the logo
  const up = () => { document.querySelector<HTMLElement>('.logo')?.focus({ preventScroll: true }); window.scrollTo(0, 0) }
  return on && (
    <button type="button" className="tt" onClick={up} aria-label="Back to top">
      <svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7" /></svg>
      Top
    </button>
  )
}
