import { useQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { me } from '@/features/account/api'
import { Overview } from '@/features/overview/Overview'

export const Route = createFileRoute('/_in/')({
  head: () => ({ meta: [{ title: 'Your learning | PersonalFinanceGurukul' }] }),
  component: Learn,
})

function Learn() {
  const { data: user } = useQuery(me)
  return <Overview name={user?.name ?? ''} />
}
