// The sums and words behind the money health check. No page code here, so it can be tested on its own.
// These are simple rules of thumb, listed for the visitor in components/HealthReport.tsx: keep the two the same.
export const CARD_RATE = 3.5 // % a month, assumed
export const PRICE_RISE = 6 // % a year, assumed

const sum = (list: number[]) => list.reduce((a, b) => a + b, 0)
const rs = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN')
export const short = (n: number) =>
  n >= 1e7 ? `₹${+(n / 1e7).toFixed(2)} crore` : n >= 1e5 ? `₹${+(n / 1e5).toFixed(1)} lakh` : rs(n)
export const count = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`

/** Adds Indian commas to what someone typed, and keeps paise if they typed any. */
export function formatAmount(text: string) {
  const [whole, paise] = text.replace(/[^\d.]/g, '').split('.')
  if (!whole) return ''
  return (+whole.slice(0, 11)).toLocaleString('en-IN') + (paise === undefined ? '' : '.' + paise.slice(0, 2))
}
export const amount = (text = '') => parseFloat(text.replace(/,/g, '')) || 0

/** Months as people say them. */
export function lasts(months: number) {
  const days = Math.floor(months * 30)
  if (days < 1) return 'less than a day'
  if (days < 45) return `about ${days}\u00a0day${days === 1 ? '' : 's'}`
  const half = Math.round(months * 2) / 2
  return half >= 24 ? 'more than 2 years' : `about ${half % 1 ? Math.floor(half) + '½' : half} months`
}

// ---- what the visitor typed
export type Row = { id: number; [field: string]: string | number }
export type Form = { fields: Record<string, string>; people: Row[]; loans: Row[]; goals: Row[] }
export const EMPTY: Form = { fields: { card: 'none' }, people: [], loans: [], goals: [] }

// Riya is a made-up learner, used for the sample report
export const SAMPLE: Form = {
  fields: {
    name: 'Riya', age: '31', gender: 'Woman', salary: '55,000', rent: '14,000', food: '9,000', bills: '3,500', school: '4,000', travel: '3,000', other: '4,500',
    card: 'part', cardDue: '22,000', cardLimit: '60,000', workHealth: '3,00,000', pf: '90,000', gold: '60,000', investMonthly: '1,000', emergency: '40,000',
  },
  people: [{ id: 1, name: 'Amma', age: '58', cost: '4,000' }, { id: 2, name: 'Kabir', age: '6', cost: '5,000' }],
  loans: [{ id: 3, type: 'Vehicle', left: '45,000', emi: '3,200' }, { id: 4, type: 'Personal', left: '80,000', emi: '4,500' }],
  goals: [{ id: 5, name: 'Kabir’s college', cost: '10,00,000', years: '12' }, { id: 6, name: 'A trip home', cost: '60,000', years: '1' }],
}

export const INCOME = ['salary', 'business', 'rentIn', 'interest', 'pension']
export const COSTS = ['rent', 'food', 'bills', 'school', 'travel', 'other']
export const INVESTED = ['fd', 'pf', 'funds', 'gold', 'land']

export type Answers = {
  name: string; age: number; income: number[]; costs: number[]
  people: { name: string; cost: number }[]
  loans: { left: number; emi: number }[]
  card: 'none' | 'full' | 'part'; cardDue: number; cardLimit: number
  ownHealth: number; workHealth: number; life: number
  invested: number[]; investMonthly: number; emergency: number
  goals: { cost: number; years: number }[]
}

export function readAnswers({ fields: f, people, loans, goals }: Form): Answers {
  const text = (v: string | number | undefined) => String(v ?? '').trim()
  const all = (names: string[]) => names.map((n) => amount(f[n]))
  const card = f.card as Answers['card']
  return {
    name: text(f.name), age: amount(f.age), income: all(INCOME), costs: all(COSTS),
    people: people.filter((r) => text(r.name) || text(r.age) || text(r.cost)).map((r) => ({ name: text(r.name), cost: amount(text(r.cost)) })),
    loans: loans.map((r) => ({ left: amount(text(r.left)), emi: amount(text(r.emi)) })).filter((l) => l.left || l.emi),
    card, cardDue: amount(f.cardDue), cardLimit: amount(f.cardLimit),
    ownHealth: amount(f.ownHealth), workHealth: amount(f.workHealth), life: amount(f.life),
    invested: all(INVESTED), investMonthly: amount(f.investMonthly), emergency: amount(f.emergency),
    goals: goals.filter((r) => text(r.name) || text(r.cost)).map((r) => ({ cost: amount(text(r.cost)), years: amount(text(r.years)) })),
  }
}

// ---- the check
export type Key = 'month' | 'card' | 'emergency' | 'health' | 'life' | 'loans' | 'goals' | 'invest'
export type Point = { key: Key; status: 'fix' | 'care' | 'good'; title: string; why?: string }
export type House = { tank: number; health: boolean; life: boolean; leak: boolean; income: boolean; sacks: number; garden: number; kites: number; people: number }

export function assess(a: Answers) {
  const income = sum(a.income)
  const emi = sum(a.loans.map((l) => l.emi))
  const owed = sum(a.loans.map((l) => l.left))
  const out = sum(a.costs) + sum(a.people.map((p) => p.cost)) + emi
  const left = income - out
  const family = a.people.length > 0
  const share = (n: number) => (income ? Math.round((n / income) * 100) : 0)
  const points: Point[] = []
  // added in order of urgency; the sort at the end keeps this order inside each group
  const add = (key: Key, status: Point['status'], title: string, why?: string) => points.push({ key, status, title, why })

  if (left < 0) add('month', 'fix', `You spend ${rs(-left)} more than you earn each month.`, 'The gap has to come from savings or a new loan, so it gets harder every month.')
  else if (!income || left < income * 0.2)
    add('month', 'care', left ? `Only ${rs(left)} is left at the end of the month.` : 'Nothing is left at the end of the month.', `${rs(income)} comes in and ${rs(out)} goes out. One repair or one wedding can use up the rest. A good aim is to keep ₹20 of every ₹100.`)
  else add('month', 'good', `You keep ${rs(left)} a month after your costs.`)

  if (a.card === 'part' && a.cardDue)
    add('card', 'fix', `You owe ${rs(a.cardDue)} on your card, and it’s growing.`, `At ${CARD_RATE}% a month, a common card rate, about ${rs((a.cardDue * CARD_RATE) / 100)} is added every month. Your own rate is printed on the bill.`)
  else if (a.card === 'part') add('card', 'care', 'You don’t clear your card bill every month.', 'Whatever you leave unpaid is charged at one of the highest rates there is.')
  else if (a.card === 'full' && a.cardLimit && a.cardDue > a.cardLimit * 0.3)
    add('card', 'care', `You’re using ${Math.round((a.cardDue / a.cardLimit) * 100)}% of your card limit.`, 'You pay in full, which is great. But using a lot of the limit can pull your credit score down. A good aim is under 30%.')
  else add('card', 'good', a.card === 'none' ? 'No card dues to worry about.' : 'You clear your card bill every month.')

  const steady = income > 0 && a.income[0] >= income / 2
  const aim = family || !steady ? 6 : 3
  const months = out ? a.emergency / out : a.emergency ? 99 : 0
  if (months < aim) {
    const have = a.emergency ? `You have ${rs(a.emergency)} for sudden trouble, enough for ${lasts(months)}. ` : ''
    const because = family ? 'others depend on you' : steady ? 'you have a steady salary and no one depends on you' : 'your income can change'
    add('emergency', months < 1 ? 'fix' : 'care',
      !a.emergency ? 'You have nothing set aside for sudden trouble.' : months < 1 ? 'Your water tank is nearly empty.' : 'Your water tank isn’t full yet.',
      `${have}Your home needs ${rs(out)} a month. A good aim for you is ${aim} months, or ${short(out * aim)}, because ${because}.`)
  } else add('emergency', 'good', `Your emergency money would last ${months >= 99 ? 'a long time' : lasts(months)}.`)

  const cover = a.ownHealth + a.workHealth
  if (!cover) add('health', 'fix', 'One hospital bill would come straight out of your savings.', `You haven’t listed any health cover${family ? ', for you or your family' : ''}. A big bill is one of the quickest ways to fall into debt.`)
  else if (!a.ownHealth) add('health', 'care', 'Your health cover ends when your job does.', `All ${short(a.workHealth)} of it comes from work. If you change jobs, lose one or retire, you may have none for a while.`)
  else if (cover < 500000) add('health', 'care', `Your health cover stops at ${short(cover)}.`, 'A long hospital stay in a big city can cost more. We use ₹5 lakh as a simple starting point.')
  else add('health', 'good', `You have ${short(cover)} of health cover, and ${a.workHealth ? 'part of it is' : 'it’s'} your own.`)

  // up to 10 years of income until 60, or the loans if they are bigger
  const years = family ? Math.min(10, Math.max(0, 60 - a.age)) : 0
  const lifeNeed = Math.max(years * 12 * income, owed)
  if (a.life < lifeNeed) {
    const names = a.people.map((p) => p.name).filter(Boolean)
    const known = names.length === a.people.length && names.length <= 2
    const who = known ? `${names.join(' and ')} ${names.length === 1 ? 'depends' : 'depend'}` : 'Your family depends'
    add('life', a.life || !family ? 'care' : 'fix',
      family ? `${who} on your income. ${a.life ? 'It’s only partly protected.' : 'It isn’t protected yet.'}` : 'If something happened to you, your loans would still be there.',
      years * 12 * income > owed
        ? `A simple starting point is ${count(years, 'year')} of income, or ${short(lifeNeed)}. You have ${a.life ? short(a.life) : 'none so far'}.`
        : `You still owe ${short(owed)}. You have ${a.life ? short(a.life) + ' of' : 'no'} life cover.`)
  } else add('life', 'good', lifeNeed ? `Your life cover of ${short(a.life)} looks enough for now.` : 'You don’t seem to need life cover right now.')

  const load = share(emi)
  if (emi && (!income || load > 30))
    add('loans', !income || load > 40 ? 'fix' : 'care', income ? `₹${load} of every ₹100 you earn goes to EMIs.` : `You pay ${rs(emi)} in EMIs with no income right now.`, 'EMIs don’t wait for a good month. Up to ₹30 of every ₹100 is comfortable. Above ₹40, one slow month can make you miss a payment.')
  else add('loans', 'good', emi ? `Your EMIs take ₹${load} of every ₹100. That’s comfortable.` : owed ? 'Your loans have no EMI. Agree on a date to pay them back.' : 'You have no loans to carry.')

  // in today’s money: we assume savings grow only as fast as prices rise
  const goals = a.goals.filter((g) => g.cost)
  const goalMonthly = sum(goals.map((g) => Math.ceil(g.cost / (Math.max(1, g.years) * 12))))
  const spare = Math.max(0, left)
  if (!goals.length) add('goals', 'care', 'You haven’t put a price on a goal yet.', 'Without a price and a date, saving is easy to put off.')
  else if (goalMonthly > spare)
    add('goals', 'care', `Your ${goals.length === 1 ? 'goal needs' : 'goals need'} ${rs(goalMonthly)} a month. You have ${rs(spare)} left.`, `That’s before price rises. If prices go up ${PRICE_RISE}% a year, you’d save ${PRICE_RISE}% more each year too. You may need more time, a smaller goal, or fewer costs.`)
  else add('goals', 'good', `${rs(goalMonthly)} a month would cover your ${goals.length === 1 ? 'goal' : 'goals'}, and you have room for it.`)

  const invested = sum(a.invested)
  const putAway = `You put away ₹${share(a.investMonthly)} of every ₹100 for later.`
  if (a.age >= 60 ? invested > 0 : income > 0 && a.investMonthly >= income * 0.1)
    add('invest', 'good', a.age >= 60 ? `You have ${short(invested)} invested for later.` : putAway)
  else
    add('invest', 'care', invested || a.investMonthly ? putAway : 'You haven’t started growing money for later.',
      points.some((p) => p.status === 'fix') ? 'It’s fine to start small here. Fix the points above first, because they can undo years of investing.' : 'Prices keep rising, so money that sits still buys less each year. ₹10 of every ₹100 is a good first aim.')

  const order = { fix: 0, care: 1, good: 2 }
  points.sort((x, y) => order[x.status] - order[y.status])
  const house: House = {
    tank: Math.min(1, months / 6), health: cover > 0, life: a.life > 0 || !lifeNeed, leak: a.card === 'part', income: income > 0,
    sacks: emi ? (!income || load > 40 ? 3 : load > 30 ? 2 : 1) : owed ? 1 : 0,
    garden: !invested ? 0 : invested >= income * 12 ? 3 : invested >= income * 3 ? 2 : 1,
    kites: a.goals.length, people: a.people.length + 1,
  }
  return { points, months, house }
}

// ---- who had the same problem, and how we help. place: which of the six places on the road (0 is Home)
export const ADVICE: Record<Key, { friend: string; says: string; today: string; lesson: string; place: number; tool: string }> = {
  month: { friend: 'Arnav', says: 'Mine was gone by the 20th. I only found out where when I wrote it all down.', today: 'Write down every spend for seven days. Don’t change anything yet.', lesson: 'Where does your salary go?', place: 0, tool: 'Monthly budget builder' },
  card: { friend: 'Arnav', says: 'I stopped using the card, then paid more than the minimum each month. The bill finally moved.', today: 'Put the card away. Before the due date, pay more than the minimum, as much as you can.', lesson: 'Understand debt and borrowing', place: 0, tool: 'Debt repayment planner' },
  emergency: { friend: 'Gurpreet', says: 'I started with one small jar. In good months I fill it, and in slow months it carries me.', today: 'Keep this money separate from your spending. Move the first ₹500 today, or whatever you can.', lesson: 'Build your emergency fund', place: 0, tool: 'Savings challenge' },
  health: { friend: 'Meera', says: 'I sat down with our policy and one cup of tea. Now I know who it covers and for how much.', today: 'Find your policy, or ask HR. Who is covered, for how much, and until when?', lesson: 'Understand health insurance', place: 3, tool: 'Health insurance simulator' },
  life: { friend: 'Thomas', says: 'I had policies for years. I’d never asked if they would be enough for my family.', today: 'List who needs your income, and for how many years. Then check any cover you already have.', lesson: 'Understand life insurance', place: 3, tool: 'Life insurance estimator' },
  loans: { friend: 'Farida', says: 'I wrote all my loans on one page, with their rates. The small one was the costliest!', today: 'List each loan with its rate and EMI. Any extra money goes to the costliest one first.', lesson: 'Understand debt and borrowing', place: 0, tool: 'EMI calculator' },
  goals: { friend: 'Thomas', says: 'A price and a date turned my “one day” into a monthly amount.', today: 'Pick the one goal that matters most. Write down what it costs today and the year you want it.', lesson: 'Set financial goals', place: 4, tool: 'Goal planner' },
  invest: { friend: 'Farida', says: 'I learnt what the choices were before I put in a single rupee.', today: 'Don’t buy anything yet. First learn what the main choices are and how each can lose money.', lesson: 'Understand the investment landscape', place: 2, tool: 'SIP calculator' },
}
