import { randomUUID } from 'node:crypto'
import { isIP } from 'node:net'
import type { Context } from 'hono'
import { getCookie, setCookie } from 'hono/cookie'
import type { Place, Settings } from '../settings.ts'

/** What we note about a request. Only the IP is hard to fake: the rest is what the browser or app says, so it is a clue, never proof. */
export type Visitor = Place & {
  ip: string | null
  sessionId: string | null // the login it belongs to, once we asked the database
  deviceId: string // ours, from a cookie. New if this device hasn't logged in before
  deviceKnown: boolean // the cookie was there
  device: 'phone' | 'tablet' | 'computer' | null
  os: string | null
  browser: string | null
  userAgent: string | null
  // Only the app can tell us these, in the headers read below.
  platform: 'WEB' | 'ANDROID' | 'IOS' | null
  manufacturer: string | null
  model: string | null
  installed: boolean | null
  appVersion: string | null
  appBuild: string | null
}

const cookieOf = (settings: Settings) => {
  const secure = settings.origin.startsWith('https:')
  return { name: secure ? '__Host-device' : 'device', secure }
}

/** Remembers the device for 400 days, the longest browsers allow. It stays after logging out. */
export function rememberDevice(c: Context, settings: Settings, { deviceId }: Visitor) {
  const { name, secure } = cookieOf(settings)
  setCookie(c, name, deviceId, { path: '/', httpOnly: true, secure, sameSite: 'Lax', maxAge: 400 * 24 * 60 * 60 })
}

const first = (text: string, names: [RegExp, string][]) => names.find(([pattern]) => pattern.test(text))?.[1] ?? null

/** Text from outside, safe to save: no control characters, and not too long. */
const clean = (text: string | null | undefined, most: number) => text?.replace(/\p{Cc}/gu, '').trim().slice(0, most) || null

/** The kind of device, from what the browser says about itself. */
export const deviceOf = (agent: string): Pick<Visitor, 'device' | 'os' | 'browser'> => ({
  device: !agent ? null : /iPad|Tablet|Android(?!.*Mobile)/i.test(agent) ? 'tablet' : /Mobi|iPhone/i.test(agent) ? 'phone' : 'computer',
  // Order matters: Android also says Linux, and nearly every browser also says Chrome or Safari.
  os: first(agent, [[/Android/, 'Android'], [/iPhone|iPad/, 'iOS'], [/Windows/, 'Windows'], [/Mac OS X/, 'macOS'], [/Linux/, 'Linux']]),
  browser: first(agent, [[/Edg/, 'Edge'], [/OPR/, 'Opera'], [/SamsungBrowser/, 'Samsung Internet'], [/Firefox|FxiOS/, 'Firefox'], [/Chrome|CriOS/, 'Chrome'], [/Safari/, 'Safari']]),
})

export function visitorOf(c: Context, settings: Settings): Visitor {
  const ip = settings.clientIp(c)?.replace(/^::ffff:(?=\d+\.)/i, '') ?? ''
  const agent = c.req.header('user-agent') ?? ''
  const deviceId = getCookie(c, cookieOf(settings).name) ?? ''
  const deviceKnown = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(deviceId)
  const installed = c.req.header('x-app-installed')
  const platform = c.req.header('x-app-platform')
  const place = settings.placeOf?.(c)
  const short = (header: string) => (/^[\w.-]{1,20}$/.test(c.req.header(header) ?? '') ? c.req.header(header)! : null)
  return {
    ip: isIP(ip) ? ip : null,
    country: clean(place?.country, 60),
    region: clean(place?.region, 60),
    city: clean(place?.city, 60),
    sessionId: c.get('sessionId') ?? null,
    deviceId: deviceKnown ? deviceId : randomUUID(),
    deviceKnown,
    userAgent: clean(agent, 500),
    platform: platform === 'WEB' || platform === 'ANDROID' || platform === 'IOS' ? platform : null,
    manufacturer: clean(c.req.header('x-device-manufacturer'), 60),
    model: clean(c.req.header('x-device-model'), 60),
    installed: installed === 'yes' ? true : installed === 'no' ? false : null,
    appVersion: short('x-app-version'),
    appBuild: short('x-app-build'),
    ...deviceOf(agent),
  }
}
