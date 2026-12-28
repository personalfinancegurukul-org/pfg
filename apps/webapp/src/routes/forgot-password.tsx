import { createFileRoute } from '@tanstack/react-router'
import { ForgotPassword } from '@/features/account/ForgotPassword'

export const Route = createFileRoute('/forgot-password')({
  head: () => ({ meta: [{ title: 'Forgot password | PersonalFinanceGurukul' }] }),
  component: ForgotPassword,
})
