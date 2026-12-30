import { createHmac, randomInt, timingSafeEqual } from 'node:crypto'
import type { UserId } from '../activity/security-log.ts'
import type { Query } from '../settings.ts'

export type Purpose = 'verify-email' | 'reset-password'

// Six digits are quick to guess from a plain hash, so the hash also needs our secret.
const hashOf = (secret: string, userId: UserId, purpose: Purpose, code: string) =>
  createHmac('sha256', secret).update(`${purpose}:${userId}:${code}`).digest('hex')

/** Makes a code that works for 10 minutes. Older ones of the same kind stop working. */
export async function makeCode(db: Query, secret: string, userId: UserId, purpose: Purpose) {
  const code = String(randomInt(1_000_000)).padStart(6, '0')
  await db.query(
    `insert into platform_auth.one_time_codes (user_id, purpose, code_hash, expires_at) values ($1, $2, $3, now() + interval '10 minutes')`,
    [userId, purpose, hashOf(secret, userId, purpose, code)],
  )
  return code
}

/**
 * Checks a code and returns its id, or undefined. The try is counted before the check,
 * so sending many guesses at once doesn't help. Don't call this inside a transaction that may be undone.
 */
export async function checkCode(db: Query, secret: string, userId: UserId, purpose: Purpose, code: string) {
  const { rows } = await db.query(
    `update platform_auth.one_time_codes set tries = tries + 1
     where code_id = (select max(code_id) from platform_auth.one_time_codes where user_id = $1 and purpose = $2)
       and used_at is null and expires_at > now() and tries < 3
     returning code_id, code_hash`,
    [userId, purpose],
  )
  if (!rows[0]) return undefined
  const same = timingSafeEqual(Buffer.from(rows[0].code_hash), Buffer.from(hashOf(secret, userId, purpose, code)))
  return same ? (rows[0].code_id as UserId) : undefined
}

/** Uses the code up. False if someone else just did. */
export async function useCode(db: Query, codeId: UserId) {
  const { rows } = await db.query('update platform_auth.one_time_codes set used_at = now() where code_id = $1 and used_at is null returning code_id', [codeId])
  return rows.length === 1
}
