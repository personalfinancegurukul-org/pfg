import { createHash } from 'node:crypto'
import { existsSync, readFileSync, readdirSync } from 'node:fs'

const root = new URL('../../../../', import.meta.url)
type Query = { query(sql: string, values?: unknown[]): Promise<{ rows: any[] }>; exec?(sql: string): Promise<unknown> }

/** Every table file: the platform first, then each module. Each is run once, in this order. */
export function tableFiles() {
  const modules = readdirSync(new URL('apps/backend/src/modules/', root)).sort().map((m) => `apps/backend/src/modules/${m}/tables/`)
  return ['platform/auth/tables/', 'platform/visitors/tables/', ...modules]
    .filter((folder) => existsSync(new URL(folder, root)))
    .flatMap((folder) => readdirSync(new URL(folder, root)).filter((f) => f.endsWith('.sql')).sort().map((f) => folder + f))
    .map((file) => {
      const sql = readFileSync(new URL(file, root), 'utf8')
      return { file, sql, hash: createHash('sha256').update(sql).digest('hex') }
    })
}

/** The files this database doesn't have yet. Stops if one that already ran was edited or is gone. */
export async function newFiles(db: Query) {
  const known = (await db.query("select to_regclass('pfg_database.table_files') is not null as yes")).rows[0].yes
  const ran = new Map<string, string>(known ? (await db.query('select file, hash from pfg_database.table_files')).rows.map((r) => [r.file, r.hash]) : [])
  const files = tableFiles()
  for (const { file, hash } of files) if (ran.has(file) && ran.get(file) !== hash) throw new Error(`${file} changed after it ran. Put it back, and add a new numbered file instead`)
  for (const file of ran.keys()) if (!files.some((f) => f.file === file)) throw new Error(`${file} ran on this database, but isn't in this copy of the code. Get the latest code first`)
  return files.filter((f) => !ran.has(f.file))
}

/** Runs them. Call it inside a transaction, so all of them work or none do. */
export async function runNewFiles(db: Query, wait = true) {
  if (wait) await db.query('select pg_advisory_xact_lock(1)') // two updates at once wait for each other
  await db.query('create schema if not exists pfg_database')
  // which files ran. Not in "public": hosts such as Supabase open that one to the internet
  await db.query('create table if not exists pfg_database.table_files (file text primary key, hash text not null, ran_at timestamptz not null default now())')
  await db.query('alter table pfg_database.table_files enable row level security')
  const files = await newFiles(db)
  for (const { file, sql, hash } of files) {
    await (db.exec ? db.exec(sql) : db.query(sql))
    await db.query('insert into pfg_database.table_files (file, hash) values ($1, $2)', [file, hash])
  }
  return files.map((f) => f.file)
}
