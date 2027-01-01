import { Hono } from 'hono'
import { bodyLimit } from 'hono/body-limit'
import { createAccountNews } from './activity/account-news.ts'
import { loginRoutes } from './login/login.routes.ts'
import { createPermissionGuards } from './roles/permissions.guard.ts'
import { createPermissions } from './roles/permissions.service.ts'
import { roleRoutes } from './roles/roles.routes.ts'
import { createSessionGuards } from './sessions/sessions.guard.ts'
import { sessionRoutes } from './sessions/sessions.routes.ts'
import { createSessions } from './sessions/sessions.service.ts'
import { checkSettings, type Settings } from './settings.ts'

// Login, sessions, roles and the security log, for any product. The plan and rules are in ../README.md.
// This is the front door: products import only this file, and later may reach it over the network instead.
// It must never import a product's code.

export type { AccountNews } from './activity/account-news.ts'
export { deviceOf } from './activity/visitor.ts'
export type { Permission } from './roles/permissions.service.ts'
export type { AuthEnv, User } from './sessions/sessions.service.ts'
export type { Database, Email, Place, Query, Settings } from './settings.ts'

export function createAuth(settings: Settings) {
  checkSettings(settings)
  const { onAccount, tell } = createAccountNews()
  const sessions = createSessions(settings)
  const guards = createSessionGuards(settings, sessions)
  const permissions = createPermissions(settings)
  const { requirePermission } = createPermissionGuards(guards, permissions)

  const routes = new Hono()
    .use(guards.sameSite, bodyLimit({ maxSize: 10_000 }))
    .route('/', sessionRoutes(settings, sessions, guards, tell))
    .route('/', roleRoutes(settings, guards, permissions))
    .route('/', loginRoutes(settings, sessions, guards, tell)) // last, because its limit on tries is only for these

  return { routes, onAccount, ...guards, endAllSessions: sessions.endAllSessions, requirePermission, ...permissions }
}
