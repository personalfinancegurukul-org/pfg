import { Link } from '@tanstack/react-router'
import { type FormEvent, useState } from 'react'
import { AccountPage, Field } from './AccountPage'
import { send } from './api'
import { codeMistake, emailMistake, passwordMistake, useAccountForm } from './useAccountForm'

/** Three steps: your email, the code with a new password, and done. */
export function ForgotPassword() {
  const [step, setStep] = useState<'email' | 'code' | 'done'>('email')
  const [email, setEmail] = useState('')
  const [news, setNews] = useState('')
  const { mistakes, busy, heading, form, check, run } = useAccountForm(step)

  function sendEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const typed = String(new FormData(event.currentTarget).get('email')).trim()
    if (!check({ email: emailMistake(typed) })) return
    setEmail(typed)
    setNews('')
    run(() => send('forgot-password', { email: typed }), () => setStep('code'))
  }

  function sendPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setNews('')
    const typed = new FormData(event.currentTarget)
    const code = String(typed.get('code')).trim()
    const password = String(typed.get('password'))
    if (check({ code: codeMistake(code), password: passwordMistake(password) })) run(() => send('reset-password', { email, code, password }), () => setStep('done'))
  }

  return (
    <AccountPage title={<>It happens to <em>everyone.</em></>} about="Set a new password and carry on." points={['We email you a 6-digit code', 'You choose a new password', 'Your lessons and points stay safe']}>
      {step === 'email' && (
        <form ref={form} method="post" noValidate onSubmit={sendEmail}>
          <p className="account-step">Step 1 of 2</p>
          <h2 ref={heading} tabIndex={-1}>Forgot your password?</h2>
          <p>Type your email, and we’ll send you a code.</p>
          <Field label="Email" name="email" type="email" autoComplete="email" maxLength={254} defaultValue={email} error={mistakes.email} />
          <p className="account-error" role="alert">{mistakes.form}</p>
          <button className="account-button" disabled={busy}>{busy ? 'Sending…' : 'Email me a code'}</button>
          <p className="account-after"><Link to="/log-in">Back to log in</Link></p>
        </form>
      )}

      {step === 'code' && (
        <form ref={form} method="post" noValidate onSubmit={sendPassword}>
          <p className="account-step">Step 2 of 2</p>
          <h2 ref={heading} tabIndex={-1}>Set a new password</h2>
          <p>If <b>{email}</b> has an account, we sent it a 6-digit code. It works for 10 minutes.</p>
          <Field label="Code" name="code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} error={mistakes.code} />
          <Field label="New password" name="password" type="password" autoComplete="new-password" hint="At least 8 characters" maxLength={200} error={mistakes.password} />
          <p className="account-error" role="alert">{mistakes.form}</p>
          <p role="status">{news}</p>
          <button className="account-button" disabled={busy}>{busy ? 'Saving…' : 'Save new password'}</button>
          <p className="account-after">
            <button type="button" className="account-link" disabled={busy} onClick={() => check() && run(() => send('forgot-password', { email }), () => setNews('If there is an account, we sent a new code. The old one no longer works.'))}>Send a new code</button>
            <button type="button" className="account-link" disabled={busy} onClick={() => setStep('email')}>Use a different email</button>
          </p>
        </form>
      )}

      {step === 'done' && (
        <>
          <h2 ref={heading} tabIndex={-1}>Your new password is saved.</h2>
          <p>Your other devices will be logged out within 10 minutes.</p>
          <Link className="account-button" to="/log-in">Log in</Link>
        </>
      )}
    </AccountPage>
  )
}
