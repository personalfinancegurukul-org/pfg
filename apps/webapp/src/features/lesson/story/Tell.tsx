import type { Story } from '@pfg/contracts'
import { FRIENDS } from '../friends'
import { scene } from '../pictures'

/** The problem: a scene, and two friends talking about it. */
export function Tell({ story: s, play, skip }: { story: Story; play: () => void; skip: () => void }) {
  return (
    <>
      <h2 className="gm-title">{s.title}</h2>
      <div className="gm-scene gm-tell">
        <img src={scene(s.scene)} alt="" />
        <div><img src={FRIENDS.arnav.full} alt="" /><img src={FRIENDS[s.helper].full} alt="" /></div>
      </div>
      <div className="gm-dock">
        <div className="gm-chat">
          <p><b>{FRIENDS.arnav.name}</b>{s.chat[0]}</p>
          <p><b>{FRIENDS[s.helper].name}</b>{s.chat[1]}</p>
        </div>
        <button className="ls-go" onClick={play}>{s.start}</button>
        <button className="ls-link" onClick={skip}>Skip the story</button>
      </div>
    </>
  )
}
