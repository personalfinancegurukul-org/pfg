// The tables must be the same everywhere, also on a host such as Supabase that already has a schema called "auth".
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PGlite } from '@electric-sql/pglite'
import { newFiles, runNewFiles, tableFiles } from '../apps/backend/src/database/table-files.ts'

test('all table files run once, next to a host’s own auth schema', async (t) => {
  const db = new PGlite()
  t.after(() => db.close())
  await db.exec('create schema auth; create table auth.users (id uuid primary key); create table auth.sessions (id uuid primary key)')
  assert.equal((await runNewFiles(db)).length, tableFiles().length)
  assert.deepEqual(await runNewFiles(db), [], 'a second time changes nothing')

  const { rows } = await db.query<{ name: string; locked: boolean }>(`select n.nspname || '.' || c.relname as name, c.relrowsecurity as locked from pg_class c join pg_namespace n on n.oid = c.relnamespace
    where c.relkind = 'r' and n.nspname not in ('pg_catalog', 'information_schema', 'auth')`)
  assert.equal(rows.length, 19)
  assert.deepEqual(rows.filter((r) => !r.locked || r.name.startsWith('public.')), [])
  assert.equal((await db.query('select column_name from information_schema.columns where table_schema = $1', ['auth'])).rows.length, 2, 'the host’s own tables are untouched')

  const links = await db.query<{ link: string }>(`select c.conrelid::regclass || ' ' || c.conname as link from pg_constraint c where c.contype = 'f' and not exists
    (select from pg_index i where i.indrelid = c.conrelid and (i.indkey::int2[])[0:cardinality(c.conkey) - 1] @> c.conkey)`)
  assert.deepEqual(links.rows, [], 'every link between tables has an index')
})

test('a table file that already ran can’t be edited or lost', async (t) => {
  const db = new PGlite()
  t.after(() => db.close())
  await runNewFiles(db)
  await db.query("insert into pfg_database.table_files (file, hash) values ('gone.sql', 'x')")
  await assert.rejects(newFiles(db), /isn't in this copy/)
  await db.query("delete from pfg_database.table_files where file = 'gone.sql'")
  await db.query("update pfg_database.table_files set hash = 'x' where file like '%001_progress.sql'")
  await assert.rejects(newFiles(db), /changed after it ran/)
})
