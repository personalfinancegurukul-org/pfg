import { createHmac, hkdfSync } from 'node:crypto'
import type { Settings } from '../settings.ts'

/** Scrambles dedupe keys, and empties old IPs. */
export function createIps({ secret, product, database }: Settings) {
  const dedupeKey = Buffer.from(hkdfSync('sha256', secret, product, 'visitors:dedupe', 32))

  return {
    /** Scrambles a dedupe key, which can hold a user_id. */
    scramble: (text: string) => createHmac('sha256', dedupeKey).update(text).digest('hex'),

    /** Empties the saved IPs of old visits. This can't be undone. Returns how many visits changed. */
    async deleteIps(olderThanDays = 0) {
      const { rows } = await database.query(
        'update platform_visitors.visits set ip = null where product = $1 and started_at <= now() - make_interval(days => $2) and ip is not null returning visit_id', [product, olderThanDays])
      return rows.length
    },
  }
}
export type Ips = ReturnType<typeof createIps>
