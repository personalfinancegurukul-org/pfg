import type { Query } from './settings.ts'
import type { Visitor } from './visitor.ts'

export type UserId = string | number

type Action =
  | 'signed-up' | 'email-verified' | 'logged-in' | 'new-device' | 'login-refused' | 'logged-out' | 'session-ended' | 'all-sessions-ended'
  | 'account-locked' | 'password-reset' | 'password-changed' | 'email-sent' | 'code-refused'
  | 'role-added' | 'role-removed' | 'role-changed' | 'permission-changed' | 'account-switched-off' | 'account-switched-on'

/**
 * Adds a line to the security log. Everything that is logged goes through here. Give it the same transaction as the change
 * it is about: if the line can't be saved, the change isn't either. Never put a password, code or token in reason.
 * doneBy is an admin's public id.
 */
export async function note(db: Query, action: Action, userId: UserId | null, visitor?: Visitor, reason?: string, doneBy?: string) {
  const v = visitor
  const row = {
    action, user_id: userId, reason: reason?.slice(0, 80), session_id: v?.sessionId, device_id: v?.deviceKnown ? v.deviceId : null,
    ip: v?.ip, country: v?.country, region: v?.region, city: v?.city,
    device_type: v?.device, platform: v?.platform, manufacturer: v?.manufacturer, model: v?.model, os: v?.os, browser: v?.browser, user_agent: v?.userAgent,
    installed: v?.installed, app_version: v?.appVersion, app_build: v?.appBuild,
  }
  const values = Object.values(row).map((value) => value ?? null)
  await db.query(
    `insert into auth.security_events (${Object.keys(row)}, done_by)
     values (${values.map((_, i) => `$${i + 1}`)}, (select user_id from auth.users where public_id = $${values.length + 1}))`,
    [...values, doneBy ?? null],
  )
}

const MOST_PER_IP = 50 // in 15 minutes. High, because many Indian phones share one IP

/** Whether this address has had too many wrong logins, wrong codes and emails lately. */
export async function tooManyFrom(db: Query, { ip }: Visitor) {
  if (!ip) return false
  // One home can use any address in an IPv6 /64, so those count as one.
  const { rows } = await db.query(
    `select count(*)::int as n from auth.security_events
     where happened_at > now() - interval '15 minutes'
       and action in ('login-refused', 'code-refused', 'email-sent')
       and ip <<= set_masklen($1::inet, case family($1::inet) when 6 then 64 else 32 end)`,
    [ip],
  )
  return rows[0].n >= MOST_PER_IP
}
