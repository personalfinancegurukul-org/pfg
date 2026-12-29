import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { ADVICE, SAMPLE, amount, assess, formatAmount, lasts, readAnswers, type Answers, type Key } from '../apps/website-new/src/lib/health.ts'

const base: Answers = {
  name: '', age: 30, income: [50000, 0, 0, 0, 0], costs: [15000], people: [], loans: [], card: 'none', cardDue: 0, cardLimit: 0,
  ownHealth: 0, workHealth: 0, life: 0, invested: [0], investMonthly: 0, emergency: 0, goals: [],
}
const amma = { name: 'Amma', cost: 0 }
const find = (change: Partial<Answers>, key: Key) => assess({ ...base, ...change }).points.find((p) => p.key === key)!
const status = (change: Partial<Answers>, key: Key) => find(change, key).status

test('amounts: Indian commas, decimals and stray characters', () => {
  assert.equal(formatAmount('100000'), '1,00,000')
  assert.equal(formatAmount('₹1,500.50'), '1,500.50') // not ₹1,50,050
  assert.equal(formatAmount('0'), '0')
  assert.equal(formatAmount('abc'), '')
  assert.equal(amount('1,500.50'), 1500.5)
  assert.equal(amount(undefined), 0)
})

test('the month: ₹20 of every ₹100 kept is going well', () => {
  assert.equal(status({ costs: [60000] }, 'month'), 'fix')
  assert.equal(status({ costs: [40500] }, 'month'), 'care')
  assert.equal(status({ costs: [40000] }, 'month'), 'good')
  assert.equal(status({ income: [0] }, 'month'), 'fix')
  // people and EMIs count as costs
  assert.match(find({ costs: [40000], people: [{ name: '', cost: 6000 }], loans: [{ left: 1, emi: 5000 }] }, 'month').title, /₹1,000 more/)
})

test('credit card', () => {
  assert.equal(status({ card: 'part', cardDue: 20000 }, 'card'), 'fix')
  assert.match(find({ card: 'part', cardDue: 20000 }, 'card').why!, /₹700/)
  assert.equal(status({ card: 'part' }, 'card'), 'care')
  assert.equal(status({ card: 'full', cardDue: 31, cardLimit: 100 }, 'card'), 'care')
  assert.equal(status({ card: 'full', cardDue: 30, cardLimit: 100 }, 'card'), 'good')
  assert.equal(status({}, 'card'), 'good')
})

test('emergency money: 3 months, or 6 with family or changing income', () => {
  assert.equal(status({ emergency: 45000 }, 'emergency'), 'good')
  assert.equal(status({ emergency: 45000, people: [amma] }, 'emergency'), 'care')
  assert.equal(status({ emergency: 45000, income: [0, 50000] }, 'emergency'), 'care')
  assert.equal(status({ emergency: 14000 }, 'emergency'), 'fix')
  assert.equal(status({}, 'emergency'), 'fix')
})

test('health and life cover', () => {
  assert.equal(status({}, 'health'), 'fix')
  assert.equal(status({ workHealth: 1000000 }, 'health'), 'care')
  assert.equal(status({ ownHealth: 300000 }, 'health'), 'care')
  assert.equal(status({ ownHealth: 500000 }, 'health'), 'good')
  assert.equal(status({}, 'life'), 'good') // no family, no loans
  assert.equal(status({ people: [amma] }, 'life'), 'fix')
  assert.equal(status({ people: [amma], life: 1000000 }, 'life'), 'care')
  assert.equal(status({ people: [amma], life: 6000000 }, 'life'), 'good') // 10 years of ₹50,000 a month
  assert.equal(status({ people: [amma], age: 62 }, 'life'), 'good')
  assert.equal(status({ loans: [{ left: 100000, emi: 0 }] }, 'life'), 'care')
  assert.match(find({ people: [amma] }, 'life').title, /^Amma depends on/)
  assert.match(find({ people: [amma, { name: 'Kabir', cost: 0 }] }, 'life').title, /^Amma and Kabir depend on/)
  assert.match(find({ people: [amma, { name: '', cost: 0 }] }, 'life').title, /^Your family depends on/)
})

test('loans, goals and investing', () => {
  const emi = (n: number) => status({ loans: [{ left: 1, emi: n }] }, 'loans')
  assert.deepEqual([emi(20500), emi(20000), emi(15000)], ['fix', 'care', 'good'])
  assert.equal(status({ loans: [{ left: 1, emi: 1 }], income: [0] }, 'loans'), 'fix')
  assert.equal(status({}, 'goals'), 'care')
  assert.equal(status({ goals: [{ cost: 120000, years: 1 }] }, 'goals'), 'good')
  assert.equal(status({ goals: [{ cost: 10000000, years: 1 }] }, 'goals'), 'care')
  assert.equal(status({ investMonthly: 5000 }, 'invest'), 'good')
  assert.equal(status({ age: 62, invested: [1] }, 'invest'), 'good')
})

test('how long money lasts, in plain words', () => {
  assert.equal(lasts(0.02), 'less than a day')
  assert.equal(lasts(1 / 30 + 0.001), 'about 1\u00a0day')
  assert.equal(lasts(0.73), 'about 21\u00a0days')
  assert.equal(lasts(2.5), 'about 2½ months')
  assert.equal(lasts(40), 'more than 2 years')
})

test('the sample report: most urgent first, and empty rows are ignored', () => {
  const { points, months } = assess(readAnswers(SAMPLE))
  assert.deepEqual(points.map((p) => p.key), ['card', 'emergency', 'life', 'month', 'health', 'goals', 'invest', 'loans'])
  assert.equal(lasts(months), 'about 21\u00a0days')
  assert.equal(readAnswers({ fields: {}, people: [{ id: 1 }], loans: [{ id: 2, type: 'Home' }], goals: [{ id: 3 }] }).people.length, 0)
})

test('every lesson we point to is on the road, where we say', () => {
  const road = JSON.parse(readFileSync(new URL('../packages/content/src/road.json', import.meta.url), 'utf8'))
  for (const { lesson, place } of Object.values(ADVICE))
    assert.ok(road[place].modules.some((m: any) => m.title === lesson), lesson)
})
