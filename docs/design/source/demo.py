# The demo video for My Finance Check, tall for Reels, Shorts and WhatsApp (1080x1920). Arnav uses the real check from apps/website/check, with made-up numbers.
# Builds ../../Lessons (no voiceover)/All Demos/03 How to Use My Finance Check in Detail/PFG_My_Finance_Check_Demo/finance-check-demo.mp4. Run: python3 demo.py (run play.py first if the check changed)
# Voice: "Shivay" in ElevenLabs (gzqn8LXDDRSbWvn19pDo, eleven_v4), voice/d01-a.mp3 to d11-a.mp3. python3 demo.py FOLDER 12.5 20 saves pictures at those seconds.
import html as H,math,sys
from film import *
# each line: the pause before it, then its captions with the second they start
SAY=[(.3,[(0,'Hi, I’m Arnav.'),(2.2,'I earn ₹50,000 a month.'),(4.7,'And still, my money is gone before the month ends!')]),
(.45,[(0,'So I tried My Finance Check.'),(2.05,'It’s free, there’s no sign-up, and good guesses are fine.')]),
(.5,[(0,'First, who depends on my income?'),(2.5,'My mother does, so I tap +'),(5.1,'Then I add my age, and my salary.')]),
(1.5,[(0,'When does my money run out?'),(1.98,'I slide to the 27th.'),(3.88,'Oh! I’m spending more than I earn!')]),
(1.1,[(0,'Next, I add my loan, and what I owe on my credit card.')]),
(.7,[(0,'Now, look at this tree.'),(1.88,'Each leaf is one month my savings would last.'),(5.18,'And mine? Just one leaf.')]),
(1.0,[(0,'Health insurance: I’m covered, but my mother isn’t.'),(4.0,'Life insurance? None.'),(5.93,'Investments? None yet.')]),
(.5,[(0,'And my goal: a trip, next year!')]),
(1.0,[(0,'Then I tap “Show my result”.'),(2.18,'And there it is!'),(3.5,'Start with your monthly budget.'),(5.2,'It tells me what to fix first, why it matters, and what to do today.')]),
(.7,[(0,'Now I understand my own money.'),(2.6,'I know what to fix first, and what can wait.')]),
(.6,[(0,'Your answers aren’t saved, or sent anywhere.'),(2.9,'So, try it yourself.'),(4.42,'Tap “Check my finances”!')])]
def voice(n,rate):
    a=pcm(f'd{n:02}-a',rate);g=min(3,32768*10**(-19/20)/(sum(x*x for x in a)/len(a))**.5) # all lines equally loud
    return array.array('h',(max(-30000,min(30000,int(x*g))) for x in a))
def loud(a):
    v=[(sum(x*x for x in a[i:i+320])/320)**.5 for i in range(0,len(a)-319,320)];top=sorted(v)[int(len(v)*.95)]
    return [round(min(1,x/top),2) for x in v] # one value every 40ms
T,V,CAP,t=[],[],[],0
for n,(gap,caps) in enumerate(SAY,1):
    a=voice(n,8000);t+=gap;T.append(round(t,3));V.append(loud(a));end=t+len(a)/8000
    CAP+=[[round(t+c,2),round(t+caps[i+1][0],2) if i+1<len(caps) else round(end+.35,2),w] for i,(c,w) in enumerate(caps)];t=end
STOP=t+1.6;FRAMES=int(STOP*FPS)
NEXT='.pg:not([hidden]) [data-nav="1"]'
# what Arnav does: line, seconds into it, what, where, value, how long it takes
DO=[(2,5.2,'tap','#ag'),
(3,3.95,'tap','[data-add=parent]'),(3,4.95,'tap',NEXT),(3,5.35,'slide','yo-r',9,.7),(3,6.45,'tap',NEXT),(3,6.75,'slide','ti-r',8,.9),(3,8.0,'tap','label:has([data-st=y])'),(3,8.75,'tap',NEXT),
(4,2.1,'slide','dy',27,1.4),(4,7.1,'tap',NEXT),
(5,.7,'type','ln-per','6000',.7),(5,2.3,'type','ln-card','8000',.8),(5,4.1,'tap',NEXT),
(6,4.8,'slide','mo',1,1.7),(6,8.1,'tap',NEXT),
(7,1.3,'tap','#wo [data-w=you]'),(7,1.8,'type','hc','300000',.9),(7,3.8,'tap',NEXT),(7,5.1,'tap','label:has([data-lh=no])'),(7,5.75,'tap',NEXT),(7,7.6,'tap',NEXT),
(8,1.0,'tap','[data-gk=trip]'),(8,1.5,'type','gc','60000',.9),(8,3.3,'tap',NEXT),
(9,1.75,'tap','#ag'),(9,5.0,'show','a[href="#fix"]'),(9,5.15,'scroll','#fix',14,.8),(10,2.3,'scroll','#rp .mo',14,.9)]
DO=[[round(T[l-1]+s,2),*r] for l,s,*r in DO]
# Arnav's own quote on the result page says the 20th, but here he picks the 27th, so the video leaves it out
W='../../../apps/website/check/';rd=lambda n:open(W+n).read()
FONTS='<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap">'
check=f'<!doctype html><html lang="en-IN"><head><meta charset="utf-8">{FONTS}<style>{R.sub("@font-face{[^}]*}","",rd("style.css"))}html,#end{{scroll-behavior:auto!important}}::-webkit-scrollbar,#fix blockquote,#fix .pb>svg{{display:none}}</style></head><body><script>setTimeout=f=>f()</script>{rd("scenes.html")}<script>{rd("play.js")}</script></body></html>'
css='''
.stg{width:1080px;height:1920px;background:#FFF3D6}.stg>svg{position:absolute;inset:0}
#ph{position:absolute;left:300px;top:420px;width:749px;height:1229px;border:12px solid var(--navy);border-radius:58px;overflow:hidden;box-sizing:content-box;margin:-12px;background:#fff}
#ph iframe{border:0;width:390px;height:640px;transform:scale(1.92);transform-origin:0 0}
#tp{position:absolute;width:96px;height:96px;margin:-48px;border-radius:50%;background:rgba(215,169,75,.45);border:7px solid #D7A94B;box-sizing:border-box}
#cp{position:absolute;left:60px;right:60px;top:130px;height:250px;display:flex;align-items:center;justify-content:center;text-align:center;font:800 62px/1.16 Manrope,sans-serif;letter-spacing:-.035em;color:var(--navy);text-wrap:balance}
#nt{position:absolute;left:60px;right:60px;top:1786px;text-align:center;font:600 28px/1.4 Manrope,sans-serif;color:#fff}
#go{position:absolute;left:0;right:0;top:420px;text-align:center}#go .lg svg{width:190px;height:auto}#go .wm{display:block;font:800 78px/1.1 Manrope,sans-serif;letter-spacing:-.045em}
#go b{display:inline-block;margin-top:44px;padding:34px 64px;border-radius:99px;background:#087F78;color:#fff;font:800 54px/1 Manrope,sans-serif;letter-spacing:-.03em}
#nv{position:absolute;inset:0;background:var(--navy)}
'''
hill=lambda c:p('M0 1560C260 1500 460 1590 700 1545S960 1520 1080 1560V1920H0z',c)
back=svg('0 0 1080 1920',f'<g id="sa">{at(540,1590,2.1,home())}</g>'+hill('#0B9B91')+p('M0 1735C300 1700 700 1760 1080 1720V1920H0z',K),'','')
night=svg('0 0 1080 1920',at(0,400,1.3,STAR)+at(-200,400,1.9,STAR)+hill('#122945')+p('M0 1735C300 1700 700 1760 1080 1720V1920H0z',K),'','')
who=svg('0 0 1080 1920',f'<g id="ar"><ellipse cx="0" cy="2" rx="70" ry="9" fill="{N}" opacity=".18"/><g class="fg" id="f-arnav">{FIG["arnav"]}</g></g>','','')
body=f'<div class="stg">{back}<div id="nv">{night}</div><div id="go"><span class="lg">{REV}</span>{WM}<b>Check my finances</b></div><div id="ph"><iframe id="fr" title="My Finance Check" srcdoc="{H.escape(check)}"></iframe></div>{who}<div id="tp"></div><p id="cp"></p><p id="nt">Arnav is made up and his numbers are examples.<br>For learning only. Not investment advice. AI voice.</p></div>'
js='''
const T=__T__,V=__V__,CAP=__CAP__,DO=__DO__,STOP=__STOP__,FR=__FPS__;
const doc=()=>$('fr').contentDocument,vis=s=>[...doc().querySelectorAll(s)].find(e=>e.offsetWidth)||null;
var ready=(async()=>{const d=doc();await Promise.all([400,600,700,800].map(w=>d.fonts.load(w+' 18px Manrope','₹Aa')));await d.fonts.ready})();
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ez=x=>{x=cl(x);return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k;
const seen2=new WeakSet();function inner(){for(const a of doc().getAnimations()){if(!seen2.has(a)){seen2.add(a);a.pause();a.currentTime=0;continue}const c=a.currentTime+1000/FR,e=a.effect.getComputedTiming().endTime;if(c>=e&&e!=Infinity)a.finish();else a.currentTime=c}}
const set=(id,v)=>{const e=doc().getElementById(id);if(e.value==v)return;e.value=v;e.oninput({target:e})},done={},at0={};let ring=null;
const PX=1.92,OX=300,OY=420,spot=e=>{const r=e.getBoundingClientRect();return [OX+(r.left+r.width/2)*PX,OY+(r.top+r.height/2)*PX]};
const knob=e=>{const r=e.getBoundingClientRect(),k=(e.value-e.min)/(e.max-e.min);return [OX+(r.left+14+(r.width-28)*k)*PX,OY+(r.top+r.height/2)*PX]};
function act(t){ring=null;DO.forEach(([s,what,sel,to,len=0],i)=>{
 if(what=='tap'||what=='show'){if(t>=s-.4&&t<s){const e=vis(sel);if(e)ring=[...spot(e),mix(1.5,.85,ez((t-s+.4)/.4)),ez((t-s+.4)/.15)]}
  if(t>=s&&!done[i]){done[i]=1;const e=vis(sel);if(!e)throw Error('nothing to tap: '+sel+' at '+t);at0[i]=spot(e);if(what=='tap')e.click()}
  if(done[i]&&t<s+.25)ring=[...at0[i],mix(.85,1.5,(t-s)/.25),1-(t-s)/.25]}
 if(t<s||done[i]==2)return;const k=ez((t-s)/len);
 if(what=='slide'){const e=doc().getElementById(sel);at0[i]??=+e.value;set(sel,Math.round(mix(at0[i],to,k)));ring=[...knob(e),.9,1];if(k==1)done[i]=2}
 if(what=='type'){const n=Math.min(to.length,Math.ceil((t-s)/len*to.length)),e=doc().getElementById(sel);if(n)set(sel,to.slice(0,n));if(k==1){set(sel,to);e.onblur();done[i]=2}}
 if(what=='scroll'){const b=doc().getElementById('end'),e=doc().querySelector(sel);if(!e)throw Error('nothing to show: '+sel);at0[i]??=[b.scrollTop,b.scrollTop+e.getBoundingClientRect().top-to];b.scrollTop=mix(...at0[i],k);if(k==1)done[i]=2}})}
const SAD=[[T[0],T[1]-.1],[T[3]+3.8,T[3]+6.8],[T[5]+5.2,T[5]+7.8]];
function frame(f){const t=f/FR,a=ez((t-T[1]+.35)/.7),z=ez((t-T[10]+.45)/.7);
 act(t);inner();step();
 const pose=[[540,1650,3],[152,1745,1.3],[540,1735,2.2]],m=i=>mix(mix(pose[0][i],pose[1][i],a),pose[2][i],z);$('ar').setAttribute('transform',`translate(${m(0)} ${m(1)}) scale(${m(2)})`);
 $('nv').style.opacity=1-a+z;$('sa').style.opacity=1-a;$('ph').style.transform=`translateY(${(1-a)*1600+z*1600}px)`;
 $('go').style.opacity=z;$('go').style.transform=`translateY(${(1-z)*60}px)`;$('go').querySelector('b').style.transform=`scale(${1+.05*Math.max(0,Math.sin((t-T[10]-4)*5))*(t>T[10]+4)})`;
 const n=T.findLastIndex(x=>t>=x),v=n<0?null:V[n][Math.floor((t-T[n])*25)];mouth('arnav',v??null);
 $('f-arnav').classList.toggle('sad',SAD.some(([x,y])=>t>=x&&t<y));
 const c=CAP.find(c=>t>=c[0]&&t<c[1]);$('cp').textContent=c?c[2]:'';$('cp').style.color=(1-a+z)>.5?'#fff':'';
 const r=$('tp').style;r.opacity=ring&&a==1&&!z?ring[3]:0;if(ring){r.left=ring[0]+'px';r.top=ring[1]+'px';r.transform=`scale(${ring[2]})`}}
'''
for k,v in dict(T=T,V=V,CAP=CAP,DO=DO,STOP=STOP,FPS=FPS).items():js=js.replace(f'__{k}__',json.dumps(v,ensure_ascii=False))
def tick(f=1100,d=.07,v=.16):return array.array('h',(int(32767*v*math.exp(-i/RATE*60)*math.sin(6.2832*f*i/RATE)) for i in range(int(d*RATE))))
OUTF='../../Lessons (no voiceover)/All Demos/03 How to Use My Finance Check in Detail/PFG_My_Finance_Check_Demo/finance-check-demo.mp4'
if __name__=='__main__':
    sounds=[(int(s*RATE),voice(n,RATE)) for n,s in enumerate(T,1)]+[(int(d[0]*RATE),tick()) for d in DO if d[1] in('tap','show')]
    os.makedirs(os.path.dirname(OUTF),exist_ok=True)
    if len(sys.argv)>1: # pictures only
        with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
            page(os.path.relpath(tmp+'/film.html',OUT),'Demo',FILM_CSS+css,body,FILM_JS+js);to=sys.argv[1];jobs=[]
            for i,s in enumerate(sys.argv[2:]):
                f=int(float(s)*FPS);os.makedirs(f'{tmp}/{i}');jobs.append((f,i,subprocess.Popen(['node','film.mjs',tmp+'/film.html',f'{tmp}/{i}',str(9500+i),str(f),str(f+1),'1080','1920'])))
            for f,i,j in jobs:assert not j.wait();os.replace(f'{tmp}/{i}/{f:05}.jpg',f'{to}/{sys.argv[2+i]}.jpg')
    else:render(OUTF,'My Finance Check demo',css,body,js,FRAMES,sounds,'voice/welcome-music.mp3',-26,size=(1080,1920))
