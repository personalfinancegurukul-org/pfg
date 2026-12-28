import { type FormEvent, useEffect, useState } from 'react'
import { Field } from './AccountPage'
import { send } from './api'
import { codeMistake, useAccountForm } from './useAccountForm'

type Props = {
  email: string
  password: string
  label?: string
  button: string
  /** Asks the backend for a new code. Returns undefined when it was sent. */
  newCode: () => Promise<string | undefined>
  onDone: () => void
  onBack: () => void
}

/** Checks the code from the email. It logs the person in. Used after signing up, and at login if the email was never checked. */
export function CodeStep({ email, password, label, button, newCode, onDone, onBack }: Props) {
  const { mistakes, busy, heading, form, check, run } = useAccountForm('code')
  const [news, setNews] = useState('')
  useEffect(() => heading.current?.focus(), []) // once, when this step opens

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setNews('')
    const code = String(new FormData(event.currentTarget).get('code')).trim()
    if (check({ code: codeMistake(code) })) run(() => send('verify-email', { email, password, code }), onDone)
  }

  return (
    <form ref={form} method="post" noValidate onSubmit={submit}>
      {label && <p className="account-step">{label}</p>}
      <h2 ref={heading} tabIndex={-1}>Check your email</h2>
      <p>Type the 6-digit code we sent to <b>{email}</b>. It works for 10 minutes.</p>
      <Field label="Code" name="code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} error={mistakes.code} />
      <p className="account-error" role="alert">{mistakes.form}</p>
      <p role="status">{news}</p>
      <button className="account-button" disabled={busy}>{busy ? 'Checking…' : button}</button>
      <p className="account-after">
        <button type="button" className="account-link" disabled={busy} onClick={() => check() && run(newCode, () => setNews('We sent a new code. The old one no longer works.'))}>Send a new code</button>
        <button type="button" className="account-link" disabled={busy} onClick={onBack}>Use a different email</button>
      </p>
    </form>
  )
}
