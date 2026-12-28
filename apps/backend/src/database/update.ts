// Runs every table file that hasn't run yet: auth first, then each module. Start it with: npm run db
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { database, pool } from './index.ts'

const root = new URL('../../../../', import.meta.url)
const modules = readdirSync(new URL('apps/backend/src/modules/', root)).map((m) => `apps/backend/src/modules/${m}/tables/`)
const files = ['platform/auth/tables/', ...modules]
  .filter((folder) => existsSync(new URL(folder, root)))
  .flatMap((folder) => readdirSync(new URL(folder, root)).filter((f) => f.endsWith('.sql')).sort().map((f) => folder + f))

try {
  await database.transaction(async (db) => {
    await db.query('select pg_advisory_xact_lock(1)') // two updates at once wait for each other
    await db.query('create table if not exists public.table_files (file text primary key, hash text not null, ran_at timestamptz not null default now())')
    const ran = new Map((await db.query('select file, hash from public.table_files')).rows.map((r) => [r.file, r.hash]))
    for (const file of files) {
      const sql = readFileSync(new URL(file, root), 'utf8')
      const hash = createHash('sha256').update(sql).digest('hex')
      if (ran.get(file) === hash) continue
      if (ran.has(file)) throw new Error(`${file} changed after it ran. Add a new numbered file instead`)
      await db.query(sql)
      await db.query('insert into public.table_files (file, hash) values ($1, $2)', [file, hash])
      console.log(`Added ${file}`)
    }
  })
  console.log('Database is up to date')
} catch (error) {
  console.error('Database not updated:', error instanceof Error ? error.message : error)
  process.exitCode = 1
} finally {
  await pool.end()
}
