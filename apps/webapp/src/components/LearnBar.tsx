import type { Me } from '@pfg/contracts'
import { LogoMark } from '@pfg/brand'
import { useQueryClient } from '@tanstack/react-query'
import { Link, useNavigate } from '@tanstack/react-router'
import { useRef, useState } from 'react'
import { send, words } from '@/features/account/api'
import { initialsOf } from '@/features/account/initials'
import { leaveNote } from '@/features/account/note'
import bell from './icons/bell.svg'
import challenges from './icons/challenges.svg'
import language from './icons/language.svg'
import learn from './icons/learn.svg'
import progress from './icons/my-progress.svg'
import practise from './icons/practise.svg'
import './learn-bar.css'

// The side panel and top bar of v9 (appnav in docs/design/source/pages.py). A page that isn't built has no address and says "Coming soon". Home (the dashboard) comes back when it is built.
const PAGES = [
  { name: 'Learn', icon: learn, to: '/', hash: 'now' },
  { name: 'My Progress', icon: progress, to: '/progress', hash: undefined },
  { name: 'Practise', icon: practise },
  { name: 'Challenges', icon: challenges },
] as const

const KEY = 'pfg-menu'
const wide = () => matchMedia('(min-width: 1100px)').matches
function savedSmall() {
  try { return localStorage.getItem(KEY) === 'mini' } catch { return false }
}

export function LearnBar({ user }: { user: Me }) {
  const [small, setSmall] = useState(savedSmall) // laptops only: the panel shows just its icons
  const [problem, setProblem] = useState('')
  const panel = useRef<HTMLElement>(null)
  const queries = useQueryClient()
  const navigate = useNavigate()
  const names = user.name.trim().split(/\s+/)

  /** One button: folds the panel on a laptop, opens it on a phone. */
  function menu() {
    if (!wide()) return panel.current?.showPopover()
    try { localStorage.setItem(KEY, small ? 'full' : 'mini') } catch { /* private window: it folds, but isn't remembered */ }
    setSmall(!small)
  }
  const close = () => { if (panel.current?.matches(':popover-open')) panel.current.hidePopover() }

  async function logOut() {
    if (await send('logout')) return setProblem(words['no-answer']) // still logged in, so say so
    leaveNote(undefined)
    await navigate({ to: '/log-in' })
    queries.clear() // nothing of this person may stay on a shared phone
  }

  return (
    <>
      <div className="bar">
        <button onClick={menu} aria-label="Menu" aria-controls="side">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path className="bar-phone" d="M4 7h16M4 12h16M4 17h16" />
            <g className="bar-wide"><rect x="3" y="4.5" width="18" height="15" rx="3.5" /><path d="M9 4.5v15" /><path d={small ? 'M14 9.500L16.500 12l-2.500 2.500' : 'M16.500 9.500L14 12l2.500 2.500'} /></g>
          </svg>
        </button>
        <Link className="bar-logo" to="/" onClick={close} aria-label="Personal Finance Gurukul, your road"><LogoMark /><Short /></Link>
        <button className="bar-language" popoverTarget="bar-languages" aria-label="Language: English"><img src={language} alt="" /><b>English</b></button>
        <button popoverTarget="bar-news" aria-label="Notifications"><img src={bell} alt="" /></button>
        <button className="bar-me" popoverTarget="bar-account" aria-label="Your account"><i aria-hidden="true">{initialsOf(user.name)}</i><b>{names[0]}</b></button>
      </div>
      <div className="bar-drop" id="bar-languages" popover="auto" role="region" aria-label="Language">
        <b>Language</b>
        <ul>
          <li><button aria-pressed="true" onClick={() => document.getElementById('bar-languages')?.hidePopover()}>English</button></li>
          <li><span><span lang="hi">हिन्दी</span><em className="coming-soon">Coming soon</em></span></li>
        </ul>
      </div>
      <div className="bar-drop" id="bar-news" popover="auto" role="region" aria-label="Notifications"><b>Notifications</b><p>Nothing new. We’ll tell you here.</p></div>
      <div className="bar-drop" id="bar-account" popover="auto" role="region" aria-label="Your account">
        <b>{user.name}</b><p>{user.email}</p>
        <ul>
          <li><Link to="/profile" onClick={() => document.getElementById('bar-account')?.hidePopover()}>View profile</Link></li>
          <li><Link to="/change-password" onClick={() => document.getElementById('bar-account')?.hidePopover()}>Change password</Link></li>
          <li><a href="/">Visit the website</a></li>{/* a separate app, so a plain link */}
          <li><button onClick={logOut}>Log out</button></li>
        </ul>
        <p role="alert">{problem}</p>
      </div>
      <aside className={small ? 'side small' : 'side'} id="side" popover="auto" ref={panel} aria-label="Menu">
        <Link className="bar-logo" to="/" onClick={close} aria-label="Personal Finance Gurukul, your road"><LogoMark /><Short /></Link>
        <nav aria-label="Learning">
          {PAGES.map((p) => {
            const inside = <><img src={p.icon} alt="" /><span>{p.name}</span></>
            return 'to' in p
              ? <Link key={p.name} to={p.to} hash={p.hash} title={small ? p.name : undefined} activeOptions={{ exact: true }} onClick={close}>{inside}</Link>
              : <p key={p.name} title={small ? `${p.name}, coming soon` : undefined}>{inside}<em className="coming-soon on-dark">Coming soon</em></p>
          })}
        </nav>
      </aside>
    </>
  )
}

/** PFG, where the full name doesn't fit. */
function Short() {
  return <span className="logo short" aria-hidden="true"><span className="p">P</span><span className="f">F</span><span className="g">G</span></span>
}
