import assert from 'node:assert/strict'
import { test } from 'node:test'
import { rupees } from '../packages/brand/src/money.ts'
import { road } from '../packages/content/src/index.ts'
import { modules } from '../packages/content/src/lessons.ts'

test('the road has 6 levels, 48 modules and 397 topics', () => {
  const modules = road.flatMap((level) => level.modules)
  assert.deepEqual([road.length, modules.length, modules.flatMap((m) => m.topics).length], [6, 48, 397])
})

test('every module has its lessons in a file, with the same titles as the road', () => {
  assert.deepEqual(modules.map((f) => [f.level.name, f.module.title, f.module.topics.map((t) => t.title)]), road.flatMap((l) => l.modules.map((m) => [l.name, m.title, m.topics])))
  const ids = modules.flatMap((f) => [f.module.id, ...f.module.topics.map((t) => t.id)])
  assert.equal(new Set(ids).size, ids.length)
})

test('money is written the Indian way', () => assert.equal(rupees(100000), '₹1,00,000'))
