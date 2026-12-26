import Link from 'next/link'

function Logo() {
  return (
    <Link className="logo" href="/" aria-label="Personal Finance Gurukul home">
      <img src="/art/logo.svg" alt="" width={46} height={46} />
      <span className="wm">
        <span style={{ color: '#75DDB8' }}>Personal</span>
        <span style={{ color: '#D7A94B' }}>Finance</span>
        <span style={{ color: '#0B9B91' }}>Gurukul</span>
      </span>
    </Link>
  )
}

// My Finance Check is a ready-made page (public/finance-check.html, written by docs/design/source/play.py), so links to it are plain <a>
export function Nav() {
  return (
    <nav aria-label="Main">
      <Logo />
      <Link className="o x" href="/#house">Your money house</Link>
      <Link className="o x" href="/road">What you’ll learn</Link>
      <Link className="o x" href="/our-story">Our story</Link>
      <Link className="o lg" href="/sign-up">Log in</Link>
      <a className="btn s" href="/finance-check.html">Check my finances</a>
      <details className="mn">
        <summary>Menu</summary>
        <div>
          <a href="/finance-check.html">My Finance Check</a>
          <Link href="/road">What you’ll learn</Link>
          <Link href="/our-story">Our story</Link>
          <Link href="/sign-up">Log in</Link>
        </div>
      </details>
    </nav>
  )
}

export function Footer() {
  return (
    <footer className="nv">
      <div className="w">
        <Logo />
        <a href="/finance-check.html">My Finance Check</a>
        <Link href="/our-story">Our story</Link>
        <Link href="/road">What you’ll learn</Link>
        <Link href="/privacy">Privacy</Link>
        <p>For learning only. Not investment advice. For adults aged 18 and over. Figures and characters on this page are examples.</p>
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
