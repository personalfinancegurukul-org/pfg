import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { type TestContext, test } from 'node:test'
import { PGlite } from '@electric-sql/pglite'
import type { Mail } from '../apps/backend/src/mailer.ts'
import { messageRoutes } from '../apps/backend/src/modules/contact/messages.ts'
import { server } from '../apps/backend/src/server.ts'

const good = { about: 'question', name: 'Asha', email: 'asha@example.com', message: 'What is a repo rate?', website: '' }

async function start(t: TestContext, broken = false) {
  const db = new PGlite()
  t.after(() => db.close())
  await db.exec(readFileSync('apps/backend/src/modules/contact/tables/001_contact.sql', 'utf8'))
  const mails: Mail[] = []
  const app = messageRoutes(db, async (m) => { if (broken) throw new Error('asha@example.com refused'); mails.push(m) })
  const send = async (change = {}) => (await app.request('/messages', { method: 'POST', body: JSON.stringify({ ...good, ...change }) })).status
  return { db, mails, send }
}

test('a message reaches our mailbox, Reply goes to the person, and only the time is saved', async (t) => {
  const { db, mails, send } = await start(t)
  assert.equal(await send(), 204)
  assert.equal(mails.length, 1)
  assert.deepEqual([mails[0].to, mails[0].replyTo, mails[0].subject], ['contact@personalfinancegurukul.com', 'asha@example.com', 'A question from the website'])
  assert.match(mails[0].text, /What is a repo rate\?[^]*From: Asha, asha@example.com/)
  assert.deepEqual(Object.keys((await db.query<any>('select * from pfg_contact.sent')).rows[0]), ['sent_at'])
})

test('a phone number is optional, and reaches only our mailbox', async (t) => {
  const { db, mails, send } = await start(t)
  for (const [typed, sent] of [['98765 43210', '+919876543210'], ['+91 98765-43210', '+919876543210'], ['09876543210', '+919876543210'], ['9198765432', '+919198765432'], ['+44 7911 123456', '+447911123456']]) {
    assert.equal(await send({ phone: typed }), 204, typed)
    assert.ok(mails.at(-1)?.text.includes(`\nPhone: ${sent}\n`), typed)
  }
  assert.equal(await send({ phone: '' }), 204)
  assert.doesNotMatch(mails.at(-1)!.text, /Phone/)
  for (const wrong of ['12345', '12345 67890', '+91 12345 67890', '98765 43210\nBcc: x', 'call me']) assert.equal(await send({ phone: wrong }), 400, wrong)
  assert.deepEqual(Object.keys((await db.query<any>('select * from pfg_contact.sent')).rows[0]), ['sent_at'])
})

test('wrong fields are refused, and a robot’s message goes nowhere', async (t) => {
  const { mails, send } = await start(t)
  for (const wrong of [{ email: 'asha' }, { email: 'a@b.com\nBcc: c@d.com' }, { email: 'a@b.com, c@d.com' }, { message: ' hi ' }, { message: 'x'.repeat(2001) }, { about: 'toString' }, { about: 1 }, { email: null }]) assert.equal(await send(wrong), 400, JSON.stringify(wrong).slice(0, 60))
  assert.equal(await send({ website: 'http://spam.test' }), 204)
  assert.equal(mails.length, 0)
})

test('ten messages an hour and thirty a day, from everyone together', async (t) => {
  const { db, mails, send } = await start(t)
  for (let i = 0; i < 10; i++) assert.equal(await send(), 204)
  assert.equal(await send(), 429)
  for (let day = 0; day < 2; day++) {
    await db.query("update pfg_contact.sent set sent_at = sent_at - interval '2 hours'")
    for (let i = 0; i < 10; i++) assert.equal(await send(), 204)
  }
  await db.query("update pfg_contact.sent set sent_at = sent_at - interval '2 hours'")
  assert.equal(await send(), 429)
  assert.equal(mails.length, 30)
})

test('it says so when the email can’t go, without the address in the log, and another website can’t use it', async (t) => {
  const { send } = await start(t, true)
  const log = t.mock.method(console, 'error', () => {})
  assert.equal(await send(), 502)
  assert.doesNotMatch(JSON.stringify(log.mock.calls.map((c) => c.arguments)), /asha/)
  assert.equal((await server.request('/api/v1/contact/messages', { method: 'POST', headers: { origin: 'https://evil.test' }, body: JSON.stringify(good) })).status, 403)
})
