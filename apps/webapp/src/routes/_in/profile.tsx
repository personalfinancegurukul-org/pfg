import { useQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { me } from '@/features/account/api'
import { Profile } from '@/features/account/Profile'

export const Route = createFileRoute('/_in/profile')({
  head: () => ({ meta: [{ title: 'Your profile | PersonalFinanceGurukul' }] }),
  component: Page,
})

function Page() {
  const { data: user } = useQuery(me)
  return user && <Profile user={user} />
}
