import { rupees } from '@pfg/brand'
import type { TwoBars as Tool } from '@pfg/contracts'
import { useState } from 'react'
import { Bars } from './Bars'

const MOST = 999_999_999 // what fits in the box

/** Sliders for one pile, less another. The numbers stay in this page's memory: never save them, send them or put them in a link. */
export function TwoBars({ tool: t, done }: { tool: Tool; done: () => void }) {
  const [amounts, setAmounts] = useState(() => t.inputs.map((x) => x.start))
  const total = (bar: number) => t.inputs.reduce((n, x, i) => n + (x.bar === bar ? amounts[i] : 0), 0)
  const totals: [number, number] = [total(0), total(1)]
  const left = totals[0] - totals[1]
  const change = (i: number, amount: number) => setAmounts((now) => now.map((n, k) => (k === i ? amount : n)))
  return (
    <>
      <h2>{t.title}</h2>
      <p>{t.lead} They stay on this page and are never saved.</p>
      <div className="ls-tool">
        <div className="ls-total">
          <p>{t.result} <b>{left < 0 && '−'}{rupees(Math.abs(left))}</b></p>
          <Bars names={t.bars} totals={totals} longest={Math.max(...totals)} />
        </div>
        <p className="ls-means" role="status">{left < 0 ? t.below.replaceAll('{gap}', rupees(-left)) : left ? t.above : t.zero}</p>
        {t.bars.map((bar, b) => (
          <fieldset key={bar}>
            <legend>{bar}</legend>
            {t.inputs.map((x, i) => x.bar === b && (
              <div key={x.id} className="ls-slide">
                <label htmlFor={x.id}>{x.label}</label>
                <Amount id={x.id} value={amounts[i]} change={(n) => change(i, n)} />
                <input type="range" aria-label={`${x.label}, slider`} aria-valuetext={rupees(amounts[i])} min={0} max={x.max} step={x.step} value={Math.min(x.max, amounts[i])} onChange={(e) => change(i, +e.target.value)} />
              </div>
            ))}
          </fieldset>
        ))}
        <button className="ls-link" onClick={() => setAmounts(t.inputs.map((x) => x.start))}>{t.reset}</button>
      </div>
      <div className="ls-bar"><button className="ls-go" onClick={done}>Finish the lesson</button></div>
    </>
  )
}

/** The exact amount. Commas come back when the person leaves the box, so they never jump while typing. */
function Amount({ id, value, change }: { id: string; value: number; change: (n: number) => void }) {
  const [typing, setTyping] = useState(false)
  return (
    <span className="ls-amount">₹<input id={id} inputMode="numeric" autoComplete="off" value={typing ? value || '' : rupees(value).slice(1)}
      onFocus={() => setTyping(true)} onBlur={() => setTyping(false)}
      onChange={(e) => change(Math.min(MOST, +e.target.value.replace(/\D/g, '')))} /></span>
  )
}
