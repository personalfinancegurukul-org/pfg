import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createIpgeolocation } from '../src/index.ts'
import { ip, start } from './app.ts'

const mumbai = { country: 'India', region: 'Maharashtra', city: 'Mumbai' }
/** A pretend ipgeolocation.io. The real one is never called from a test. */
function service(answer: () => Response = () => Response.json({ ip, location: { country_name: 'India', state_prov: 'Maharashtra', city: 'Mumbai' } })) {
  const calls: URL[] = []
  let time = Date.UTC(2027, 0, 1, 12)
  const lookUp = createIpgeolocation({ apiKey: 'test-key', most: 2, now: () => time, fetch: (async (url: URL) => { calls.push(url); return answer() }) as never })
  return { calls, lookUp, wait: (hours: number) => void (time += hours * 3_600_000) }
}

test('it looks in memory first, and calls v3 only for an IP it doesn’t know', async () => {
  const { calls, lookUp, wait } = service()
  assert.deepEqual(await Promise.all([lookUp(ip), lookUp(ip)]), [mumbai, mumbai])
  assert.deepEqual(await lookUp(ip), mumbai)
  assert.equal(calls.length, 1)
  assert.equal(calls[0].pathname, '/v3/ipgeo')
  assert.equal(calls[0].searchParams.get('ip'), ip)
  wait(25)
  await lookUp(ip)
  assert.equal(calls.length, 2, 'asked again after a day')
})

test('the memory can’t grow for ever: the oldest IP goes', async () => {
  const { calls, lookUp } = service()
  for (const x of ['8.8.8.8', '1.1.1.1', '9.9.9.9', '9.9.9.9', '8.8.8.8']) await lookUp(x)
  assert.equal(calls.length, 4)
})

test('home addresses and nonsense are never sent', async () => {
  const { calls, lookUp } = service()
  for (const x of ['127.0.0.1', '192.168.1.5', '10.0.0.1', '::1', 'fe80::1', 'hello', '']) assert.equal(await lookUp(x), null)
  assert.equal(calls.length, 0)
})

test('a failure is not remembered, and a used-up day stops the calls until midnight UTC', async (t) => {
  t.mock.method(console, 'error', () => {})
  const broken = service(() => new Response('', { status: 500 }))
  assert.deepEqual([await broken.lookUp(ip), await broken.lookUp(ip), broken.calls.length], [null, null, 2])
  const full = service(() => new Response('', { status: 429 }))
  await full.lookUp(ip)
  assert.deepEqual([await full.lookUp('8.8.8.8'), full.calls.length], [null, 1])
  full.wait(13)
  await full.lookUp(ip)
  assert.equal(full.calls.length, 2)
})

test('the key never reaches the log', async (t) => {
  const log = t.mock.method(console, 'error', () => {})
  const lookUp = createIpgeolocation({ apiKey: 'test-key', fetch: (async (url: URL) => { throw new Error(`failed ${url}`) }) as never })
  assert.equal(await lookUp(ip), null)
  assert.ok(log.mock.callCount() > 0)
  assert.doesNotMatch(JSON.stringify(log.mock.calls.map((c) => c.arguments)), /test-key/)
})

test('a new visit gets its place later, only when the hosting doesn’t know it', async (t) => {
  let asked = 0
  const lookUpPlace = async () => { asked++; return mumbai }
  const without = await start(t, { placeOf: () => ({ country: 'India' }), lookUpPlace })
  const cookie = await without.agree()
  await without.collect(cookie)
  await without.collect(cookie)
  await Promise.all(without.later)
  const [v] = await without.rows('select * from platform_visitors.visits')
  assert.deepEqual([v.city, v.place_source, asked], ['Mumbai', 'lookup', 1])

  const known = await start(t, { lookUpPlace })
  await known.collect(await known.agree())
  assert.equal(asked, 1)
})
