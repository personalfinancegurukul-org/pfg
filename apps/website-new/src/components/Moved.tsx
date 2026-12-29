// An old address that people may have saved or shared. Works on any host, because it is a page and not a server rule.
export const movedHead = (to: string) => ({
  meta: [{ title: 'This page has moved | PersonalFinanceGurukul' }, { name: 'robots', content: 'noindex' }, { httpEquiv: 'refresh', content: `0;url=${to}` }],
})

export function Moved({ to }: { to: string }) {
  return <p>This page has moved. <a href={to}>Open it here</a></p>
}
