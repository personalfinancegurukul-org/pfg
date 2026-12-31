// Sends every email. SMTP, which every mail service has: to change the service, change the settings, not the code.
import { appendFile } from 'node:fs/promises'
import { createTransport } from 'nodemailer'
import { live, settings } from './settings.ts'

const file = new URL('../emails.log', import.meta.url)

export type Mail = { to: string; subject: string; text: string; html?: string; replyTo?: string }

// A live backend without these settings stops at the start, not when somebody waits for a code.
const from = live ? settings.email.from : ''
const mailer = live
  ? createTransport({
      host: settings.email.host, port: 465, secure: true, auth: { user: settings.email.user, pass: settings.email.key },
      connectionTimeout: 10_000, greetingTimeout: 10_000, socketTimeout: 15_000,
    })
  : undefined

/** On a real address the email is sent. On your own computer, its plain words are written to apps/backend/emails.log instead. */
export async function sendMail(mail: Mail) {
  if (mailer) {
    await mailer.sendMail({ from, ...mail })
    return
  }
  await appendFile(file, `${new Date().toLocaleString('en-IN')}\nTo: ${mail.to}\n${mail.replyTo ? `Reply to: ${mail.replyTo}\n` : ''}Subject: ${mail.subject}\n\n${mail.text}\n\n---\n`)
}
