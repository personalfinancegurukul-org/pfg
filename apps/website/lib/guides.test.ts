import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import test from 'node:test'
import { ARTICLES } from './articles/index.ts'
import { GROUPS } from './group-names.ts'
import { GUIDES } from './guides.ts'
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
    assert.ok(existsSync(`public/art/${g.art}.svg`), g.art)
    assert.ok(g.title.endsWith(g.end) && g.title.length <= 36 && g.about.length <= 160, slug)
  }
})
test('articles link to real guides and official pages', () => {
  for (const [slug, a] of Object.entries(ARTICLES)) {
    assert.ok(!existsSync(`app/(site)/guides/${slug}`), `${slug} has two pages`)
    assert.ok(a.next.length && a.next.every((n) => n in GUIDES && n !== slug), `${slug}: ${a.next}`)
    assert.ok(a.sources.length && a.sources.every(([, link]) => link.startsWith('https://')), slug)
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
