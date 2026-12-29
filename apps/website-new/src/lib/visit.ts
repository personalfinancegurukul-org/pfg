import type { Visit } from '@pfg/contracts'
import { useLocation } from '@tanstack/react-router'
import { useEffect } from 'react'

const KEY = 'pfg-visit', AWAY = 30 * 60_000

/** Counts a visit once, on the first page. The flag holds only the time of the last page, and is shared by every tab. */
export function useCountVisit() {
  const page = useLocation({ select: (l) => l.pathname })
  useEffect(() => {
    let last: number
    try {
      last = Number(localStorage.getItem(KEY))
      localStorage.setItem(KEY, String(Date.now()))
    } catch { return } // storage is blocked: skip, or every page would count as a visit
    if (Date.now() - last < AWAY) return
    const link = new URLSearchParams(location.search)
    let from: string | null = null
    try { from = new URL(document.referrer).hostname } catch { /* they typed the address */ }
    const visit: Visit = {
      page,
      from: from === location.hostname ? null : from,
      source: link.get('utm_source'), medium: link.get('utm_medium'), campaign: link.get('utm_campaign'),
    }
    fetch('/api/v1/tracking/visits', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(visit), keepalive: true })
      .then((r) => { if (!r.ok) throw r })
      .catch(() => { try { localStorage.removeItem(KEY) } catch { /* nothing to undo */ } }) // not saved: the next page tries again
  }, [page])
}
