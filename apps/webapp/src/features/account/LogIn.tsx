import { useQueryClient } from '@tanstack/react-query'
import { Link, useRouter } from '@tanstack/react-router'
import { type FormEvent, useState } from 'react'
import { AccountPage, Field } from './AccountPage'
import { me, send } from './api'
import { CodeStep } from './CodeStep'
import { emailMistake, useAccountForm } from './useAccountForm'

/** Email and password, then back to the page the person wanted. Asks for a code only if the email was never checked. */
export function LogIn({ next }: { next: string }) {
  const [step, setStep] = useState<'password' | 'code'>('password')
  const [person, setPerson] = useState({ email: '', password: '' })
  const { mistakes, busy, heading, form, check, run } = useAccountForm(step)
  const queries = useQueryClient()
  const router = useRouter()

  function enter() {
    queries.clear() // nothing of the person before may stay on a shared phone
    router.history.replace(router.options.basepath + next)
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const typed = new FormData(event.currentTarget)
    const who = { email: String(typed.get('email')).trim(), password: String(typed.get('password')) }
    if (!check({ email: emailMistake(who.email), password: who.password ? undefined : 'Type your password.' })) return
    setPerson(who)
    run(() => send('login', who), enter, { 'email-not-verified': () => setStep('code') })
  }

  // Logging in again with the right password sends a new code.
  const newCode = async () => {
    const problem = await send('login', person)
    return problem === 'email-not-verified' ? undefined : problem
  }

  return (
    <AccountPage title={<>Good to see you <em>again.</em></>} about="Everything is just as you left it." points={['Your place on the road is saved', 'Your points and best scores are safe', 'You can do any finished lesson again']}>
      {step === 'password' ? (
        <form ref={form} method="post" noValidate onSubmit={submit}>
          <h2 ref={heading} tabIndex={-1}>Log in</h2>
          <Field label="Email" name="email" type="email" autoComplete="email" maxLength={254} defaultValue={person.email} error={mistakes.email} />
          <Field label="Password" name="password" type="password" autoComplete="current-password" maxLength={200} error={mistakes.password} />
          <p className="account-after"><Link to="/forgot-password">Forgot your password?</Link></p>
          <p className="account-error" role="alert">{mistakes.form}</p>
          <button className="account-button" disabled={busy}>{busy ? 'Checking…' : 'Log in'}</button>
          <p className="account-after">New here? <Link to="/sign-up">Create a free account</Link></p>
        </form>
      ) : (
        <CodeStep {...person} button="Log in" newCode={newCode} onDone={enter} onBack={() => setStep('password')} />
      )}
    </AccountPage>
  )
}
