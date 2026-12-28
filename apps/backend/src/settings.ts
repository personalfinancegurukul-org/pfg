/** Reads one setting. The backend stops at the start if it is missing. */
function need(name: string) {
  const value = process.env[name]
  if (!value) throw new Error(`Missing setting ${name}. See apps/backend/.env.example`)
  return value
}

export const settings = {
  origin: need('SITE_ORIGIN'),
  databaseUrl: need('DATABASE_URL'),
  authSecret: need('AUTH_SECRET'),
}

/** True on a real address, false on your own computer. */
export const live = new URL(settings.origin).hostname !== 'localhost'
if (live && settings.authSecret.startsWith('only-for')) throw new Error('AUTH_SECRET is still the example one')
