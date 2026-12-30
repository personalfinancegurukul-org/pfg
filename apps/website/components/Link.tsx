import NextLink from 'next/link'
import type { ComponentProps } from 'react'

/** A link inside our site. /learn is the web app, which is another app, so it loads afresh. */
export function Link({ href, ...rest }: Omit<ComponentProps<'a'>, 'href'> & { href: string }) {
  return /^\/learn\//.test(href) ? <a href={href} {...rest} /> : <NextLink href={href} {...rest} />
}
