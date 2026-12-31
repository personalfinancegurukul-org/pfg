import { appendFile } from 'node:fs/promises'
import type { Email } from '@platform/auth'
import { createTransport } from 'nodemailer'
import { live, settings } from '../../settings.ts'
import { emailPage } from './email-design.ts'

const file = new URL('../../../emails.log', import.meta.url)

/** The subject, and the plain words for mail apps that don't show the design. The code comes first, so a notification shows it. */
export const words = (email: Email) => {
  switch (email.kind) {
    case 'verify-email':
      return [`${email.code} is your PersonalFinanceGurukul verification code`, `Your code is ${email.code}. It works for 10 minutes.\nIf you didn’t sign up, ignore this email.`]
    case 'reset-password':
      return [`${email.code} is your password reset code`, `Your code is ${email.code}. It works for 10 minutes.\nIf you didn’t ask for this, ignore this email. Your password hasn’t changed.`]
    case 'already-joined':
      return ['You already have a PersonalFinanceGurukul account', `Someone tried to sign up with this email, but you already have an account.\nLog in here: ${settings.origin}/learn/log-in`]
  }
}

// SMTP, which every mail service has. To change the service, change the settings, not the code.
// A live backend without these settings stops at the start, not when somebody waits for a code.
const from = live ? settings.email.from : ''
const mailer = live
  ? createTransport({
      host: settings.email.host, port: 465, secure: true, auth: { user: settings.email.user, pass: settings.email.key },
      connectionTimeout: 10_000, greetingTimeout: 10_000, socketTimeout: 15_000,
    })
  : undefined

/** On a real address the email is sent. On your own computer, emails are written to apps/backend/emails.log instead of being sent. */
export async function sendEmail(email: Email) {
  const [subject, text] = words(email)
  if (mailer) {
    await mailer.sendMail({ from, to: email.to, subject, text, html: emailPage(email, settings.origin) })
    return
  }
  await appendFile(file, `${new Date().toLocaleString('en-IN')}\nTo: ${email.to}\nSubject: ${subject}\n\n${text}\n\n---\n`)
}
