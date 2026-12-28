import assert from 'node:assert/strict'
import { test } from 'node:test'
import { asha, start } from './app.ts'

test('additional info starts empty, holds only a small JSON object, and is not sent to the browser', async (t) => {
  const { join, db, rows, get } = await start(t)
  const cookie = await join(asha)
  const set = (value: string) => db.query('update auth.users set additional_info = $1::jsonb', [value])
  assert.deepEqual(await rows('select additional_info from auth.users'), [{ additional_info: {} }])

  await set('{"source":"first import"}')
  assert.deepEqual(await rows(`select additional_info->>'source' as source from auth.users`), [{ source: 'first import' }])
  for (const wrong of ['[]', '"text"', 'null', JSON.stringify({ long: 'x'.repeat(10_000) })]) await assert.rejects(set(wrong), wrong.slice(0, 20))

  const me = await get('/auth/me', cookie)
  assert.equal(me.status, 200)
  assert.doesNotMatch(await me.text(), /first import/)
})
