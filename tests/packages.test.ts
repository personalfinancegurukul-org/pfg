import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { test } from 'node:test'
import { rupees } from '../packages/brand/src/money.ts'
import { road } from '../packages/content/src/index.ts'
import { GUESSES, inWords, nearest, nextLine, waitFor } from '../apps/webapp/src/features/lesson/tank/sums.ts'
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

test('money is written the Indian way', () => assert.deepEqual([rupees(100000), rupees(-2000)], ['₹1,00,000', '−₹2,000']))

const sum = (cards: { amount: number }[]) => cards.reduce((n, c) => n + c.amount, 0)
const stories = modules.flatMap((f) => f.module.topics).flatMap((t) => t.stages).flatMap((s) => (s.type === 'watch' && s.story ? [s.story] : []))

test('each story can be played to its end, and its words match its sums', () => {
  assert.equal(stories.length, 6) // five for module 1.1, and Arnav's ₹80,000, which waits in module 1.2
  for (const { play: g, choices } of stories) {
    assert.equal(choices.length, 3)
    if (g.kind === 'pay') {
      assert.ok(g.short[0].includes(rupees(sum(g.cards) - g.piles[0].amount)))
      assert.ok(g.end[0].includes(rupees(g.late.amount - g.piles[1].amount)))
    }
    if (g.kind === 'sort') assert.ok(g.cards.every((c) => g.buckets.some((b) => b.id === c.bucket)))
    if (g.kind === 'scale') {
      const side = (s: string) => sum(g.cards.filter((c) => c.side === s))
      assert.ok(g.end[0].includes('−' + rupees(side('owes') - side('owns'))))
    }
    if (g.kind === 'trim') assert.ok(sum(g.cards.filter((c) => !c.no)) >= g.need && g.hint[0].includes(rupees(g.need)))
  }
})

test('every drawing a story names is there', () => {
  const art = (file: string) => assert.ok(existsSync(new URL(`../apps/webapp/src/features/lesson/art/${file}.svg`, import.meta.url)), file)
  for (const s of stories) {
    art(`scenes/${s.scene}`)
    for (const c of [...(s.play.kind === 'news' ? s.play.cards.flatMap((n) => n.bills) : s.play.cards), ...s.choices, ...(s.play.kind === 'pay' ? [s.play.late] : s.play.kind === 'chain' ? [s.play.first] : [])]) art(`icons/${c.icon}`)
    if (s.play.kind === 'sort') s.play.buckets.forEach((b) => art(`icons/bucket-${b.id}`))
  }
})

test('a sorting question has a drawing for every answer and every thing', () => {
  for (const q of modules.flatMap((f) => f.module.topics).flatMap((t) => t.stages).flatMap((s) => (s.type === 'quiz' ? s.items : []))) {
    if (q.type !== 'sort' || !q.icons) continue
    assert.deepEqual([q.icons.choices.length, q.icons.items.length], [q.choices.length, q.items.length], q.question)
    for (const name of [...q.icons.choices, ...q.icons.items]) assert.ok(existsSync(new URL(`../apps/webapp/src/features/lesson/art/icons/${name}.svg`, import.meta.url)), name)
  }
})

test('the numbers in a tool fit its sliders', () => {
  for (const s of modules.flatMap((f) => f.module.topics).flatMap((t) => t.stages)) {
    if (s.type !== 'play') continue
    for (const { twoBars: tool } of s.items) if (tool) assert.ok(tool.below.includes('{gap}') && tool.inputs.every((x) => tool.bars[x.bar] && x.start <= x.max && x.start % x.step === 0 && x.max % x.step === 0))
  }
})

test('a ready video has our own cover, so YouTube learns nothing before someone taps play', () => {
  for (const v of modules.flatMap((f) => f.module.topics).flatMap((t) => t.stages).flatMap((s) => (s.type === 'watch' ? s.items : [])))
    if (v.video !== 'upcoming') assert.ok(v.picture && existsSync(new URL(`../apps/webapp/src/features/lesson/art/covers/${v.picture}.jpg`, import.meta.url)), v.title)
})

test('the water tank does its sums right', () => {
  assert.deepEqual([0, 0.1, 1 / 30, 1, 40000 / 30000, 2.5, 6, 14.2].map(inWords), ['Less than a day', '3 days', '1 day', '1 month', '1 month and 10 days', '2 months and 15 days', '6 months', '14 months'])
  GUESSES.forEach((g, i) => assert.equal(nearest(g.months), i, g.text))
  assert.deepEqual([0, 0.99, 1, 3, 6].map(nextLine), [1, 1, 3, 6, undefined])
  assert.deepEqual([waitFor(3, 30000, 40000, 2000), waitFor(1, 30000, 0, 0)], [25, undefined])
})

test('a hint never gives the answer away', () => {
  for (const q of modules.flatMap((f) => f.module.topics).flatMap((t) => t.stages).flatMap((s) => (s.type === 'quiz' ? s.items : [])))
    if (q.type === 'choice' && q.clue) assert.ok(!q.clue.toLowerCase().includes(q.options[q.answer].toLowerCase()) && q.clue.length <= 70, q.clue)
})
