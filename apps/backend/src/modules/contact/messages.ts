import type { ContactMessage } from '@pfg/contracts'
import { Hono } from 'hono'
import { bodyLimit } from 'hono/body-limit'
import type { Mail } from '../../mailer.ts'

type Query = { query(sql: string, values?: unknown[]): Promise<{ rows: any[] }> }

const TO = 'contact@personalfinancegurukul.com' // the website shows the same one: EMAIL in apps/website/lib/share.ts
const SUBJECT: Record<ContactMessage['about'], string> = { question: 'A question from the website', mistake: 'A mistake someone found', topic: 'A topic someone wants' }
/** +919876543210 from the ways people type it, or another country's number with its +. Empty stays empty, and a wrong one is null. */
function phoneOf(typed: unknown) {
  const number = typeof typed === 'string' ? typed.replace(/[\s().-]/g, '') : ''
  const indian = number.match(/^(?:\+?91|0)?([6-9]\d{9})$/)
  return indian ? `+91${indian[1]}` : !number || /^\+(?!91)[1-9]\d{7,14}$/.test(number) ? number : null
}
const AN_HOUR = 10, A_DAY = 30 // from everyone together

/** Sends one message to our mailbox. The words, the name, the address and the phone number are never saved or logged. */
export const messageRoutes = (db: Query, send: (mail: Mail) => Promise<unknown>) =>
  new Hono().post('/messages', bodyLimit({ maxSize: 12_000 }), async (c) => {
    const sent = (await c.req.json().catch(() => null)) as Partial<Record<keyof ContactMessage, unknown>> | null
    const email = typeof sent?.email === 'string' ? sent.email.trim() : ''
    const message = typeof sent?.message === 'string' ? sent.message.trim() : ''
    const name = typeof sent?.name === 'string' ? sent.name.replace(/\p{Cc}/gu, ' ').trim().slice(0, 80) : '' // they may leave it empty
    const phone = phoneOf(sent?.phone)
    const subject = typeof sent?.about === 'string' && Object.hasOwn(SUBJECT, sent.about) ? SUBJECT[sent.about as ContactMessage['about']] : undefined
    if (sent?.website) return c.body(null, 204) // a robot. It isn't told that nothing was sent
    if (!subject || phone === null || email.length > 254 || !/^[^\s@<>(),;:"\\]+@[^\s@<>(),;:"\\]+\.[^\s@<>(),;:"\\]{2,}$/.test(email) || message.length < 5 || message.length > 2000) return c.json({ error: 'wrong-field' }, 400)

    const { rows } = await db.query(
      `insert into pfg_contact.sent (sent_at)
       select now() where (select count(*) from pfg_contact.sent where sent_at > now() - interval '1 hour') < $1
                      and (select count(*) from pfg_contact.sent where sent_at > now() - interval '1 day') < $2
       returning sent_at`,
      [AN_HOUR, A_DAY],
    )
    if (!rows.length) return c.json({ error: 'too-many-tries' }, 429)
    try {
      await send({ to: TO, replyTo: email, subject, text: `${message}\n\n---\nFrom: ${name ? `${name}, ` : ''}${email}${phone && `\nPhone: ${phone}`}\nPress Reply to answer them.` })
    } catch {
      console.error('A contact message was not sent') // the mail service's own words can hold the person's address
      return c.json({ error: 'not-sent' }, 502)
    }
    return c.body(null, 204)
  })
