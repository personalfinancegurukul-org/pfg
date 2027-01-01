import { randomBytes } from 'node:crypto'
import { hash, verify } from '@node-rs/argon2' // argon2id by default
import { note, type UserId } from '../activity/security-log.ts'
import type { Visitor } from '../activity/visitor.ts'
import { endSessionsOf, type Sessions } from '../sessions/sessions.service.ts'
import type { Email, Query, Settings } from '../settings.ts'
import { checkCode, makeCode, useCode, type Purpose } from './codes.service.ts'

const MOST_EMAILS = 10 // to one person in a day, so nobody can flood an inbox or keep guessing codes

/** Accounts with an email and password. It expects values that login.routes.ts has already checked. */
export function createPasswords(settings: Settings, { startSession }: Sessions) {
  const { database, secret } = settings
  // Checked when there is no account, so a wrong email takes as long as a wrong password.
  const nobody = hash(randomBytes(16).toString('hex'))

  const findByEmail = async (db: Query, email: string) =>
    (await db.query('select user_id, password_hash, email_verified_at, is_active from platform_auth.users where lower(email) = $1', [email])).rows[0]

  const mayEmail = async (db: Query, userId: UserId) => {
    const { rows } = await db.query(
      `select count(*)::int as n from platform_auth.security_events where user_id = $1 and action = 'email-sent' and happened_at > now() - interval '1 day'`,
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
    const sending = Promise.resolve()
      .then(() => settings.sendEmail(email))
      .catch(() => console.error(`Auth could not send a ${email.kind} email`)) // the error itself might contain the code
    settings.finishLater?.(sending)
  }

  const refuseCode = async (userId: UserId | null, visitor: Visitor, reason: string) => {
    await note(database, 'code-refused', userId, visitor, reason)
    return false as const
  }

  /** The person gets one answer for every reason. The log has the real one. */
  const refuseLogin = async (userId: UserId | null, visitor: Visitor, reason: string) => {
    await note(database, 'login-refused', userId, visitor, reason)
    return { error: 'login-refused' as const }
  }

  /** Counts the try before checking it, so many guesses at once still get only three. The caller clears the count when it was right. */
  async function tryPassword(user: { user_id: UserId; password_hash: string }, typed: string, visitor: Visitor): Promise<'right' | 'wrong-password' | 'locked'> {
    const { rows } = await database.query(
      `update platform_auth.users set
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

  /** Tells the caller nothing, so nobody can find out who has an account. The email says the rest. */
  async function signUp({ name, email, password, language }: { name: string; email: string; password: string; language: string }, visitor: Visitor) {
    const passwordHash = await hash(password)
    const message = await database.transaction(async (db): Promise<Email | undefined> => {
      const { rows } = await db.query(
        `insert into platform_auth.users (name, email, password_hash, language) values ($1, $2, $3, $4)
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
        `update platform_auth.users set name = $2, password_hash = $3, language = $4, failed_logins = 0, locked_until = null, updated_at = now()
         where user_id = $1 and email_verified_at is null`,
        [user.user_id, name, passwordHash, language],
      )
      return prepareCode(db, user.user_id, email, 'verify-email', visitor)
    })
    send(message)
  }

  /**
   * Returns the token of the new session and whose it is, or false. Asks for the password too: otherwise a stranger could sign up with
   * your email and their password, and your code would open the account for them.
   */
  async function verifyEmail({ email, code, password }: { email: string; code: string; password: string }, visitor: Visitor): Promise<{ token: string; userId: UserId } | false> {
    const user = await findByEmail(database, email)
    if (!user || user.email_verified_at) return refuseCode(user?.user_id ?? null, visitor, 'nothing-to-verify')

    const codeId = await checkCode(database, secret, user.user_id, 'verify-email', code)
    if (!codeId || !(await verify(user.password_hash ?? (await nobody), password))) return refuseCode(user.user_id, visitor, 'wrong-code')

    const token = await database.transaction(async (db) => {
      if (!(await useCode(db, codeId))) return undefined
      const { rows } = await db.query(
        `update platform_auth.users set email_verified_at = now(), failed_logins = 0, locked_until = null, updated_at = now()
         where user_id = $1 and password_hash = $2 and email_verified_at is null and is_active returning user_id`,
        [user.user_id, user.password_hash],
      )
      if (!rows[0]) return undefined
      await note(db, 'email-verified', user.user_id, visitor)
      return startSession(db, user.user_id, visitor)
    })
    if (!token) return refuseCode(user.user_id, visitor, 'changed-meanwhile')
    return { token, userId: user.user_id }
  }

  async function logIn({ email, password }: { email: string; password: string }, visitor: Visitor): Promise<{ token: string; userId: UserId } | { error: 'login-refused' | 'email-not-verified' }> {
    const user = await findByEmail(database, email)
    if (!user?.password_hash) {
      await verify(await nobody, password)
      return refuseLogin(user?.user_id ?? null, visitor, user ? 'no-password' : 'unknown-email')
    }

    const answer = await tryPassword(user, password, visitor)
    if (answer !== 'right') return refuseLogin(user.user_id, visitor, answer)

    const result = await database.transaction(async (db) => {
      // Fails if the password was changed or the person switched off since we looked.
      const saved = await db.query(
        `update platform_auth.users set failed_logins = 0, locked_until = null
         where user_id = $1 and password_hash = $2 and is_active returning email_verified_at`,
        [user.user_id, user.password_hash],
      )
      if (!saved.rows[0]) return { refused: true }
      if (saved.rows[0].email_verified_at) return { token: await startSession(db, user.user_id, visitor) }
      return { message: (await mayEmail(db, user.user_id)) ? await prepareCode(db, user.user_id, email, 'verify-email', visitor) : undefined }
    })
    if (result.refused) return refuseLogin(user.user_id, visitor, 'switched-off-or-changed')
    if (result.token) return { token: result.token, userId: user.user_id }
    send(result.message)
    return { error: 'email-not-verified' } // only someone with the right password sees this
  }

  /** Tells the caller nothing, like signUp. */
  async function forgotPassword(email: string, visitor: Visitor) {
    const message = await database.transaction(async (db) => {
      const user = await findByEmail(db, email)
      if (user?.is_active && (await mayEmail(db, user.user_id))) return prepareCode(db, user.user_id, email, 'reset-password', visitor)
      await note(db, 'code-refused', user?.user_id ?? null, visitor, 'no-email-sent')
    })
    send(message)
  }

  /** Doesn't log in. The person logs in with the new password next. firstCode: they had never checked their email, so this finishes the sign-up. */
  async function resetPassword({ email, code, password: newPassword }: { email: string; code: string; password: string }, visitor: Visitor): Promise<{ userId: UserId; firstCode: boolean } | false> {
    const user = await findByEmail(database, email)
    if (!user) return refuseCode(null, visitor, 'unknown-email')
    const codeId = await checkCode(database, secret, user.user_id, 'reset-password', code)
    if (!codeId) return refuseCode(user.user_id, visitor, 'wrong-code')

    const passwordHash = await hash(newPassword)
    const done = await database.transaction(async (db) => {
      if (!(await useCode(db, codeId))) return false
      // The code came from their inbox, so the email is verified too.
      await db.query(
        `update platform_auth.users set password_hash = $2, email_verified_at = coalesce(email_verified_at, now()), failed_logins = 0, locked_until = null, updated_at = now()
         where user_id = $1`,
        [user.user_id, passwordHash],
      )
      await note(db, 'password-reset', user.user_id, visitor)
      await endSessionsOf(db, user.user_id, visitor)
      return true
    })
    return done ? { userId: user.user_id, firstCode: !user.email_verified_at } : refuseCode(user.user_id, visitor, 'used-code')
  }

  /** For someone logged in. Asks for the old password, so a phone left open isn't enough. This login stays, all others end. */
  async function changePassword(email: string, { password, newPassword }: { password: string; newPassword: string }, visitor: Visitor): Promise<'done' | 'no-password' | 'wrong-password' | 'too-many-tries'> {
    const user = await findByEmail(database, email.toLowerCase())
    if (!user?.password_hash) return 'no-password' // only Google, later. They can use forgot-password

    const answer = await tryPassword(user, password, visitor)
    if (answer !== 'right') {
      await refuseLogin(user.user_id, visitor, `change-password: ${answer}`)
      return answer === 'locked' ? 'too-many-tries' : answer
    }
    const passwordHash = await hash(newPassword)
    const done = await database.transaction(async (db) => {
      const { rows } = await db.query(
        `update platform_auth.users set password_hash = $3, failed_logins = 0, locked_until = null, updated_at = now()
         where user_id = $1 and password_hash = $2 and is_active returning user_id`,
        [user.user_id, user.password_hash, passwordHash],
      )
      if (!rows[0]) return false // changed by someone else in the same moment
      await db.query(`update platform_auth.one_time_codes set used_at = now() where user_id = $1 and purpose = 'reset-password' and used_at is null`, [user.user_id])
      await note(db, 'password-changed', user.user_id, visitor)
      await endSessionsOf(db, user.user_id, visitor, { except: visitor.sessionId })
      return true
    })
    return done ? 'done' : 'wrong-password'
  }

  return { signUp, verifyEmail, logIn, refuseLogin, forgotPassword, resetPassword, changePassword }
}
