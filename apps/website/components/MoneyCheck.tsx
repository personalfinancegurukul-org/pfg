'use client'
import { Link } from '@/components/Link'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { QUESTIONS, STYLES, result } from '@/lib/money'

/** Opens the Money Style Quiz, which the layout puts on every page. */
export function CheckButton({ children, link }: { children: ReactNode; link?: boolean }) {
  const open = () => (document.getElementById('money-check') as HTMLDialogElement).showModal()
  return <button className={link ? 'lk' : 'btn'} onClick={open}>{children}</button>
}

export function MoneyCheck() {
  const dialog = useRef<HTMLDialogElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const [answers, setAnswers] = useState<number[]>([])
  const n = answers.length

  // the app's profile page links to /#money-check
  useEffect(() => { if (location.hash === '#money-check' && !dialog.current?.open) dialog.current?.showModal() }, [])

  // after each answer, start reading at the top of the next question
  useEffect(() => {
    if (n) heading.current?.focus()
    if (dialog.current) dialog.current.scrollTop = 0
  }, [n])

  return (
    <dialog id="money-check" ref={dialog} aria-labelledby="mc-title" onClose={() => setAnswers([])}>
      <div className="dt">
        <span>{n < 6 ? `Question ${n + 1} of 6` : 'Your money style today'}</span>
        <button onClick={() => dialog.current?.close()}>Close</button>
      </div>
      <div className="bar"><u style={{ width: `${(n / 6) * 100}%` }} /></div>
      {n < 6 ? (
        <>
          <h2 id="mc-title" ref={heading} tabIndex={-1} autoFocus>{QUESTIONS[n].q}</h2>
          <div style={{ marginTop: 20 }}>
            {QUESTIONS[n].options.map(([text, value]) => (
              <button key={text} className="op" onClick={() => setAnswers([...answers, value])}>{text}</button>
            ))}
          </div>
        </>
      ) : (
        <Result answers={answers} heading={heading} close={() => dialog.current?.close()} />
      )}
    </dialog>
  )
}

function Result({ answers, heading, close }: { answers: number[]; heading: React.RefObject<HTMLHeadingElement | null>; close: () => void }) {
  const [copy, setCopy] = useState('Copy to share')
  const { style, lesson } = result(answers)
  const s = STYLES[style]
  async function share() {
    try {
      await navigator.clipboard.writeText(`My money style is ${s.name}. ${s.about} What’s yours? Take the 2-minute Money Style Quiz on PersonalFinanceGurukul.`)
      setCopy('Copied')
    } catch {
      setCopy('Couldn’t copy')
    }
  }
  return (
    <>
      <div className="rs">
        <img src={`/art/style-${style}.svg`} alt="" />
        <div>
          <h2 id="mc-title" ref={heading} tabIndex={-1}>{s.name}</h2>
          <p>{s.about}</p>
          <dl>
            <dt>Your strength</dt><dd>{s.strength}</dd>
            <dt>Watch out for</dt><dd>{s.watch}</dd>
            <dt>Start with this lesson</dt><dd>{lesson.title}</dd>
          </dl>
        </div>
      </div>
      <div className="cta" style={{ marginTop: 14 }}>
        <Link className="btn" href={`/road#place-${lesson.place + 1}`} onClick={close}>See it on the road</Link>
        <button className="btn s" style={{ background: 'var(--wash)', color: 'var(--navy)' }} onClick={share}>{copy}</button>
      </div>
      <p style={{ fontSize: 15, color: 'var(--soft)', marginTop: 14 }}>
        Styles are habits, not labels, and they can change. For learning only.
      </p>
    </>
  )
}
