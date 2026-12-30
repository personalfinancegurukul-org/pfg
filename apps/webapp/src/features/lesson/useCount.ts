import { useEffect, useRef, useState } from 'react'
import { calm } from './story/Board'

/** A number that runs to its new amount instead of jumping. start: where it begins. */
export function useCount(to: number, start = to, step = 100) {
  const [shown, setShown] = useState(start)
  const from = useRef(start)
  useEffect(() => {
    const old = from.current, began = performance.now()
    if (old === to || calm()) return void setShown((from.current = to))
    let frame = 0
    const run = (now: number) => {
      const q = Math.min(1, (now - began) / 600)
      setShown((from.current = q < 1 ? Math.round((old + (to - old) * q) / step) * step : to))
      if (q < 1) frame = requestAnimationFrame(run)
    }
    frame = requestAnimationFrame(run)
    return () => cancelAnimationFrame(frame)
  }, [to])
  return shown
}
