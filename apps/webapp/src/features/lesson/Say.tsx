import type { Line } from '@pfg/contracts'

export type Message = { sign: '?' | '✓' | '✕' | '=' | '+' | '−' | '0'; line: Line }
/** The one box for every message in a lesson. Right and wrong differ only in colour and sign. */
export function Say({ sign, line: [bold, rest] }: Message) {
  return (
    <div className="ls-msg" data-sign={sign} role="status">
      <i aria-hidden="true">{sign}</i>
      <p>{bold && <b>{bold}</b>}{rest}</p>
    </div>
  )
}
