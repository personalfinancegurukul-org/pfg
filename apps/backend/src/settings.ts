/** Reads one setting. The backend stops at the start if it is missing. */
function need(name: string) {
  const value = process.env[name]
  if (!value) throw new Error(`Missing setting ${name}. See apps/backend/.env.example`)
  return value
}

/** The database address. One on the internet is always encrypted and checked (database/index.ts), so what the address says about that is dropped. */
function databaseUrl() {
  const url = new URL(need('DATABASE_URL'))
  const local = ['localhost', '127.0.0.1'].includes(url.hostname)
  if (!local) for (const name of [...url.searchParams.keys()]) if (name.startsWith('ssl') || name === 'uselibpqcompat') url.searchParams.delete(name)
  return { url: url.href, local }
}
const db = databaseUrl()

/** True on a real address, false on your own computer. */
export const live = new URL(need('SITE_ORIGIN')).hostname !== 'localhost'

/** Only login needs it, so the commands work without it. */
function authSecret() {
  const secret = need('AUTH_SECRET')
  if (live && secret.startsWith('only-for')) throw new Error('AUTH_SECRET is still the example one')
  return secret
}

export const settings = {
  origin: need('SITE_ORIGIN'),
  databaseUrl: db.url,
  databaseIsLocal: db.local,
  get authSecret() { return authSecret() },
  /** Only on a real address. EMAIL_FROM is such as: PersonalFinanceGurukul <noreply@example.com> */
  email: {
    get host() { return need('EMAIL_HOST') },
    get user() { return need('EMAIL_USER') },
    get key() { return need('EMAIL_KEY') },
    get from() { return need('EMAIL_FROM') },
  },
}
