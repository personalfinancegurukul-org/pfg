from flow import *
import base64
im=lambda n:'data:image/jpeg;base64,'+base64.b64encode(open('shots/'+n+'.jpg','rb').read()).decode()
def stop(i,img,href,t,do,nxt):
    return f'<li><a class="ph" href="{href}" tabindex="-1" aria-hidden="true"><img src="{im(img)}" alt="" width="860" height="538"></a><div><span class="no">{i}</span><h3>{t}</h3><p>{do}</p><p class="nx0"><b>She taps</b> {nxt}</p><a href="{href}">Open this screen</a></div></li>'
q='#n=Riya&s=1&l=0'
ST=[('G1',F3+q,'Pick a place','Riya watches the welcome video, then opens Home, Level 1.','Where does your salary go?, then Open module'),
('G2',M12+q,'See the module','Six short lessons and a test. She sees what she’ll be able to do at the end.','Start lesson 1'),
('G3',L10+q,'Learn one idea','Arnav asks the group chat for help. She watches his salary jar empty, sorts spends and answers three questions.','Carry on to the next lesson'),
('G4',B13+q+'&m=1&p=1','Use the tool','Gurpreet’s jars are in lesson 6, the budget builder. She lowers some jars and fills the savings one.','Test my plan'),
('G5',B13+q+'&m=1&p=2','Face a surprise','Her phone breaks. She sees if her plan can handle it.','See my plan'),
('G6',B13+q+'&m=1&p=3','Get her own budget','She leaves with a finished plan and picks one change to keep.','Take the module test'),
('G7',T14+q+'&m=6&p=end','Take the test','10 questions. She passes with 80% and sees which ideas to look at again.','See my road'),
('G8',H9+q+'&d=2','Back Home, one module done','Her road and skills have grown. The next module is saving her first ₹1,000.','The next module')]
SD=[('S1',S5,'Walk into a shop','Practise is a street of shops. She picks Everyday Money.','Everyday Money'),('S2',S5+'#in','Choose a tool','Five tools. The budget builder is ready to open. The other four say “Coming later”.','Open'),('G4',B13+'#p=1','Use the same tool','It’s the same budget builder as in lesson 6: share it out, test it, see the plan.','Learn why salary disappears, or Try another tool')]
mp_css=NC+'''
.mp{margin-top:50px;position:relative}.mp::before{content:"";position:absolute;left:calc(50% - 15px);top:0;bottom:40px;width:30px;background:var(--navy);border-radius:20px}.mp::after{content:"";position:absolute;left:calc(50% - 1px);top:14px;bottom:54px;border-left:2.5px dashed var(--gold)}
.mp li{display:grid;grid-template-columns:1fr 1fr;gap:130px;align-items:center;margin-bottom:56px;position:relative}.mp li:nth-child(even) .ph{order:2}.ph{display:block}.ph img{display:block;width:100%;height:auto;border-radius:18px;border:4px solid var(--navy);transition:transform .2s}.ph:hover img{transform:translateY(-4px)}
.no{position:absolute;z-index:1;left:calc(50% - 32px);top:calc(50% - 32px);width:64px;height:64px;border-radius:50%;background:var(--gold);color:var(--navy);border:5px solid #fff;display:grid;place-items:center;font-weight:800;font-size:26px}
.mp li:last-child{margin-bottom:0}.mp{padding-bottom:50px}
.mp h3,.sd h3{font-size:clamp(25px,2.4vw,34px)}.mp p,.sd p{margin-top:8px;max-width:38ch}.nx0 b{color:var(--tdk)}.mp div a,.sd div a{display:inline-block;margin-top:10px;font-weight:700}
.sd{display:grid;grid-template-columns:repeat(3,1fr);gap:36px;margin-top:40px}.sd .no{position:static;margin:-38px 0 10px 16px;position:relative;left:0;top:0}
.lv0{display:grid;grid-template-columns:repeat(4,1fr);gap:22px;margin-top:36px}.lv0 li{border-top:8px solid var(--navy);padding-top:14px;line-height:1.35}.lv0 li:nth-child(2){border-color:var(--tdk)}.lv0 li:nth-child(3){border-color:var(--teal)}.lv0 li:nth-child(4){border-color:var(--gold)}.lv0 b{display:block;color:var(--navy);font-size:22px;letter-spacing:-.03em;font-weight:800;line-height:1.2;margin:3px 0 5px}
@media(max-width:860px){.mp::before,.mp::after{display:none}.mp li{grid-template-columns:minmax(0,1fr);gap:0;margin-bottom:46px}.mp li:nth-child(even) .ph{order:0}.no{position:relative;left:16px;top:0;margin:-34px 0 8px}.sd{grid-template-columns:minmax(0,1fr)}.lv0{grid-template-columns:1fr 1fr}}
'''
mp=f'''<header class="nv top"><div class="w"><nav aria-label="Main"><a class="logo" href="{F1}" aria-label="Personal Finance Gurukul home">{REV}{WM}</a></nav><div class="lh"><h1>One journey, <em>start to finish</em></h1><p class="lead">A guide for the project team. Follow Riya, a new learner, through one module, then tap any picture to open the real screen.</p></div></div>{scene(at(780,4,.6,home())+at(1130,4,.95,hill())+at(1080,16,.86,meera()),'The road from Home to the hilltop')}{curve("#fff")}</header><main>
<section class="sec" style="padding-top:20px"><div class="w"><h2>How the pieces fit</h2><ol class="lv0"><li>Level 1 of 6<b>Home</b>A place on the road</li><li>Module 2 of 8<b>Where does your salary go?</b>One real-life problem</li><li>Lesson 6 of 6<b>Build your first monthly budget</b>One idea</li><li>Practice tool<b>Monthly budget builder</b>Where the learner tries it</li></ol></div></section>
{curve(CR)}<section class="cr"><div class="w"><div class="c"><h2>Riya starts from Learn</h2><p class="lead">Eight stops, from picking a module to passing it.</p></div><ol class="mp">{"".join(stop(i+1,*x) for i,x in enumerate(ST))}</ol></div></section>
<div style="background:{CR}">{curve(W)}</div><section class="ws" style="padding-top:16px"><div class="w"><h2>Or she starts from a shop</h2><p class="lead">Some people want to try first and learn after. Both ways lead to the same tool.</p><ol class="sd">{"".join(stop("ABC"[i],*x) for i,x in enumerate(SD))}</ol></div></section>
</main><div style="background:{W};padding-top:40px">{curve(N)}</div>{FOOT("Lessons 2 to 5 aren’t designed yet. All figures are examples.")}'''
page(X15,'One journey, start to finish',mp_css,mp)
