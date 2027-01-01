import { Hono, type Context } from 'hono'
import type { Tell } from '../activity/account-news.ts'
import { tooManyFrom } from '../activity/security-log.ts'
import { visitorOf, type Visitor } from '../activity/visitor.ts'
import type { SessionGuards } from '../sessions/sessions.guard.ts'
import type { AuthEnv, Sessions } from '../sessions/sessions.service.ts'
import type { Settings } from '../settings.ts'
import { createPasswords } from './password.service.ts'

type Fields = { name: string; email: string; password: string; newPassword: string; code: string; language: 'en' | 'hi' }

const password = (typed: string) => {
  const same = typed.normalize('NFKC') // the same letters can be typed in two ways on different phones
  return same.length >= 8 && same.length <= 200 ? same : undefined
}

// Each returns the cleaned value, or undefined when it can't be used.
const read: Record<keyof Fields, (typed: string) => string | undefined> = {
  name: (typed) => (/^[^\p{Cc}]{1,80}$/u.test(typed.trim()) ? typed.trim() : undefined),
  email: (typed) => {
    const email = typed.trim().toLowerCase()
    return email.length <= 254 && /^[^\s@\p{Cc}]+@[^\s@\p{Cc}]+\.[^\s@\p{Cc}]+$/u.test(email) ? email : undefined
  },
  password,
  newPassword: password,
  code: (typed) => (/^\d{6}$/.test(typed.trim()) ? typed.trim() : undefined),
  language: (typed) => (typed === 'en' || typed === 'hi' ? typed : undefined),
}

/** Reads the fields from the request, or says which one is wrong. */
async function fields<F extends keyof Fields>(c: Context, ...wanted: F[]): Promise<Pick<Fields, F> | { wrong: string }> {
  const body = (await c.req.json().catch(() => null)) as Record<string, unknown> | null
  const found: Partial<Record<keyof Fields, string>> = {}
  for (const field of wanted) {
    const typed = body?.[field]
    const value = typeof typed === 'string' ? read[field](typed) : undefined
    if (value === undefined) return { wrong: field }
    found[field] = value
  }
  return found as Pick<Fields, F>
}

const wrongField = (c: Context, field: string) => c.json({ error: 'wrong-field', field }, 400)

/** Sign up, log in and reset with an email and password. Another way to log in gets its own routes file beside this one. */
export function loginRoutes(settings: Settings, sessions: Sessions, { requireUserNow }: SessionGuards, tell: Tell) {
  const passwords = createPasswords(settings, sessions)
  const routes = new Hono<{ Variables: AuthEnv['Variables'] & { visitor: Visitor } }>()

  routes.use(async (c, next) => {
    const visitor = visitorOf(c, settings)
    if (await tooManyFrom(settings.database, visitor)) return c.json({ error: 'too-many-tries' }, 429)
    c.set('visitor', visitor)
    await next()
  })

  routes.post('/sign-up', async (c) => {
    const typed = await fields(c, 'name', 'email', 'password', 'language')
    if ('wrong' in typed) return wrongField(c, typed.wrong)
    await passwords.signUp(typed, c.get('visitor'))
    return c.json({ ok: true })
  })

  routes.post('/verify-email', async (c) => {
    const typed = await fields(c, 'email', 'code', 'password')
    if ('wrong' in typed) return wrongField(c, typed.wrong)
    const joined = await passwords.verifyEmail(typed, c.get('visitor'))
    if (!joined) return c.json({ error: 'code-refused' }, 400)
    sessions.keepInBrowser(c, joined.token, c.get('visitor'))
    tell(c, 'signed-up', joined.userId)
    return c.json({ ok: true })
  })

  routes.post('/login', async (c) => {
    const typed = await fields(c, 'email', 'password')
    const visitor = c.get('visitor')
    const result = 'wrong' in typed ? await passwords.refuseLogin(null, visitor, 'not-filled-in') : await passwords.logIn(typed, visitor)
    if ('error' in result) return c.json(result, result.error === 'login-refused' ? 401 : 403)
    sessions.keepInBrowser(c, result.token, visitor)
    tell(c, 'logged-in', result.userId)
    return c.json({ ok: true })
  })

  routes.post('/forgot-password', async (c) => {
    const typed = await fields(c, 'email')
    if ('wrong' in typed) return wrongField(c, typed.wrong)
    await passwords.forgotPassword(typed.email, c.get('visitor'))
    return c.json({ ok: true })
  })

  routes.post('/reset-password', async (c) => {
    const typed = await fields(c, 'email', 'code', 'password')
    if ('wrong' in typed) return wrongField(c, typed.wrong)
    const done = await passwords.resetPassword(typed, c.get('visitor'))
    if (!done) return c.json({ error: 'code-refused' }, 400)
    if (done.firstCode) tell(c, 'signed-up', done.userId)
    return c.json({ ok: true })
  })

  routes.patch('/me', requireUserNow, async (c) => {
    const typed = await fields(c, 'name')
    if ('wrong' in typed) return wrongField(c, typed.wrong)
    await sessions.rename(c, c.get('user'), typed.name)
    return c.json({ ok: true })
  })

  routes.post('/change-password', requireUserNow, async (c) => {
    const typed = await fields(c, 'password', 'newPassword')
    if ('wrong' in typed) return wrongField(c, typed.wrong)
    const result = await passwords.changePassword(c.get('user').email, typed, visitorOf(c, settings)) // the visitor again, because now it knows the login
    if (result === 'done') return c.json({ ok: true })
    return c.json({ error: result }, ({ 'no-password': 409, 'wrong-password': 400, 'too-many-tries': 429 } as const)[result])
  })

  return routes
}
