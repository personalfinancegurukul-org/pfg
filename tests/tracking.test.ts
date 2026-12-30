import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { test } from 'node:test'
import { PGlite } from '@electric-sql/pglite'
import { visitRoutes } from '../apps/backend/src/modules/tracking/visits.ts'

const phone = 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36'

test('a visit saves the time, page, place and device, and nothing about who it was', async (t) => {
  const db = new PGlite()
  process.env.VERCEL = '1' // the place comes only from Vercel
  t.after(() => { delete process.env.VERCEL; return db.close() })
  const tables = 'apps/backend/src/modules/tracking/tables'
  for (const file of readdirSync(tables).sort()) await db.exec(readFileSync(`${tables}/${file}`, 'utf8'))
  const app = visitRoutes(db)
  const send = async (body: unknown, headers: Record<string, string> = {}) =>
    (await app.request('/visits', { method: 'POST', body: JSON.stringify(body), headers: { 'user-agent': phone, 'x-forwarded-for': '203.0.113.7', ...headers } })).status
  const rows = async () => (await db.query<any>('select * from pfg_tracking.visits')).rows

  assert.equal(await send({ page: '/road', from: 'www.YouTube.com', source: 'YouTube', medium: 'video', campaign: 'Diwali Video!', name: 'Asha' }, { 'x-vercel-ip-country': 'IN', 'x-vercel-ip-country-region': 'MH' }), 204)
  const [{ visit_id, started_at, last_seen_at, ...saved }] = await rows()
  assert.ok(visit_id && Date.now() - started_at < 60_000 && last_seen_at)
  assert.deepEqual(saved, {
    visitor_id: null, user_id: null, device_type: 'phone', os: 'Android', browser: 'Chrome', country: 'India', region: 'Maharashtra',
    came_from: 'youtube.com', campaign: 'diwali-video', page: '/road', source: 'youtube', medium: 'video',
  })

  assert.equal(await send({ page: '/' }), 204) // everything else may be missing
  for (const agent of ['Googlebot/2.1', 'WhatsApp/2.24', 'Mozilla/5.0 HeadlessChrome/140.0']) assert.equal(await send({ page: '/' }, { 'user-agent': agent }), 204)
  for (const page of [undefined, 5, 'road', '/road?salary=50000', '/a#b', '/' + 'a'.repeat(300)]) assert.equal(await send({ page }), 400)
  assert.equal(await send({ page: '/', from: 'x'.repeat(5000) }), 413)
  assert.equal(await send({ page: '/', from: 'https://a.b/c?q=1', campaign: '***', source: 7 }, { 'x-vercel-ip-country': '%E0%A4%A' }), 204)
  const all = await rows()
  assert.equal(all.length, 3) // robots aren't counted
  assert.deepEqual([all[2].came_from, all[2].campaign, all[2].source, all[2].country], [null, null, null, null])
})
