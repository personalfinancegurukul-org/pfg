'use client'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'
import { openPage, start } from '@/lib/visitors'

/** Counts pages for platform/visitors. It shows nothing. */
export function Visitors() {
  const path = usePathname()
  useEffect(() => { start(); openPage(path) }, [path])
  return null
}
