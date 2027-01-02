import { isIP } from 'node:net'
import { Hono, type Context } from 'hono'
import { bodyLimit } from 'hono/body-limit'
import { deleteCookie, getCookie, setCookie } from 'hono/cookie'
import type { Configs } from '../config/config.service.ts'
import { assumeYes, createConsent, hashToken } from '../consent/consent.service.ts'
import { createIpLimit } from '../limit/ip-limit.ts'
import type { Settings } from '../settings.ts'
import { readEvents, readProfile, readVisit } from './read-request.ts'
import type { Seen, Visits } from './visits.service.ts'

// Search engines, link previews and test browsers aren't people.
const ROBOT = /bot|crawl|spider|slurp|headless|lighthouse|preview|facebookexternalhit|whatsapp|curl|python/i

const cookieOf = ({ origin }: Settings) => {
  const secure = origin.startsWith('https:')
  return { name: secure ? '__Host-visitor' : 'visitor', options: { path: '/', httpOnly: true, secure, sameSite: 'Lax' } as const }
}
const tokenOf = (c: Context, settings: Settings) => getCookie(c, cookieOf(settings).name)?.match(/^[\w-]{43}$/)?.[0] ?? null

function ipOf(c: Context, settings: Settings) {
  const ip = settings.clientIp(c)?.replace(/^::ffff:(?=\d+\.)/i, '').replace(/%.*$/, '') ?? ''
  return isIP(ip) ? ip : null
}

/** What the server knows about this request. Null if this browser never said yes. userId: when the product knows better than the cookies, such as during a login. */
export async function seenIn(c: Context, settings: Settings, userId?: string, token = tokenOf(c, settings)): Promise<Seen | null> {
  if (!token) return null
  const given = settings.placeOf?.(c)
  const short = (x: string | null | undefined) => x?.replace(/\p{Cc}/gu, '').trim().slice(0, 60) || null
  return {
    tokenHash: hashToken(token),
    ip: ipOf(c, settings),
    place: { country: short(given?.country), region: short(given?.region), city: short(given?.city) },
    userId: userId ?? (await settings.userIdOf?.(c)) ?? null,
  }
}

export function visitRoutes(settings: Settings, configs: Configs, visits: Visits) {
  const decide = createConsent(settings)
  const waitFor = createIpLimit({ perMinute: settings.requestsPerMinute ?? 300 })
  const body = async (c: Context) => { const x = await c.req.json().catch(() => null); return x && typeof x === 'object' ? (x as Record<string, unknown>) : null }
  /** What /pulse gets: { data }, which is JSON in base64. That only hides it from a quick look: anyone can undo it, so it is checked like any other request. */
  const unpack = async (c: Context) => {
    const data = (await body(c))?.data
    if (typeof data !== 'string') return null
    try { const x = JSON.parse(Buffer.from(data, 'base64').toString('utf8')); return x && typeof x === 'object' ? (x as Record<string, unknown>) : null } catch { return null }
  }
  const remember = (c: Context, token: string) => { const { name, options } = cookieOf(settings); setCookie(c, name, token, { ...options, maxAge: 365 * 24 * 60 * 60 }) }
  const forBrowser = ({ version, settings }: Awaited<ReturnType<Configs['current']>>) => ({ version, ...settings })

  return new Hono()
    .use(async (c, next) => {
      const seconds = waitFor(ipOf(c, settings))
      if (seconds) return c.json({ error: 'too-many-tries' }, 429, { 'retry-after': String(seconds) })
      await next()
    })
    .use(bodyLimit({ maxSize: 27_000 }), async (c, next) => {
      if (c.req.method !== 'GET' && c.req.header('origin') !== settings.origin) return c.json({ error: 'wrong-site' }, 403)
      await next()
    })
    .get('/config', async (c) => c.json(forBrowser(await configs.current())))

    .post('/consent', async (c) => {
      const said = await body(c)
      if (typeof said?.agreed !== 'boolean' || typeof said.policy_version !== 'string' || !/^[\w.-]{1,20}$/.test(said.policy_version)) return c.json({ error: 'wrong-field' }, 400)
      const { token, status } = await decide(tokenOf(c, settings), said.agreed, said.policy_version, c.req.header('sec-gpc') === '1')
      const { name, options } = cookieOf(settings)
      if (token) remember(c, token)
      if (!said.agreed) deleteCookie(c, name, options)
      return c.json({ status })
    })

    .post('/pulse', async (c) => {
      const sent = await unpack(c)
      if (!sent || !Array.isArray(sent.events)) return c.json({ error: 'wrong-field' }, 400)
      const agent = c.req.header('user-agent') ?? ''
      if (!agent || ROBOT.test(agent)) return c.body(null, 204)
      const config = await configs.current()
      const { events, dropped } = readEvents(sent.events, settings.events, config.settings.allowed_events)
      const reply = { accepted: [...events.map((e) => e.id), ...dropped], config: sent.config_version === config.version ? null : forBrowser(config) }
      if (!config.settings.tracking_enabled) return c.json(reply) // switched off: the browser may forget these
      const batch = { events, profile: readProfile(sent.profile, agent), visit: readVisit(sent.visit) }
      const seen = await seenIn(c, settings)
      if (events.length ? seen && (await visits.collect(seen, batch)) : seen) return c.json(reply)
      if (settings.consent !== 'assumed') return c.json({ error: 'no-consent' }, 403)
      if (!events.length) return c.json(reply)
      // A browser we don't know: remember it from now on.
      const token = await assumeYes(settings, events[0].page)
      remember(c, token)
      const saved = await visits.collect((await seenIn(c, settings, undefined, token))!, batch)
      return saved ? c.json(reply) : c.json({ error: 'no-consent' }, 403)
    })
}
