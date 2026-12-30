import { useQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { me } from '@/features/account/api'
import { ChangePassword } from '@/features/account/ChangePassword'

export const Route = createFileRoute('/_in/change-password')({
  head: () => ({ meta: [{ title: 'Change your password | PersonalFinanceGurukul' }] }),
  component: Page,
})

function Page() {
  const { data: user } = useQuery(me)
  return user && <ChangePassword email={user.email} />
}
