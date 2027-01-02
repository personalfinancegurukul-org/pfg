// Sends page views to platform/visitors, without asking first (the user's choice, 2 January 2027). Its README.md says what is saved. Never send a money amount, typed words or an answer.
// Counting must never break the page: everything the page or browser calls goes through quietly(), and a failed request only waits or gives up.

const API = '/api/v1/visitors', CHOICE = 'pfg-visitors', SENT = 'pfg-visitors-profile', PAGES = 'pfg-visitors-pages', AWAY = 30 * 60_000

type Event = { event_id: string; page_id: string; name: string; occurred_at: string; path: string; properties?: Record<string, number | string> }
/** Runs it. If it fails, counting stops on this page and the page itself never notices. */
const quietly = <A extends unknown[]>(work: (...args: A) => void) => (...args: A) => { try { work(...args) } catch { try { stop() } catch { /* nothing more to do */ } } }
/** crypto.randomUUID is missing on plain http, such as a phone opening our own computer over Wi-Fi. */
const newId = () => crypto.randomUUID?.() ?? '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, (c) => (Number(c) ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (Number(c) / 4)))).toString(16))
/** Gives up after 10 seconds, so a request that hangs doesn't hold back the next ones. */
const post = (path: string, body: object) =>
  fetch(API + path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body), keepalive: true, signal: AbortSignal.timeout?.(10_000) })
/** JSON in base64, as the backend expects it. By way of bytes, because btoa alone breaks on ₹ or हिन्दी. Not encryption: HTTPS does that. */
const pack = (x: object) => ({ data: btoa(Array.from(new TextEncoder().encode(JSON.stringify(x)), (b) => String.fromCharCode(b)).join('')) })
const note = (key: string, value?: string | null) => {
  try {
    if (value === null) localStorage.removeItem(key)
    else if (value !== undefined) localStorage.setItem(key, value)
    else return localStorage.getItem(key)
  } catch { /* storage is blocked */ }
  return null
}

/** True when this browser said no. Nothing is sent then. */
export const saidNo = () => note(CHOICE)?.startsWith('no') ?? false

const first = (text: string, names: [RegExp, string][]) => names.find(([pattern]) => pattern.test(text))?.[1]

/** The device and browser. A browser can hide or change any of it, so it is a clue and never an identity. */
async function readProfile() {
  const n = navigator as Navigator & { brave?: unknown; userAgentData?: { getHighEntropyValues(x: string[]): Promise<Record<string, string>> } }
  const ua = n.userAgent, touch = n.maxTouchPoints > 0
  const more = await n.userAgentData?.getHighEntropyValues(['model', 'platformVersion', 'architecture']).catch(() => undefined)
  const iPad = /iPad/.test(ua) || (/Macintosh/.test(ua) && n.maxTouchPoints > 1) // an iPad says it is a Mac
  const version = ua.match(/(?:Edg|EdgiOS|EdgA|OPR|SamsungBrowser|FxiOS|Firefox|CriOS|Chrome|Version)\/(\d+)/)
  return {
    device: {
      type: iPad || /Tablet|Android(?!.*Mobile)/i.test(ua) ? 'tablet' : /Mobi|iPhone/i.test(ua) ? 'phone' : 'computer',
      os: iPad ? 'iPadOS' : first(ua, [[/Android/, 'Android'], [/iPhone/, 'iOS'], [/Windows/, 'Windows'], [/Mac OS X/, 'macOS'], [/CrOS/, 'ChromeOS'], [/Linux/, 'Linux']]),
      os_version: more?.platformVersion, model: more?.model, cpu_type: more?.architecture, touch,
      screen: { width: screen.width, height: screen.height, pixel_ratio: devicePixelRatio },
    },
    browser: {
      name: n.brave ? 'Brave' : first(ua, [[/Edg/, 'Edge'], [/OPR/, 'Opera'], [/SamsungBrowser/, 'Samsung Internet'], [/Firefox|FxiOS/, 'Firefox'], [/Chrome|CriOS/, 'Chrome'], [/Safari/, 'Safari']]),
      version: version?.[1],
      engine: /iPhone/.test(ua) || iPad ? 'WebKit' : first(ua, [[/Firefox/, 'Gecko'], [/Chrome/, 'Blink'], [/Safari/, 'WebKit']]),
      in_app: first(ua, [[/Instagram/, 'Instagram'], [/FBAN|FBAV/, 'Facebook'], [/LinkedInApp/, 'LinkedIn']]),
    },
  }
}

/** The time here, with its distance from UTC: 2027-01-01T10:00:00+05:30 */
function localTime() {
  const now = new Date(), away = -now.getTimezoneOffset(), two = (n: number) => String(Math.trunc(Math.abs(n))).padStart(2, '0')
  return `${new Date(now.getTime() + away * 60_000).toISOString().slice(0, 19)}${away < 0 ? '-' : '+'}${two(away / 60)}:${two(away % 60)}`
}

/** How they came. Only named parts of the address are read, because the rest can hold private things. */
function readVisit() {
  const link = new URLSearchParams(location.search)
  let from = ''
  try { from = new URL(document.referrer).hostname } catch { /* they typed the address */ }
  const click = ['gclid', 'fbclid', 'msclkid'].find((k) => link.get(k))
  return {
    entry: { host: location.hostname, path: location.pathname, referrer_domain: from === location.hostname ? undefined : from },
    attribution: {
      ref: link.get('ref') ?? undefined,
      ...Object.fromEntries([...link].filter(([k]) => k.startsWith('utm_')).slice(0, 20)), // the backend checks each one
      click_id: click && { type: click, value: link.get(click) },
    },
    locale: { language: navigator.language, timezone: Intl.DateTimeFormat().resolvedOptions().timeZone, local_time: localTime() },
    window: { width: innerWidth, height: innerHeight },
  }
}

let config = { version: -1, tracking_enabled: true, allowed_events: null as string[] | null, batch_size: 10, flush_seconds: 10 }
let waiting: Event[] = []
let page: { id: string; path: string; active: number; since: number | null; scroll: number } | undefined
let visit: ReturnType<typeof readVisit> | undefined
let profile = '', lastSent = 0, sending = false, running = false, failures = 0, notBefore = 0

/** Settings from the backend, only if they make sense: a wrong number could make the browser send without a pause. */
function useConfig(x: Partial<typeof config> | null | undefined) {
  if (!x || typeof x.version !== 'number') return
  const within = (n: unknown, most: number, normal: number) => (Number.isInteger(n) && (n as number) >= 1 && (n as number) <= most ? (n as number) : normal)
  config = {
    version: x.version, tracking_enabled: x.tracking_enabled !== false, allowed_events: Array.isArray(x.allowed_events) ? x.allowed_events : null,
    batch_size: within(x.batch_size, 20, 10), flush_seconds: within(x.flush_seconds, 300, 10),
  }
  if (running) tick()
}
/** Waits longer after each failure: 10 seconds, 20, 40, and at most 5 minutes. */
const failed = () => { notBefore = Date.now() + Math.min(300_000, 10_000 * 2 ** failures++) }

function add(name: string, properties?: Record<string, number | string>) {
  if (!running || !page || !config.tracking_enabled || (config.allowed_events && !config.allowed_events.includes(name))) return
  // A retry sends the same event_id, so the database saves it once. Offline for long: the oldest go.
  waiting = [...waiting, { event_id: newId(), page_id: page.id, name, occurred_at: new Date().toISOString(), path: page.path, properties }].slice(-100)
  if (waiting.length >= config.batch_size) void send()
}

/** Sends what is waiting. `leaving` doesn't wait for a request that is still going: the page may be gone first. */
async function send(leaving = false) {
  if (!waiting.length || (!leaving && (sending || Date.now() < notBefore))) return
  sending = true
  try {
    if (Date.now() - lastSent > AWAY) visit ??= readVisit()
    const sent = { visit, profile, events: waiting.slice(0, 20) }
    const reply = await post('/pulse', pack({
      config_version: config.version, visit, profile: profile && profile !== note(SENT) ? JSON.parse(profile) : undefined, events: sent.events,
    }))
    if (reply.status === 403) return stop() // the backend doesn't want this browser counted
    // Sending the same wrong thing again would only fail again.
    if (reply.status === 400 || reply.status === 413) waiting = waiting.filter((e) => !sent.events.includes(e))
    if (reply.status === 204) { waiting = []; return } // it takes us for a robot
    if (reply.status !== 200) return failed()
    const { accepted, config: fresh } = (await reply.json()) as { accepted: string[]; config: typeof config | null }
    waiting = waiting.filter((e) => !accepted.includes(e.event_id))
    failures = notBefore = 0
    lastSent = Date.now()
    if (sent.visit === visit) visit = undefined
    if (sent.profile) note(SENT, sent.profile)
    useConfig(fresh)
  } catch { failed() /* offline, too slow or a broken answer: they wait for the next time */ } finally { sending = false }
}

const pause = () => { if (page?.since) { page.active += Date.now() - page.since; page.since = null } }
const scrolled = quietly(() => { if (page) page.scroll = Math.max(page.scroll, Math.min(100, Math.round(((scrollY + innerHeight) / document.documentElement.scrollHeight) * 100))) })

type Kept = Record<string, { id: string; active: number; scroll: number; at: number }>
/** The pages opened in the last 30 minutes, by path. Every tab shares them. */
function keptPages(): Kept {
  try { return Object.fromEntries(Object.entries(JSON.parse(note(PAGES) ?? '{}') as Kept).filter(([, p]) => Date.now() - p.at < AWAY)) } catch { return {} }
}
/** Remembers this page, so a refresh, a new tab or coming back goes on with the same page_id and time instead of counting again. */
function keepPage() {
  if (page) note(PAGES, JSON.stringify({ ...keptPages(), [page.path]: { id: page.id, active: page.active, scroll: page.scroll, at: Date.now() } }))
}

function leavePage() {
  if (!page) return
  pause()
  keepPage()
  add('page_leave', { active_seconds: Math.round(page.active / 1000), scroll_percent: page.scroll })
  page = undefined
}
/** Call it on every page. A page opened again within 30 minutes counts once: the backend skips a page_id it knows. */
export const openPage = quietly((path: string) => {
  if (!running || page?.path === path) return
  leavePage()
  const kept = keptPages()[path]
  page = { id: kept?.id ?? newId(), path, active: kept?.active ?? 0, since: document.hidden ? null : Date.now(), scroll: kept?.scroll ?? 0 }
  keepPage()
  scrolled()
  add('page_view')
})

let timer: ReturnType<typeof setInterval> | undefined
const tick = () => { clearInterval(timer); timer = setInterval(() => void send(), config.flush_seconds * 1000) }
const onHide = quietly(() => { if (document.hidden) { pause(); void send(true) } else if (page) page.since ??= Date.now() })
const onGone = quietly(() => { leavePage(); void send(true) })
const onBack = quietly((e: PageTransitionEvent) => { if (e.persisted) openPage(location.pathname) })
const onClick = quietly((e: MouseEvent) => { if ((e.target as Element | null)?.closest?.('a[href^="/learn/sign-up"]')) add('signup_clicked') })

/**
 * A link we sent, such as /finance-check?ref=Zast67s: saves the code once, then takes it out of the address,
 * so a refresh isn't a second click and a copied address doesn't carry someone else's code.
 * A code needs a letter: a phone number must never be one.
 */
function countLink() {
  const link = new URLSearchParams(location.search), ref = link.get('ref')
  if (ref === null) return
  if (/^(?=.*[A-Za-z])[\w-]{4,40}$/.test(ref)) add('link_opened', { ref })
  link.delete('ref')
  history.replaceState(history.state, '', location.pathname + (link.size ? `?${link}` : '') + location.hash)
}

export const start = quietly(() => {
  if (running || saidNo()) return
  running = true
  visit = readVisit()
  document.addEventListener('visibilitychange', onHide)
  document.addEventListener('click', onClick, true)
  addEventListener('pagehide', onGone)
  addEventListener('pageshow', onBack)
  addEventListener('scroll', scrolled, { passive: true })
  tick()
  openPage(location.pathname)
  countLink()
  void readProfile().then((p) => { profile = JSON.stringify(p); return send() }).catch(() => send())
})
function stop() {
  running = false
  page = undefined
  waiting = []
  clearInterval(timer)
  document.removeEventListener('visibilitychange', onHide)
  document.removeEventListener('click', onClick, true)
  removeEventListener('pagehide', onGone)
  removeEventListener('pageshow', onBack)
  removeEventListener('scroll', scrolled)
}
