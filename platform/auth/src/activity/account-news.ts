import type { Context } from 'hono'

export type AccountNews = { what: 'signed-up' | 'logged-in' | 'logged-out'; userId: string }
type Listener = (news: AccountNews, c: Context) => void

/** Tells the product what just worked, for example to count sign-ups. A listener can never stop a login. */
export function createAccountNews() {
  const listeners: Listener[] = []
  return {
    onAccount: (listener: Listener) => void listeners.push(listener),
    tell(c: Context, what: AccountNews['what'], userId: unknown) {
      for (const listener of listeners) try { listener({ what, userId: String(userId) }, c) } catch (error) { console.error('A listener of auth failed:', error instanceof Error ? error.message : 'unknown') }
    },
  }
}
export type Tell = ReturnType<typeof createAccountNews>['tell']
