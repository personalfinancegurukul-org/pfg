import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'This page has moved', robots: { index: false } }

// An old address that people may have saved. It works on any host, because it is a page and not a server rule.
export default function SignUp() {
  return <><meta httpEquiv="refresh" content="0;url=/learn/sign-up" /><p>This page has moved. <a href="/learn/sign-up">Open it here</a></p></>
}
