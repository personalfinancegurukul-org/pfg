import assert from 'node:assert/strict'
import { test } from 'node:test'
import { server } from '../apps/backend/src/server.ts'

test('the backend answers', async () => {
  const reply = await server.request('/api/v1/status')
  assert.deepEqual([reply.status, await reply.json()], [200, { ok: true }])
})

test('a module needs login, and another website can’t send changes', async () => {
  assert.equal((await server.request('/api/v1/progress')).status, 401)
  assert.equal((await server.request('/api/v1/auth/sign-up', { method: 'POST', headers: { origin: 'https://evil.test' } })).status, 403)
})
