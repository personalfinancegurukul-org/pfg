import { createCipheriv, createDecipheriv, createHmac, hkdfSync, randomBytes } from 'node:crypto'
import type { Settings } from '../settings.ts'

/** Saves an IP in the way the settings ask for, and changes old ones when that setting changes. */
export function createIps({ secret, saveIp, product, database }: Settings) {
  // A key of its own for each job, all from one secret.
  const key = (job: string) => Buffer.from(hkdfSync('sha256', secret, product, `visitors:${job}`, 32))
  const encryptKey = key('ip-encrypt'), hashKey = key('ip-hash'), dedupeKey = key('dedupe')

  const encrypt = (ip: string) => {
    const iv = randomBytes(12)
    const cipher = createCipheriv('aes-256-gcm', encryptKey, iv)
    const data = Buffer.concat([cipher.update(ip, 'utf8'), cipher.final()])
    return ['v1', iv, cipher.getAuthTag(), data].map((p) => (typeof p === 'string' ? p : p.toString('base64url'))).join('.')
  }
  const decrypt = (saved: string) => {
    const [version, iv, tag, data] = saved.split('.')
    if (version !== 'v1') throw new Error('This IP was saved in a way this version can’t read')
    const decipher = createDecipheriv('aes-256-gcm', encryptKey, Buffer.from(iv, 'base64url'), { authTagLength: 16 })
    decipher.setAuthTag(Buffer.from(tag, 'base64url'))
    return Buffer.concat([decipher.update(Buffer.from(data, 'base64url')), decipher.final()]).toString('utf8')
  }
  // With a key: there are so few IPv4 addresses that a plain hash can be undone by trying them all.
  const hash = (ip: string) => createHmac('sha256', hashKey).update(ip).digest('hex')

  return {
    /** The two columns of a visit. */
    columns: (ip: string | null) => ({
      encrypted: ip && saveIp === 'encrypted' ? encrypt(ip) : null,
      hash: ip && saveIp === 'hash' ? hash(ip) : null,
    }),

    /** Scrambles a dedupe key, which can hold a user_id. */
    scramble: (text: string) => createHmac('sha256', dedupeKey).update(text).digest('hex'),

    /** The real IP of one visit, for the server only. Null if it wasn't saved that way. */
    async readIp(visitId: string) {
      const { rows } = await database.query('select ip_encrypted from platform_visitors.visits where visit_id = $1 and product = $2', [visitId, product])
      return rows[0]?.ip_encrypted ? decrypt(rows[0].ip_encrypted) : null
    },

    /** Turns saved IPs into hashes, or empties them. This can't be undone. Returns how many visits changed. */
    async convertIps(to: 'hash' | 'off', olderThanDays = 0) {
      const old = `product = $1 and started_at <= now() - make_interval(days => $2)`
      if (to === 'off') {
        const { rows } = await database.query(
          `update platform_visitors.visits set ip_encrypted = null, ip_hash = null where ${old} and (ip_encrypted is not null or ip_hash is not null) returning visit_id`,
          [product, olderThanDays],
        )
        return rows.length
      }
      let changed = 0
      for (;;) { // in small groups, so a big table is never locked for long
        const { rows } = await database.query(`select visit_id, ip_encrypted from platform_visitors.visits where ${old} and ip_encrypted is not null limit 500`, [product, olderThanDays])
        if (!rows.length) return changed
        await database.query(
          `update platform_visitors.visits v set ip_encrypted = null, ip_hash = n.hash
           from unnest($1::uuid[], $2::text[]) as n (visit_id, hash) where v.visit_id = n.visit_id`,
          [rows.map((r) => r.visit_id), rows.map((r) => hash(decrypt(r.ip_encrypted)))],
        )
        changed += rows.length
      }
    },
  }
}
export type Ips = ReturnType<typeof createIps>
