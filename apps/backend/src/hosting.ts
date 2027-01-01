// Everything that depends on where the backend runs. Moving from Vercel to another host changes this file, and nothing else.
import { attachDatabasePool, waitUntil } from '@vercel/functions'
import type { Context } from 'hono'
import type { Pool } from 'pg'

const onVercel = () => process.env.VERCEL === '1'

/** One of Vercel's own headers. It overwrites what a visitor sends. Anywhere else a visitor could make them up, so they are ignored. */
function header(c: Context, name: string) {
  const text = onVercel() ? c.req.header(name) : undefined
  try { return text ? decodeURIComponent(text).replace(/\p{Cc}/gu, '').slice(0, 60) || null : null } catch { return null }
}

/** The visitor's IP, for the login limits. Undefined on your own computer: see modules/auth. */
export const visitorIp = (c: Context) => header(c, 'x-vercel-forwarded-for')?.split(',')[0].trim()

const countries = new Intl.DisplayNames('en', { type: 'region' })
// The codes in ISO 3166-2, with the older ones that some lists still use.
const states: Record<string, string> = {
  AN: 'Andaman and Nicobar Islands', AP: 'Andhra Pradesh', AR: 'Arunachal Pradesh', AS: 'Assam', BR: 'Bihar', CG: 'Chhattisgarh', CH: 'Chandigarh', CT: 'Chhattisgarh',
  DD: 'Daman and Diu', DH: 'Dadra and Nagar Haveli and Daman and Diu', DL: 'Delhi', DN: 'Dadra and Nagar Haveli', GA: 'Goa', GJ: 'Gujarat', HP: 'Himachal Pradesh', HR: 'Haryana',
  JH: 'Jharkhand', JK: 'Jammu and Kashmir', KA: 'Karnataka', KL: 'Kerala', LA: 'Ladakh', LD: 'Lakshadweep', MH: 'Maharashtra', ML: 'Meghalaya', MN: 'Manipur', MP: 'Madhya Pradesh',
  MZ: 'Mizoram', NL: 'Nagaland', OD: 'Odisha', OR: 'Odisha', PB: 'Punjab', PY: 'Puducherry', RJ: 'Rajasthan', SK: 'Sikkim', TG: 'Telangana', TS: 'Telangana', TN: 'Tamil Nadu',
  TR: 'Tripura', UK: 'Uttarakhand', UP: 'Uttar Pradesh', UT: 'Uttarakhand', WB: 'West Bengal',
}

/** Country and state, which Vercel works out from the IP. Empty on your own computer. */
export function placeOf(c: Context) {
  const country = header(c, 'x-vercel-ip-country')
  const region = header(c, 'x-vercel-ip-country-region')
  return {
    country: country && /^[A-Z]{2}$/.test(country) ? (countries.of(country) ?? country) : null,
    region: country === 'IN' && region ? (states[region] ?? region) : region,
  }
}

/** The city, also from Vercel. Apart from placeOf, so the login doesn't start saving it. */
export const cityOf = (c: Context) => header(c, 'x-vercel-ip-city')

/** Work that goes on after the reply, such as an email. Without this Vercel may pause the backend before it is done. */
export const finishLater = (work: Promise<unknown>) => { if (onVercel()) waitUntil(work) }

/** Closes unused database connections before Vercel pauses the backend. */
export const lookAfter = (pool: Pool) => { if (onVercel()) attachDatabasePool(pool) }
