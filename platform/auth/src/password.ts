import { randomBytes } from 'node:crypto'
import { hash, verify } from '@node-rs/argon2' // argon2id by default
import { Hono, type Context } from 'hono'
import { checkCode, makeCode, useCode, type Purpose } from './codes.ts'
import { note, tooManyFrom, type UserId } from './log.ts'
import { endSessionsOf, type AuthEnv, type createSessions } from './sessions.ts'
import type { Email, Query, Settings } from './settings.ts'
import { visitorOf, type Visitor } from './visitor.ts'

const MOST_EMAILS = 10 // to one person in a day, so nobody can flood an inbox or keep guessing codes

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

/** Sign up, log in and reset with an email and password. Another way to log in gets its own file like this one. */
export function createPasswordLogin(settings: Settings, { startSession, keepInBrowser, requireUserNow }: ReturnType<typeof createSessions>) {
  const { database, secret } = settings
  // Checked when there is no account, so a wrong email takes as long as a wrong password.
  const nobody = hash(randomBytes(16).toString('hex'))

  const findByEmail = async (db: Query, email: string) =>
    (await db.query('select user_id, password_hash, email_verified_at, is_active from auth.users where lower(email) = $1', [email])).rows[0]

  const mayEmail = async (db: Query, userId: UserId) => {
    const { rows } = await db.query(
      `select count(*)::int as n from auth.security_events where user_id = $1 and action = 'email-sent' and happened_at > now() - interval '1 day'`,
      [userId],
    )
    return rows[0].n < MOST_EMAILS
  }

  /** Makes a code and the email for it. Send the email only after the transaction is saved. */
  async function prepareCode(db: Query, userId: UserId, to: string, purpose: Purpose, visitor: Visitor): Promise<Email> {
    const code = await makeCode(db, secret, userId, purpose)
    await note(db, 'email-sent', userId, visitor, purpose)
    return { kind: purpose, to, code }
  }

  /** Doesn't wait, because a slower answer would show that the email has an account. */
  function send(email: Email | undefined) {
    if (!email) return
    Promise.resolve()
      .then(() => settings.sendEmail(email))
      .catch(() => console.error(`Auth could not send a ${email.kind} email`)) // the error itself might contain the code
  }

  const refuseCode = async (c: Context, userId: UserId | null, visitor: Visitor, reason: string) => {
    await note(database, 'code-refused', userId, visitor, reason)
    return c.json({ error: 'code-refused' }, 400)
  }

  /** Counts the try before checking it, so many guesses at once still get only three. The caller clears the count when it was right. */
  async function tryPassword(user: { user_id: UserId; password_hash: string }, typed: string, visitor: Visitor): Promise<'right' | 'wrong-password' | 'locked'> {
    const { rows } = await database.query(
      `update auth.users set
         failed_logins = case when locked_until is null then failed_logins + 1 else 1 end,
         locked_until = case when locked_until is null and failed_logins + 1 >= 3 then now() + interval '15 minutes' end
       where user_id = $1 and (locked_until is null or locked_until <= now())
       returning locked_until`,
      [user.user_id],
    )
    const right = await verify(user.password_hash, typed)
    if (!rows[0]) return 'locked'
    if (right) return 'right'
    if (rows[0].locked_until) await note(database, 'account-locked', user.user_id, visitor)
    return 'wrong-password'
  }

  const routes = new Hono<{ Variables: AuthEnv['Variables'] & { visitor: Visitor } }>()

  routes.use(async (c, next) => {
    const visitor = visitorOf(c, settings)
    if (await tooManyFrom(database, visitor)) return c.json({ error: 'too-many-tries' }, 429)
    c.set('visitor', visitor)
    await next()
  })

  // Always the same answer, so nobody can find out who has an account. The email says the rest.
  routes.post('/sign-up', async (c) => {
    const typed = await fields(c, 'name', 'email', 'password', 'language')
    if ('wrong' in typed) return c.json({ error: 'wrong-field', field: typed.wrong }, 400)
    const { name, email, password, language } = typed
    const visitor = c.get('visitor')
    const passwordHash = await hash(password)

    const message = await database.transaction(async (db): Promise<Email | undefined> => {
      const { rows } = await db.query(
        `insert into auth.users (name, email, password_hash, language) values ($1, $2, $3, $4)
         on conflict (lower(email)) do nothing returning user_id`,
        [name, email, passwordHash, language],
      )
      if (rows[0]) {
        await note(db, 'signed-up', rows[0].user_id, visitor)
        return prepareCode(db, rows[0].user_id, email, 'verify-email', visitor)
      }
      const user = await findByEmail(db, email)
      if (!user?.is_active || !(await mayEmail(db, user.user_id))) {
        await note(db, 'code-refused', user?.user_id ?? null, visitor, 'no-email-sent')
        return undefined
      }
      if (user.email_verified_at) {
        await note(db, 'email-sent', user.user_id, visitor, 'already-joined')
        return { kind: 'already-joined', to: email }
      }
      // They never finished signing up, so start again with what was typed now.
      await db.query(
        `update auth.users set name = $2, password_hash = $3, language = $4, failed_logins = 0, locked_until = null, updated_at = now()
         where user_id = $1 and email_verified_at is null`,
        [user.user_id, name, passwordHash, language],
      )
      return prepareCode(db, user.user_id, email, 'verify-email', visitor)
    })
    send(message)
    return c.json({ ok: true })
  })

  // Asks for the password too. Otherwise a stranger could sign up with your email and their password,
  // and your code would open the account for them.
  routes.post('/verify-email', async (c) => {
    const typed = await fields(c, 'email', 'code', 'password')
    if ('wrong' in typed) return c.json({ error: 'wrong-field', field: typed.wrong }, 400)
    const visitor = c.get('visitor')
    const user = await findByEmail(database, typed.email)
    if (!user || user.email_verified_at) return refuseCode(c, user?.user_id ?? null, visitor, 'nothing-to-verify')

    const codeId = await checkCode(database, secret, user.user_id, 'verify-email', typed.code)
    if (!codeId || !(await verify(user.password_hash ?? (await nobody), typed.password))) return refuseCode(c, user.user_id, visitor, 'wrong-code')

    const token = await database.transaction(async (db) => {
      if (!(await useCode(db, codeId))) return undefined
      const { rows } = await db.query(
        `update auth.users set email_verified_at = now(), failed_logins = 0, locked_until = null, updated_at = now()
         where user_id = $1 and password_hash = $2 and email_verified_at is null and is_active returning user_id`,
        [user.user_id, user.password_hash],
      )
      if (!rows[0]) return undefined
      await note(db, 'email-verified', user.user_id, visitor)
      return startSession(db, user.user_id, visitor)
    })
    if (!token) return refuseCode(c, user.user_id, visitor, 'changed-meanwhile')
    keepInBrowser(c, token, visitor)
    return c.json({ ok: true })
  })

  routes.post('/login', async (c) => {
    const typed = await fields(c, 'email', 'password')
    const visitor = c.get('visitor')
    // One answer for every reason. The log has the real one.
    const refuse = async (userId: UserId | null, reason: string) => {
      await note(database, 'login-refused', userId, visitor, reason)
      return c.json({ error: 'login-refused' }, 401)
    }
    if ('wrong' in typed) return refuse(null, 'not-filled-in')

    const user = await findByEmail(database, typed.email)
    if (!user?.password_hash) {
      await verify(await nobody, typed.password)
      return refuse(user?.user_id ?? null, user ? 'no-password' : 'unknown-email')
    }

    const answer = await tryPassword(user, typed.password, visitor)
    if (answer !== 'right') return refuse(user.user_id, answer)

    const result = await database.transaction(async (db) => {
      // Fails if the password was changed or the person switched off since we looked.
      const saved = await db.query(
        `update auth.users set failed_logins = 0, locked_until = null
         where user_id = $1 and password_hash = $2 and is_active returning email_verified_at`,
        [user.user_id, user.password_hash],
      )
      if (!saved.rows[0]) return { refused: true }
      if (saved.rows[0].email_verified_at) return { token: await startSession(db, user.user_id, visitor) }
      return { message: (await mayEmail(db, user.user_id)) ? await prepareCode(db, user.user_id, typed.email, 'verify-email', visitor) : undefined }
    })
    if (result.refused) return refuse(user.user_id, 'switched-off-or-changed')
    if (!result.token) {
      send(result.message)
      return c.json({ error: 'email-not-verified' }, 403) // only someone with the right password sees this
    }
    keepInBrowser(c, result.token, visitor)
    return c.json({ ok: true })
  })

  routes.post('/forgot-password', async (c) => {
    const typed = await fields(c, 'email')
    if ('wrong' in typed) return c.json({ error: 'wrong-field', field: typed.wrong }, 400)
    const visitor = c.get('visitor')
    const message = await database.transaction(async (db) => {
      const user = await findByEmail(db, typed.email)
      if (user?.is_active && (await mayEmail(db, user.user_id))) return prepareCode(db, user.user_id, typed.email, 'reset-password', visitor)
      await note(db, 'code-refused', user?.user_id ?? null, visitor, 'no-email-sent')
    })
    send(message)
    return c.json({ ok: true })
  })

  // Doesn't log in. The person logs in with the new password next.
  routes.post('/reset-password', async (c) => {
    const typed = await fields(c, 'email', 'code', 'password')
    if ('wrong' in typed) return c.json({ error: 'wrong-field', field: typed.wrong }, 400)
    const visitor = c.get('visitor')
    const user = await findByEmail(database, typed.email)
    if (!user) return refuseCode(c, null, visitor, 'unknown-email')
    const codeId = await checkCode(database, secret, user.user_id, 'reset-password', typed.code)
    if (!codeId) return refuseCode(c, user.user_id, visitor, 'wrong-code')

    const passwordHash = await hash(typed.password)
    const done = await database.transaction(async (db) => {
      if (!(await useCode(db, codeId))) return false
      // The code came from their inbox, so the email is verified too.
      await db.query(
        `update auth.users set password_hash = $2, email_verified_at = coalesce(email_verified_at, now()), failed_logins = 0, locked_until = null, updated_at = now()
         where user_id = $1`,
        [user.user_id, passwordHash],
      )
      await note(db, 'password-reset', user.user_id, visitor)
      await endSessionsOf(db, user.user_id, visitor)
      return true
    })
    if (!done) return refuseCode(c, user.user_id, visitor, 'used-code')
    return c.json({ ok: true })
  })

  // For someone logged in. Asks for the old password, so a phone left open isn't enough. This login stays, all others end.
  routes.post('/change-password', requireUserNow, async (c) => {
    const typed = await fields(c, 'password', 'newPassword')
    if ('wrong' in typed) return c.json({ error: 'wrong-field', field: typed.wrong }, 400)
    const visitor = visitorOf(c, settings) // again, because now it knows the login
    const user = await findByEmail(database, c.get('user').email.toLowerCase())
    if (!user?.password_hash) return c.json({ error: 'no-password' }, 409) // only Google, later. They can use forgot-password

    const answer = await tryPassword(user, typed.password, visitor)
    if (answer !== 'right') {
      await note(database, 'login-refused', user.user_id, visitor, `change-password: ${answer}`)
      return answer === 'locked' ? c.json({ error: 'too-many-tries' }, 429) : c.json({ error: 'wrong-password' }, 400)
    }
    const passwordHash = await hash(typed.newPassword)
    const done = await database.transaction(async (db) => {
      const { rows } = await db.query(
        `update auth.users set password_hash = $3, failed_logins = 0, locked_until = null, updated_at = now()
         where user_id = $1 and password_hash = $2 and is_active returning user_id`,
        [user.user_id, user.password_hash, passwordHash],
      )
      if (!rows[0]) return false // changed by someone else in the same moment
      await db.query(`update auth.one_time_codes set used_at = now() where user_id = $1 and purpose = 'reset-password' and used_at is null`, [user.user_id])
      await note(db, 'password-changed', user.user_id, visitor)
      await endSessionsOf(db, user.user_id, visitor, { except: c.get('sessionId') })
      return true
    })
    return done ? c.json({ ok: true }) : c.json({ error: 'wrong-password' }, 400)
  })

  return routes
}
