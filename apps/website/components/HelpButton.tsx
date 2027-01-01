'use client'
import { useEffect, useState } from 'react'
import { Help } from '@/components/Site'

/** Help as a round button on the right. It comes after one screen of scrolling, so it never covers the start of a page. */
export function HelpButton() {
  const [on, setOn] = useState(false)
  useEffect(() => {
    const look = () => setOn(window.scrollY > window.innerHeight)
    look()
    window.addEventListener('scroll', look, { passive: true })
    return () => window.removeEventListener('scroll', look)
  }, [])
  return on && <Help className="hb" />
}
