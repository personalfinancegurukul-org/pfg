import { BlockList, isIP } from 'node:net'
import type { Place } from '../settings.ts'

type Options = {
  /** From the environment, never in the code and never sent to a browser. */
  apiKey: string
  /** How long an answer is remembered. An IP can move to another place. */
  rememberHours?: number
  /** The most IPs to remember, so the memory can't fill up. */
  most?: number
  fetch?: typeof fetch
  now?: () => number
}

// Addresses inside a home, an office or this computer. Nobody can look those up.
const inside = new BlockList()
for (const [net, size] of [['10.0.0.0', 8], ['127.0.0.0', 8], ['169.254.0.0', 16], ['172.16.0.0', 12], ['192.168.0.0', 16], ['100.64.0.0', 10], ['0.0.0.0', 8]] as const) inside.addSubnet(net, size, 'ipv4')
for (const [net, size] of [['::1', 128], ['::', 128], ['fc00::', 7], ['fe80::', 10]] as const) inside.addSubnet(net, size, 'ipv6')

const word = (x: unknown) => (typeof x === 'string' ? x.replace(/\p{Cc}/gu, '').trim().slice(0, 60) : '') || null

/**
 * Finds country, state and city with ipgeolocation.io. It looks in memory first and calls the service only for an IP it doesn't know.
 * Null means that nobody can know the place, such as a home address. An error means that the service failed.
 * The memory belongs to one running copy of the backend and is empty after a restart. That only costs a few more calls.
 */
export function createIpgeolocation({ apiKey, rememberHours = 24, most = 5000, fetch: call = fetch, now = Date.now }: Options) {
  if (!apiKey) throw new Error('ipgeolocation.io needs an API key')
  const known = new Map<string, { place: Promise<Place | null>; until: number }>()
  let pausedUntil = 0

  async function ask(ip: string): Promise<Place | null> {
    const url = new URL('https://api.ipgeolocation.io/v3/ipgeo')
    url.search = new URLSearchParams({ apiKey, ip, fields: 'location.country_name,location.state_prov,location.city' }).toString()
    // Only the kind of error goes on, never its words: they can hold the address, and the address holds the key.
    const failed = (error: unknown) => { throw new Error(`ipgeolocation.io didn’t answer: ${error instanceof Error ? error.name : 'unknown'}`) }
    const reply = await call(url, { signal: AbortSignal.timeout(3000) }).catch(failed)
    // 429 means today's free calls are used up. They start again at midnight UTC.
    if (reply.status === 429) pausedUntil = new Date(now()).setUTCHours(24, 0, 0, 0)
    if (!reply.ok) throw new Error(`ipgeolocation.io answered ${reply.status}`)
    const { location } = ((await reply.json().catch(failed)) ?? {}) as { location?: Record<string, unknown> }
    const place = { country: word(location?.country_name), region: word(location?.state_prov), city: word(location?.city) }
    return place.country ? place : null
  }

  return async function lookUpPlace(ip: string): Promise<Place | null> {
    const family = isIP(ip)
    if (!family || inside.check(ip, family === 6 ? 'ipv6' : 'ipv4')) return null
    const found = known.get(ip)
    if (found && found.until > now()) return found.place
    known.delete(ip)
    if (now() < pausedUntil) throw new Error('ipgeolocation.io: today’s free calls are used up')
    if (known.size >= most) known.delete(known.keys().next().value!) // the oldest one
    // The promise is remembered, not only the answer: two visits at the same moment share one call.
    const entry = { place: ask(ip), until: now() + rememberHours * 3_600_000 }
    known.set(ip, entry)
    let place: Place | null = null
    try { return (place = await entry.place) } finally {
      if (!place && known.get(ip) === entry) known.delete(ip) // a failure isn't an answer: try again next time
    }
  }
}
