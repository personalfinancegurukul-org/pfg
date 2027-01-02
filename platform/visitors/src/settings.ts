import type { Context } from 'hono'

/** Runs SQL. The rows are whatever the query selects. */
export type Query = {
  query(sql: string, values?: unknown[]): Promise<{ rows: any[] }>
}

/** The product passes this in, so this platform doesn't care which Postgres library is behind it. */
export type Database = Query & {
  /** Everything inside is saved together, or not at all. */
  transaction<T>(work: (db: Query) => Promise<T>): Promise<T>
}

export type Place = { country: string | null; region: string | null; city: string | null }

/**
 * Who may report an event, and the only details it may carry.
 * oncePerPage: one row for each opened page (page_id) in a visit, however often it is refreshed. Newer details replace the older ones.
 */
export type EventRule = { from: 'frontend' | 'backend'; properties?: readonly string[]; oncePerPage?: boolean }

export type Settings = {
  /** A short name for the application, such as shop. */
  product: string
  /** The address people see, such as https://example.com. Requests from any other site are refused. */
  origin: string
  /** At least 32 characters, from the environment. Scrambles the keys that stop an event from being counted twice. If it changes, old ones could be counted again. */
  secret: string
  database: Database
  /** Saves the IP of each visit as it is. It is personal data: the privacy page must name it, and deleteIps() empties old ones. */
  saveIp: boolean
  /**
   * ask (the normal one): nothing about a browser is saved before a yes. assumed: everyone is counted without being asked, until they say no.
   * Many countries' laws want a real yes, so ask a lawyer before using assumed on a live site. No consent record is written for it, because nobody agreed.
   */
  consent?: 'ask' | 'assumed'
  /** How many requests one IP may send in a minute: 300 if you leave it out. Keep it high, because many phones share one IP. */
  requestsPerMinute?: number
  /** Every event there is. Anything else is dropped. Never add a money amount or words that someone typed. */
  events: Readonly<Record<string, EventRule>>
  /** The visitor's IP. Only the product knows whether a proxy in front of it can be trusted to tell. */
  clientIp(c: Context): string | undefined
  /** Roughly where the visitor is, if the hosting tells you. Never from something the browser can send. */
  placeOf?(c: Context): Partial<Place> | undefined
  /** Asked only when placeOf leaves something empty, after the reply. Null: it doesn't know the place. An error: it failed. Neither ever stops the visit from being saved. This gives the IP to another company: the privacy page must name it. */
  lookUpPlace?(ip: string): Promise<Place | null>
  /** The person who is logged in, from the product's own login. Never from something the browser can send. */
  userIdOf?(c: Context): string | undefined | Promise<string | undefined>
  /** Told about work that goes on after the reply, so hosting that pauses the server can wait for it. */
  finishLater?(work: Promise<unknown>): void
}

/** Stops the backend at the start, instead of at somebody's first visit. */
export function checkSettings(s: Settings) {
  if (!s.product || s.product.length > 40) throw new Error('Visitors needs a short product name')
  if (!s.secret || s.secret.length < 32) throw new Error('Visitors needs a secret of at least 32 characters')
  if (!s.database || !s.clientIp) throw new Error('Visitors needs database and clientIp')
  if (typeof s.saveIp !== 'boolean') throw new Error('Visitors needs saveIp: true or false')
  if (s.consent && !['ask', 'assumed'].includes(s.consent)) throw new Error('Visitors needs consent: ask or assumed')
  if (s.requestsPerMinute !== undefined && !(Number.isInteger(s.requestsPerMinute) && s.requestsPerMinute > 0)) throw new Error('Visitors needs requestsPerMinute above 0')
  for (const name of Object.keys(s.events ?? {})) if (!/^[a-z]+(_[a-z0-9]+)*$/.test(name) || name.length > 40) throw new Error(`Visitors needs event names such as page_view, not ${name}`)
  const url = URL.canParse(s.origin) ? new URL(s.origin) : undefined
  if (url?.origin !== s.origin) throw new Error('Visitors needs an origin such as https://example.com, with nothing after it')
  if (url.protocol !== 'https:' && url.hostname !== 'localhost') throw new Error('Visitors needs https, except on localhost')
}
