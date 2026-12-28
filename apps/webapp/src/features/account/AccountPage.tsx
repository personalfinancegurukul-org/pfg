import { LogoMark } from '@pfg/brand'
import type { ReactNode } from 'react'
import arnav from './arnav.svg'
import './account.css'

/** The navy page around sign-up and login: logo, Arnav and one white card. */
export function AccountPage({ title, about, children }: { title: string; about: string; children: ReactNode }) {
  return (
    <div className="account">
      <a className="account-logo" href="/" aria-label="Personal Finance Gurukul home">
        <LogoMark />
        <span className="account-tagline" aria-hidden="true">Learn <b>•</b> Experiment <b>•</b> Grow</span>
      </a>
      <main>
        <div className="account-hello">
          <img src={arnav} alt="" width={240} height={358} />
          <div><h1>{title}</h1><p>{about}</p></div>
        </div>
        <div className="account-card">{children}</div>
      </main>
      <footer>For learning only. Not investment advice. For adults aged 18 and over. Free to join.</footer>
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
