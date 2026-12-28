import { LogoMark } from '@pfg/brand'
import { Link } from '@tanstack/react-router'

// Sign-up and lessons are in the web app, a separate app, so those are plain links.
export function SiteNav() {
  return (
    <header>
      <Link to="/" aria-label="Personal Finance Gurukul home"><LogoMark /></Link>
      <nav aria-label="Main">
        <Link to="/health-check">Check my money</Link>
        <Link to="/road">What you’ll learn</Link>
        <Link to="/our-story">Our story</Link>
        <a href="/learn/sign-up">Sign up</a>
        <a href="/learn/">Learn</a>
      </nav>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer>
      <p>For learning only. Not investment advice.</p>
      <Link to="/privacy">Privacy</Link>
    </footer>
  )
}
