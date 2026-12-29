import { createFileRoute } from '@tanstack/react-router'
import script from '@/check/play.js?raw'
import scenes from '@/check/scenes.html?raw'
import style from '@/check/style.css?raw'
import { page } from '@/lib/page'

export const Route = createFileRoute('/finance-check')({
  head: () => page('My Finance Check', 'Seven short parts about your home and money. See what to fix first, why it matters and how to start. Free, no sign-up, and your answers stay with you.'),
  component: Page,
})

// The files in check/ are written by docs/design/source/play.py: change them there, never by hand.
function Page() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: style }} />
      {/* the script below changes the scenes before React starts, which is expected */}
      <div style={{ display: 'contents' }} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: scenes }} />
      <script dangerouslySetInnerHTML={{ __html: script }} />
    </>
  )
}
