import type { Metadata } from 'next'
import Link from 'next/link'
import { Curve, Footer, Nav } from '@/components/Site'

export const metadata: Metadata = { title: 'Accounts are coming soon', robots: { index: false } }

export default function SignUp() {
  return (
    <>
      <header className="nv top"><div className="w"><Nav /></div><Curve fill="#fff" /></header>
      <main className="soon w">
        <img src="/art/bench.svg" alt="" width={620} height={345} />
        <h1>Coming soon.</h1>
        <p className="lead">You can’t sign up or log in yet. Until then, do My Finance Check or look along the road. Neither needs an account.</p>
        <div className="cta"><a className="btn" href="/finance-check.html">Check my finances</a><Link href="/road">See what you’ll learn</Link></div>
      </main>
      <Curve fill="var(--navy)" />
      <Footer />
    </>
  )
}
