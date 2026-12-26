'use client'
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { COSTS, EMPTY, INCOME, SAMPLE, amount, assess, formatAmount, readAnswers, type Form, type Row } from '@/lib/health'
import { rupees } from '@/lib/money'
import { HealthReport } from './HealthReport'
import { MoneyHouse } from './MoneyHouse'
import { Nav } from './Site'

type List = 'people' | 'loans' | 'goals'
const REPORT = 10
const SAMPLE_REPORT = 11
const STEPS = [
  { friend: 'Arnav', title: 'First, a little about you', says: 'Hi, I’m Arnav. My salary used to vanish by the 20th. That’s how I ended up doing this check.', house: 'This is your money house.' },
  { friend: 'Meera', title: 'Who depends on your money?', says: 'At my place, one income feeds the whole table. Count everyone who eats from yours.', house: 'One pair of slippers at the door for each person.' },
  { friend: 'Gurpreet', title: 'What comes in each month?', says: 'My pay changes every month. If yours does too, use a slow month, not your best one.', house: 'Your income runs into the water tank.' },
  { friend: 'Arnav', title: 'What goes out each month?', says: 'I knew my rent. I had no idea about the rest. A good guess is enough.', house: 'What’s left after this is what you can save.' },
  { friend: 'Farida', title: 'Do you have any loans?', says: 'I have one for my shop. Some months are slow, but the EMI always comes.', house: 'Each sack is part of your income that goes to EMIs.' },
  { friend: 'Arnav', title: 'How do you pay your credit card?', says: 'I paid only the “minimum due” and felt fine. The bill didn’t get any smaller.', house: 'Card dues you don’t clear are a leaking pipe.' },
  { friend: 'Meera', title: 'What insurance do you have?', says: 'I knew we had a policy somewhere. I’d never read what it covers.', house: 'Half the umbrella is health cover. The other half is life cover.' },
  { friend: 'Farida', title: 'What have you invested so far?', says: 'For years, all my money sat in one place: my shop. I hadn’t noticed.', house: 'Investments are your garden. They need time.' },
  { friend: 'Gurpreet', title: 'If trouble came tomorrow…', says: 'I keep mine in a jar with a tight lid. It’s only for real trouble, not for Diwali.', house: 'This is the water in your tank. Six months fills it.' },
  { friend: 'Thomas', title: 'What are you saving for?', says: 'I said “one day” for twenty years. Then I gave it a price and a date.', house: 'Every goal is a kite over your house.' },
]

// Kept in memory only, so the answers are still here after a look at the road, and gone after a reload.
let kept: { form: Form; view: number } = { form: EMPTY, view: 0 }

function Money({ value = '', onChange, ...rest }: { id: string; value?: string; onChange: (v: string) => void; 'aria-invalid'?: boolean; 'aria-describedby'?: string }) {
  return (
    <span className="rs0">
      <i>₹</i>
      <input
        {...rest} inputMode="decimal" autoComplete="off" placeholder="0" maxLength={18} value={value}
        // commas go in while typing at the end; in the middle they wait, or the cursor would jump
        onChange={({ target: t }) => onChange(t.selectionStart === t.value.length ? formatAmount(t.value) : t.value)}
        onBlur={() => onChange(formatAmount(value))}
      />
    </span>
  )
}

function Gender({ id, value = '', onChange }: { id: string; value?: string; onChange: (v: string) => void }) {
  return (
    <label className="fl">Gender (if you like)
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">Skip this</option><option>Woman</option><option>Man</option><option>Other</option>
      </select>
    </label>
  )
}

/** What is missing on a step: the id of the box to fix, and what to say. */
function problem(step: number, { fields: f, goals }: Form): [string, string] | undefined {
  const age = amount(f.age)
  if (step === 0 && (!age || age > 110)) return ['age', 'Add your age, in years.']
  if (step === 0 && age < 18) return ['age', 'This check is for adults aged 18 and over.']
  if (step === 2 && !INCOME.some((n) => f[n])) return ['salary', 'Add at least one amount. No income right now? Put 0 in Salary.']
  if (step === 3 && !COSTS.some((n) => amount(f[n]))) return ['food', 'Add at least one cost. A guess is fine.']
  const undated = goals.find((g) => amount(String(g.cost ?? '')) && !amount(String(g.years ?? '')))
  if (step === 9 && undated) return [`years-${undated.id}`, 'Add how many years away this goal is.']
}

export function HealthCheck() {
  const [form, setForm] = useState(kept.form)
  const [view, setView] = useState(kept.view)
  const [error, setError] = useState<[string, string]>()
  const top = useRef<HTMLDivElement>(null)
  const moved = useRef(false)

  useEffect(() => { kept = { form, view: view === SAMPLE_REPORT ? 0 : view } }, [form, view])

  // each step is a stop for the browser's Back button, so going back doesn't lose the answers
  useEffect(() => {
    const onPop = () => {
      const to: number = history.state?.health ?? 0
      // after a reload the answers are gone, so stop at the first step that still needs one
      const missing = to === SAMPLE_REPORT ? undefined : [0, 2, 3, 9].find((n) => n < to && problem(n, kept.form))
      moved.current = true
      setError(undefined)
      setView(missing ?? to)
    }
    addEventListener('popstate', onPop)
    return () => removeEventListener('popstate', onPop)
  }, [])
  useEffect(() => {
    if (!moved.current) return
    moved.current = false
    top.current?.querySelector<HTMLElement>('[tabindex="-1"]')?.focus({ preventScroll: true })
    scrollTo({ top: 0, behavior: 'instant' })
  }, [view])
  function go(to: number) {
    moved.current = true
    setError(undefined)
    history.pushState({ health: to }, '')
    setView(to)
  }

  const f = form.fields
  const set = (name: string, value: string) => { setError(undefined); setForm((x) => ({ ...x, fields: { ...x.fields, [name]: value } })) }
  const setRows = (list: List, change: (rows: Row[]) => Row[]) => { setError(undefined); setForm((x) => ({ ...x, [list]: change(x[list]) })) }
  const invalid = (id: string) => (error?.[0] === id ? { 'aria-invalid': true, 'aria-describedby': 'er' } : {})

  if (view >= REPORT) {
    const sample = view === SAMPLE_REPORT
    return <div ref={top}><HealthReport answers={readAnswers(sample ? SAMPLE : form)} sample={sample} onBack={() => go(0)} /></div>
  }

  function next(e: FormEvent) {
    e.preventDefault()
    const bad = problem(view, form)
    if (!bad) return go(view + 1)
    // focus first: leaving a money box tidies it, which clears the message
    document.getElementById(bad[0])?.focus()
    setError(bad)
  }
  const text = (name: string, label: string, max: number, hint?: string, numeric?: boolean) => (
    <label className="fl">{label}
      <input id={name} maxLength={max} autoComplete="off" inputMode={numeric ? 'numeric' : undefined} value={f[name] ?? ''} onChange={(e) => set(name, e.target.value)} {...invalid(name)} />
      {hint && <small>{hint}</small>}
    </label>
  )
  const money = (name: string, label: string, hint?: string) => (
    <label className="fl">{label}<Money id={name} value={f[name]} onChange={(v) => set(name, v)} {...invalid(name)} />{hint && <small>{hint}</small>}</label>
  )
  /** People, loans or goals: a list the visitor adds to. */
  const list = (name: List, one: string, add: string, first: string, body: (r: Row, edit: (field: string, v: string) => void) => ReactNode) => (
    <>
      {form[name].map((r, i) => (
        <div className="rw" key={r.id}>
          <div className="rh"><b>{one} {i + 1}</b>
            <button type="button" aria-label={`Remove ${one.toLowerCase()} ${i + 1}`} onClick={() => { setRows(name, (rows) => rows.filter((x) => x.id !== r.id)); document.getElementById(`add-${name}`)?.focus() }}>Remove</button>
          </div>
          {body(r, (field, v) => setRows(name, (rows) => rows.map((x) => (x.id === r.id ? { ...x, [field]: v } : x))))}
        </div>
      ))}
      <button type="button" className="ad" id={`add-${name}`} onClick={() => {
        const id = Math.max(0, ...form[name].map((r) => r.id)) + 1
        setRows(name, (rows) => [...rows, { id, ...(name === 'loans' && { type: 'Home' }) }])
        setTimeout(() => document.getElementById(`${first}-${id}`)?.focus())
      }}>{add}</button>
    </>
  )
  const word = (r: Row, edit: (field: string, v: string) => void, field: string, label: string, max: number, numeric?: boolean) => (
    <label className="fl">{label}
      <input id={`${field}-${r.id}`} maxLength={max} autoComplete="off" inputMode={numeric ? 'numeric' : undefined} value={r[field] ?? ''} onChange={(e) => edit(field, e.target.value)} {...invalid(`${field}-${r.id}`)} />
    </label>
  )
  const cash = (r: Row, edit: (field: string, v: string) => void, field: string, label: string) => (
    <label className="fl">{label}<Money id={`${field}-${r.id}`} value={r[field] as string} onChange={(v) => edit(field, v)} /></label>
  )

  const answers = readAnswers(form)
  const forPeople = answers.people.reduce((n, p) => n + p.cost, 0)
  const step = STEPS[view]
  const questions = [
    <>
      {text('name', 'What should we call you?', 24, 'A nickname is fine.')}
      <div className="g2">{text('age', 'Your age', 3, undefined, true)}<Gender id="gender" value={f.gender} onChange={(v) => set('gender', v)} /></div>
    </>,
    <>
      {list('people', 'Person', 'Add a person', 'name', (r, edit) => (
        <div className="g2">
          {word(r, edit, 'name', 'Name', 24)}{word(r, edit, 'age', 'Age', 3, true)}
          <Gender id={`gender-${r.id}`} value={r.gender as string} onChange={(v) => edit('gender', v)} />
          {cash(r, edit, 'cost', 'Monthly cost')}
        </div>
      ))}
    </>,
    <>
      <div className="g2">
        {money('salary', 'Salary, in hand')}{money('business', 'Business or freelance')}{money('rentIn', 'Rent you receive')}{money('interest', 'Interest and dividends')}{money('pension', 'Pension or anything else')}
      </div>
      <p className="hn">No income right now? Put 0.</p>
    </>,
    <>
      <div className="g2">
        {money('rent', 'Rent')}{money('food', 'Food and groceries')}{money('bills', 'Electricity, phone, internet')}{money('school', 'School fees')}{money('travel', 'Travel')}{money('other', 'Everything else')}
      </div>
      {forPeople > 0 && <p className="hn">We’ve already counted {rupees(forPeople)} for the people you added. Don’t add it again.</p>}
      <p className="hn">Leave out EMIs, card bills and investing. They come next.</p>
    </>,
    <>
      {list('loans', 'Loan', 'Add a loan', 'type', (r, edit) => (
        <>
          <label className="fl">Type
            <select id={`type-${r.id}`} value={r.type} onChange={(e) => edit('type', e.target.value)}>
              {['Home', 'Vehicle', 'Education', 'Personal', 'Business', 'Gold', 'Phone or gadget', 'Family or friend', 'Other'].map((t) => <option key={t}>{t}</option>)}
            </select>
          </label>
          <div className="g2">{cash(r, edit, 'left', 'Still to pay')}{cash(r, edit, 'emi', 'EMI each month')}</div>
        </>
      ))}
    </>,
    <>
      <fieldset className="rd">
        <legend className="vh">Your credit card</legend>
        {[['none', 'I don’t have one'], ['full', 'I pay the full bill every month'], ['part', 'I pay part of it, or just the minimum']].map(([v, label]) => (
          <label key={v}><input type="radio" name="card" checked={f.card === v} onChange={() => set('card', v)} /><span>{label}</span></label>
        ))}
      </fieldset>
      {f.card !== 'none' && <div className="g2">{money('cardDue', 'Total due on your cards now')}{money('cardLimit', 'Total limit on your cards')}</div>}
    </>,
    <>
      <div className="g2">
        {money('ownHealth', 'Your own health cover', 'The most it pays in a year')}{money('workHealth', 'Health cover from work', 'It usually ends with the job')}{money('life', 'Life cover', 'What your family would get')}
      </div>
      <p className="hn">None, or not sure? Leave it empty and check your papers later.</p>
    </>,
    <>
      <div className="g2">
        {money('fd', 'FD and RD')}{money('pf', 'PF, PPF and NPS')}{money('funds', 'Mutual funds and shares')}{money('gold', 'Gold and silver')}{money('land', 'Land or a second home')}{money('investMonthly', 'You add each month')}
      </div>
      <p className="hn">Not the home you live in, or your emergency money.</p>
    </>,
    money('emergency', 'How much could you use within two days?', 'Savings account, cash at home, or an FD you can break. Don’t count money you’ve already listed.'),
    <>
      {list('goals', 'Goal', 'Add a goal', 'name', (r, edit) => (
        <>
          {word(r, edit, 'name', 'What is it?', 40)}
          <div className="g2">{cash(r, edit, 'cost', 'What it costs today')}{word(r, edit, 'years', 'Years from now', 2, true)}</div>
        </>
      ))}
      <p className="hn">Nothing yet? That’s fine. Finish and see your report.</p>
    </>,
  ]

  return (
    <div ref={top} className="nv">
      <header><div className="w"><Nav /></div></header>
      <main className="w hk">
        <h1 className="vh">Money health check</h1>
        <aside>
          <MoneyHouse house={{ ...assess(answers).house, life: answers.life > 0 }} />
          <p>{step.house}</p>
        </aside>
        <div className="cd">
          <div className="pr">
            <span>Step {view + 1} of 10</span>
            {view === 0 && <button onClick={() => go(SAMPLE_REPORT)}>See a sample report</button>}
          </div>
          <div className="bar"><u style={{ width: `${(view + 1) * 10}%` }} /></div>
          <form noValidate onSubmit={next}>
            <h2 tabIndex={-1}>{step.title}</h2>
            <div className="sy">
              <img src={`/art/face-${step.friend.toLowerCase()}.svg`} alt="" width={72} height={72} />
              <p><b>{step.friend}</b>{step.says}</p>
            </div>
            <div key={view}>{questions[view]}</div>
            <div className="nb">
              <p className="er" id="er" role="alert">{error?.[1]}</p>
              {view > 0 && <button type="button" onClick={() => go(view - 1)}>Back</button>}
              <button className="btn">{view === 9 ? 'Show my report' : view === 1 && !form.people.length ? 'No one, next' : view === 4 && !form.loans.length ? 'No loans, next' : 'Next'}</button>
            </div>
          </form>
          <p className={view ? 'dn dk' : 'dn'}>Your answers stay in this browser and are gone when you close or reload the page. We never ask for account numbers, PAN, PIN or OTP.</p>
        </div>
      </main>
    </div>
  )
}
