import Link from 'next/link'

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

// My Finance Check has its own root layout (app/(check)), so a <Link> to it loads the page afresh and its script runs
export function Nav() {
  return (
    <div className="top0"><nav aria-label="Main">
      <Logo />
      <Link className="o x" href="/welcome">Start here</Link>
      <Link className="o x" href="/road">What you’ll learn</Link>
      <Link className="o x" href="/our-story">Our story</Link>
      <Link className="o x" href="/guides">Money guides</Link>
      <Link className="o lg" href="/sign-up">Log in</Link>
      <Link className="btn s" href="/finance-check">Check my finances</Link>
      <details className="mn">
        <summary>Menu</summary>
        <div>
          <Link href="/welcome">Start here</Link>
          <Link href="/finance-check">My Finance Check</Link>
          <Link href="/road">What you’ll learn</Link>
          <Link href="/our-story">Our story</Link>
          <Link href="/guides">Money guides</Link>
          <Link href="/sign-up">Log in</Link>
        </div>
      </details>
    </nav></div>
  )
}

export function Footer() {
  return (
    <footer className="nv">
      <div className="w">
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
            <Link href="/guides">Money guides</Link>
          </div>
          <div>
            <h2>About</h2>
            <Link href="/our-story">Our story</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/sign-up">Log in</Link>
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
