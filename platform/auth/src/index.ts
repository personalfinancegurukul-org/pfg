import { Hono } from 'hono'
import { bodyLimit } from 'hono/body-limit'
import { createDevices } from './devices.ts'
import { createPasswordLogin } from './password.ts'
import { createPermissions } from './permissions.ts'
import { createRoles } from './roles.ts'
import { createSessions } from './sessions.ts'
import { checkSettings, type Settings } from './settings.ts'

// Login, sessions, roles and the security log, for any product. The plan and rules are in ../README.md.
// This is the front door: products import only this file, and later may reach it over the network instead.
// It must never import a product's code.

export type { Permission } from './permissions.ts'
export type { AuthEnv, User } from './sessions.ts'
export type { Database, Email, Place, Query, Settings } from './settings.ts'

export function createAuth(settings: Settings) {
  checkSettings(settings)
  const sessions = createSessions(settings)
  const { requireUser, requireUserNow, sameSite, endAllSessions } = sessions
  const permissions = createPermissions(settings)

  const routes = new Hono()
    .use(sameSite, bodyLimit({ maxSize: 10_000 }))
    .get('/me', requireUser, (c) => c.json(c.get('user')))
    .post('/logout', async (c) => {
      await sessions.logout(c)
      return c.json({ ok: true })
    })
    .route('/', createDevices(settings, sessions))
    .route('/', createRoles(settings, sessions, permissions))
    .route('/', createPasswordLogin(settings, sessions))

  return { routes, sameSite, requireUser, requireUserNow, endAllSessions, ...permissions }
}
