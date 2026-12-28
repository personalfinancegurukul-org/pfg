// The data formats that the apps and the backend agree on.
// Add new fields freely. Never rename or remove one that is still in use.

/** GET /api/v1/status */
export type Status = { ok: boolean }

/** GET /api/v1/auth/me. Answers 401 when nobody is logged in. */
export type Me = { id: string; name: string; email: string; language: 'en' | 'hi' }
