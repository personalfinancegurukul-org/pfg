import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import { asha, origin, start } from './app.ts'

const phone = {
  'user-agent': 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36',
  'x-app-platform': 'ANDROID', 'x-device-manufacturer': 'Samsung', 'x-device-model': 'Galaxy A15', 'x-app-installed': 'yes', 'x-app-version': '1.4.0', 'x-app-build': '142', 'test-city': 'Mysuru',
}
const laptop = { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36', 'x-app-platform': 'WEB' }

async function setup(t: TestContext) {
  const app = await start(t)
  await app.join()
  /** Logs in and returns the session cookie. */
  const login = async (headers: Record<string, string>, person = asha) => {
    const reply = await app.send('/auth/login', person, headers)
    assert.equal(reply.status, 200)
    return app.cookieOf(reply)
  }
  const call = async (method: string, path: string, cookie: string, body?: object) => {
    const reply = await app.request(`/auth${path}`, { method, headers: { origin, cookie, 'content-type': 'application/json' }, body: body && JSON.stringify(body) })
    return { status: reply.status, body: (await reply.json()) as any }
  }
  const events = (action: string) => app.rows(`select * from platform_auth.security_events where action = '${action}' order by event_id`)
  return { ...app, login, call, events }
}

test('the log keeps the device, app and place of good and refused logins', async (t) => {
  const { login, send, events, rows } = await setup(t)
  await login(phone)
  const [event] = (await events('logged-in')).slice(-1)
  const said = { platform: 'ANDROID', manufacturer: 'Samsung', model: 'Galaxy A15', device_type: 'phone', os: 'Android', browser: 'Chrome', installed: true, app_version: '1.4.0', app_build: '142', country: 'India', region: 'Karnataka', city: 'Mysuru', ip: '203.0.113.7', user_agent: phone['user-agent'] }
  for (const [column, value] of Object.entries(said)) assert.equal(String(event[column]), String(value), column)
  const [session] = await rows('select * from platform_auth.sessions order by created_at desc limit 1')
  assert.deepEqual([event.session_id, event.device_id, session.city], [session.session_id, session.device_id, 'Mysuru'])

  await send('/auth/login', { ...asha, email: 'who@example.com' }, laptop)
  const [refused] = await events('login-refused')
  assert.deepEqual([refused.user_id, refused.os, refused.reason, refused.device_id], [null, 'Windows', 'unknown-email', null])
})

test('made-up device details are cut short or dropped, and secrets never reach the log', async (t) => {
  const { login, send, code, events, rows } = await setup(t)
  await login({ 'user-agent': 'x'.repeat(2000), 'x-app-platform': 'TOASTER', 'x-app-version': '<script>', 'x-app-build': 'a b', 'x-device-model': 'm'.repeat(300), 'test-city': `A\u0085${'b'.repeat(100)}` })
  const [event] = (await events('logged-in')).slice(-1)
  assert.deepEqual([event.user_agent.length, event.platform, event.app_version, event.app_build, event.model.length, event.city.length], [500, null, null, null, 60, 60])
  assert.doesNotMatch(event.city, /\p{Cc}/u)

  await send('/auth/forgot-password', asha)
  const reset = await code()
  await send('/auth/reset-password', { ...asha, code: reset, password: 'a new long one' })
  const log = JSON.stringify(await rows('select action, reason, user_agent, model from platform_auth.security_events'))
  for (const secret of [asha.password, 'a new long one', reset]) assert.ok(!log.includes(secret))
})

test('a new device is noticed, but not the first one or a known one', async (t) => {
  const { login, events, send, cookieOf } = await setup(t)
  assert.equal((await events('new-device')).length, 0)
  const reply = await send('/auth/login', asha, phone)
  assert.ok(cookieOf(reply))
  assert.equal((await events('new-device')).length, 1)
  const device = reply.headers.getSetCookie().find((c) => c.startsWith('__Host-device'))!.split(';')[0]
  await login({ ...phone, cookie: device })
  assert.equal((await events('new-device')).length, 1)
})

test('people see their own devices, and can log out one login or all', async (t) => {
  const { login, call, join, get, events } = await setup(t)
  const [onPhone, onLaptop] = [await login(phone), await login(laptop)]
  const ravi = await join({ ...asha, name: 'Ravi', email: 'ravi@example.com' })
  const devices = async (cookie: string) => (await call('GET', '/me/devices', cookie)).body as any[]

  const list = await devices(onLaptop)
  assert.equal(list.length, 3)
  assert.doesNotMatch(JSON.stringify(list), /device_?id|token|203\.0/i, 'nothing secret')
  const mine = list.find((d) => d.model === 'Galaxy A15')
  assert.deepEqual([mine.sessions[0].city, mine.sessions[0].isThisOne], ['Mysuru', false])
  assert.equal(list.flatMap((d) => d.sessions).filter((s) => s.isThisOne).length, 1)

  const id = mine.sessions[0].sessionId
  assert.equal((await call('DELETE', `/me/sessions/${id}`, ravi)).status, 404, 'not somebody else’s')
  assert.equal((await call('DELETE', '/me/sessions/nonsense', onLaptop)).status, 404)
  assert.equal((await call('DELETE', `/me/sessions/${id}`, '')).status, 401)
  assert.equal((await get('/mine', onPhone)).status, 200)
  assert.equal((await call('DELETE', `/me/sessions/${id}`, onLaptop)).status, 200)
  assert.equal((await get('/mine', onPhone)).status, 401)
  assert.equal((await call('DELETE', `/me/sessions/${id}`, onLaptop)).status, 404, 'already ended')
  assert.equal((await events('session-ended'))[0].reason, id)
  assert.equal((await devices(onLaptop)).find((d) => d.model === 'Galaxy A15').sessions.length, 0)

  assert.equal((await call('DELETE', '/me/sessions', onLaptop)).status, 200)
  assert.equal((await get('/mine', onLaptop)).status, 401)
  assert.equal((await get('/mine', ravi)).status, 200, 'others stay logged in')
})

test('changing a password needs the old one, and ends every other login', async (t) => {
  const { login, call, get, send, code, events } = await setup(t)
  const [onPhone, onLaptop] = [await login(phone), await login(laptop)]
  await send('/auth/forgot-password', asha)
  const oldCode = await code()
  const change = (password: string, newPassword: string, cookie = onLaptop) => call('POST', '/change-password', cookie, { password, newPassword })

  assert.equal((await change(asha.password, 'river stone 77', '')).status, 401)
  assert.deepEqual((await change(asha.password, 'short')).body, { error: 'wrong-field', field: 'newPassword' })
  assert.deepEqual((await change('not my password', 'river stone 77')).body, { error: 'wrong-password' })
  assert.equal((await change(asha.password, 'river stone 77')).status, 200)
  assert.deepEqual([(await get('/mine', onLaptop)).status, (await get('/mine', onPhone)).status], [200, 401])
  assert.equal((await send('/auth/login', asha)).status, 401)
  assert.equal((await send('/auth/login', { ...asha, password: 'river stone 77' })).status, 200)
  assert.equal((await send('/auth/reset-password', { ...asha, code: oldCode })).status, 400, 'an older reset code is dead')
  assert.ok((await events('password-changed'))[0].session_id)

  for (let i = 0; i < 3; i++) assert.equal((await change('not my password', 'another one 88')).status, 400)
  assert.equal((await change('river stone 77', 'another one 88')).status, 429, 'locked, like login')
})

test('one reset code used twice at once works once', async (t) => {
  const { send, code, rows } = await setup(t)
  await send('/auth/forgot-password', asha)
  const reset = await code()
  const tries = ['first new one', 'second new one'].map((password) => send('/auth/reset-password', { ...asha, code: reset, password }))
  assert.deepEqual((await Promise.all(tries)).map((r) => r.status).sort(), [200, 400])
  assert.equal((await rows(`select * from platform_auth.security_events where action = 'password-reset'`)).length, 1)
})

test('an admin can switch someone off and on, but not themselves or someone above them', async (t) => {
  const { auth, login, call, join, get, send, rows, db } = await setup(t)
  const people = { ravi: { ...asha, name: 'Ravi', email: 'ravi@example.com' }, meena: { ...asha, name: 'Meena', email: 'meena@example.com' } }
  const ravi = await join(people.ravi)
  await join(people.meena)
  await auth.makeSuperAdmin(asha.email)
  const admin = await login(laptop)
  const ids = Object.fromEntries((await rows('select name, user_id from platform_auth.users')).map((u) => [u.name, u.user_id]))
  const turn = async (cookie: string, name: string, isActive: unknown) => (await call('PUT', `/users/${ids[name]}/active`, cookie, { isActive })).status

  assert.equal(await turn(ravi, 'Meena', false), 403)
  assert.equal(await turn(admin, 'Asha', false), 409)
  assert.equal(await turn(admin, 'Ravi', 'no'), 400)
  assert.equal(await turn(admin, 'Ravi', false), 200)
  assert.equal((await get('/mine', ravi)).status, 401)
  assert.equal((await send('/auth/login', people.ravi)).status, 401)
  assert.equal(await turn(admin, 'Ravi', true), 200)
  assert.equal((await send('/auth/login', people.ravi)).status, 200)
  const done = await rows(`select action, a.name as admin from platform_auth.security_events join platform_auth.users a on a.user_id = done_by where action like 'account-switched%' order by event_id`)
  assert.deepEqual(done, [{ action: 'account-switched-off', admin: 'Asha' }, { action: 'account-switched-on', admin: 'Asha' }])

  // A helper who may switch people off still can't touch a Super Administrator.
  await db.exec(`insert into platform_auth.roles (role_code, display_name) values ('HELPER', 'Helper');
    insert into platform_auth.role_permissions (role_id, permission_id) select role_id, permission_id from platform_auth.roles, platform_auth.permissions where role_code = 'HELPER' and permission_code = 'USER_SWITCH_OFF';
    update platform_auth.users set role_id = (select role_id from platform_auth.roles where role_code = 'HELPER') where name = 'Ravi'`)
  const helper = await login(phone, people.ravi)
  assert.equal(await turn(helper, 'Asha', false), 403)
  assert.equal(await turn(helper, 'Meena', false), 200)
})

test('the log can’t be edited, only cleaned after a year, and a change that can’t be logged isn’t made', async (t) => {
  const { db, rows, login, call, get } = await setup(t)
  const count = async () => (await rows('select count(*)::int as n from platform_auth.security_events'))[0].n
  const before = await count()
  for (const sql of [
    'delete from platform_auth.security_events', 'truncate platform_auth.security_events', `update platform_auth.security_events set reason = 'x'`,
    `update platform_auth.security_events set ip = null`, 'update platform_auth.security_events set user_id = null',
  ]) await assert.rejects(db.exec(sql), /can't be changed/, sql)
  assert.equal(await count(), before)

  await db.exec(`insert into platform_auth.security_events (action, happened_at) values ('logged-in', now() - interval '13 months')`)
  await db.exec(`delete from platform_auth.security_events where happened_at < now() - interval '1 year'`)
  assert.equal(await count(), before)

  const cookie = await login(laptop)
  await db.exec(`alter table platform_auth.security_events add constraint broken check (action <> 'all-sessions-ended') not valid`)
  const log = console.error
  console.error = () => {}
  const reply = await call('DELETE', '/me/sessions', cookie).catch(() => ({ status: 500 }))
  console.error = log
  assert.equal(reply.status, 500)
  assert.equal((await get('/mine', cookie)).status, 200)

  await db.exec('delete from platform_auth.users')
  assert.equal((await rows('select count(*)::int as n from platform_auth.security_events where user_id is not null'))[0].n, 0, 'a deleted person’s id is emptied')
})
