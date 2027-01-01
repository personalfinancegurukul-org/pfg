import assert from 'node:assert/strict'
import { test } from 'node:test'
import { event, ip, origin, pack, start } from './app.ts'

const profile = { device: { type: 'computer', os: 'macOS', touch: false, screen: { width: 1512, height: 982, pixel_ratio: 2 } }, browser: { name: 'Brave', version: '148', features: { webgl: true } } }
const visit = {
  entry: { host: 'app.test', path: '/courses', referrer_domain: 'www.YouTube.com' },
  attribution: { utm_source: 'YouTube', utm_medium: 'someone@example.com', click_id: { type: 'gclid', value: 'abc-1' } },
  locale: { language: 'en-IN', timezone: 'Asia/Calcutta', local_time: '2027-01-01T10:00:00+05:30' }, window: { width: 1512, height: 860 },
}

test('nothing is saved before a yes', async (t) => {
  const { collect, count } = await start(t)
  for (const cookie of ['', `__Host-visitor=${'a'.repeat(43)}`]) assert.equal((await collect(cookie, { profile, visit })).status, 403)
  for (const table of ['visitors', 'visits', 'events', 'device_profiles']) assert.equal(await count(table), 0, table)
})

test('with consent assumed, a new browser is counted at once, without a false record of a yes', async (t) => {
  const { collect, count, send } = await start(t, { consent: 'assumed' })
  const reply = await collect('', { profile, visit })
  assert.equal(reply.status, 200)
  const cookie = reply.headers.get('set-cookie')!
  assert.match(cookie, /^__Host-visitor=[\w-]{43};.*HttpOnly/)
  const again = await collect(cookie.split(';')[0])
  assert.equal(again.headers.get('set-cookie'), null)
  assert.deepEqual([await count('visitors'), await count('visits'), await count('events'), await count('consent_records')], [1, 1, 2, 0])
  await send('/visitors/consent', { agreed: false, policy_version: '2027-01' }, { cookie: cookie.split(';')[0] })
  assert.equal(await count('consent_records'), 1, 'a no is still recorded')
})

test('leaving before the first cookie arrives is still one visitor and one visit', async (t) => {
  const { collect, count } = await start(t, { consent: 'assumed' })
  const view = event(), leave = event({ page_id: view.page_id, name: 'page_leave' })
  const replies = await Promise.all([collect('', { events: [view] }), collect('', { events: [view, leave] })])
  assert.equal(new Set(replies.map((r) => r.headers.get('set-cookie')!.split(';')[0])).size, 1)
  assert.deepEqual([await count('visitors'), await count('visits'), await count('events')], [1, 1, 2])
  await collect('')
  assert.equal(await count('visitors'), 2, 'another browser is another visitor')
})

test('a yes gives a protected cookie, and only its hash is saved', async (t) => {
  const { send, rows } = await start(t)
  const reply = await send('/visitors/consent', { agreed: true, policy_version: '2027-01' }, { 'sec-gpc': '1' })
  const cookie = reply.headers.get('set-cookie')!
  for (const part of ['__Host-visitor=', 'HttpOnly', 'Secure', 'SameSite=Lax', 'Path=/', 'Max-Age=31536000']) assert.ok(cookie.includes(part), part)
  const token = cookie.split(';')[0].split('=')[1]
  assert.ok(!JSON.stringify(await rows('select * from platform_visitors.visitors')).includes(token))
  const [record] = await rows('select * from platform_visitors.consent_records')
  assert.deepEqual([record.status, record.privacy_signal], ['granted', true])
})

test('the first batch saves the visit, where it came from and the device', async (t) => {
  const { agree, collect, rows } = await start(t)
  const e = event()
  const reply = await collect(await agree(), { profile, visit, events: [e] })
  assert.deepEqual(await reply.json(), { accepted: [e.event_id], config: null })
  const [v] = await rows('select * from platform_visitors.visits join platform_visitors.device_profiles using (device_profile_id)')
  assert.deepEqual([v.entry_path, v.referrer_domain, v.utm_source, v.utm_medium, v.country, v.region, v.city, v.place_source], ['/courses', 'youtube.com', 'youtube', null, 'India', 'Maharashtra', 'Mumbai', 'hosting'])
  assert.deepEqual([v.device_type, v.os, v.browser], ['computer', 'macOS', 'Brave'])
  const [{ info, first_touch }] = await rows('select x.info, v.first_touch from platform_visitors.visits x join platform_visitors.visitors v using (visitor_id)')
  assert.deepEqual(info.locale, { language: 'en-IN', timezone: 'Asia/Kolkata', local_time: '2027-01-01T10:00:00+05:30' })
  assert.equal(first_touch.utm_source, 'youtube')
})

test('words in any language survive the base64', async (t) => {
  const { agree, collect, rows } = await start(t)
  await collect(await agree(), { visit: { ...visit, attribution: { utm_campaign: 'दिवाली ₹ 🎉' } } })
  assert.equal((await rows('select utm_campaign from platform_visitors.visits'))[0].utm_campaign, 'दिवाली ₹ 🎉')
})

test('a retry, two tabs at once and a known device add no extra rows', async (t) => {
  const { agree, collect, count } = await start(t)
  const cookie = await agree()
  const same = { profile, visit, events: [event()] }
  await Promise.all([collect(cookie, same), collect(cookie, same), collect(cookie, { profile, visit })])
  assert.deepEqual([await count('visits'), await count('events'), await count('device_profiles')], [1, 2, 1])
  await collect(await agree(), { profile, visit })
  assert.deepEqual([await count('visitors'), await count('device_profiles')], [2, 1])
})

test('ten refreshes of a page are one page view and one page leave, with the newest time', async (t) => {
  const { agree, collect, rows } = await start(t)
  const cookie = await agree(), page_id = event().page_id, at = (n: number) => new Date(Date.now() - 60_000 + n * 1000).toISOString()
  const refresh = (n: number) => collect(cookie, { events: [event({ page_id, occurred_at: at(n) }), event({ page_id, name: 'page_leave', occurred_at: at(n), properties: { active_seconds: n } })] })
  for (let n = 1; n <= 10; n++) await refresh(n)
  await refresh(3) // an old one that arrives late changes nothing
  const saved = await rows('select name, properties from platform_visitors.events order by name')
  assert.deepEqual(saved, [{ name: 'page_leave', properties: { active_seconds: 10 } }, { name: 'page_view', properties: {} }])
  await collect(cookie)
  assert.equal((await rows(`select * from platform_visitors.events where name = 'page_view'`)).length, 2, 'opening it again later is a new view')
  await rows(`update platform_visitors.visits set last_activity_at = now() - interval '31 minutes'`)
  await refresh(11)
  assert.equal((await rows('select * from platform_visitors.events')).length, 5, 'a new visit counts it again')
})

test('a visit ends after 30 quiet minutes, and the first touch stays', async (t) => {
  const { agree, collect, rows } = await start(t)
  const cookie = await agree()
  await collect(cookie, { profile, visit })
  await rows(`update platform_visitors.visits set last_activity_at = now() - interval '29 minutes'`)
  await collect(cookie)
  assert.equal((await rows('select * from platform_visitors.visits')).length, 1)
  await rows(`update platform_visitors.visits set last_activity_at = now() - interval '31 minutes'`)
  await collect(cookie, { visit: { ...visit, attribution: { utm_source: 'google' } } })
  const visits = await rows('select * from platform_visitors.visits order by started_at')
  assert.deepEqual(visits.map((v) => v.utm_source), ['youtube', 'google'])
  assert.equal(visits[0].device_profile_id, visits[1].device_profile_id, 'the device isn’t sent again')
  assert.equal((await rows('select first_touch from platform_visitors.visitors'))[0].first_touch.utm_source, 'youtube')
})

test('login joins the visit, logout keeps it, and another person starts a new one', async (t) => {
  const { agree, collect, rows } = await start(t)
  const cookie = await agree()
  await collect(cookie)
  await collect(cookie, {}, { 'test-user': 'asha' })
  await collect(cookie)
  await collect(cookie, {}, { 'test-user': 'ravi' })
  assert.deepEqual((await rows('select user_id from platform_visitors.visits order by started_at')).map((v) => v.user_id), ['asha', 'ravi'])
})

test('the backend counts a sign-up once, and the browser can’t claim one', async (t) => {
  const { agree, collect, send, rows } = await start(t)
  const cookie = await agree()
  const fake = event({ name: 'signup_completed' }), unknown = event({ name: 'constructor' })
  const reply = (await (await collect(cookie, { events: [fake, unknown] })).json()) as any
  assert.deepEqual(reply.accepted, [fake.event_id, unknown.event_id], 'the browser forgets them')
  assert.equal(await (await send('/sign-up', {}, { cookie })).json(), true)
  assert.equal(await (await send('/sign-up', {}, { cookie })).json(), false)
  const events = await rows('select * from platform_visitors.events')
  assert.equal(events.length, 1)
  assert.deepEqual([events[0].source, events[0].properties, events[0].visit_id !== null], ['backend', { method: 'email' }, true])
  assert.ok(!events[0].dedupe_key.includes('user-1'))
})

test('an event during a login links the visit at once, before the login cookie is there', async (t) => {
  const { agree, collect, send, rows } = await start(t)
  const cookie = await agree()
  await collect(cookie)
  await send('/log-in', {}, { cookie })
  assert.deepEqual((await rows('select user_id from platform_visitors.visits')).map((v) => v.user_id), ['asha'])
})

test('the backend can count someone who never said yes, without a visit', async (t) => {
  const { send, rows, count } = await start(t)
  await send('/sign-up', {})
  assert.deepEqual([(await rows('select visit_id from platform_visitors.events'))[0].visit_id, await count('visits')], [null, 0])
})

test('wrong, private and extra values are dropped without losing the visit', async (t) => {
  const { agree, collect, rows } = await start(t)
  const reply = await collect(await agree(), {
    profile: { device: { type: 'toaster', os: 'x'.repeat(500), gpu_name: 'Apple M5', screen: { width: 'wide' } }, browser: 'none' },
    visit: { entry: { path: '/reset?token=secret', referrer_domain: 'a.com/page?q=1' }, locale: { timezone: 'Mars/Base' } },
    events: [event({ name: 'video_progress', path: '/a?token=secret', occurred_at: '2099-01-01', properties: { lesson_id: 'l1', percent: 50, salary: 90000 } })],
  })
  assert.equal(reply.status, 200)
  const [v] = await rows('select * from platform_visitors.visits join platform_visitors.device_profiles using (device_profile_id)')
  assert.deepEqual([v.entry_path, v.referrer_domain, v.device_type, v.os.length], [null, null, null, 40])
  const [e] = await rows('select *, occurred_at <= now() as past from platform_visitors.events')
  assert.deepEqual([e.path, e.past, e.properties], [null, true, { lesson_id: 'l1', percent: 50 }])
  assert.doesNotMatch(JSON.stringify(await rows('select * from platform_visitors.device_profiles')), /Apple M5/)
})

test('other sites, robots, bad and huge requests are refused', async (t) => {
  const { agree, collect, request, send, count } = await start(t)
  const cookie = await agree()
  assert.equal((await collect(cookie, {}, { origin: 'https://evil.test' })).status, 403)
  assert.equal((await collect(cookie, {}, { 'user-agent': 'Googlebot/2.1' })).status, 204)
  assert.equal((await request('/visitors/pulse', { method: 'POST', body: '{', headers: { origin, cookie, 'user-agent': 'Chrome' } })).status, 400)
  for (const bad of [null, {}, { data: 5 }, { data: '%%%' }, { data: 'aGVsbG8=' }, pack(null), pack({ events: 'none' }), { events: [event()] }]) assert.equal((await send('/visitors/pulse', bad, { cookie })).status, 400)
  assert.equal((await collect(cookie, { extra: 'x'.repeat(30_000) })).status, 413)
  assert.equal(await count('visits'), 0)
})

test('saying no later stops the old cookie', async (t) => {
  const { agree, collect, send, rows } = await start(t)
  const cookie = await agree()
  const reply = await send('/visitors/consent', { agreed: false, policy_version: '2027-01' }, { cookie })
  assert.match(reply.headers.get('set-cookie')!, /__Host-visitor=;.*Max-Age=0/)
  assert.equal((await collect(cookie)).status, 403)
  assert.deepEqual((await rows('select status from platform_visitors.consent_records order by consent_id')).map((r) => r.status), ['granted', 'withdrawn'])
})

test('live settings reach the browser and the server obeys them', async (t) => {
  const { agree, collect, count, visitors } = await start(t)
  const cookie = await agree()
  await visitors.changeConfig({ allowed_events: ['video_progress'] })
  const reply = (await (await collect(cookie)).json()) as any
  assert.deepEqual([reply.config.version, reply.config.allowed_events, await count('events')], [1, ['video_progress'], 0])
  await visitors.changeConfig({ tracking_enabled: false })
  assert.equal(((await (await collect(cookie, { config_version: 1, events: [event({ name: 'video_progress' })] })).json()) as any).config.version, 2)
  assert.equal(await count('events'), 0)
  await assert.rejects(visitors.changeConfig({ batch_size: 0 }))
  await assert.rejects(visitors.changeConfig({ api_key: 'x' } as never))
})

test('the IP is encrypted, can be read by the server, and can become a hash or go', async (t) => {
  const { agree, collect, rows, visitors } = await start(t)
  await collect(await agree())
  const look = async () => (await rows('select visit_id, ip_encrypted, ip_hash from platform_visitors.visits'))[0]
  const saved = await look()
  assert.ok(saved.ip_encrypted && !saved.ip_encrypted.includes(ip))
  assert.equal(await visitors.readIp(saved.visit_id), ip)
  assert.equal(await visitors.convertIps('hash', 30), 0, 'too new')
  assert.equal(await visitors.convertIps('hash'), 1)
  const hashed = await look()
  assert.deepEqual([hashed.ip_encrypted, hashed.ip_hash.length, await visitors.readIp(saved.visit_id)], [null, 64, null])
  assert.equal(await visitors.convertIps('off'), 1)
  assert.equal((await look()).ip_hash, null)
})

test('the newest visits come with their events and IP', async (t) => {
  const { agree, collect, visitors } = await start(t)
  await collect(await agree())
  const [v] = await visitors.newestVisits(5)
  assert.deepEqual([v.ip, v.city, v.events.length], [ip, 'Mumbai', 1])
})

test('the settings hash and off never save the real IP', async (t) => {
  for (const saveIp of ['hash', 'off'] as const) {
    const { agree, collect, rows } = await start(t, { saveIp })
    await collect(await agree())
    const [v] = await rows('select * from platform_visitors.visits')
    assert.deepEqual([v.ip_encrypted, v.ip_hash?.length ?? 0], [null, saveIp === 'hash' ? 64 : 0])
  }
})

test('deleting an account deletes its visits, but not someone else’s on the same browser', async (t) => {
  const { agree, collect, rows, count, visitors } = await start(t)
  const alone = await agree(), shared = await agree()
  await collect(alone)
  await collect(alone, {}, { 'test-user': 'asha' })
  await collect(shared, {}, { 'test-user': 'asha' })
  await collect(shared, {}, { 'test-user': 'ravi' })
  await visitors.forgetUser('asha')
  assert.deepEqual((await rows('select user_id from platform_visitors.visits')).map((v) => v.user_id), ['ravi'])
  assert.deepEqual([await count('visitors'), await count('events')], [1, 1])
})
