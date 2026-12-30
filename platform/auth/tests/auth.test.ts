import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createAuth } from '../src/index.ts'
import { asha, origin, start } from './app.ts'

const other = (code: string) => (code === '111111' ? '222222' : '111111')

test('sign up, check the email, log out and log in again', async (t) => {
  const { send, get, code, cookieOf, rows } = await start(t)
  assert.equal((await send('/auth/sign-up', asha)).status, 200)
  assert.deepEqual([(await send('/auth/login', asha)).status, (await get('/auth/me')).status], [403, 401])

  const reply = await send('/auth/verify-email', { ...asha, code: await code() })
  assert.match(reply.headers.get('set-cookie')!, /^__Host-session=.*Path=\/.*HttpOnly.*Secure.*SameSite=Lax/)
  const cookie = cookieOf(reply)
  const me: any = await (await get('/auth/me', cookie)).json()
  assert.deepEqual(Object.keys(me).sort(), ['email', 'id', 'language', 'name'])
  assert.match(me.id, /^[0-9a-f-]{36}$/)

  await send('/auth/logout', {}, { cookie })
  assert.equal((await get('/mine', cookie)).status, 401, 'the old cookie is useless')
  const again = cookieOf(await send('/auth/login', { ...asha, email: ' ASHA@Example.com ' }))
  assert.equal((await get('/mine', again)).status, 200)
  assert.notEqual(again, cookie)

  const saved = JSON.stringify([await rows('select * from platform_auth.users'), await rows('select * from platform_auth.sessions'), await rows('select * from platform_auth.security_events')])
  assert.ok(!saved.includes(asha.password) && !saved.includes(again.split('=')[1]), 'no password or token is saved')
  assert.match((await rows('select password_hash from platform_auth.users'))[0].password_hash, /^\$argon2id\$/)
})

test('two sign-ups at once with one email make one person', async (t) => {
  const { send, rows } = await start(t)
  const replies = await Promise.all([send('/auth/sign-up', asha), send('/auth/sign-up', { ...asha, email: 'ASHA@example.com' })])
  assert.deepEqual(replies.map((r) => r.status), [200, 200])
  assert.equal((await rows('select * from platform_auth.users')).length, 1)
})

test('nobody can find out who has an account', async (t) => {
  const { send, join, emails, code } = await start(t)
  await join()
  const answers = async (path: string, body: object) => {
    const reply = await send(path, body)
    return [reply.status, await reply.text()]
  }
  const stranger = { ...asha, email: 'nobody@example.com' }
  assert.deepEqual(await answers('/auth/sign-up', asha), await answers('/auth/sign-up', stranger))
  assert.deepEqual(await answers('/auth/forgot-password', asha), await answers('/auth/forgot-password', { email: 'no-one@example.com' }))
  assert.deepEqual(await answers('/auth/login', { ...asha, password: 'wrong password' }), await answers('/auth/login', { ...asha, email: 'no-one@example.com' }))
  await code()
  assert.ok(emails.some((e) => e.kind === 'already-joined' && e.to === asha.email))
  assert.ok(!emails.some((e) => e.to === 'no-one@example.com'))
})

test('a stranger who signs up with your email first never gets into your account', async (t) => {
  const { send, code, rows } = await start(t)
  await send('/auth/sign-up', { ...asha, password: 'the stranger’s' })
  assert.equal((await send('/auth/verify-email', { ...asha, code: await code() })).status, 400, 'your password doesn’t match theirs')
  await send('/auth/sign-up', asha)
  assert.equal((await send('/auth/verify-email', { ...asha, code: await code() })).status, 200)
  assert.equal((await send('/auth/login', { ...asha, password: 'the stranger’s' })).status, 401)
  assert.equal((await rows('select * from platform_auth.users')).length, 1)
})

test('the third wrong password locks for 15 minutes, even when guesses come at once', async (t) => {
  const { send, join, db, rows } = await start(t)
  await join()
  await Promise.all(Array.from({ length: 6 }, () => send('/auth/login', { ...asha, password: 'wrong password' })))
  const reasons = (await rows(`select reason, count(*)::int as n from platform_auth.security_events where action = 'login-refused' group by reason order by reason`)).map((r) => [r.reason, r.n])
  assert.deepEqual(reasons, [['locked', 3], ['wrong-password', 3]])
  assert.equal((await send('/auth/login', asha)).status, 401, 'the right password has to wait too')
  await db.exec(`update platform_auth.users set locked_until = now() - interval '1 second'`)
  assert.equal((await send('/auth/login', { ...asha, password: 'wrong password' })).status, 401)
  assert.equal((await send('/auth/login', asha)).status, 200, 'counting starts again after the lock')
  assert.deepEqual(await rows('select failed_logins, locked_until from platform_auth.users'), [{ failed_logins: 0, locked_until: null }])
})

test('wrong, old and used codes are refused', async (t) => {
  const { send, code, db } = await start(t)
  await send('/auth/sign-up', asha)
  const first = await code()
  for (let i = 0; i < 3; i++) assert.equal((await send('/auth/verify-email', { ...asha, code: other(first) })).status, 400)
  assert.equal((await send('/auth/verify-email', { ...asha, code: first })).status, 400, 'dead after three wrong tries')

  await send('/auth/sign-up', asha)
  await db.exec(`update platform_auth.one_time_codes set expires_at = now()`)
  assert.equal((await send('/auth/verify-email', { ...asha, code: await code() })).status, 400, 'too old')

  await send('/auth/sign-up', asha)
  const good = await code()
  assert.equal((await send('/auth/verify-email', { ...asha, code: good })).status, 200)
  assert.equal((await send('/auth/verify-email', { ...asha, code: good })).status, 400, 'works once')
})

test('a reset changes the password, unlocks the account and ends every session', async (t) => {
  const { send, get, join, code } = await start(t)
  const cookie = await join()
  for (let i = 0; i < 3; i++) await send('/auth/login', { ...asha, password: 'wrong password' })
  await send('/auth/forgot-password', asha)
  const reset = { ...asha, password: 'new mango 43', code: await code() }
  assert.equal((await send('/auth/reset-password', reset)).status, 200)
  assert.equal((await send('/auth/reset-password', reset)).status, 400, 'the code works once')
  assert.equal((await get('/mine', cookie)).status, 401)
  assert.deepEqual([(await send('/auth/login', reset)).status, (await send('/auth/login', asha)).status], [200, 401])
})

test('sessions end when they expire, when a person is switched off, and after 12 hours for staff', async (t) => {
  const { auth, get, send, join, db } = await start(t)
  const cookie = await join()
  const status = async () => (await get('/mine', cookie)).status
  await db.exec('update platform_auth.users set is_active = false')
  assert.deepEqual([await status(), (await send('/auth/login', asha)).status], [401, 401])
  await db.exec(`update platform_auth.users set is_active = true; update platform_auth.sessions set created_at = now() - interval '13 hours'`)
  assert.equal(await status(), 200)
  await auth.makeSuperAdmin(asha.email)
  assert.equal(await status(), 401)
  await db.exec('update platform_auth.users set role_id = null; update platform_auth.sessions set expires_at = now()')
  assert.equal(await status(), 401)
  await db.exec(`update platform_auth.sessions set expires_at = now() + interval '1 day'`)
  const me: any = await (await get('/auth/me', cookie)).json()
  await auth.endAllSessions(me.id)
  assert.equal(await status(), 401)
})

test('ten logins on one phone are one device, and a shared phone keeps people apart', async (t) => {
  const { send, join, rows } = await start(t)
  const phone = { 'user-agent': 'Mozilla/5.0 (Linux; Android 10; K) Chrome/140.0.0.0 Mobile Safari/537.36', 'x-app-installed': 'yes', 'x-app-version': '1.4.0' }
  await join()
  const first = await send('/auth/login', asha, phone)
  const cookie = /__Host-device=[^;]+/.exec(first.headers.get('set-cookie')!)![0]
  for (let i = 0; i < 3; i++) await send('/auth/login', asha, { ...phone, cookie })
  const devices = await rows('select os, device_type, installed, app_version, count(session_id)::int as logins from platform_auth.user_devices join platform_auth.sessions using (user_id, device_id) group by 1, 2, 3, 4 order by logins')
  assert.deepEqual(devices.at(-1), { os: 'Android', device_type: 'phone', installed: true, app_version: '1.4.0', logins: 4 })
  assert.equal(devices.length, 2, 'the sign-up without the cookie, and the phone')

  const ravi = { ...asha, name: 'Ravi', email: 'ravi@example.com' }
  await join(ravi)
  assert.equal((await send('/auth/login', ravi, { ...phone, cookie })).status, 200)
  assert.equal((await rows(`select * from platform_auth.user_devices where device_id = '${cookie.split('=')[1]}'`)).length, 2)
  assert.equal((await send('/auth/login', ravi, { cookie: '__Host-device=not-an-id' })).status, 200, 'a strange cookie is replaced')
})

test('a session lasts 30 days from its last use', async (t) => {
  const { get, join, db, rows } = await start(t)
  const session = await join()
  await db.exec(`update platform_auth.sessions set last_seen_at = now() - interval '20 days', expires_at = now() + interval '10 days'`)
  const reply = await get('/mine', session)
  assert.match(reply.headers.get('set-cookie')!, /__Host-session=/, 'the cookie lasts longer too')
  assert.equal((await rows(`select expires_at > now() + interval '29 days' as longer from platform_auth.sessions`))[0].longer, true)
})

test('a JWT saves asking the database for 10 minutes, then the session is checked again', async (t) => {
  const { get, join, db } = await start(t)
  const session = await join()
  let asked = 0
  const query = db.query.bind(db)
  db.query = ((...args: Parameters<typeof query>) => (asked++, query(...args))) as typeof db.query
  const first = await get('/mine', session)
  const jwt = (first.headers.get('set-cookie') ?? '').split(';')[0]
  assert.match(first.headers.get('set-cookie')!, /^__Host-jwt=.*HttpOnly.*Secure.*SameSite=Lax/)
  const both = `${session}; ${jwt}`

  asked = 0
  for (let i = 0; i < 5; i++) assert.equal((await get('/mine', both)).status, 200)
  assert.equal(asked, 0, 'the database is not asked')

  assert.equal((await get('/mine', jwt)).status, 401, 'useless without its session')
  assert.equal((await get('/mine', `__Host-session=someone-else; ${jwt}`)).status, 401, 'useless with another session')

  // A JWT can't be cancelled, so this is the price: up to 10 minutes.
  await db.exec('update platform_auth.sessions set ended_at = now()')
  assert.equal((await get('/mine', both)).status, 200)
  t.mock.timers.enable({ apis: ['Date'], now: Date.now() + 10 * 60_000 })
  assert.equal((await get('/mine', both)).status, 401)
})

test('a changed or home-made JWT is refused', async (t) => {
  const { get, join, db } = await start(t)
  const session = await join()
  const real = (await get('/mine', session)).headers.get('set-cookie')!.split(';')[0].split('=')[1]
  await db.exec('update platform_auth.sessions set ended_at = now()') // so only the JWT could let someone in
  const [head, body, signature] = real.split('.')
  const part = (value: object) => Buffer.from(JSON.stringify(value)).toString('base64url')
  const said = JSON.parse(Buffer.from(body, 'base64url').toString())
  const fakes = [
    [head, part({ ...said, user: { ...said.user, id: 'someone else' } }), signature],
    [part({ alg: 'none', typ: 'JWT' }), body, ''],
    [head, part({ ...said, exp: said.exp + 9999 }), signature],
  ]
  assert.equal((await get('/mine', `${session}; __Host-jwt=${real}`)).status, 200)
  for (const fake of fakes) assert.equal((await get('/mine', `${session}; __Host-jwt=${fake.join('.')}`)).status, 401)
})

test('another website can’t change anything', async (t) => {
  const { send, get, join } = await start(t)
  const cookie = await join()
  for (const from of ['https://evil.test', 'null', '']) assert.equal((await send('/auth/logout', {}, { cookie, origin: from })).status, 403)
  assert.equal((await get('/mine', cookie)).status, 200)
})

test('one address can’t try for ever, and one inbox can’t be flooded', async (t) => {
  const { send, join, emails, code, rows } = await start(t)
  await join()
  for (let i = 0; i < 12; i++) await send('/auth/forgot-password', asha)
  await code()
  assert.equal(emails.length, 10)
  const already = (await rows(`select count(*)::int as n from platform_auth.security_events where action in ('login-refused', 'code-refused', 'email-sent')`))[0].n
  for (let i = already; i < 50; i++) await send('/auth/login', { email: `person${i}@example.com`, password: 'x' })
  assert.equal((await send('/auth/login', asha)).status, 429)
  assert.equal((await send('/auth/login', asha, { 'test-ip': '198.51.100.1' })).status, 200)
})

test('strange input is refused, not a crash', async (t) => {
  const { send } = await start(t)
  const tries = [{}, { ...asha, email: 'asha' }, { ...asha, password: 'short' }, { ...asha, name: 'a\u0000b' }, { ...asha, name: 5 }, { ...asha, language: 'fr' }]
  for (const body of tries) assert.equal((await send('/auth/sign-up', body)).status, 400)
  assert.equal((await send('/auth/login', { email: { a: 1 }, password: [] })).status, 401)
  assert.equal((await send('/auth/sign-up', { ...asha, name: 'a'.repeat(20_000) })).status, 413)
})

test('auth won’t start with a missing or unsafe setting', () => {
  const good = { product: 'shop', origin, secret: 'x'.repeat(32), database: {}, sendEmail: async () => {}, clientIp: () => undefined, permissionModules: [] }
  const start = (change: object) => () => createAuth({ ...good, ...change } as never)
  assert.doesNotThrow(start({}))
  assert.doesNotThrow(start({ origin: 'http://localhost:3000' }))
  for (const change of [{ secret: 'short' }, { origin: 'http://app.test' }, { origin: 'https://app.test/' }, { database: undefined }, { product: '' }]) assert.throws(start(change))
})

test('you can change your own name, and only yours', async (t) => {
  const { request, join, get, rows } = await start(t)
  const cookie = await join()
  await join({ ...asha, name: 'Ravi', email: 'ravi@example.com' })
  const rename = (name: unknown, headers: Record<string, string> = { cookie }) =>
    request('/auth/me', { method: 'PATCH', body: JSON.stringify({ name }), headers: { origin, 'content-type': 'application/json', ...headers } })

  const reply = await rename('  Asha Rao ')
  assert.equal(reply.status, 200)
  const jwt = reply.headers.getSetCookie().filter((c) => c.startsWith('__Host-jwt=')).at(-1)!.split(';')[0]
  for (const cookies of [cookie, `${cookie}; ${jwt}`]) assert.equal(((await (await get('/auth/me', cookies)).json()) as any).name, 'Asha Rao', 'the new name shows at once')
  assert.deepEqual((await rows('select name from platform_auth.users order by name')).map((r) => r.name), ['Asha Rao', 'Ravi'])

  for (const bad of ['', '   ', 'a'.repeat(81), 'a\nb', 5, undefined]) assert.equal((await rename(bad)).status, 400)
  assert.equal((await rename('Nobody', {})).status, 401, 'not logged in')
  assert.equal((await rename('Nobody', { cookie, origin: 'https://evil.test' })).status, 403, 'sent by another website')
})
