'use client'
// The web app has the same one in packages/brand: change both.
import { useState } from 'react'

/** A YouTube video that plays inside the page. Until someone taps play, nothing is loaded from YouTube and it learns nothing about them.
    Give it a picture of our own: YouTube's cover would come from YouTube too. */
export function Video({ url, title, note, picture }: { url: string; title: string; note?: string; picture?: string }) {
  const [on, setOn] = useState(false)
  const from = new URL(url)
  const id = from.searchParams.get('v') ?? from.pathname.split('/').at(-1)
  const start = parseInt(from.searchParams.get('t') ?? '0') // 't=4s' starts at 4 seconds
  return (
    <div className="video">
      {on
        ? <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0&start=${start}`} title={title} allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
        : (
          <button onClick={() => setOn(true)} aria-label={`Play: ${title}`}>
            {picture && <img src={picture} alt="" width={1000} height={562} />}
            <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="24" fill="#D7A94B" /><path d="M19 15.5v17a2 2 0 003 1.7l13.5-8.500a2 2 0 000-3.400L22 13.800a2 2 0 00-3 1.700z" fill="#0B1B32" /></svg>
          </button>
        )}
      <p><b>{title}</b>{note && <small>{note}</small>}<a href={url} target="_blank" rel="noreferrer">Open on YouTube</a></p>
    </div>
  )
}
