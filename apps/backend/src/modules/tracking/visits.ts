import type { Visit } from '@pfg/contracts'
import { deviceOf } from '@platform/auth'
import { type Context, Hono } from 'hono'
import { bodyLimit } from 'hono/body-limit'

type Query = { query(sql: string, values?: unknown[]): Promise<{ rows: any[] }> }

// Search engines, link previews and test browsers aren't people.
const ROBOT = /bot|crawl|spider|slurp|headless|lighthouse|preview|facebookexternalhit|whatsapp|curl|python/i

/** "Diwali Video!" becomes "diwali-video", so one campaign isn't counted under many spellings. */
const slug = (x: unknown) => (typeof x === 'string' ? x.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 80).replace(/^-|-$/g, '') : '') || null

/** Only the site's name, never the page or what someone searched for. */
const site = (x: unknown) => (typeof x === 'string' && /^[a-z0-9.-]{1,100}$/i.test(x) ? x.toLowerCase().replace(/^www\./, '') : null)

/** Country and state, in the headers AWS CloudFront adds. Empty on your own computer. Check this when hosting is chosen. */
function placeOf(c: Context) {
  const read = (header: string) => {
    const text = c.req.header(header)
    try { return text ? decodeURIComponent(text).replace(/\p{Cc}/gu, '').slice(0, 60) || null : null } catch { return null }
  }
  return { country: read('cloudfront-viewer-country-name'), region: read('cloudfront-viewer-country-region-name') }
}

/** Saves one row a visit. The browser decides when a visit is new. The IP is never read here. */
export const visitRoutes = (db: Query) =>
  new Hono().post('/visits', bodyLimit({ maxSize: 2000 }), async (c) => {
    const visit = (await c.req.json().catch(() => null)) as Partial<Record<keyof Visit, unknown>> | null
    if (typeof visit?.page !== 'string' || !/^\/[^?#\p{Cc}]{0,199}$/u.test(visit.page)) return c.json({ error: 'wrong-field' }, 400)
    const agent = c.req.header('user-agent') ?? ''
    if (!agent || ROBOT.test(agent)) return c.body(null, 204)
    const { device, os, browser } = deviceOf(agent)
    const { country, region } = placeOf(c)
    await db.query(
      `insert into pfg_tracking.visits (page, came_from, source, medium, campaign, device_type, os, browser, country, region)
       values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
      [visit.page, site(visit.from), slug(visit.source), slug(visit.medium), slug(visit.campaign), device, os, browser, country, region],
    )
    return c.body(null, 204)
  })
