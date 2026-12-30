import { Video } from '@pfg/brand'
import type { LessonPage } from '@pfg/contracts'
import welcome from '@/components/road/art/welcome.jpg'
import { FRIENDS } from './friends'

/** What to watch, or read, before the quiz. Nobody has to watch: the main points say the same. */
export function Points({ lesson: l, done }: { lesson: LessonPage; done: () => void }) {
  const ready = l.videos.filter((v) => v.url)
  return (
    <>
      {ready.length > 0 && <h2>Watch, or read the main points</h2>}
      {ready.map((v) => v.sample
        ? <Video key={v.title} url={v.url!} title="Sample video for now" note="This lesson’s own video is coming soon." picture={welcome} />
        : <Video key={v.title} url={v.url!} title={v.title} />)}
      {l.story && <div className="ls-end"><img src={FRIENDS[l.story.helper].full} alt="" /><p><b>What to remember</b>{l.story.remember}</p></div>}
      {ready.length ? <h3>The main points</h3> : <><h2>The main points</h2><p className="note">The video is coming soon. Until then, read this. It takes a minute.</p></>}
      <ul className="ls-points">{l.keyPoints.map((k) => <li key={k}>{k}</li>)}</ul>
      {l.concepts.length > 0 && (
        <dl className="ls-ideas">{l.concepts.map((c) => <div key={c.name}><dt>{c.name}</dt><dd>{c.explanation}</dd></div>)}</dl>
      )}
      <div className="ls-bar"><button className="ls-go" onClick={done}>Start the quiz</button></div>
    </>
  )
}
