import assert from 'node:assert/strict'
import { test } from 'node:test'
import { asha, start } from './app.ts'

test('a mobile number is optional, has its country code, and belongs to one person once verified', async (t) => {
  const { join, db, rows } = await start(t)
  await join(asha)
  await join({ ...asha, name: 'Ravi', email: 'ravi@example.com' })
  const set = (name: string, change: string) => db.exec(`update platform_auth.users set ${change} where name = '${name}'`)
  assert.deepEqual(await rows('select mobile from platform_auth.users'), [{ mobile: null }, { mobile: null }])

  for (const wrong of ['9876543210', '+0123456789', '+91 98765 43210', '']) await assert.rejects(set('Asha', `mobile = '${wrong}'`), wrong)
  await assert.rejects(set('Asha', 'mobile_verified_at = now()'), 'no number to verify')

  await set('Ravi', `mobile = '+919876543210'`)
  await set('Asha', `mobile = '+919876543210', mobile_verified_at = now()`)
  await assert.rejects(set('Ravi', 'mobile_verified_at = now()'), 'Asha already proved it is hers')
})
