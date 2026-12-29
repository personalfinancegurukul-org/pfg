import { LogoMark } from '@pfg/brand'
import type { ReactNode } from 'react'
import scene from '@/art/scene.svg?raw'
import './account.css'

const PROMISES = ['Free lessons, tools and quizzes', 'No bank details, ever', 'No tips on what to buy']

/** The page around sign-up and login: a welcome, one white card, and the scene from the road the person is going to. */
export function AccountPage({ title, about, children }: { title: string; about: string; children: ReactNode }) {
  return (
    <div className="account">
      <a className="account-logo" href="/" aria-label="Personal Finance Gurukul home">
        <LogoMark />
        <span className="account-tagline" aria-hidden="true">Learn <b>•</b> Experiment <b>•</b> Grow</span>
      </a>
      <main>
        <div className="account-hello">
          <h1>{title}</h1>
          <p>{about}</p>
          <ul>{PROMISES.map((p) => <li key={p}>{p}</li>)}</ul>
        </div>
        <div className="account-card">{children}</div>
        <div className="account-scene" aria-hidden="true" dangerouslySetInnerHTML={{ __html: scene }} />
      </main>
      <footer>
        <svg viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 70C240 0 460 0 720 48S1220 108 1440 24V101H0z" fill="var(--tdk)" /></svg>
        <p>For learning only. Not investment advice. For adults aged 18 and over. Free to join.</p>
      </footer>
    </div>
  )
}

type FieldProps = { label: string; name: string; error?: string; hint?: string } & React.ComponentProps<'input'>

/** One question with its box, and the mistake under it if there is one. */
export function Field({ label, name, error, hint, ...input }: FieldProps) {
  return (
    <div className="account-field">
      <label htmlFor={name}>{label}</label>
      {hint && <small id={`${name}-hint`}>{hint}</small>}
      <input id={name} name={name} aria-invalid={!!error} aria-describedby={`${hint ? `${name}-hint ` : ''}${name}-error`} {...input} />
      <p className="account-error" id={`${name}-error`}>{error}</p>
    </div>
  )
}
