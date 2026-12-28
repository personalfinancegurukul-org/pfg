import { createFileRoute } from '@tanstack/react-router'
import { ComingPage } from '@/components/ComingPage'

export const Route = createFileRoute('/_in/lesson/$slug')({
  head: () => ({ meta: [{ title: 'Lesson | PersonalFinanceGurukul' }] }),
  component: Lesson,
})

function Lesson() {
  const { slug } = Route.useParams()
  return <ComingPage title="Lesson" about={`The lesson “${slug}” will come from @pfg/content.`} />
}
