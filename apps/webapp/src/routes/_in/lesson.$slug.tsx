import { useQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { me } from '@/features/account/api'
import { Lesson } from '@/features/lesson/Lesson'

export const Route = createFileRoute('/_in/lesson/$slug')({
  head: () => ({ meta: [{ title: 'Lesson | PersonalFinanceGurukul' }] }),
  component: Page,
})

function Page() {
  const { slug } = Route.useParams()
  const { data: user } = useQuery(me)
  const first = user?.name.trim().split(/\s+/)[0] ?? ''
  return <Lesson key={slug} id={slug} name={first && first[0].toUpperCase() + first.slice(1)} /> // the key starts the next lesson at its first step
}
