import { LogoMark } from '@pfg/brand'
import { type ReactNode, useState } from 'react'
import scene from '@/art/scene.svg?raw'
import './account.css'

// for someone new; log in and forgot password say what helps there
const PROMISES = ['Free lessons, tools and quizzes', 'No bank details, ever', 'No tips on what to buy']

/** The page around sign-up and login: a welcome, one white card, and the scene from the road the person is going to. */
export function AccountPage({ title, about, points = PROMISES, children }: { title: ReactNode; about: string; points?: string[]; children: ReactNode }) {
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
          <ul>{points.map((p) => <li key={p}>{p}</li>)}</ul>
        </div>
        <div className="account-card">{children}</div>
        <div className="account-scene" aria-hidden="true" dangerouslySetInnerHTML={{ __html: scene }} />
      </main>
    </div>
  )
}

type FieldProps = { label: string; name: string; error?: string; hint?: string } & React.ComponentProps<'input'>

/** One question with its box, and the mistake under it if there is one. Every password box has a Show button, so nobody types it twice. */
export function Field({ label, name, error, hint, ...input }: FieldProps) {
  const [shown, setShown] = useState(false)
  const secret = input.type === 'password'
  return (
    <div className="account-field">
      <label htmlFor={name}>{label}</label>
      {hint && <small id={`${name}-hint`}>{hint}</small>}
      <input id={name} name={name} aria-invalid={!!error} aria-describedby={`${hint ? `${name}-hint ` : ''}${name}-error`} {...input} type={secret && shown ? 'text' : input.type} />
      {secret && <button type="button" className="account-show" aria-pressed={shown} aria-label={`Show ${label.toLowerCase()}`} onClick={() => setShown(!shown)}>{shown ? 'Hide' : 'Show'}</button>}
      <p className="account-error" id={`${name}-error`}>{error}</p>
    </div>
  )
}
