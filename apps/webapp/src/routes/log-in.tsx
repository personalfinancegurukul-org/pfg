import { createFileRoute } from '@tanstack/react-router'
import { LogIn } from '@/features/account/LogIn'

export const Route = createFileRoute('/log-in')({
  // The page to open after login. Only a plain path in this app, so a link can't send people to another site.
  validateSearch: (search): { next?: string } => (typeof search.next === 'string' && /^\/[\w-]+(\/[\w-]+)*$/.test(search.next) ? { next: search.next } : {}),
  head: () => ({ meta: [{ title: 'Log in | PersonalFinanceGurukul' }] }),
  component: () => <LogIn next={Route.useSearch().next ?? '/'} />,
})
