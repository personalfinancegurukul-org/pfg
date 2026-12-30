'use client'
import { useEffect, useState } from 'react'

/** The first name of whoever is logged in on this browser, or undefined. The web app leaves the note: it only picks what to show, and opens nothing. */
export function useMember() {
  const [name, setName] = useState<string>()
  useEffect(() => {
    try { if (localStorage.getItem('pfg-member') === 'yes') setName(localStorage.getItem('pfg-name') || 'there') } catch { /* storage is blocked: show Log in */ }
  }, [])
  return name
}
