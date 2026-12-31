// The sums of the water tank. Interest is left out, and the page says so.
export const LINES = [1, 3, 6] // months marked on the tank
export const GUESSES = [
  { text: 'A few days', months: 0.2 },
  { text: 'About 1 month', months: 1 },
  { text: 'About 3 months', months: 3 },
  { text: '6 months or more', months: 6 },
]

/** 1.33 becomes “1 month and 10 days”. A month is 30 days here. */
export function inWords(months: number) {
  const days = Math.floor(months * 30 + 1e-9)
  if (days < 1) return 'Less than a day'
  const some = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`
  if (days < 30) return some(days, 'day')
  const whole = Math.floor(days / 30), rest = days % 30
  return some(whole, 'month') + (rest && whole < 12 ? ` and ${some(rest, 'day')}` : '')
}

/** Which guess would have been right. */
export const nearest = (months: number) => (months < 0.75 ? 0 : months < 2 ? 1 : months < 4.5 ? 2 : 3)

/** The next line to reach: a near one first, so it never looks out of reach. Undefined when the tank is full. */
export const nextLine = (months: number) => LINES.find((l) => months < l)

/** Months of saving until a line is reached. Undefined when nothing is saved. */
export const waitFor = (line: number, need: number, have: number, more: number) => (more > 0 ? Math.ceil((line * need - have) / more) : undefined)
