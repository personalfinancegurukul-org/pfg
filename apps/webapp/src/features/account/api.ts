import type { Me } from '@pfg/contracts'

type Path = 'sign-up' | 'verify-email' | 'login' | 'logout' | 'forgot-password' | 'reset-password' | 'change-password' | 'me'

/** What people see for each problem the backend can answer with. */
export const words: Record<string, string> = {
  'login-refused': 'That email and password don’t match. After three wrong tries, wait 15 minutes or set a new password.',
  'code-refused': 'That code didn’t work. Check it, or ask for a new one.',
  'too-many-tries': 'Too many tries from here. Please wait 15 minutes.',
  'wrong-password': 'That isn’t your current password. After three wrong tries, wait 15 minutes.',
  'not-logged-in': 'You’ve been logged out. Log in, then try again.',
  'wrong-field': 'Something doesn’t look right. Please check what you typed.',
  'no-answer': 'We couldn’t reach PersonalFinanceGurukul. Please try again.',
}

/** Sends a form to the login part of the backend. Returns undefined when it worked, or the name of the problem. */
export async function send(path: Path, body: Record<string, string> = {}, method: 'POST' | 'PATCH' = 'POST'): Promise<string | undefined> {
  try {
    const reply = await fetch(`/api/v1/auth/${path}`, {
      method,
      headers: {
        'content-type': 'application/json',
        'x-app-platform': 'WEB',
        'x-app-installed': matchMedia('(display-mode: standalone)').matches ? 'yes' : 'no',
      },
      body: JSON.stringify(body),
    })
    if (reply.ok) return undefined
    return String((await reply.json()).error)
  } catch {
    return 'no-answer' // no connection, or an answer we can't read
  }
}

/** Who is logged in, or null. Fails when the backend can't be reached. */
export const me = {
  queryKey: ['me'],
  queryFn: async (): Promise<Me | null> => {
    const reply = await fetch('/api/v1/auth/me')
    if (reply.status === 401) return null
    if (!reply.ok) throw new Error('The backend did not answer')
    return reply.json()
  },
  staleTime: 60_000,
  retry: 1,
}
