import assert from 'node:assert/strict'
import { test } from 'node:test'
import { asha, start } from './app.ts'

test('an avatar is a safe address and its background a colour, and both can be empty', async (t) => {
  const { join, db, rows } = await start(t)
  await join(asha)
  const set = (column: 'avatar' | 'avatar_background', value: string | null) => db.query(`update platform_auth.users set ${column} = $1`, [value])
  assert.deepEqual(await rows('select avatar, avatar_background from platform_auth.users'), [{ avatar: null, avatar_background: null }])

  for (const good of ['/avatars/3.svg', 'https://pictures.example.com/a/b.png?size=200', null]) await set('avatar', good)
  for (const bad of ['', 'javascript:alert(1)', 'data:image/png;base64,AAAA', 'http://example.com/a.png', '//example.com/a.png', '/a b.png', '/a".png', `/${'a'.repeat(500)}`])
    await assert.rejects(set('avatar', bad), bad.slice(0, 30))

  for (const good of ['#0b7f79', null]) await set('avatar_background', good)
  for (const bad of ['', 'red', '#fff', '#0B7F79', '#0b7f79;color:red']) await assert.rejects(set('avatar_background', bad), bad)
})
