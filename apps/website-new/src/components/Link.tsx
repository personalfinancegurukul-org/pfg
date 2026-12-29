import { Link as RouterLink } from '@tanstack/react-router'
import type { ComponentProps } from 'react'

type Page = '/' | '/road' | '/our-story' | '/how-it-works' | '/health-check' | '/privacy'
type Fresh = '/finance-check' | '/learn/' | '/learn/log-in' | '/learn/sign-up'
type Props = Omit<ComponentProps<'a'>, 'href'> & { href: Page | `${Page}#${string}` | Fresh }

/** A link inside our site. The finance check has its own styles and script, and /learn is another app, so those load afresh. */
export function Link({ href, ...rest }: Props) {
  if (href === '/finance-check' || href.startsWith('/learn/')) return <a href={href} {...rest} />
  const [to, hash] = href.split('#') as [Page, string?]
  return <RouterLink to={to} hash={hash} activeOptions={{ exact: true, includeHash: true }} {...rest} />
}
