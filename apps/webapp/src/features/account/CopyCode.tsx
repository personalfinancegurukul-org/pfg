import { Link } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { AccountPage } from './AccountPage'

/** The “Copy code” button in our emails opens this, because nothing can copy inside an email. The code is after # in the address, so no server sees it. */
export function CopyCode() {
  const [code, setCode] = useState<string>()
  const [news, setNews] = useState('')

  useEffect(() => {
    const read = () => setCode(/^#(\d{6})$/.exec(location.hash)?.[1] ?? '')
    read()
    addEventListener('hashchange', read) // a newer code, opened in the same tab
    return () => removeEventListener('hashchange', read)
  }, [])

  async function copy() {
    try {
      await navigator.clipboard.writeText(code!)
      setNews('Copied. Go back to where you were and paste it.')
    } catch {
      setNews('We couldn’t copy it here. Press and hold the code to copy it.')
    }
  }

  return (
    <AccountPage title="Almost there." about="Copy your code and carry on.">
      {code && (
        <>
          <h2>Your code</h2>
          <p className="account-code">{code}</p>
          <button type="button" className="account-button" onClick={copy}>Copy code</button>
          <p role="status">{news}</p>
        </>
      )}
      {code === '' && (
        <>
          <h2>There is no code here</h2>
          <p>Open the newest email from us and tap “Copy code” again.</p>
          <Link className="account-button" to="/log-in">Log in</Link>
        </>
      )}
    </AccountPage>
  )
}
