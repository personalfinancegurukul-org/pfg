import { isIP } from 'node:net'

/** One person with IPv6 has a whole block of addresses (a /64), so the block counts as one. */
function groupOf(ip: string) {
  if (isIP(ip) !== 6) return ip
  const [start, end = ''] = ip.split('%')[0].split('::')
  const left = start ? start.split(':') : [], right = end ? end.split(':') : []
  const all = ip.includes('::') ? [...left, ...Array(Math.max(0, 8 - left.length - right.length)).fill('0'), ...right] : left
  return all.slice(0, 4).map((x) => x.toLowerCase().replace(/^0+(?=.)/, '')).join(':')
}

/**
 * Lets one IP send so many requests a minute. Returns 0 when it may, or the seconds to wait.
 * The count is in memory: each running copy of the backend has its own, and a restart empties it. So it slows a flood down, and is not an exact limit.
 */
export function createIpLimit({ perMinute, most = 10_000, now = Date.now }: { perMinute: number; most?: number; now?: () => number }) {
  const seen = new Map<string, { count: number; until: number }>()
  return function wait(ip: string | null) {
    const key = ip ? groupOf(ip) : 'unknown', time = now()
    let entry = seen.get(key)
    if (!entry || entry.until <= time) {
      seen.delete(key) // so the map stays in order, the oldest first
      if (seen.size >= most) seen.delete(seen.keys().next().value!)
      seen.set(key, (entry = { count: 0, until: time + 60_000 }))
    }
    return ++entry.count > perMinute ? Math.ceil((entry.until - time) / 1000) : 0
  }
}
