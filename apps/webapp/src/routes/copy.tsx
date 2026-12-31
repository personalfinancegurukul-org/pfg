import { createFileRoute } from '@tanstack/react-router'
import { CopyCode } from '@/features/account/CopyCode'

export const Route = createFileRoute('/copy')({
  head: () => ({ meta: [{ title: 'Copy your code | PersonalFinanceGurukul' }, { name: 'robots', content: 'noindex' }] }),
  component: CopyCode,
})
