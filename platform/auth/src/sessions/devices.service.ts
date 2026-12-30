import { note } from '../activity/security-log.ts'
import type { Visitor } from '../activity/visitor.ts'
import type { Settings } from '../settings.ts'
import { ACTIVE } from './sessions.service.ts'

export function createDevices({ database }: Settings) {
  /** A person's devices, each with the logins still open on it. A device with none is one they used before. */
  async function devicesOf(userId: string, thisSession?: string) {
    const { rows } = await database.query(
      `select d.*, s.session_id, s.country, s.region, s.city, s.created_at as started_at, s.last_seen_at as used_at
       from (select * from platform_auth.user_devices where user_id = $1 order by last_seen_at desc limit 50) d
       join platform_auth.users u using (user_id)
       left join platform_auth.sessions s on s.user_id = d.user_id and s.device_id = d.device_id and ${ACTIVE}
       order by d.last_seen_at desc, d.device_id, s.last_seen_at desc`,
      [userId],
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
          sessionId: r.session_id, country: r.country, region: r.region, city: r.city, startedAt: r.started_at, lastSeenAt: r.used_at, isThisOne: r.session_id === thisSession,
        })
    }
    return [...devices.values()]
  }

  /** Logs out one login of this person. False if it isn't theirs or has already ended. */
  async function endSession(userId: string, sessionId: string, visitor: Visitor) {
    if (!/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(sessionId)) return false
    return database.transaction(async (db) => {
      const { rows } = await db.query(
        'update platform_auth.sessions set ended_at = now() where session_id = $1 and user_id = $2 and ended_at is null returning user_id',
        [sessionId, userId],
      )
      if (rows[0]) await note(db, 'session-ended', userId, visitor, sessionId)
      return rows.length === 1
    })
  }

  return { devicesOf, endSession }
}
