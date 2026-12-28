import { Hono } from 'hono'
import { note } from './log.ts'
import { ACTIVE, endSessionsOf, type AuthEnv, type createSessions } from './sessions.ts'
import type { Settings } from './settings.ts'
import { visitorOf } from './visitor.ts'

/** "Where you're logged in": a person's own devices and logins, and logging them out. */
export function createDevices(settings: Settings, { requireUserNow, logout, forget }: ReturnType<typeof createSessions>) {
  const { database } = settings
  const routes = new Hono<AuthEnv>()

  // Each device with the logins still open on it. A device with none is one they used before.
  routes.get('/me/devices', requireUserNow, async (c) => {
    const { rows } = await database.query(
      `select d.*, s.session_id, s.country, s.region, s.city, s.created_at as started_at, s.last_seen_at as used_at
       from (select d.* from auth.user_devices d join auth.users u using (user_id) where u.public_id = $1 order by d.last_seen_at desc limit 50) d
       join auth.users u using (user_id)
       left join auth.sessions s on s.user_id = d.user_id and s.device_id = d.device_id and ${ACTIVE}
       order by d.last_seen_at desc, d.device_id, s.last_seen_at desc`,
      [c.get('user').id],
    )
    const devices = new Map<string, { sessions: object[] }>()
    for (const r of rows) {
      if (!devices.has(r.device_id))
        devices.set(r.device_id, {
          deviceType: r.device_type, platform: r.platform, manufacturer: r.manufacturer, model: r.model, os: r.os, browser: r.browser,
          installed: r.installed, appVersion: r.app_version, appBuild: r.app_build, firstSeenAt: r.first_seen_at, lastSeenAt: r.last_seen_at, sessions: [],
        } as { sessions: object[] })
      if (r.session_id)
        devices.get(r.device_id)!.sessions.push({
          sessionId: r.session_id, country: r.country, region: r.region, city: r.city, startedAt: r.started_at, lastSeenAt: r.used_at, isThisOne: r.session_id === c.get('sessionId'),
        })
    }
    return c.json([...devices.values()])
  })

  routes.delete('/me/sessions/:sessionId', requireUserNow, async (c) => {
    const id = c.req.param('sessionId').toLowerCase()
    if (id === c.get('sessionId')) {
      await logout(c)
      return c.json({ ok: true })
    }
    if (!/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(id)) return c.json({ error: 'not-found' }, 404)
    const ended = await database.transaction(async (db) => {
      const { rows } = await db.query(
        `update auth.sessions s set ended_at = now() from auth.users u
         where s.session_id = $1 and s.ended_at is null and u.user_id = s.user_id and u.public_id = $2 returning s.user_id`,
        [id, c.get('user').id],
      )
      if (rows[0]) await note(db, 'session-ended', rows[0].user_id, visitorOf(c, settings), id)
      return rows[0]
    })
    return ended ? c.json({ ok: true }) : c.json({ error: 'not-found' }, 404)
  })

  // Every device, this one too.
  routes.delete('/me/sessions', requireUserNow, async (c) => {
    await database.transaction(async (db) => {
      const { rows } = await db.query('select user_id from auth.users where public_id = $1', [c.get('user').id])
      await endSessionsOf(db, rows[0].user_id, visitorOf(c, settings))
    })
    forget(c)
    return c.json({ ok: true })
  })

  return routes
}
