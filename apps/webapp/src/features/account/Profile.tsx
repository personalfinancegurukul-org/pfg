import type { Me } from '@pfg/contracts'
import { useQueryClient } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'
import { type FormEvent, useState } from 'react'
import scene from '@/art/scene.svg?raw'
import { Field } from './AccountPage'
import { me, send } from './api'
import group from './art/group.svg'
import lock from './art/lock.svg'
import score from './art/score.svg'
import style from './art/style.svg'
import { initialsOf } from './initials'
import { useAccountForm } from './useAccountForm'
import './account.css'
import './profile.css'

/** Your details and your account, from docs/design/v9/17-profile.html. It shows only what is really saved. */
export function Profile({ user }: { user: Me }) {
  const [first, ...rest] = user.name.trim().split(/\s+/)
  const [news, setNews] = useState('')
  const { mistakes, busy, form, check, run } = useAccountForm('details')
  const queries = useQueryClient()

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setNews('')
    const typed = new FormData(event.currentTarget)
    const name = String(typed.get('name')).trim()
    if (!check({ name: name ? undefined : 'Add a name, or a nickname.' })) return
    const full = `${name} ${String(typed.get('last')).trim()}`.trim()
    run(() => send('me', { name: full }, 'PATCH'), () => {
      queries.setQueryData(me.queryKey, { ...user, name: full }) // the menu shows it at once
      setNews('Saved.')
    })
  }

  return (
    <main className="me">
      <div className="me-top">
        <div>
          <h1>{first}’s <em>profile</em></h1>
          <p>You’re at Home, the first place on the road.</p>
          <Link to="/" hash="now">Go to my road</Link>
        </div>
        <div className="me-scene" aria-hidden="true" dangerouslySetInnerHTML={{ __html: scene }} />
        <svg className="me-curve" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 70C240 0 460 0 720 48S1220 108 1440 24V101H0z" fill="#fff" /></svg>
      </div>
      <div className="me-parts">
        <section>
          <h2>Your details</h2>
          <p>Only you see these.</p>
          <form ref={form} method="post" noValidate onSubmit={save} onChange={() => setNews('')}>
            <p className="me-face"><i aria-hidden="true">{initialsOf(user.name)}</i><span>Your initials show in the menu. Photos are coming soon.</span></p>
            <div className="me-names">
              <Field label="First name" name="name" autoComplete="given-name" maxLength={40} defaultValue={first} error={mistakes.name} />
              <Field label="Last name (if you like)" name="last" autoComplete="family-name" maxLength={39} defaultValue={rest.join(' ')} />
            </div>
            <p className="me-email"><b>Email</b>{user.email}<small>You log in with this. Changing it is coming soon.</small></p>
            <p className="account-error" role="alert">{mistakes.form}</p>
            <button className="account-button" disabled={busy}>{busy ? 'Saving…' : 'Save changes'}</button>
            <p className="me-saved" role="status">{news}</p>
          </form>
        </section>
        <section>
          <h2>Your account</h2>
          <ul>
            <li><img src={style} alt="" /><span><b>Money style</b>Six questions, two minutes</span><a href="/#money-check">Take the quiz</a></li>
            <li><img src={score} alt="" /><span><b>Overall score</b>After your first test</span><Link to="/progress">See progress</Link></li>
            <li><img src={group} alt="" /><span><b>Group nickname</b>For learning with friends</span><em className="coming-soon">Coming soon</em></li>
            <li><img src={lock} alt="" /><span><b>Password</b>Keep it only for this site</span><Link to="/change-password">Change it</Link></li>
          </ul>
          <p className="me-never">We never ask for your bank details, PAN, Aadhaar or PIN.</p>
        </section>
      </div>
    </main>
  )
}
