import assert from 'node:assert/strict'
import { test } from 'node:test'
import { learning } from '../apps/backend/src/modules/learning/index.ts'
import { server } from '../apps/backend/src/server.ts'

test('the backend answers', async () => {
  const reply = await server.request('/api/v1/status')
  assert.deepEqual([reply.status, await reply.json()], [200, { ok: true }])
})

test('a module needs login, and another website can’t send changes', async () => {
  assert.equal((await server.request('/api/v1/progress')).status, 401)
  assert.equal((await server.request('/api/v1/auth/sign-up', { method: 'POST', headers: { origin: 'https://evil.test' } })).status, 403)
})

test('the course overview has every level, needs login and holds no quiz answers', async () => {
  assert.equal((await server.request('/api/v1/learn')).status, 401)
  const course = await (await learning.request('/')).json()
  assert.deepEqual(course.levels.map((l: any) => l.modules.length), [8, 8, 8, 8, 8, 8])
  const open = course.levels.flatMap((l: any) => l.modules).filter((m: any) => m.open)
  assert.ok(open.length > 0 && course.next.lessonId === open[0].lessons[0].id)
  assert.deepEqual(Object.keys(open[0].lessons[0]).sort(), ['id', 'minutes', 'title'])
})

test('a lesson hides its answers until the person has answered', async () => {
  const send = (path: string, body: unknown) => learning.request(path, { method: 'POST', body: JSON.stringify(body) })
  const page = await (await learning.request('/lessons/financial-health')).json()
  assert.deepEqual(page.questions.map((q: any) => Object.keys(q).sort().join()), ['choices,hint,id,items,question,type', ...Array(3).fill('id,options,question,type')])
  assert.ok(!JSON.stringify(page).includes('"why"') && page.questions[0].items.every((i: unknown) => typeof i === 'string'))

  assert.deepEqual((await (await send('/lessons/financial-health/questions/q1', { answers: [0] })).json()).right, [1])
  assert.deepEqual((await (await send('/lessons/financial-health/questions/sort-1', { answers: [0, 0, 0, 0] })).json()).right, [0, 1, 0, 1])
  for (const answers of [[], [2], [-1], ['1'], [0, 1], null]) assert.equal((await send('/lessons/financial-health/questions/q1', { answers })).status, 400)
  assert.equal((await send('/lessons/financial-health/questions/none', { answers: [0] })).status, 404)
})

test('a lesson of a closed module can’t be opened or answered', async () => {
  const { levels } = await (await learning.request('/')).json()
  const closed = levels[0].modules[1].lessons[0].id
  assert.equal((await learning.request(`/lessons/${closed}`)).status, 404)
  assert.equal((await learning.request(`/lessons/${closed}/questions/q1`, { method: 'POST', body: '{"answers":[0]}' })).status, 404)
})
