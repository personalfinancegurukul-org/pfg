import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createIpLimit } from '../src/limit/ip-limit.ts'
import { event, start } from './app.ts'

test('one IP gets so many requests a minute, and other IPs don’t notice', () => {
  let time = 0
  const wait = createIpLimit({ perMinute: 3, now: () => time })
  assert.deepEqual([1, 2, 3].map(() => wait('203.0.113.7')), [0, 0, 0])
  time = 20_000
  assert.equal(wait('203.0.113.7'), 40)
  assert.equal(wait('203.0.113.8'), 0)
  time = 60_000
  assert.equal(wait('203.0.113.7'), 0, 'a new minute')
})

test('the addresses of one IPv6 block count together', () => {
  const wait = createIpLimit({ perMinute: 1 })
  assert.equal(wait('2001:db8:1:2::1'), 0)
  assert.ok(wait('2001:0db8:0001:0002:aaaa:bbbb:cccc:dddd') > 0)
  assert.equal(wait('2001:db8:1:3::1'), 0)
})

test('the memory can’t grow for ever', () => {
  const wait = createIpLimit({ perMinute: 1, most: 2 })
  for (const ip of ['203.0.113.1', '203.0.113.2', '203.0.113.3']) wait(ip)
  assert.equal(wait('203.0.113.1'), 0, 'the oldest was forgotten')
  assert.ok(wait('203.0.113.3') > 0)
})

test('over the limit nothing is saved, and the answer says when to try again', async (t) => {
  const { collect, count } = await start(t, { consent: 'assumed', requestsPerMinute: 5 })
  const replies = []
  for (let i = 0; i < 8; i++) replies.push(await collect('', { events: [event()] }))
  assert.deepEqual(replies.map((r) => r.status), [200, 200, 200, 200, 200, 429, 429, 429])
  const seconds = Number(replies[7].headers.get('retry-after'))
  assert.ok(seconds > 0 && seconds <= 60)
  assert.equal(await count('visitors'), 5)
})
