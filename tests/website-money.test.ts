import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { QUESTIONS, SCAM_LESSON, STYLES, result } from '../apps/website-new/src/lib/money.ts'

const road = JSON.parse(readFileSync(new URL('../packages/content/src/road.json', import.meta.url), 'utf8'))

test('Money Style Quiz: style, ties and first lesson', () => {
  assert.equal(result([0, 0, 1, 0, 2, 0]).style, 0)
  assert.equal(result([3, 2, 2, 0, 3, 0]).style, 3) // two each: the first chosen wins
  assert.equal(result([2, 2, 2, 0, 2, 0]).lesson, STYLES[2].lesson)
  assert.equal(result([2, 2, 2, 9, 2, 0]).lesson, STYLES[1].lesson)
  assert.equal(result([2, 2, 2, 9, 2, 9]).lesson, SCAM_LESSON)
  for (const i of [0, 1, 2, 4]) assert.deepEqual(QUESTIONS[i].options.map((o) => o[1]).sort(), [0, 1, 2, 3])
})

test('the road has every module and topic, and each suggested lesson is where we say', () => {
  const modules = road.flatMap((p: any) => p.modules)
  assert.deepEqual([road.length, modules.length, modules.flatMap((m: any) => m.topics).length], [6, 48, 397])
  for (const { title, place } of [SCAM_LESSON, ...STYLES.map((s) => s.lesson)])
    assert.ok(road[place].modules.some((m: any) => m.title === title), title)
})
