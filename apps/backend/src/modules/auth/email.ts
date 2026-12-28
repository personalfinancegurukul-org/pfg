import { appendFile } from 'node:fs/promises'
import type { Email } from '@platform/auth'
import { live, settings } from '../../settings.ts'

// Not chosen yet. Until then the backend refuses to start on a real address.
if (live) throw new Error('Choose an email service before going live: apps/backend/src/modules/auth/email.ts')

const file = new URL('../../../emails.log', import.meta.url)

const words = (email: Email) => {
  switch (email.kind) {
    case 'verify-email':
      return ['Your code for PersonalFinanceGurukul', `Your code is ${email.code}. It works for 10 minutes.\nIf you didn’t sign up, ignore this email.`]
    case 'reset-password':
      return ['Set a new password', `Your code is ${email.code}. It works for 10 minutes.\nIf you didn’t ask for this, ignore this email. Your password hasn’t changed.`]
    case 'already-joined':
      return ['You already have an account', `Someone tried to sign up with this email, but you already have an account.\nLog in here: ${settings.origin}/learn/log-in`]
  }
}

/** On your own computer, emails are written to apps/backend/emails.log instead of being sent. */
export async function sendEmail(email: Email) {
  const [subject, text] = words(email)
  await appendFile(file, `${new Date().toLocaleString('en-IN')}\nTo: ${email.to}\nSubject: ${subject}\n\n${text}\n\n---\n`)
}
