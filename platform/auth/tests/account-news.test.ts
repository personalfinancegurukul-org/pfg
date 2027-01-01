import assert from 'node:assert/strict'
import { test } from 'node:test'
import { asha, origin, start } from './app.ts'

test('the product hears about a sign-up, login and logout that worked, and can’t break them', async (t) => {
  t.mock.method(console, 'error', () => {})
  const { auth, send, join, cookieOf, code, rows } = await start(t)
  const heard: string[] = [], who = new Set<string>()
  auth.onAccount(() => { throw new Error('broken') })
  auth.onAccount(({ what, userId }) => { heard.push(what); who.add(userId) })

  const cookie = await join()
  await send('/auth/login', { ...asha, password: 'wrong password' })
  await send('/auth/logout', {}, { cookie })
  await send('/auth/logout', {}, { cookie }) // nobody is logged in any more
  const again = cookieOf(await send('/auth/login', asha))
  await auth.routes.request('/me/sessions', { method: 'DELETE', headers: { origin, cookie: again } })
  assert.deepEqual(heard, ['signed-up', 'logged-out', 'logged-in', 'logged-out'])
  assert.deepEqual([...who], (await rows('select user_id from platform_auth.users')).map((u) => u.user_id))

  // Someone who never typed the first code, but resets the password, has finished signing up too.
  const ravi = { ...asha, email: 'ravi@example.com' }
  await send('/auth/sign-up', ravi)
  await send('/auth/forgot-password', ravi)
  const reset = await code()
  assert.equal((await send('/auth/reset-password', { ...ravi, code: reset, password: 'a new long one' })).status, 200)
  assert.equal(heard.at(-1), 'signed-up')
})
