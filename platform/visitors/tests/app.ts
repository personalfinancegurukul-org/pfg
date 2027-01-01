import { randomUUID } from 'node:crypto'
import { readFileSync, readdirSync } from 'node:fs'
import type { TestContext } from 'node:test'
import { PGlite } from '@electric-sql/pglite'
import { Hono } from 'hono'
import { createVisitors, type Settings } from '../src/index.ts'

export const origin = 'https://app.test'
export const ip = '203.0.113.7'
const agent = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 Safari/537.36'

/** A new empty database and a small product using visitors. The person logged in is whoever the test-user header names. */
export async function start(t: TestContext, more: Partial<Settings> = {}) {
  const db = new PGlite()
  t.after(() => db.close())
  const tables = new URL('../tables/', import.meta.url)
  for (const file of readdirSync(tables).sort()) await db.exec(readFileSync(new URL(file, tables), 'utf8'))
  const later: Promise<unknown>[] = []
  const settings: Settings = {
    product: 'shop', origin, secret: 'only-for-tests-only-for-tests-only-for-tests', database: db as never, saveIp: 'encrypted',
    events: { page_view: { from: 'frontend', oncePerPage: true }, page_leave: { from: 'frontend', properties: ['active_seconds'], oncePerPage: true }, video_progress: { from: 'frontend', properties: ['lesson_id', 'percent'] }, signup_completed: { from: 'backend', properties: ['method'] } },
    clientIp: () => ip,
    placeOf: () => ({ country: 'India', region: 'Maharashtra', city: 'Mumbai' }),
    userIdOf: (c) => c.req.header('test-user'),
    finishLater: (work) => void later.push(work),
    ...more,
  }
  const visitors = createVisitors(settings)
  const app = new Hono().route('/visitors', visitors.routes)
    .post('/log-in', async (c) => c.json(await visitors.record({ name: 'signup_completed', userId: 'asha' }, c)))
    .post('/sign-up', async (c) => c.json(await visitors.record({ name: 'signup_completed', once: 'user-1', properties: { method: 'email', password: 'secret' } }, c)))
  const send = (path: string, body: unknown, headers: Record<string, string> = {}) =>
    app.request(path, { method: 'POST', body: JSON.stringify(body), headers: { origin, 'content-type': 'application/json', 'user-agent': agent, ...headers } })
  const cookieOf = (reply: Response) => (reply.headers.get('set-cookie') ?? '').split(';')[0]
  /** Says yes and returns the cookie. */
  const agree = async () => cookieOf(await send('/visitors/consent', { agreed: true, policy_version: '2027-01' }))
  const collect = (cookie: string, body: object = {}, headers: Record<string, string> = {}) =>
    send('/visitors/pulse', pack({ config_version: 0, events: [event()], ...body }), { cookie, ...headers })
  const rows = async (sql: string) => (await db.query<any>(sql)).rows
  const count = async (table: string) => (await rows(`select count(*)::int as n from platform_visitors.${table}`))[0].n as number
  return { db, visitors, settings, request: app.request, send, agree, collect, rows, count, later }
}

/** What the browser sends: JSON in base64. */
export const pack = (body: unknown) => ({ data: Buffer.from(JSON.stringify(body)).toString('base64') })
export const event = (more: object = {}) => ({ event_id: randomUUID(), page_id: randomUUID(), name: 'page_view', occurred_at: new Date().toISOString(), path: '/courses', ...more })
