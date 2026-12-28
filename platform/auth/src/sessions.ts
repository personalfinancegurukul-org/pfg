import { createHash, createHmac, randomBytes } from 'node:crypto'
import type { Context } from 'hono'
import { deleteCookie, getCookie, setCookie } from 'hono/cookie'
import { defineMiddleware } from 'hono/handler'
import { sign, verify } from 'hono/jwt'
import { note, type UserId } from './log.ts'
import type { Query, Settings } from './settings.ts'
import { rememberDevice, visitorOf, type Visitor } from './visitor.ts'

/** What the rest of the code sees. id is public_id, never the number inside auth. */
export type User = { id: string; name: string; email: string; language: 'en' | 'hi' }

/** Give this to new Hono<AuthEnv>() to get c.get('user') with its type. */
export type AuthEnv = { Variables: { user: User; sessionId?: string } } // sessionId only after requireUserNow

const DAYS = 30 // without use. Every visit starts the count again
const STAFF_HOURS = 12 // for anyone who can see or change roles
const JWT_MINUTES = 10 // how long we trust a JWT before asking the database again

/** SQL: this login, s, of this user, u, still counts. */
export const ACTIVE = `s.ended_at is null and s.expires_at > now() and u.is_active
  and (s.created_at > now() - interval '${STAFF_HOURS} hours' or not exists (
    select from auth.role_permissions rp join auth.permissions p using (permission_id) where rp.role_id = u.role_id and p.module = 'AUTH'))`

const hashOf = (token: string) => createHash('sha256').update(token).digest('hex')

export function createSessions(settings: Settings) {
  const { database, origin } = settings
  const secure = origin.startsWith('https:') // only localhost may be without it
  const cookie = secure ? '__Host-session' : 'session'
  const jwtCookie = secure ? '__Host-jwt' : 'jwt'
  // Its own key, made from the secret, so a JWT and an email code can never stand in for each other.
  const jwtKey = createHmac('sha256', settings.secret).update('jwt').digest('hex')
  const cookieOptions = { path: '/', httpOnly: true, secure, sameSite: 'Lax' } as const

  /** Every way to log in ends here. Returns the token for keepInBrowser, once the transaction is saved. */
  async function startSession(db: Query, userId: UserId, visitor: Visitor) {
    const token = randomBytes(32).toString('base64url')
    const { rows: used } = await db.query('select count(*)::int as n, bool_or(device_id = $2) as this_one from auth.user_devices where user_id = $1', [userId, visitor.deviceId])
    await db.query(
      `insert into auth.user_devices (user_id, device_id, device_type, platform, manufacturer, model, os, browser, installed, app_version, app_build)
       values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
       on conflict (user_id, device_id) do update set device_type = excluded.device_type, platform = excluded.platform, manufacturer = excluded.manufacturer,
         model = excluded.model, os = excluded.os, browser = excluded.browser, installed = excluded.installed, app_version = excluded.app_version,
         app_build = excluded.app_build, last_seen_at = now()`,
      [userId, visitor.deviceId, visitor.device, visitor.platform, visitor.manufacturer, visitor.model, visitor.os, visitor.browser, visitor.installed, visitor.appVersion, visitor.appBuild],
    )
    const { rows } = await db.query(
      `insert into auth.sessions (user_id, device_id, token_hash, ip, country, region, city, expires_at)
       values ($1, $2, $3, $4, $5, $6, $7, now() + make_interval(days => $8)) returning session_id`,
      [userId, visitor.deviceId, hashOf(token), visitor.ip, visitor.country, visitor.region, visitor.city, DAYS],
    )
    const now = { ...visitor, deviceKnown: true, sessionId: rows[0].session_id }
    await note(db, 'logged-in', userId, now)
    if (used[0].n && !used[0].this_one) await note(db, 'new-device', userId, now) // not for their very first one
    return token
  }

  const setSession = (c: Context, token: string) => setCookie(c, cookie, token, { ...cookieOptions, maxAge: DAYS * 24 * 60 * 60 })

  function keepInBrowser(c: Context, token: string, visitor: Visitor) {
    setSession(c, token)
    rememberDevice(c, settings, visitor)
  }

  /** Reads the user from the JWT, without the database. It counts only together with the session it was made for. */
  async function readJwt(c: Context, session: string): Promise<User | undefined> {
    const jwt = getCookie(c, jwtCookie)
    if (!jwt) return undefined
    try {
      const said = await verify(jwt, jwtKey, { alg: 'HS256', iss: origin, aud: settings.product })
      return said.session === hashOf(session) ? (said.user as User) : undefined
    } catch {
      return undefined // too old, changed or not ours
    }
  }

  async function giveJwt(c: Context, session: string, user: User) {
    const exp = Math.floor(Date.now() / 1000) + JWT_MINUTES * 60
    const jwt = await sign({ iss: origin, aud: settings.product, exp, session: hashOf(session), user }, jwtKey, 'HS256')
    setCookie(c, jwtCookie, jwt, { ...cookieOptions, maxAge: JWT_MINUTES * 60 })
  }

  async function findUser(c: Context, trustJwt: boolean): Promise<User | undefined> {
    const token = getCookie(c, cookie)
    if (!token) return undefined
    const known = trustJwt ? await readJwt(c, token) : undefined
    if (known) return known

    // No JWT, or it ran out: ask the database, then give a new one.
    const { rows } = await database.query(
      `select s.session_id, s.last_seen_at < now() - interval '5 minutes' as seen_long_ago, u.public_id, u.name, u.email, u.language
       from auth.sessions s join auth.users u using (user_id)
       where s.token_hash = $1 and ${ACTIVE}`,
      [hashOf(token)],
    )
    const row = rows[0]
    if (!row) return undefined
    // Still in use, so it lasts another 30 days. Not on every request, to save writes.
    if (row.seen_long_ago) {
      await database.query(
        `with used as (
           update auth.sessions set last_seen_at = now(), expires_at = now() + make_interval(days => $2) where session_id = $1 returning user_id, device_id)
         update auth.user_devices d set last_seen_at = now() from used where d.user_id = used.user_id and d.device_id = used.device_id`,
        [row.session_id, DAYS],
      )
      setSession(c, token)
    }
    const user: User = { id: row.public_id, name: row.name, email: row.email, language: row.language }
    await giveJwt(c, token, user)
    c.set('sessionId', row.session_id)
    return user
  }

  /**
   * Lets only logged-in people through. After it, c.get('user') says who.
   * It trusts a JWT for up to 10 minutes, so someone logged out elsewhere or switched off can stay in that long.
   */
  const requireUser = userFrom(true)

  /** The same, but always asks the database. For serious changes, such as roles or a password. */
  const requireUserNow = userFrom(false)

  function userFrom(trustJwt: boolean) {
    return defineMiddleware<AuthEnv>(async (c, next) => {
      const user = await findUser(c, trustJwt)
      if (!user) return c.json({ error: 'not-logged-in' }, 401)
      c.set('user', user)
      await next()
    })
  }

  /** Refuses changes sent from another website, which would carry our cookie. */
  const sameSite = defineMiddleware(async (c, next) => {
    if (!/^(GET|HEAD|OPTIONS)$/.test(c.req.method) && c.req.header('origin') !== origin) return c.json({ error: 'wrong-site' }, 403)
    await next()
  })

  /** Clears the login from this browser. */
  function forget(c: Context) {
    deleteCookie(c, cookie, cookieOptions)
    deleteCookie(c, jwtCookie, cookieOptions)
  }

  async function logout(c: Context) {
    const token = getCookie(c, cookie)
    forget(c)
    if (!token) return
    await database.transaction(async (db) => {
      const { rows } = await db.query('update auth.sessions set ended_at = now() where token_hash = $1 and ended_at is null returning user_id, session_id', [hashOf(token)])
      if (rows[0]) await note(db, 'logged-out', rows[0].user_id, { ...visitorOf(c, settings), sessionId: rows[0].session_id })
    })
  }

  /** Logs a person out everywhere. Takes the id other modules know. */
  const endAllSessions = (id: string) =>
    database.transaction(async (db) => {
      const { rows } = await db.query('select user_id from auth.users where public_id = $1', [id])
      if (rows[0]) await endSessionsOf(db, rows[0].user_id)
    })

  return { startSession, keepInBrowser, requireUser, requireUserNow, sameSite, logout, forget, endAllSessions }
}

/** Logs a person out everywhere, or everywhere except one login. doneBy is the admin's public id, if it was one. */
export async function endSessionsOf(db: Query, userId: UserId, visitor?: Visitor, { except = null, doneBy }: { except?: string | null; doneBy?: string } = {}) {
  await db.query('update auth.sessions set ended_at = now() where user_id = $1 and ended_at is null and session_id is distinct from $2::uuid', [userId, except])
  await note(db, 'all-sessions-ended', userId, visitor, except ? 'except-this-one' : undefined, doneBy)
}
