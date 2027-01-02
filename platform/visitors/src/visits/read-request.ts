import { createHash } from 'node:crypto'
import type { EventRule } from '../settings.ts'

// Everything a browser sends is untrusted. Only the keys named here are kept. A wrong value becomes empty, so one bad key never loses a visit.

type Loose = Record<string, unknown>
const group = (x: unknown): Loose => (x && typeof x === 'object' && !Array.isArray(x) ? (x as Loose) : {})
const text = (x: unknown, most: number) => (typeof x === 'string' ? x.replace(/\p{Cc}/gu, '').trim().slice(0, most) : '') || null
const size = (x: unknown) => (typeof x === 'number' && Number.isInteger(x) && x >= 0 && x <= 20_000 ? x : null)
const like = (x: unknown, pattern: RegExp) => (typeof x === 'string' && pattern.test(x) ? x : null)
/** Leaves out empty values, to save space. */
const filled = (o: Loose) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== null && !(typeof v === 'object' && !Object.keys(v as object).length)))

export const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/
/** A path without ? or #, which can hold private things. */
const pathOf = (x: unknown) => like(x, /^\/[^?#\p{Cc}]{0,199}$/u)
/** Only the site's name, never the page or what someone searched for. */
const siteOf = (x: unknown) => like(x, /^[a-z0-9.-]{1,100}$/i)?.toLowerCase().replace(/^www\./, '') || null
/** Small letters, so one campaign isn't counted twice. Anything with an @ could be someone's email. */
const tag = (x: unknown) => { const t = text(x, 100); return t && !t.includes('@') ? t.toLowerCase() : null }

const KNOWN = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'utm_id']
/** The code of a link (ref) and any other utm_ value, exactly as it was written. Simple codes only: nothing that could be an email or a phone number. At most 8, so a visit always fits its column. */
const otherTags = (from: Loose) => Object.fromEntries(Object.entries(from)
  .filter(([k, v]) => /^(ref|utm_[a-z0-9_]{1,26})$/.test(k) && !KNOWN.includes(k) && like(v, /^(?!\d{10,}$)[\w.-]{1,60}$/)).slice(0, 8))

export type Profile = { hash: string; type: string | null; os: string | null; browser: string | null; info: Loose }

export function readProfile(x: unknown, userAgent: string): Profile | null {
  if (!x || typeof x !== 'object') return null
  const device = group(group(x).device), screen = group(device.screen), browser = group(group(x).browser)
  const ratio = typeof screen.pixel_ratio === 'number' && screen.pixel_ratio > 0 && screen.pixel_ratio <= 10 ? Math.round(screen.pixel_ratio * 100) / 100 : null
  const features = Object.entries(group(browser.features)).filter(([k, v]) => /^[a-z_]{1,30}$/.test(k) && typeof v === 'boolean').sort(([a], [b]) => (a < b ? -1 : 1)).slice(0, 20)
  const type = like(device.type, /^(phone|tablet|computer)$/), os = text(device.os, 40), name = text(browser.name, 40)
  const info = filled({
    device: filled({
      model: text(device.model, 60), os_version: text(device.os_version, 20), cpu_type: text(device.cpu_type, 20), touch: typeof device.touch === 'boolean' ? device.touch : null,
      screen: filled({ width: size(screen.width), height: size(screen.height), pixel_ratio: ratio }),
    }),
    browser: filled({ version: text(browser.version, 30), engine: text(browser.engine, 20), in_app: text(browser.in_app, 40), features: Object.fromEntries(features) }),
    user_agent: text(userAgent, 500),
  })
  return { type, os, browser: name, info, hash: createHash('sha256').update(JSON.stringify([type, os, name, info])).digest('hex') }
}

// Old names that some browsers still use for the same place.
const SAME_ZONE: Record<string, string> = { 'Asia/Calcutta': 'Asia/Kolkata', 'Asia/Katmandu': 'Asia/Kathmandu', 'Asia/Rangoon': 'Asia/Yangon', 'Asia/Saigon': 'Asia/Ho_Chi_Minh' }
function zoneOf(x: unknown) {
  const zone = like(x, /^[A-Za-z0-9_+/-]{1,50}$/)
  try { return zone && new Intl.DateTimeFormat('en', { timeZone: zone }) ? (SAME_ZONE[zone] ?? zone) : null } catch { return null }
}

export function readVisit(x: unknown) {
  const { entry: e, attribution: a, locale: l, window: w } = group(x)
  const entry = group(e), from = group(a), click = group(from.click_id), locale = group(l), win = group(w)
  const click_id = filled({ type: like(click.type, /^(gclid|fbclid|msclkid)$/), value: like(click.value, /^[\w.-]{1,300}$/) })
  return {
    path: pathOf(entry.path), referrer: siteOf(entry.referrer_domain),
    source: tag(from.utm_source), medium: tag(from.utm_medium), campaign: tag(from.utm_campaign),
    info: filled({
      host: siteOf(entry.host),
      attribution: filled({ utm_term: tag(from.utm_term), utm_content: tag(from.utm_content), utm_id: tag(from.utm_id), ...otherTags(from), click_id: click_id.type && click_id.value ? click_id : null }),
      locale: filled({
        language: like(locale.language, /^[A-Za-z]{2,3}(-[A-Za-z0-9]{2,8}){0,3}$/), timezone: zoneOf(locale.timezone),
        local_time: like(locale.local_time, /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d([+-]\d\d:\d\d|Z)$/),
      }),
      window: filled({ width: size(win.width), height: size(win.height) }),
    }) as { attribution?: Loose } & Loose,
  }
}
export type VisitDetails = ReturnType<typeof readVisit>

/** Only the details the rule allows, and only short, simple values. */
export function readProperties(x: unknown, rule: EventRule) {
  const given = group(x)
  return filled(Object.fromEntries((rule.properties ?? []).map((k) => {
    const v = Object.hasOwn(given, k) ? given[k] : null
    return [k, typeof v === 'boolean' || (typeof v === 'number' && Number.isFinite(v)) ? v : text(v, 100)]
  })))
}

export type FrontendEvent = { id: string; page: string | null; name: string; at: string | null; path: string | null; properties: Loose }

/** Good events, and the IDs of the ones that will never be saved, so the browser can forget those too. */
export function readEvents(x: unknown, rules: Readonly<Record<string, EventRule>>, allowed: string[] | null) {
  const events: FrontendEvent[] = [], dropped: string[] = []
  for (const item of Array.isArray(x) ? x.slice(0, 20) : []) {
    const e = group(item), id = like(e.event_id, UUID)
    if (!id) continue
    const name = typeof e.name === 'string' ? e.name : ''
    const rule = Object.hasOwn(rules, name) ? rules[name] : undefined
    if (rule?.from !== 'frontend' || (allowed && !allowed.includes(name))) { dropped.push(id); continue }
    const at = typeof e.occurred_at === 'string' ? Date.parse(e.occurred_at) : NaN
    events.push({ id, page: like(e.page_id, UUID), name, at: Number.isNaN(at) ? null : new Date(at).toISOString(), path: pathOf(e.path), properties: readProperties(e.properties, rule) })
  }
  return { events, dropped }
}
