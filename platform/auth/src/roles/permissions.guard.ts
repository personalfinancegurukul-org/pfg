import { defineMiddleware } from 'hono/handler'
import type { SessionGuards } from '../sessions/sessions.guard.ts'
import type { AuthEnv } from '../sessions/sessions.service.ts'
import type { Permissions } from './permissions.service.ts'

/** Who may do what: the middleware that checks permissions. */
export function createPermissionGuards({ requireUserNow }: SessionGuards, { hasPermission }: Permissions) {
  /** Put it after requireUser: .delete('/reports/:id', requirePermission('REPORT_DELETE'), ...) */
  const requirePermission = (permissionCode: string) =>
    defineMiddleware<AuthEnv>(async (c, next) => {
      const user = c.get('user')
      if (!user) return c.json({ error: 'not-logged-in' }, 401)
      if (!(await hasPermission(user.id, permissionCode))) return c.json({ error: 'not-allowed' }, 403)
      await next()
    })

  /** Logged in, checked in the database and not only in the JWT, and allowed. */
  const need = (permissionCode: string) =>
    defineMiddleware<AuthEnv>(async (c, next) =>
      requireUserNow(c, async () => {
        if (!(await hasPermission(c.get('user').id, permissionCode))) c.res = c.json({ error: 'not-allowed' }, 403)
        else await next()
      }),
    )

  return { requirePermission, need }
}
