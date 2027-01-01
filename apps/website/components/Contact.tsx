'use client'
// How people reach us: the footer's block, and the window with the form, which the layout puts on every page.
// The backend passes the message to our mailbox and saves only the time (modules/contact).
import { type FormEvent, type ReactNode, useEffect, useRef, useState } from 'react'
import { EMAIL } from '@/lib/share'

const ABOUT = [
  { id: 'question', name: 'Ask a question', hint: 'What would you like to know?' },
  { id: 'mistake', name: 'Report a mistake', hint: 'What is wrong, and on which page?' },
  { id: 'topic', name: 'Suggest a topic', hint: 'What should we teach next?' },
]
const OPEN = 'pfg-contact'

/** Opens the window, with one of the three reasons picked. */
export function ContactButton({ about, className, children }: { about: string; className?: string; children: ReactNode }) {
  return <button type="button" className={className} onClick={() => window.dispatchEvent(new CustomEvent(OPEN, { detail: about }))}>{children}</button>
}

/** The strip at the top of the footer. */
export function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = () => navigator.clipboard?.writeText(EMAIL).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2500) }, () => { /* blocked: the address is there to read */ })
  return (
    <div className="ct" id="contact">
      <img src="/art/face-farida.svg" alt="" loading="lazy" width={72} height={72} />
      <div>
        <h2>Talk to us</h2>
        <p>A question, a mistake or an idea? We’d love to hear it.</p>
      </div>
      <div className="ct-do">
        <ContactButton about="question" className="btn">Write to us</ContactButton>
        <p className="ct-at">
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <button type="button" onClick={copy} aria-label="Copy our email address" title="Copy">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {copied ? <path d="M5 12.5l4.5 4.5L19 7.500" /> : <><rect x="9" y="9" width="11" height="11" rx="2.5" /><path d="M5.500 15H5a1.500 1.500 0 01-1.500-1.500V5A1.500 1.500 0 015 3.500h8.500A1.500 1.500 0 0115 5v.5" /></>}
            </svg>
          </button>
          <span role="status">{copied && 'Copied'}</span>
        </p>
      </div>
    </div>
  )
}

type Wrong = { email?: string; phone?: string; message?: string }
type State = 'write' | 'sending' | 'sent' | 'busy' | 'failed'

export function ContactForm() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [about, setAbout] = useState('question')
  const [state, setState] = useState<State>('write')
  const [wrong, setWrong] = useState<Wrong>({})
  const [to, setTo] = useState('')

  useEffect(() => {
    const open = (e: Event) => { setAbout((e as CustomEvent<string>).detail); if (!dialog.current?.open) dialog.current?.showModal() }
    window.addEventListener(OPEN, open)
    return () => window.removeEventListener(OPEN, open)
  }, [])

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (state === 'sending') return
    const form = e.currentTarget
    const box = new FormData(form)
    const text = (name: string) => String(box.get(name) ?? '').trim()
    const email = text('email'), phone = text('phone'), message = text('message')
    const bad: Wrong = {}
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) bad.email = 'Check your email, such as asha@example.com'
    if (message.length < 5) bad.message = 'Write a few words first'
    // the backend has the same check
    const digits = phone.replace(/[\s().-]/g, '')
    if (digits && !/^(?:(?:\+?91|0)?[6-9]\d{9}|\+(?!91)[1-9]\d{7,14})$/.test(digits)) bad.phone = 'Check the number: 10 digits, such as 98765 43210. Or leave it empty'
    setWrong(bad)
    const first = bad.message ? 'message' : bad.email ? 'email' : bad.phone && 'phone'
    if (first) { setState('write'); (form.elements.namedItem(first) as HTMLElement).focus(); return }
    setState('sending')
    // the same shape as ContactMessage in packages/contracts
    const reply = await fetch('/api/v1/contact/messages', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ about, name: text('name'), email, phone, message, website: text('extra') }) }).catch(() => null)
    setTo(email)
    setState(reply?.ok ? 'sent' : reply?.status === 429 ? 'busy' : 'failed')
  }

  const close = () => dialog.current?.close()
  return (
    // closing by mistake keeps the words; after sending, the form starts fresh
    <dialog id="contact-form" className="cf" ref={dialog} aria-labelledby="cf-title" onClose={() => { if (state === 'sent') setState('write') }}>
      <div className="dt"><span>Talk to us</span><button type="button" onClick={close}>Close</button></div>
      {state === 'sent' ? (
        <div className="cf-ok" role="status">
          <img src="/art/face-farida.svg" alt="" width={110} height={110} />
          <h2 id="cf-title">Thank you. Your message is with us.</h2>
          <p>We’ll reply to <b>{to}</b>.</p>
          <button type="button" className="btn" onClick={close}>Done</button>
        </div>
      ) : (
        <form onSubmit={send} noValidate>
          <h2 id="cf-title" tabIndex={-1} autoFocus>What’s on your mind?</h2>
          <div className="cf-about" role="group" aria-label="What is it about?">
            {ABOUT.map((a) => <button key={a.id} type="button" aria-pressed={about === a.id} onClick={() => setAbout(a.id)}>{a.name}</button>)}
          </div>
          <label className="fl">Your message
            <textarea name="message" rows={4} maxLength={2000} placeholder={ABOUT.find((a) => a.id === about)?.hint} aria-invalid={!!wrong.message} aria-describedby="cf-m" />
          </label>
          <p className="er" id="cf-m">{wrong.message}</p>
          <label className="fl">Your email<input name="email" type="email" inputMode="email" autoComplete="email" maxLength={254} aria-invalid={!!wrong.email} aria-describedby="cf-e" /></label>
          <p className="er" id="cf-e">{wrong.email}</p>
          <div className="cf-two">
            <label className="fl">Your name<input name="name" autoComplete="given-name" maxLength={80} placeholder="Optional" /></label>
            <label className="fl">Phone number<input name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={24} placeholder="Optional" aria-invalid={!!wrong.phone} aria-describedby="cf-p" /></label>
          </div>
          <p className="er" id="cf-p">{wrong.phone}</p>
          <input className="cf-x" name="extra" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <p className="er" role="alert">
            {state === 'busy' && <>We’ve had a lot of messages today. Please write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</>}
            {state === 'failed' && <>It didn’t go through. Your words are still here. Try again, or write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</>}
          </p>
          <button className="btn" type="submit" aria-disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send message'}</button>
          <p className="cf-note">We use your email and phone only to reply. Never write your bank details, PIN or OTP.</p>
        </form>
      )}
    </dialog>
  )
}
