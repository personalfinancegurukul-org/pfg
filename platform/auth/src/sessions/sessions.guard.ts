import { defineMiddleware } from 'hono/handler'
import type { Settings } from '../settings.ts'
import type { AuthEnv, Sessions } from './sessions.service.ts'

export type SessionGuards = ReturnType<typeof createSessionGuards>

/** Who may pass: the middleware for logged-in people and for requests from our own site. */
export function createSessionGuards({ origin }: Settings, { findUser }: Sessions) {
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

  return { requireUser, requireUserNow, sameSite }
}
