'use client'
import { useState } from 'react'
import { GROWTH, RETIRED, extraCost, monthly, pot, sweep, youPay } from '@/lib/guide-sums'
import { PRICE_RISE, count, short } from '@/lib/health'
import { rupees } from '@/lib/money'

type Slider = { label: string; min: number; max: number; step: number; start: number; years?: boolean }
type Demo = { sliders: Slider[]; says: (v: number[]) => string; lines?: (v: number[]) => [string, string][]; note: string }
const money = (label: string, min: number, max: number, step: number, start: number): Slider => ({ label, min, max, step, start })
const time = (label: string, min: number, max: number, start: number): Slider => ({ label, min, max, step: 1, start, years: true })

const DEMOS = {
  daily: {
    sliders: [money('Small spends in a day', 0, 1000, 10, 150)],
    says: ([d]) => `That’s ${rupees(d * 365)} a year.`,
    lines: ([d]) => [['In a week', rupees(d * 7)], ['In 30 days', rupees(d * 30)]],
    note: 'Tea, snacks, autos, delivery fees. If you spend it every day.',
  },
  split: {
    sliders: [money('Pay that reaches your bank', 10000, 200000, 1000, 30000)],
    says: ([p]) => `Save ${rupees(Math.round(p * 0.2))} a month.`,
    lines: ([p]) => [['Needs, 50%', rupees(Math.round(p * 0.5))], ['Wants, 30%', rupees(Math.round(p * 0.3))], ['Savings, 20%', rupees(Math.round(p * 0.2))]],
    note: 'A starting point, not a law. Change the shares to fit your home.',
  },
  grow: {
    sliders: [money('You save each month', 500, 20000, 500, 2000), time('For how long', 1, 40, 20)],
    says: ([m, y]) => `It could become about ${short(monthly(m, y))}.`,
    lines: ([m, y]) => [['You put in', short(m * 12 * y)], ['Growth', short(monthly(m, y) - m * 12 * y)]],
    note: `We assumed ${GROWTH}% growth a year. Real growth changes, and isn’t promised.`,
  },
  cost: {
    sliders: [money('You put in once', 10000, 1000000, 10000, 100000), time('For how long', 1, 30, 20)],
    says: ([a, y]) => `A fund that costs 1% more could take about ${short(extraCost(a, y))}.`,
    note: `We assumed ${GROWTH}% growth a year before the extra cost. Real growth changes, and can be a loss.`,
  },
  sweep: {
    sliders: [money('Money in your savings account', 0, 300000, 5000, 80000)],
    says: ([b]) => (sweep(b) ? `${rupees(sweep(b))} would move to an FD.` : 'Nothing moves. You’re under the limit.'),
    lines: ([b]) => [['Stays in savings', rupees(b - sweep(b))], ['Earns the FD rate', rupees(sweep(b))]],
    note: 'With one big bank’s limits in December 2026: over ₹50,000, it leaves at least ₹35,000. Yours may differ.',
  },
  bill: {
    sliders: [money('Hospital bill', 50000, 2000000, 50000, 800000), money('Your cover for the year', 100000, 2000000, 100000, 500000)],
    says: ([b, c]) => (youPay(b, c) ? `You’d pay at least ${short(youPay(b, c))}.` : 'Your cover is big enough for this bill.'),
    note: 'Before any co-pay, room limit or cost the policy leaves out. Example figures.',
  },
  retire: {
    sliders: [money('What you need each month today', 10000, 200000, 5000, 40000), time('Years until you stop work', 1, 40, 25)],
    says: ([n, y]) => `You’d need about ${short(pot(n, y, PRICE_RISE).pot)}.`,
    lines: ([n, y]) => [['Each month by then', short(pot(n, y, PRICE_RISE).then)], ['The same pot at today’s prices', short(pot(n, y, PRICE_RISE).today)]],
    note: `We assumed prices rise ${PRICE_RISE}% a year, ${RETIRED} years without work, and savings that then grow only as fast as prices.`,
  },
} satisfies Record<string, Demo>

/** The slider at the top of a guide. Nothing typed here is saved or sent. */
export function GuideDemo({ kind }: { kind: keyof typeof DEMOS }) {
  const demo: Demo = DEMOS[kind]
  const [values, setValues] = useState(demo.sliders.map((s) => s.start))
  return (
    <div className="demo">
      <p className="r" aria-live="polite">{demo.says(values)}</p>
      {demo.lines && <dl className="dl">{demo.lines(values).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
      {demo.sliders.map((s, i) => {
        const shown = s.years ? count(values[i], 'year') : rupees(values[i])
        return (
          <div key={s.label}>
            <label htmlFor={`g${i}`}><span>{s.label}</span><output htmlFor={`g${i}`}>{shown}</output></label>
            <input id={`g${i}`} type="range" min={s.min} max={s.max} step={s.step} value={values[i]} aria-valuetext={shown} onChange={(e) => setValues(values.map((v, j) => (j === i ? +e.target.value : v)))} />
          </div>
        )
      })}
      <small>{demo.note}</small>
    </div>
  )
}
