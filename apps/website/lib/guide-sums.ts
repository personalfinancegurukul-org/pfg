// The sums behind the sliders in the guides. Yearly rates are assumptions, and the pages say so.
export const GROWTH = 9 // % a year, assumed
export const RETIRED = 25 // years without work, assumed

/** Money put in at the end of every month, growing each month. */
export function monthly(amount: number, years: number, rate = GROWTH) {
  const r = rate / 1200
  return amount * (((1 + r) ** (years * 12) - 1) / r)
}
/** One amount left alone, growing each year. */
export const once = (amount: number, years: number, rate = GROWTH) => amount * (1 + rate / 100) ** years
/** What a fund that costs 1% more a year takes away. */
export const extraCost = (amount: number, years: number) => once(amount, years) - once(amount, years, GROWTH - 1)
/** What is left to pay on a hospital bill. The co-pay is taken from the bill, then the cover's limit applies. */
export const youPay = (bill: number, cover: number, copay = 0) => bill - Math.min(cover, bill * (1 - copay / 100))
/** What auto sweep moves to an FD: over a limit of ₹50,000 it leaves at least ₹35,000 and moves the rest in steps of ₹5,000 (SBI's page, December 2026). */
export const sweep = (balance: number) => balance > 50000 ? Math.floor((balance - 35000) / 5000) * 5000 : 0
/** Savings are assumed to grow only as fast as prices, so the pot is simply the months to cover. */
export function pot(needs: number, years: number, rise: number) {
  const then = once(needs, years, rise)
  return { then, today: needs * 12 * RETIRED, pot: then * 12 * RETIRED }
}
