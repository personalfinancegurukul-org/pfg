import { createFileRoute } from '@tanstack/react-router'
import { Lesson } from '@/features/lesson/Lesson'

export const Route = createFileRoute('/_in/lesson/$slug')({
  head: () => ({ meta: [{ title: 'Lesson | PersonalFinanceGurukul' }] }),
  component: Page,
})

function Page() {
  const { slug } = Route.useParams()
  return <Lesson key={slug} id={slug} /> // the key starts the next lesson at its first step
}
