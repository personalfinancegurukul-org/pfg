'use client'
import { useMember } from '@/lib/member'
import { Link } from './Link'

/** What to do at a place on the road: start, or go on if they are logged in. Only lessons at Home are open yet. */
export function RoadStart({ open, dark }: { open: boolean; dark: boolean }) {
  const member = useMember()
  return (
    <div className="rgo">
      {!open && <p><em className={dark ? 'coming-soon on-dark' : 'coming-soon'}>Coming soon</em><span>{member ? 'The first lesson is open, at Home.' : 'Start at Home today. It’s free.'}</span></p>}
      <Link className="btn s" href={member ? '/learn/#now' : '/learn/sign-up'}>{member ? 'Continue learning' : 'Start lesson 1'}</Link>
      {open && !member && <small>Free, with an account. The first lesson is open.</small>}
    </div>
  )
}

/** The button of a module. An open one always shows it; the others show it under their topics, and it goes to the lesson that is open. */
export function ModuleStart({ open }: { open: boolean }) {
  const member = useMember()
  return (
    <div className="mgo">
      {!open && <p>These lessons are coming soon. {member ? 'The first lesson is open.' : 'You can start with the first one.'}</p>}
      <Link className="btn s" href={member ? '/learn/#now' : '/learn/sign-up'}>{member ? 'Continue learning' : 'Start lesson 1'}</Link>
    </div>
  )
}
