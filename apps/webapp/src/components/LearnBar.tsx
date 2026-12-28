import { LogoMark } from '@pfg/brand'
import { useQueryClient } from '@tanstack/react-query'
import { Link, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'
import { send, words } from '@/features/account/api'

// The logo and Privacy open the website, a separate app, so those are plain links.
export function LearnBar({ name }: { name: string }) {
  const [problem, setProblem] = useState('')
  const queries = useQueryClient()
  const navigate = useNavigate()

  async function logOut() {
    if (await send('logout')) return setProblem(words['no-answer']) // still logged in, so say so
    await navigate({ to: '/log-in' })
    queries.clear() // nothing of this person may stay on a shared phone
  }

  return (
    <header>
      <a href="/" aria-label="Personal Finance Gurukul home"><LogoMark /></a>
      <nav aria-label="Learning">
        <Link to="/" activeOptions={{ exact: true }}>Learn</Link>
        <Link to="/progress">My progress</Link>
        <a href="/privacy">Privacy</a>
        <button onClick={logOut}>Log out</button>
      </nav>
      <p>Logged in as {name}</p>
      <p role="alert">{problem}</p>
      <p>For learning only. Not investment advice.</p>
    </header>
  )
}
