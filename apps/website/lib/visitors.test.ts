// Counting visitors must never break the page, whatever the backend or the browser does.
import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'

type Sent = { events: { event_id: string; name: string; occurred_at: string; path: string; properties?: Record<string, unknown> }[]; visit?: { attribution: Record<string, string> } }
let copy = 0

/** A pretend browser, with the backend answering as told. Every call gets its own copy of the code. */
async function open(t: TestContext, answer: (sent: Sent) => unknown, broken: Record<string, unknown> = {}) {
  t.mock.timers.enable({ apis: ['setInterval', 'Date'], now: Date.UTC(2027, 0, 2) })
  const sent: Sent[] = [], store = new Map<string, string>(), on: Record<string, (e: unknown) => void> = {}
  const listen = { addEventListener: (k: string, f: (e: unknown) => void) => void (on[k] = f), removeEventListener: (k: string) => void delete on[k] }
  const browser: Record<string, unknown> = {
    ...listen, document: { ...listen, hidden: false, referrer: '', documentElement: { scrollHeight: 2000 } }, location: { hostname: 'app.test', pathname: '/', search: '?utm_campaign=हि₹' },
    screen: { width: 390, height: 740 }, devicePixelRatio: 2, innerWidth: 390, innerHeight: 740, scrollY: 0, navigator: { userAgent: 'Mozilla/5.0 (iPhone) Safari/1', maxTouchPoints: 5, language: 'en-IN' },
    localStorage: { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v), removeItem: (k: string) => void store.delete(k) },
    fetch: async (_: string, { body }: { body: string }) => { const x = JSON.parse(Buffer.from(JSON.parse(body).data, 'base64').toString()); sent.push(x); return answer(x) },
    ...broken,
  }
  const before = new Map(Object.keys(browser).map((k) => [k, Object.getOwnPropertyDescriptor(globalThis, k)]))
  for (const [k, value] of Object.entries(browser)) Object.defineProperty(globalThis, k, { value, configurable: true, writable: true })
  t.after(() => { for (const [k, d] of before) d ? Object.defineProperty(globalThis, k, d) : delete (globalThis as Record<string, unknown>)[k] })
  const lost: unknown[] = [], note = (e: unknown) => void lost.push(e)
  process.on('unhandledRejection', note)
  t.after(() => void process.off('unhandledRejection', note))
  const settle = async () => { for (let i = 0; i < 20; i++) await new Promise((r) => setImmediate(r)) }
  const code = (await import(`./visitors.ts?copy=${copy++}`)) as typeof import('./visitors.ts')
  /** Uses the page like a person would. */
  const use = async () => {
    code.start(); code.openPage('/'); await settle()
    code.openPage('/road')
    for (const [k, e] of Object.entries({ scroll: {}, click: { target: null }, visibilitychange: {}, pagehide: {}, pageshow: { persisted: true } })) on[k]?.(e)
    await settle()
  }
  const wait = async (seconds: number) => { t.mock.timers.tick(seconds * 1000); await settle() }
  return { code, sent, use, wait, lost, settle }
}
const good = (x: Sent) => Response.json({ accepted: x.events.map((e) => e.event_id), config: null })

test('what was opened reaches the backend, in any language', async (t) => {
  const { sent, use } = await open(t, good)
  await use()
  assert.equal(sent[0].visit?.attribution.utm_campaign, 'हि₹')
  assert.deepEqual([...new Set(sent.flatMap((x) => x.events.map((e) => e.name)))].sort(), ['page_leave', 'page_view'])
})

test('a code in a link we sent is saved once with its time, then leaves the address', async (t) => {
  const location = { hostname: 'app.test', pathname: '/finance-check', search: '?ref=Zast67s&utm_source=whatsapp', hash: '#sample' }
  const addresses: string[] = []
  const { code, sent, settle } = await open(t, good, { location, history: { state: null, replaceState: (_: unknown, __: string, to: string) => void addresses.push(to) } })
  code.start(); await settle()
  const clicks = sent.flatMap((x) => x.events).filter((e) => e.name === 'link_opened')
  assert.deepEqual(clicks.map((e) => [e.path, e.properties, e.occurred_at]), [['/finance-check', { ref: 'Zast67s' }, '2027-01-02T00:00:00.000Z']])
  assert.deepEqual(sent[0].visit?.attribution, { ref: 'Zast67s', utm_source: 'whatsapp' })
  assert.deepEqual(addresses, ['/finance-check?utm_source=whatsapp#sample'])
})

for (const wrong of ['9876543210', '%2B919876543210', 'a@b.in', 'abc', ''])
  test(`“${wrong}” isn't a code, so it isn't saved`, async (t) => {
    const location = { hostname: 'app.test', pathname: '/', search: `?ref=${wrong}`, hash: '' }
    const { code, sent, settle } = await open(t, good, { location, history: { state: null, replaceState() {} } })
    code.start(); await settle()
    assert.deepEqual(sent.flatMap((x) => x.events.map((e) => e.name)), ['page_view'])
  })

const answers: Record<string, () => unknown> = {
  'is offline': () => { throw new TypeError('Failed to fetch') },
  'has an error': () => new Response('oops', { status: 500 }),
  'sends a web page': () => new Response('<html>', { status: 200 }),
  'sends nothing useful': () => Response.json(null),
  'sends wrong settings': () => Response.json({ accepted: [], config: { version: 1, flush_seconds: 0, batch_size: 'x', allowed_events: 5 } }),
  'refuses': () => new Response(null, { status: 403 }),
  'never answers': () => new Promise(() => {}),
}
for (const [what, answer] of Object.entries(answers))
  test(`nothing breaks when the backend ${what}`, async (t) => {
    const { use, wait, lost, sent } = await open(t, answer)
    await use()
    for (let i = 0; i < 60; i++) await wait(10)
    assert.deepEqual(lost, [])
    assert.ok(sent.length <= 65, `${sent.length} requests in 10 minutes`)
  })

const missing: Record<string, Record<string, unknown>> = {
  'blocks storage': { localStorage: { getItem() { throw new Error('blocked') }, setItem() { throw new Error('blocked') }, removeItem() { throw new Error('blocked') } } },
  'has no fetch': { fetch: undefined },
  'has no navigator': { navigator: undefined },
  'has no crypto': { crypto: undefined },
}
for (const [what, broken] of Object.entries(missing))
  test(`nothing breaks when the browser ${what}`, async (t) => {
    const { use, wait, lost } = await open(t, good, broken)
    await use()
    await wait(60)
    assert.deepEqual(lost, [])
  })

test('on plain http, without crypto.randomUUID, the IDs are still good', async (t) => {
  const real = globalThis.crypto
  const { sent, use } = await open(t, good, { crypto: { getRandomValues: (x: Uint8Array<ArrayBuffer>) => real.getRandomValues(x) } })
  await use()
  const ids = sent.flatMap((x) => x.events.map((e) => e.event_id))
  assert.ok(ids.length > 1 && ids.every((id) => /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(id)))
})

test('a failing backend is asked less and less, and nothing is lost when it is back', async (t) => {
  let down = true
  const { code, sent, settle, wait } = await open(t, (x) => (down ? new Response('', { status: 500 }) : good(x)))
  code.start(); await settle()
  for (let i = 0; i < 60; i++) await wait(10)
  assert.ok(sent.length >= 4 && sent.length <= 8, `${sent.length} tries in 10 minutes`)
  down = false
  await wait(300)
  assert.equal(sent.at(-1)!.events[0].event_id, sent[0].events[0].event_id)
  const count = sent.length
  await wait(300)
  assert.equal(sent.length, count, 'accepted, so not sent again')
})
