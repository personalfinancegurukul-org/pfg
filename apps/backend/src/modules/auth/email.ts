import type { Email } from '@platform/auth'
import { sendMail } from '../../mailer.ts'
import { settings } from '../../settings.ts'
import { emailPage } from './email-design.ts'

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

/** Sends one of the emails above, with the design. */
export const sendEmail = (email: Email) => {
  const [subject, text] = words(email)
  return sendMail({ to: email.to, subject, text, html: emailPage(email, settings.origin) })
}
