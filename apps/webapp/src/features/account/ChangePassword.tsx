import { Link } from '@tanstack/react-router'
import { type FormEvent, useState } from 'react'
import { Field } from './AccountPage'
import { send, words } from './api'
import shelter from './art/shelter.svg'
import { passwordMistake, useAccountForm } from './useAccountForm'
import './account.css'
import './profile.css'

const TIPS = [
  'Join three or four words that don’t belong together. Long is stronger than tricky.',
  'Don’t reuse the one for your bank or your email.',
  'We’ll never ask for your password by phone, email or chat. If someone does, it’s a scam.',
]

/** From docs/design/v9/18-change-password.html. The backend checks the old password, and logs out every other device. */
export function ChangePassword({ email }: { email: string }) {
  const [done, setDone] = useState(false)
  const [old, setOld] = useState('')
  const [fresh, setFresh] = useState('')
  const { mistakes, busy, heading, form, check, run } = useAccountForm(done ? 'done' : 'form')
  const rules: [string, boolean][] = [['At least 8 characters', fresh.length >= 8], ['Different from your current one', !!fresh && !!old && fresh !== old]]

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const same = fresh === old ? 'Choose one that’s different from your current password.' : undefined
    if (!check({ password: old ? undefined : 'Type your current password.', newPassword: passwordMistake(fresh) ?? same })) return
    run(() => send('change-password', { password: old, newPassword: fresh }), () => {
      setOld('') // nothing typed stays on the page
      setFresh('')
      setDone(true)
    }, { 'wrong-password': () => check({ password: words['wrong-password'] }) })
  }

  return (
    <main className="me">
      <div className="me-top">
        <div>
          <Link to="/profile">Back to your profile</Link>
          <h1>Choose a <em>new password</em></h1>
          <p>A strong one keeps your progress yours.</p>
        </div>
        <div className="me-scene me-shelter"><img src={shelter} alt="" /></div>
        <svg className="me-curve" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 70C240 0 460 0 720 48S1220 108 1440 24V101H0z" fill="#fff" /></svg>
      </div>
      <div className="me-parts">
        <section>
          {done ? (
            <>
              <h2 ref={heading} tabIndex={-1}>Your password is changed</h2>
              <p>Use the new one next time you log in. Your other devices will be logged out within 10 minutes.</p>
              <Link className="account-button" to="/" hash="now"><span aria-hidden="true">←&nbsp;&nbsp;</span>Back to your road</Link>
            </>
          ) : (
            <form ref={form} method="post" noValidate onSubmit={save}>
              <h2 ref={heading} tabIndex={-1}>Change your password</h2>
              <input type="text" name="username" autoComplete="username" value={email} readOnly hidden />{/* tells a password manager which login this is */}
              <Field label="Current password" name="password" type="password" autoComplete="current-password" maxLength={200} value={old} onChange={(e) => setOld(e.target.value)} error={mistakes.password} />
              <p className="me-forgot"><Link to="/forgot-password">Forgot it? Get a code by email</Link></p>
              <Field label="New password" name="newPassword" type="password" autoComplete="new-password" maxLength={200} value={fresh} onChange={(e) => setFresh(e.target.value)} error={mistakes.newPassword} />
              <ul className="me-rules">{rules.map(([rule, met]) => <li key={rule} className={met ? 'met' : undefined}><i aria-hidden="true">{met && '✓'}</i>{rule}{met && <span className="me-hidden">, done</span>}</li>)}</ul>
              <p className="account-error" role="alert">{mistakes.form}</p>
              <button className="account-button" disabled={busy}>{busy ? 'Saving…' : 'Change password'}</button>
              <p className="me-others">This logs you out on your other devices.</p>
            </form>
          )}
        </section>
        <aside className="me-tips">
          <h2>Gurpreet’s tips</h2>
          <ul>{TIPS.map((tip) => <li key={tip}>{tip}</li>)}</ul>
        </aside>
      </div>
    </main>
  )
}
