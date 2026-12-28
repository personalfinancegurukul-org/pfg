import assert from 'node:assert/strict'
import { test } from 'node:test'
import { rupees } from '../packages/brand/src/money.ts'
import { road } from '../packages/content/src/index.ts'

test('the road has 6 levels, 48 modules and 397 topics', () => {
  const modules = road.flatMap((level) => level.modules)
  assert.deepEqual([road.length, modules.length, modules.flatMap((m) => m.topics).length], [6, 48, 397])
})

test('money is written the Indian way', () => assert.equal(rupees(100000), '₹1,00,000'))
