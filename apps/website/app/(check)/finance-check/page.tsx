import type { Metadata } from 'next'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { SHARE, SITE } from '@/lib/share'

const title = 'My Finance Check'
const description = 'A free money check for India. In 5 minutes, see what to fix first, why it matters and how to start. No sign-up, and your answers stay with you.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  alternates: { canonical: './' },
  title: `${title} | PersonalFinanceGurukul`,
  description,
  openGraph: { title, description, ...SHARE },
}

// The scenes in check/ are written by docs/design/source/play.py: change them there, never by hand.
const part = (name: string) => ({ __html: readFileSync(join(process.cwd(), 'check', name), 'utf8') })

export default function Page() {
  return (
    <>
      <style dangerouslySetInnerHTML={part('style.css')} />
      {/* the script below changes the scenes before React starts, which is expected */}
      <div style={{ display: 'contents' }} suppressHydrationWarning dangerouslySetInnerHTML={part('scenes.html')} />
      <script dangerouslySetInnerHTML={part('play.js')} />
    </>
  )
}
