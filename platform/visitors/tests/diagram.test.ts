import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { test } from 'node:test'
import { PGlite } from '@electric-sql/pglite'

test('the ER diagram in README.md shows every table and column, and nothing else', async (t) => {
  const db = new PGlite()
  t.after(() => db.close())
  const tables = new URL('../tables/', import.meta.url)
  for (const file of readdirSync(tables).sort()) await db.exec(readFileSync(new URL(file, tables), 'utf8'))
  const { rows } = await db.query<{ name: string }>(`select table_name || '.' || column_name as name from information_schema.columns where table_schema = 'platform_visitors'`)

  const drawing = readFileSync(new URL('../README.md', import.meta.url), 'utf8').match(/```mermaid\n([\s\S]*?)\n```/)![1]
  const drawn = [...drawing.matchAll(/^ {2}(\w+) \{\n([\s\S]*?)\n {2}\}/gm)].flatMap(([, table, columns]) => columns.split('\n').map((line) => `${table}.${line.trim().split(' ')[1]}`))
  assert.deepEqual(drawn.sort(), rows.map((r) => r.name).sort(), 'Change the diagram in README.md, then er-diagram.png')
})
