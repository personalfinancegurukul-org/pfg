import type { Settings } from '../settings.ts'

/** Settings the browser may see. Never put a secret here. */
export type Config = {
  tracking_enabled: boolean
  /** Empty means every event in the product's list. */
  allowed_events: string[] | null
  batch_size: number
  flush_seconds: number
}
const NORMAL: Config = { tracking_enabled: true, allowed_events: null, batch_size: 10, flush_seconds: 10 }

/** Settings that change without a release. Each copy of the backend asks the database again after 30 seconds. */
export function createConfig({ database, product }: Settings) {
  let saved: { version: number; settings: Config; until: number } | undefined

  async function current() {
    if (saved && saved.until > Date.now()) return saved
    const { rows } = await database.query('select version, settings from platform_visitors.tracking_config where product = $1', [product])
    return (saved = { version: rows[0]?.version ?? 0, settings: { ...NORMAL, ...rows[0]?.settings }, until: Date.now() + 30_000 })
  }

  /** Changes some settings and keeps the others. For a command or an admin page: check who may do this first. */
  async function changeConfig(change: Partial<Config>) {
    const whole = (n: unknown, least: number, most: number) => n === undefined || (Number.isInteger(n) && (n as number) >= least && (n as number) <= most)
    const names = change.allowed_events
    if (Object.keys(change).some((k) => !(k in NORMAL)) || (change.tracking_enabled !== undefined && typeof change.tracking_enabled !== 'boolean')) throw new Error('Unknown tracking setting')
    if (names && !(Array.isArray(names) && names.every((n) => typeof n === 'string'))) throw new Error('allowed_events is a list of names')
    if (!whole(change.batch_size, 1, 20) || !whole(change.flush_seconds, 1, 300)) throw new Error('batch_size is 1 to 20, flush_seconds is 1 to 300')
    await database.query(
      `insert into platform_visitors.tracking_config (product, settings) values ($1, $2)
       on conflict (product) do update set settings = tracking_config.settings || excluded.settings, version = tracking_config.version + 1, updated_at = now()`,
      [product, JSON.stringify(change)],
    )
    saved = undefined
  }
  return { current, changeConfig }
}
export type Configs = ReturnType<typeof createConfig>
