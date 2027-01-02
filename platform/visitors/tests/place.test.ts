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

test('a failure is not remembered, and a used-up day stops the calls until midnight UTC', async () => {
  const broken = service(() => new Response('', { status: 500 }))
  for (let i = 0; i < 2; i++) await assert.rejects(broken.lookUp(ip), /answered 500/)
  assert.equal(broken.calls.length, 2)
  const full = service(() => new Response('', { status: 429 }))
  await assert.rejects(full.lookUp(ip), /429/)
  await assert.rejects(full.lookUp('8.8.8.8'), /used up/)
  assert.equal(full.calls.length, 1)
  full.wait(13)
  await assert.rejects(full.lookUp(ip))
  assert.equal(full.calls.length, 2)
})

test('the key is never in the error, which goes to the log', async () => {
  const lookUp = createIpgeolocation({ apiKey: 'test-key', fetch: (async (url: URL) => { throw new Error(`failed ${url}`) }) as never })
  await assert.rejects(lookUp(ip), (error: Error) => /didn’t answer/.test(error.message) && !/test-key/.test(error.message + error.stack + String(error.cause)))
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

test('when the lookup fails or doesn’t know, the visit is still saved and says why', async (t) => {
  t.mock.method(console, 'error', () => {})
  const nothing = { country: null, region: null, city: null }
  const cases: [string, object, object][] = [
    ['it fails', { placeOf: () => nothing, lookUpPlace: async () => { throw new Error('down') } }, { ...nothing, place_source: 'error' }],
    ['it fails, but the hosting knew the country', { placeOf: () => ({ country: 'India' }), lookUpPlace: async () => { throw new Error('down') } }, { ...nothing, country: 'India', place_source: 'error' }],
    ['it doesn’t know', { placeOf: () => nothing, lookUpPlace: async () => null }, { ...nothing, place_source: 'unidentified' }],
    ['there is no lookup', { placeOf: () => nothing }, { ...nothing, place_source: 'unidentified' }],
  ]
  for (const [what, settings, saved] of cases) {
    const { agree, collect, rows, later } = await start(t, settings)
    assert.equal((await collect(await agree())).status, 200, what)
    await Promise.all(later)
    assert.deepEqual(await rows('select country, region, city, place_source from platform_visitors.visits'), [saved], what)
  }
})
