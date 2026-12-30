import assert from 'node:assert/strict'
import { test } from 'node:test'
import { asha, start } from './app.ts'

test('additional info starts empty, holds only a small JSON object, and is not sent to the browser', async (t) => {
  const { join, db, rows, get } = await start(t)
  const cookie = await join(asha)
  const set = (value: string) => db.query('update platform_auth.users set additional_info = $1::jsonb', [value])
  assert.deepEqual(await rows('select additional_info from platform_auth.users'), [{ additional_info: {} }])

  await set('{"source":"first import"}')
  assert.deepEqual(await rows(`select additional_info->>'source' as source from platform_auth.users`), [{ source: 'first import' }])
  for (const wrong of ['[]', '"text"', 'null', JSON.stringify({ long: 'x'.repeat(10_000) })]) await assert.rejects(set(wrong), wrong.slice(0, 20))

  const me = await get('/auth/me', cookie)
  assert.equal(me.status, 200)
  assert.doesNotMatch(await me.text(), /first import/)
})

test('devices and logins have the same room, and logging in again keeps what is there', async (t) => {
  const { join, db, rows, send, get } = await start(t)
  const cookie = await join(asha)
  for (const table of ['user_devices', 'sessions']) {
    const set = (value: string) => db.query(`update platform_auth.${table} set additional_info = $1::jsonb`, [value])
    assert.deepEqual(await rows(`select additional_info from platform_auth.${table}`), [{ additional_info: {} }])
    await set('{"screen":"small"}')
    for (const wrong of ['[]', '"text"', JSON.stringify({ long: 'x'.repeat(10_000) })]) await assert.rejects(set(wrong), `${table} ${wrong.slice(0, 10)}`)
  }
  const [{ device_id }] = await rows('select device_id from platform_auth.user_devices')
  assert.equal((await send('/auth/login', asha, { cookie: `__Host-device=${device_id}` })).status, 200)
  assert.deepEqual(await rows('select additional_info from platform_auth.user_devices'), [{ additional_info: { screen: 'small' } }])

  const list = await get('/auth/me/devices', cookie)
  assert.equal(list.status, 200)
  assert.doesNotMatch(await list.text(), /screen/, 'not sent to the browser')
})
