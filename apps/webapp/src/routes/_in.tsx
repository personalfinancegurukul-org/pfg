import { useQuery } from '@tanstack/react-query'
import { Outlet, createFileRoute, useNavigate, useRouter } from '@tanstack/react-router'
import { useEffect } from 'react'
import { LearnBar } from '@/components/LearnBar'
import { me } from '@/features/account/api'
import { leaveNote } from '@/features/account/note'

/** Every page in the _in folder needs login. This only guides people: the backend is what protects the data. */
export const Route = createFileRoute('/_in')({ component: LoggedIn })

function LoggedIn() {
  const { data: user, isPending, isError, refetch } = useQuery(me)
  const navigate = useNavigate()
  const router = useRouter()

  useEffect(() => { if (user !== undefined) leaveNote(user?.name) }, [user])

  // Remember the page they wanted, once, before the address changes to the login page.
  useEffect(() => {
    if (user !== null) return
    const next = router.state.location.pathname.replace(/^\/learn(?=\/|$)/, '').replace(/\/$/, '')
    navigate({ to: '/log-in', search: next ? { next } : {}, replace: true })
  }, [user, navigate, router])

  if (isPending || user === null) return <main className="wrap" aria-busy="true"><p className="note">Opening your learning…</p></main>
  if (isError)
    return (
      <main className="wrap">
        <h1>We can’t open this right now</h1>
        <p>Check your internet, then try again.</p>
        <p><button className="again" onClick={() => refetch()}>Try again</button></p>
      </main>
    )
  return (
    <>
      <LearnBar user={user} />
      <Outlet />
      <footer>For learning only. Not investment advice.</footer>
    </>
  )
}
