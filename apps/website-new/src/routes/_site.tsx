import { Outlet, createFileRoute } from '@tanstack/react-router'
import { MoneyCheck } from '@/components/MoneyCheck'
import site from '@/styles/site.css?url'

/** Every page except the finance check. The Money Style Quiz can open on any of them. */
export const Route = createFileRoute('/_site')({
  head: () => ({ links: [{ rel: 'stylesheet', href: site }] }),
  component: () => <><Outlet /><MoneyCheck /></>,
})
