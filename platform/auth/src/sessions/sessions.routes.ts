import { Hono } from 'hono'
import { visitorOf } from '../activity/visitor.ts'
import type { Settings } from '../settings.ts'
import { createDevices } from './devices.service.ts'
import type { SessionGuards } from './sessions.guard.ts'
import { endSessionsOf, type AuthEnv, type Sessions } from './sessions.service.ts'

/** Who am I, where am I logged in, and logging out. */
export function sessionRoutes(settings: Settings, { logout, forget }: Sessions, { requireUser, requireUserNow }: SessionGuards) {
  const { devicesOf, endSession } = createDevices(settings)
  const routes = new Hono<AuthEnv>()

  routes.get('/me', requireUser, (c) => c.json(c.get('user')))

  routes.post('/logout', async (c) => {
    await logout(c)
    return c.json({ ok: true })
  })

  routes.get('/me/devices', requireUserNow, async (c) => c.json(await devicesOf(c.get('user').id, c.get('sessionId'))))

  routes.delete('/me/sessions/:sessionId', requireUserNow, async (c) => {
    const id = c.req.param('sessionId').toLowerCase()
    if (id === c.get('sessionId')) await logout(c)
    else if (!(await endSession(c.get('user').id, id, visitorOf(c, settings)))) return c.json({ error: 'not-found' }, 404)
    return c.json({ ok: true })
  })

  // Every device, this one too.
  routes.delete('/me/sessions', requireUserNow, async (c) => {
    await settings.database.transaction((db) => endSessionsOf(db, c.get('user').id, visitorOf(c, settings)))
    forget(c)
    return c.json({ ok: true })
  })

  return routes
}
