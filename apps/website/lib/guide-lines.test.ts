import assert from 'node:assert/strict'
import test from 'node:test'
import { LINES } from './guide-lines.ts'
import { GUIDES } from './guides.ts'

test('every guide has one short line for its card', () => {
  assert.deepEqual(Object.keys(LINES).sort(), Object.keys(GUIDES).sort())
  for (const [slug, line] of Object.entries(LINES)) assert.ok(line.length <= 26 && !line.endsWith('.'), `${slug}: ${line.length} letters`)
})
