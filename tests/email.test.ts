import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { test } from 'node:test'
import { emailPage } from '../apps/backend/src/modules/auth/email-design.ts'
import { words } from '../apps/backend/src/modules/auth/email.ts'

const origin = 'https://example.com'
const code = '482913'
const emails = [
  { kind: 'verify-email', to: 'riya@example.com', code },
  { kind: 'reset-password', to: 'riya@example.com', code },
  { kind: 'already-joined', to: 'riya@example.com' },
] as const

test('every picture in an email is on the website', () => {
  for (const email of emails) {
    const pictures = [...emailPage(email, origin).matchAll(/src="([^"]+)"/g)].map(([, src]) => src)
    assert.ok(pictures.length > 1)
    for (const src of pictures) {
      assert.ok(src.startsWith(`${origin}/email/`), src)
      assert.ok(existsSync(src.replace(origin, 'apps/website/public')), src)
    }
  }
})

test('the code copies without spaces, is first in the subject, and is in the plain words too', () => {
  for (const email of emails.slice(0, 2)) {
    const page = emailPage(email, origin)
    assert.ok(page.replace(/<[^>]+>/g, '').includes(code))
    assert.ok(page.includes(`href="${origin}/learn/copy#${code}"`))
    const [subject, text] = words(email)
    assert.ok(subject.startsWith(code) && text.includes(code))
  }
})

test('the email about an existing account has no code, and opens the login page', () => {
  const page = emailPage(emails[2], origin)
  assert.ok(page.includes(`href="${origin}/learn/log-in"`) && !page.includes('/learn/copy'))
})
