import Link from 'next/link'
import { WELCOME } from '@/lib/share'
import { CheckButton } from './MoneyCheck'

/** What a visitor can do now, while the lessons are being made. Take it out when they open. */
export function Today() {
  return (
    <div className="today">
      <h2>What you can do today.</h2>
      <ul className="trio">
        <li>
          <img src="/art/face-gurpreet.svg" alt="" loading="lazy" width={132} height={132} />
          <h3>Check your finances</h3>
          <p>See what to fix first. 5 minutes. <Link href="/finance-check">Start the check</Link> <Link href="/finance-check#sample">See a sample result</Link></p>
        </li>
        <li>
          <img src="/art/face-meera.svg" alt="" loading="lazy" width={132} height={132} />
          <h3>Find your money style</h3>
          <p>Six quick questions, no amounts. <CheckButton link>Take the quiz</CheckButton></p>
        </li>
        <li>
          <img src="/art/face-arnav.svg" alt="" loading="lazy" width={132} height={132} />
          <h3>Watch the welcome</h3>
          <p>Meet the five friends in 5 minutes. <a href={WELCOME} target="_blank" rel="noreferrer">Play on YouTube</a></p>
        </li>
      </ul>
    </div>
  )
}
