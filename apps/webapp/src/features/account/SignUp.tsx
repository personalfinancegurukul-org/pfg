import { useQueryClient } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'
import { type FormEvent, useState } from 'react'
import { AccountPage, Field } from './AccountPage'
import { me, send } from './api'
import { CodeStep } from './CodeStep'
import { leaveNote } from './note'
import { emailMistake, passwordMistake, useAccountForm } from './useAccountForm'

/** Three steps: your details, the code from your email, and done. The password stays in memory only. */
export function SignUp() {
  const [step, setStep] = useState<'details' | 'code' | 'done'>('details')
  const [person, setPerson] = useState({ name: '', email: '', password: '' })
  const { mistakes, busy, heading, form, check, run } = useAccountForm(step)
  const queries = useQueryClient()

  const askForCode = (who = person) => send('sign-up', { ...who, language: 'en' })

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const typed = new FormData(event.currentTarget)
    const who = { name: String(typed.get('name')).trim(), email: String(typed.get('email')).trim(), password: String(typed.get('password')) }
    const right = check({
      name: who.name ? undefined : 'Add a name, or a nickname.',
      email: emailMistake(who.email),
      password: passwordMistake(who.password),
      adult: typed.get('adult') ? undefined : 'You need to be 18 or older to join.',
    })
    if (!right) return
    setPerson(who)
    run(() => askForCode(who), () => setStep('code'))
  }

  // method="post" keeps the password out of the address if someone sends the form before the page has finished loading.
  return (
    <AccountPage title={<>Save your place <em>on the road.</em></>} about="Carry on from any phone or computer.">
      {step === 'details' && (
        <form ref={form} method="post" noValidate onSubmit={submit}>
          <p className="account-step">Step 1 of 2</p>
          <h2 ref={heading} tabIndex={-1}>Create your free account</h2>
          <Field label="What should we call you?" name="name" autoComplete="given-name" maxLength={80} defaultValue={person.name} error={mistakes.name} />
          <Field label="Email" name="email" type="email" autoComplete="email" maxLength={254} defaultValue={person.email} error={mistakes.email} />
          <Field label="Password" name="password" type="password" autoComplete="new-password" hint="At least 8 characters" maxLength={200} error={mistakes.password} />
          <label className="account-check">
            <input type="checkbox" name="adult" aria-invalid={!!mistakes.adult} aria-describedby="adult-error" />
            I’m 18 or older
          </label>
          <p className="account-error" id="adult-error">{mistakes.adult}</p>
          <p className="account-error" role="alert">{mistakes.form}</p>
          <button className="account-button" disabled={busy}>{busy ? 'Sending…' : 'Email me a code'}</button>
          <p className="account-after">Already have an account? <Link to="/log-in">Log in</Link></p>
        </form>
      )}

      {step === 'code' && (
        <CodeStep
          label="Step 2 of 2"
          email={person.email}
          password={person.password}
          button="Create my account"
          newCode={askForCode}
          onBack={() => setStep('details')}
          onDone={() => {
            queries.removeQueries(me)
            leaveNote(person.name)
            setPerson({ ...person, password: '' })
            setStep('done')
          }}
        />
      )}

      {step === 'done' && (
        <>
          <h2 ref={heading} tabIndex={-1}>Welcome, {person.name}!</h2>
          <p>Your account is ready, and you’re logged in.</p>
          <Link className="account-button" to="/">Go to my learning</Link>
        </>
      )}
    </AccountPage>
  )
}
