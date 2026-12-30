import type { Context } from 'hono'

/** Runs SQL. The rows are whatever the query selects. */
export type Query = {
  query(sql: string, values?: unknown[]): Promise<{ rows: any[] }>
}

/** The product passes this in, so auth doesn't care which Postgres library is behind it. */
export type Database = Query & {
  /** Everything inside is saved together, or not at all. */
  transaction<T>(work: (db: Query) => Promise<T>): Promise<T>
}

export type Email =
  | { kind: 'verify-email' | 'reset-password'; to: string; code: string }
  | { kind: 'already-joined'; to: string } // someone signed up with an email that already has an account

export type Place = { country: string | null; region: string | null; city: string | null }

export type Settings = {
  /** A short name for the application, such as shop. A JWT made for one application is refused by another. */
  product: string
  /** The address people see, such as https://example.com. Requests from any other site can't change data. */
  origin: string
  /** At least 32 characters, from the environment. Protects the short codes if the database leaks. */
  secret: string
  database: Database
  sendEmail(email: Email): Promise<void>
  /** Told about work that goes on after the reply, so hosting that pauses the server can wait for it. */
  finishLater?(work: Promise<unknown>): void
  /** The visitor's IP. Only the product knows whether a proxy in front of it can be trusted to tell. */
  clientIp(c: Context): string | undefined
  /** Roughly where the visitor is, if the hosting tells you. Never from something the browser can send, and never by giving the IP to another company. */
  placeOf?(c: Context): Partial<Place> | undefined
  /** The parts of the application a permission can belong to, such as ['ORDER', 'USER']. Auth adds its own, AUTH. */
  permissionModules: readonly string[]
}

/** Stops the backend at the start, instead of at somebody's first login. */
export function checkSettings(s: Settings) {
  if (!s.product) throw new Error('Auth needs a product name')
  if (!s.secret || s.secret.length < 32) throw new Error('Auth needs a secret of at least 32 characters')
  if (!s.database || !s.sendEmail || !s.clientIp) throw new Error('Auth needs database, sendEmail and clientIp')
  if (!Array.isArray(s.permissionModules) || s.permissionModules.some((m) => !/^[A-Z][A-Z0-9_]{0,99}$/.test(m) || m === 'AUTH'))
    throw new Error('Auth needs permissionModules in capitals, such as ORDER. AUTH is taken')
  const url = URL.canParse(s.origin) ? new URL(s.origin) : undefined
  if (url?.origin !== s.origin) throw new Error('Auth needs an origin such as https://example.com, with nothing after it')
  if (url.protocol !== 'https:' && url.hostname !== 'localhost') throw new Error('Auth needs https, except on localhost')
}
