'use client'
import { useState } from 'react'
import { lasts } from '@/lib/health'
import { rupees } from '@/lib/money'
import { MoneyHouse } from './MoneyHouse'

export function TankDemo() {
  const [have, setHave] = useState(40000)
  const [need, setNeed] = useState(40000)
  const months = have / need
  return (
    <div className="demo">
      <MoneyHouse house={{ tank: Math.min(1, months / 6), health: true, life: false, leak: false, income: false, sacks: 1, garden: 1, kites: 1, people: 3 }} />
      <p className="r" aria-live="polite">{have ? `You’d be okay for ${lasts(months)}.` : 'You’d have nothing to fall back on.'}</p>
      <label htmlFor="have"><span>Money you could use today</span><output htmlFor="have">{rupees(have)}</output></label>
      <input id="have" type="range" min={0} max={300000} step={5000} value={have} onChange={(e) => setHave(+e.target.value)} />
      <label htmlFor="need"><span>What your home needs each month</span><output htmlFor="need">{rupees(need)}</output></label>
      <input id="need" type="range" min={10000} max={100000} step={1000} value={need} onChange={(e) => setNeed(+e.target.value)} />
      <small>The tank is full at 6 months. Example figures.</small>
    </div>
  )
}
