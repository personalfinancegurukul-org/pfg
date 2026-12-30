import type { LessonPage } from '@pfg/contracts'
import { FRIENDS } from './friends'

/** What to remember from the story, then what to watch or read before the quiz. */
export function Points({ lesson: l, done }: { lesson: LessonPage; done: () => void }) {
  const ready = l.videos.filter((v) => v.url)
  return (
    <>
      {l.story && <div className="ls-end"><img src={FRIENDS[l.story.helper].full} alt="" /><p><b>What to remember</b>{l.story.remember}</p></div>}
      <h2>{ready.length ? 'Watch the video' : 'The main points'}</h2>
      {!ready.length && <p className="note">The video is coming soon. Until then, read this. It takes a minute.</p>}
      {/* Opens YouTube itself. Playing it here means changing the privacy page first. */}
      {ready.map((v, i) => (
        <a key={v.url} className="ls-video" href={v.url!} target="_blank" rel="noreferrer">
          <i aria-hidden="true">▶</i><span>{ready.length > 1 && `Part ${i + 1} of ${ready.length}: `}{v.title}<small>Opens YouTube</small></span>
        </a>
      ))}
      <ul className="ls-points">{l.keyPoints.map((k) => <li key={k}>{k}</li>)}</ul>
      {l.concepts.length > 0 && (
        <dl className="ls-ideas">{l.concepts.map((c) => <div key={c.name}><dt>{c.name}</dt><dd>{c.explanation}</dd></div>)}</dl>
      )}
      <div className="ls-bar"><button className="ls-go" onClick={done}>Start the quiz</button></div>
    </>
  )
}
