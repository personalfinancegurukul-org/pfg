import { createHash, createHmac, randomBytes } from 'node:crypto'
import type { Query, Settings } from '../settings.ts'

export const hashToken = (token: string) => createHash('sha256').update(token).digest('hex')

async function newVisitor(db: Query, product: string) {
  const token = randomBytes(32).toString('base64url')
  const { rows } = await db.query('insert into platform_visitors.visitors (product, token_hash) values ($1, $2) returning visitor_id', [product, hashToken(token)])
  return { token, visitorId: rows[0].visitor_id as string }
}

/**
 * With consent: 'assumed', a browser we don't know gets a token without being asked. Returns it for the cookie.
 * Someone who leaves quickly sends a second request before the first cookie arrives. Both name the same page, whose ID is random,
 * so the token is made from that ID and our secret: both get the same one, and are one visitor.
 */
export async function assumeYes({ database, product, secret }: Settings, pageId: string | null) {
  if (!pageId) return (await newVisitor(database, product)).token
  const token = createHmac('sha256', secret).update(`visitors:first-page:${product}:${pageId}`).digest('base64url')
  await database.query('insert into platform_visitors.visitors (product, token_hash) values ($1, $2) on conflict (token_hash) do nothing', [product, hashToken(token)])
  return token
}

/** Yes or no to being remembered. */
export function createConsent({ database, product }: Settings) {
  /** Returns a new token for the cookie, or null when the browser keeps the one it has, or said no. */
  return async function decide(oldToken: string | null, agreed: boolean, policyVersion: string, privacySignal: boolean) {
    return database.transaction(async (db) => {
      let visitorId: string | null = oldToken
        ? ((await db.query('select visitor_id from platform_visitors.visitors where token_hash = $1 and product = $2', [hashToken(oldToken), product])).rows[0]?.visitor_id ?? null)
        : null
      const status = agreed ? 'granted' : visitorId ? 'withdrawn' : 'declined'
      let token: string | null = null
      if (agreed && !visitorId) ({ token, visitorId } = await newVisitor(db, product))
      // After a no, the old cookie must stop working even if a copy of it is left somewhere.
      if (status === 'withdrawn') await db.query('update platform_visitors.visitors set token_hash = $2 where visitor_id = $1', [visitorId, hashToken(randomBytes(32).toString('hex'))])
      await db.query(
        'insert into platform_visitors.consent_records (product, visitor_id, status, policy_version, privacy_signal) values ($1, $2, $3, $4, $5)',
        [product, visitorId, status, policyVersion, privacySignal])
      return { token, status }
    })
  }
}
