import { useEffect, useRef, useState } from 'react'
import { words } from './api'

export type Mistakes = Partial<Record<'name' | 'email' | 'password' | 'newPassword' | 'adult' | 'code' | 'form', string>>

export const emailMistake = (email: string) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? undefined : 'Check your email. It should look like name@example.com.')
export const passwordMistake = (password: string) => (password.length >= 8 ? undefined : 'Use at least 8 characters.')
export const codeMistake = (code: string) => (/^\d{6}$/.test(code) ? undefined : 'The code has 6 numbers.')

/** What every account form shares: its mistakes, waiting for an answer, and moving to the right place on the page. */
export function useAccountForm(step: string) {
  const [mistakes, setMistakes] = useState<Mistakes>({})
  const [busy, setBusy] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const form = useRef<HTMLFormElement>(null)

  // Tell people using a screen reader that the step changed, but not when the page first opens.
  const shown = useRef(step)
  useEffect(() => {
    if (shown.current !== step) {
      setMistakes({})
      heading.current?.focus()
    }
    shown.current = step
  }, [step])

  /** Shows the mistakes and goes to the first one. True if there are none. */
  function check(found: Mistakes = {}) {
    setMistakes(found)
    const first = Object.entries(found).find(([, mistake]) => mistake)?.[0]
    if (first) form.current?.querySelector<HTMLInputElement>(`[name=${first}]`)?.focus()
    return !first
  }

  /** Sends something, then says what to do when it worked. Some problems have their own next step. */
  async function run(work: () => Promise<string | undefined>, then: () => void, problems: Record<string, () => void> = {}) {
    setBusy(true)
    const problem = await work()
    setBusy(false)
    if (!problem) then()
    else if (problems[problem]) problems[problem]()
    else setMistakes({ form: words[problem] ?? words['no-answer'] })
  }

  return { mistakes, busy, heading, form, check, run }
}
