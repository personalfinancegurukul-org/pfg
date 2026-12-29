import { rupees } from '@pfg/brand'

type Props = { names: [string, string]; totals: [number, number]; longest: number }
/** Two amounts to compare: the first in green, the second in gold. longest is the amount that fills a bar. */
export function Bars({ names, totals, longest }: Props) {
  return (
    <dl className="ls-bars">
      {names.map((name, i) => (
        <div key={name}><dt>{name}</dt><dd>{rupees(totals[i])}</dd><i data-bar={i} style={{ width: `${Math.min(100, (totals[i] / (longest || 1)) * 100)}%` }} /></div>
      ))}
    </dl>
  )
}
