'use client'
// My Finance Check has its own root layout (app/(check)), so a link to it loads the page afresh and its script runs
import { type ReactNode, useEffect, useRef } from 'react'
import { Contact, ContactButton } from '@/components/Contact'
import { Link } from '@/components/Link'
import { useHere } from '@/lib/here'
import { useMember } from '@/lib/member'

export const Help = ({ className }: { className?: string }) => (
  <ContactButton about="question" className={className}>
    <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 4.500h16v12h-9l-5 4v-4H4zM9.800 9a2.200 2.200 0 113.300 1.900c-.7.400-1.100.700-1.100 1.300M12 14.100v.1" /></svg>
    Help
  </ContactButton>
)

function Logo() {
  return (
    <Link className="logo" href="/" aria-label="Personal Finance Gurukul home">
      <img src="/art/logo.svg" alt="" width={46} height={46} />
      <span>
        <span className="wm">
          <span style={{ color: '#75DDB8' }}>Personal</span>
          <span style={{ color: '#D7A94B' }}>Finance</span>
          <span style={{ color: '#0B9B91' }}>Gurukul</span>
        </span>
        <span className="lgt" aria-hidden="true">Learn <b>•</b> Experiment <b>•</b> Grow</span>
      </span>
    </Link>
  )
}

/** The menu on phones. It closes on a second tap, a tap anywhere else, a link inside it, or Esc. */
function Menu({ children }: { children: ReactNode }) {
  const menu = useRef<HTMLDetailsElement>(null)
  useEffect(() => {
    const close = () => { if (menu.current) menu.current.open = false }
    const outside = (e: PointerEvent) => { if (!menu.current?.contains(e.target as Node)) close() }
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape' && menu.current?.open) { close(); menu.current.querySelector('summary')?.focus() } }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', esc) }
  }, [])
  return (
    <details className="mn" ref={menu}>
      <summary>Menu<i aria-hidden="true" /></summary>
      <div onClick={(e) => { if ((e.target as Element).closest('a, button') && menu.current) menu.current.open = false }}>{children}</div>
    </details>
  )
}

export function Nav() {
  const member = useMember()
  const here = useHere()
  return (
    <>
    <div className="top0"><nav aria-label="Main">
      <Logo />
      <Link className="o x" href="/road" aria-current={here('/road')}>What you’ll learn</Link>
      <Link className="o x" href="/how-it-works" aria-current={here('/how-it-works')}>How it works</Link>
      <Link className="o x" href="/our-story" aria-current={here('/our-story')}>Our story</Link>
      <Link className="o x" href="/guides" aria-current={here('/guides')}>Money guides</Link>
      {member
        ? <><Link className="o x" href="/finance-check">Check my finances</Link><Help className="o x hp" /><Link className="btn s in" href="/learn/"><i aria-hidden="true">{[...member][0].toUpperCase()}</i><span>Continue<span className="cl"> learning</span></span></Link></>
        : <><Link className="o lg" href="/learn/log-in">Log in</Link><Help className="o x hp" /><Link className="btn s" href="/finance-check">Check my finances</Link></>}
      <Menu>
          {member && <Link href="/learn/">Continue learning</Link>}
          <Link href="/finance-check">My Finance Check</Link>
          <Link href="/road" aria-current={here('/road')}>What you’ll learn</Link>
          <Link href="/how-it-works" aria-current={here('/how-it-works')}>How it works</Link>
          <Link href="/our-story" aria-current={here('/our-story')}>Our story</Link>
          <Link href="/guides" aria-current={here('/guides')}>Money guides</Link>
          {!member && <><Link href="/learn/log-in">Log in</Link><Link href="/learn/sign-up">Sign up free</Link></>}
          <Help />
      </Menu>
    </nav></div>
    {/* phones have no room for the button in the menu bar */}
    {member && <Link className="hi" href="/learn/"><i aria-hidden="true">{[...member][0].toUpperCase()}</i><span><strong>Hi {member}</strong>You’re logged in</span><b>Continue learning</b></Link>}
    </>
  )
}

export function Footer() {
  return (
    <footer className="nv">
      <div className="w">
        <Contact />
        <div>
          <Logo />
          <p className="fs">Money in simple words, for adults in India.</p>
        </div>
        <nav className="fn" aria-label="Footer">
          <div>
            <h2>Learn</h2>
            <Link href="/welcome">Start here</Link>
            <Link href="/finance-check">My Finance Check</Link>
            <Link href="/#house">Your money house</Link>
            <Link href="/road">What you’ll learn</Link>
            <Link href="/how-it-works">How it works</Link>
            <Link href="/guides">Money guides</Link>
          </div>
          <div>
            <h2>About</h2>
            <Link href="/our-story">Our story</Link>
            <Link href="/learn/log-in">Log in</Link>
            <Link href="/learn/sign-up">Sign up free</Link>
          </div>
          <div>
            <h2>Follow us</h2>
            <a href="https://www.youtube.com/@PersonalFinanceGurukul" target="_blank" rel="noreferrer">YouTube</a>
            <a href="https://www.instagram.com/personalfinancegurukul/" target="_blank" rel="noreferrer">Instagram</a>
          </div>
        </nav>
        <p className="fp">For learning only. Not investment advice. For adults aged 18 and over. Figures and characters on this page are examples.</p>
      </div>
    </footer>
  )
}

/** The wavy edge between two sections. fill is the colour of the section below it. */
export function Curve({ fill }: { fill: string }) {
  return (
    <svg className="cv" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 70C240 0 460 0 720 48S1220 108 1440 24V101H0z" fill={fill} />
    </svg>
  )
}

export function Play() {
  return <svg viewBox="0 0 64 64" aria-hidden="true"><path d="M22 14l28 18-28 18z" fill="#0B1B32" /></svg>
}

/** Under the main button: the way in for people who want to learn. */
export function Join() {
  return useMember()
    ? null // the top of the page already says it
    : <p className="join">Want the lessons? <Link href="/learn/sign-up">Sign up free</Link> or <Link href="/learn/log-in">log in</Link></p>
}
