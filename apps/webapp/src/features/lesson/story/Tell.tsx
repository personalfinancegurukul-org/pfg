import type { Story } from '@pfg/contracts'
import { Bottom } from '../Bottom'
import { FRIENDS } from '../friends'
import { scene } from '../pictures'

/** The practice opens with a problem: a scene, and two friends talking about it. */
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
          {[FRIENDS.arnav, FRIENDS[s.helper]].map((who, i) => <p key={who.name}><img src={who.face} alt="" /><span><b>{who.name}</b>{s.chat[i]}</span></p>)}
        </div>
        <Bottom>
          <button className="ls-go" onClick={play}>{s.start}</button>
          <button className="ls-link" onClick={skip}>Skip to the quiz</button>
        </Bottom>
      </div>
    </>
  )
}
