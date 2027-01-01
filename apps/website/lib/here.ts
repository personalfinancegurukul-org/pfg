import { usePathname } from 'next/navigation'

/** Is this link the page we are on, or the part of the site it is in? Gives it aria-current, which the styles use to highlight it. */
export function useHere() {
  const path = usePathname()
  return (href: string) => (path === href ? 'page' : path?.startsWith(`${href}/`) ? 'true' : undefined)
}
