import { readFileSync, readdirSync } from 'node:fs'
import type { TestContext } from 'node:test'
import { PGlite } from '@electric-sql/pglite'
import { Hono } from 'hono'
import { createAuth, type AuthEnv, type Email } from '../src/index.ts'

export const origin = 'https://app.test'
export const asha = { name: 'Asha', email: 'asha@example.com', password: 'mango tree 42', language: 'en' }

/** A new empty database and a small product using auth, with a fake email sender. */
export async function start(t: TestContext) {
  const db = new PGlite()
  t.after(() => db.close())
  const tables = new URL('../tables/', import.meta.url)
  for (const file of readdirSync(tables).sort()) await db.exec(readFileSync(new URL(file, tables), 'utf8'))
  const emails: Email[] = []
  const auth = createAuth({
    product: 'shop',
    origin,
    secret: 'only-for-tests-only-for-tests-only-for-tests',
    database: db as never,
    sendEmail: async (email) => void emails.push(email),
    clientIp: (c) => c.req.header('test-ip') ?? '203.0.113.7',
    placeOf: (c) => ({ country: 'India', region: 'Karnataka', city: c.req.header('test-city') ?? null }),
    permissionModules: ['REPORT', 'USER'],
  })
  const app = new Hono<AuthEnv>()
    .use(auth.sameSite)
    .route('/auth', auth.routes)
    .use(auth.requireUser)
    .get('/mine', (c) => c.json(c.get('user').name))
    .post('/report', auth.requirePermission('REPORT_EDIT'), (c) => c.json('edited'))

  const send = (path: string, body: object = {}, headers: Record<string, string> = {}) =>
    app.request(path, { method: 'POST', body: JSON.stringify(body), headers: { origin, 'content-type': 'application/json', ...headers } })
  const get = (path: string, cookie = '') => app.request(path, { headers: { cookie } })
  const code = async () => {
    await new Promise((done) => setImmediate(done))
    const last = emails.at(-1)
    return last && 'code' in last ? last.code : ''
  }
  const cookieOf = (reply: Response) => (reply.headers.get('set-cookie') ?? '').split(';')[0]
  /** Signs Asha up, checks her email and returns her cookie. */
  const join = async (person = asha) => {
    await send('/auth/sign-up', person)
    return cookieOf(await send('/auth/verify-email', { ...person, code: await code() }))
  }
  const rows = async (sql: string) => (await db.query<any>(sql)).rows
  return { auth, db, emails, request: app.request, send, get, code, cookieOf, join, rows }
}
