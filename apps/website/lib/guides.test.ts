import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import test from 'node:test'
import { GAINS } from './gains.ts'
import { ARTICLES } from './articles/index.ts'
import { GROUPS } from './group-names.ts'
import { GUIDES, recommend } from './guides.ts'
import { extraCost, monthly, once, pot, sweep, youPay } from './guide-sums.ts'

const near = (a: number, b: number) => assert.ok(Math.abs(a - b) <= Math.abs(b) * 0.005, `${a} is not about ${b}`)

test('the figures written in the guides', () => {
  near(monthly(2000, 30), 3661000) // ₹36.6 lakh
  near(monthly(2000, 20), 1336000) // ₹13.4 lakh
  near(once(100000, 10, 8), 216000)
  near(once(100000, 20) - once(100000, 19), 46300) // the 20th year alone
  near(once(10000, 12, 3.5), 15100) // card dues, 12 months at 3.5% a month
  near(extraCost(100000, 20), 94300)
  near(pot(40000, 25, 6).then, 171700)
  near(pot(40000, 25, 6).pot, 51500000) // ₹5.15 crore
  assert.equal(pot(40000, 25, 6).today, 12000000)
  assert.equal(12800 + 6500 + 1500 + 3000 + 6200, 30000)
})
test('the Rule of 72 is close at the rates in the welcome article', () => {
  for (const rate of [4, 8, 12]) assert.ok(Math.abs(once(100000, 72 / rate, rate) - 200000) < 4000) // a quick estimate: within 2%
})
test('auto sweep', () => {
  assert.equal(sweep(80000), 45000)
  assert.equal(sweep(50000), 0) // only above the limit
  assert.equal(sweep(52000), 15000)
  assert.equal(45000 * (6 - 2.5) / 100, 1575)
})
test('hospital bills', () => {
  assert.equal(youPay(800000, 500000), 300000)
  assert.equal(youPay(200000, 500000), 0)
  assert.equal(youPay(200000, 500000, 20), 40000)
})
test('every guide has a page, a picture and a title Google can show', () => {
  for (const [slug, g] of Object.entries(GUIDES)) {
    assert.ok(slug in ARTICLES || existsSync(`app/(site)/guides/${slug}/page.tsx`), slug)
    assert.ok(g.group in GROUPS, slug)
    assert.ok(existsSync(`public/art/guide/${slug}.svg`), slug)
    assert.ok(g.title.endsWith(g.end) && g.title.length <= 36 && g.about.length <= 160, slug)
  }
})
test('articles link to real guides and official pages', () => {
  for (const [slug, a] of Object.entries(ARTICLES)) {
    assert.ok(!existsSync(`app/(site)/guides/${slug}`), `${slug} has two pages`)
    assert.ok(a.next.length && a.next.every((n) => n in GUIDES && n !== slug), `${slug}: ${a.next}`)
    assert.ok(a.sources.every(([, link]) => link.startsWith('https://')), slug)
    assert.ok(!a.says || existsSync(`public/art/face-${a.says[0].toLowerCase()}.svg`), slug)
  }
})
test('credit card bill of ₹20,000 at 3.5% a month', () => {
  let owed = 20000, paid = 0, months = 0
  while (owed > 0) { owed *= 1.035; const pay = Math.min(2000, owed); owed -= pay; paid += pay; months++ }
  assert.equal(months, 13)
  near(paid, 25000)
  owed = 20000, paid = 0
  for (let i = 0; i < 12; i++) { owed *= 1.035; paid += owed * 0.05; owed *= 0.95 }
  near(owed, 16300)
  near(paid, 11300)
})
// Topics the first guides in lib/guides.ts answer
const FIRST = 'T001 T004 T006 T009 T021 T022 T023 T025 T030 T058 T059 T073 T074 T080 T095 T144 T146'
test('every one of the 150 topics has a guide', () => {
  const done = [FIRST, ...Object.values(ARTICLES).map((a) => a.covers)].join(' ').split(' ')
  const missing = Array.from({ length: 150 }, (_, i) => `T${String(i + 1).padStart(3, '0')}`).filter((t) => !done.includes(t))
  assert.deepEqual(missing, [])
})
test('sums in the articles are right', () => {
  const emi = (loan: number, rate: number, months: number) => (loan * rate / 12) / (1 - (1 + rate / 12) ** -months)
  const newTax = (income: number) => income <= 12e5 ? 0 : 1.04 * [0, .05, .1, .15, .2, .25, .3].reduce((sum, rate, i) => sum + rate * Math.max(0, Math.min(income, i < 6 ? (i + 1) * 4e5 : income) - i * 4e5), 0)
  const yearly = (amount: number, rate: number, years: number) => amount * ((1 + rate) ** years - 1) / rate * (1 + rate)
  const near = (got: number, said: number, by: number) => assert.ok(Math.abs(got - said) <= by, `${got}, article says ${said}`)
  near(emi(30e5, .085, 240), 26035, 1)
  near(emi(1e5, .14, 12) * 12, 107700, 60)
  near(emi(1e5, .14, 36), 3420, 5)
  near(emi(3e4, .16, 12) * 12, 32660, 10)
  near(emi(25e5, .0925, 180), 25730, 1)
  near(emi(25e5, .0825, 180), 24254, 1)
  near(emi(48e5, .085, 240), 41660, 10)
  near(newTax(1425000), 97500, 1)
  near(newTax(1525000) - newTax(1425000), 15600, 1)
  near(newTax(3025000) - newTax(2925000), 31200, 1)
  near(yearly(60000, .071, 15), 16.3e5, 5000)
  near(yearly(60000, .065 * .792, 15), 13.8e5, 5000)
  near(yearly(60000, .082, 15) * 1.082 ** 6, 28.7e5, 5000)
  assert.equal(800000 - 67240 - 50400, 682360)
  assert.equal(9e5 * .074 / 12, 5550)
  assert.equal(10e5 * .082 / 4, 20500)
})
test('recommended guides start with the chosen ones and never repeat', () => {
  for (const [slug, a] of Object.entries(ARTICLES)) {
    const list = recommend(slug, a.next)
    assert.deepEqual(list.slice(0, a.next.length), a.next, slug)
    assert.ok(!list.includes(slug) && new Set(list).size === list.length && list.length >= 3, slug)
  }
})
test('the welcome guide says what each of the 48 modules gives', () => {
  const road = JSON.parse(readFileSync('lib/road.json', 'utf8'))
  assert.deepEqual(GAINS.map((g) => g.length), road.map((p: { modules: unknown[] }) => p.modules.length))
})
