# A tall video with no voice, for Reels, Shorts and WhatsApp (1080x1920): Meera's chai and samosa, ₹100 a day, pile up into 365 glasses. ₹36,500 a year.
# Builds instagram-reel.mp4 and cover.png in videos/hundred-a-day/final. Run: python3 hundred.py
import math,random,sys
from film import *
SRC=open('welcome.py').read()
def grab(a,b):return SRC[SRC.index(a):SRC.index(b,SRC.index(a))]
exec(grab('brows=lambda','sk=')+grab('glass=p(','\n')+'\n'+grab('samosa=p(','\n')+'\n'+grab('steam=ln(','\n')) # approved drawings
random.seed(4);exec(grab('def synth(','buzz=')) # sound effects
B=.625;SLAM=6.4;ASK=8.2;END=10.7;STOP=13.8;FRAMES=int(STOP*FPS)
DAYS=365;COLS=21;assert DAYS*100==36500
LAND=[2.5+i*B if i<3 else 3.75+2.45*((i-2)/362)**(1/2.2) for i in range(DAYS-1)]+[SLAM]
row0=[4,5,6,15,16,17,3,14,2,7,13,18,1,19,8,12,0,20,9,11,10];SPOT=[]
for r in range(math.ceil(DAYS/COLS)):
    cols=row0 if r==0 else random.sample(range(COLS),COLS) if r<17 else [10,9,11,8,12,7,13,6]
    SPOT+=[(round(25.7+c*51.4,1),1596-r*52) for c in cols]
SPOT=SPOT[:DAYS];assert len(SPOT)==DAYS==len(set(SPOT))
tl=lambda i,y,s,t,f=N:f'<g id="{i}">{tx(0,0,s,t,f)}</g>'
scene=f'''<svg viewBox="0 0 1080 1920" width="1080" height="1920"><defs><g id="cup">{glass}</g></defs>
<g id="A">{re(0,0,1080,1920,'#F8E3B0')}<g id="cam">{''.join(f'<use href="#cup" id="g{i}"/>' for i in reversed(range(DAYS)))}{p('M-400 1590C0 1572 300 1606 560 1590S1200 1572 1500 1594V2400H-400z',M)}{p('M-400 1720C100 1680 500 1760 900 1710S1300 1730 1500 1700V2400H-400z',T)}
<g id="me"><g id="f-m">{brows(FIG['meera'])}</g><g id="hc">{glass+steam}</g></g></g>
{tl('h1',0,140,'Just ₹100')}{tl('h2',0,140,'a day?',K)}<g id="lab"><text font-size="60" font-weight="800" text-anchor="middle" fill="{K}" id="lt"></text></g><g id="num"><text font-size="215" font-weight="800" text-anchor="middle" fill="{N}" id="nt" style="letter-spacing:-.045em"></text></g></g>
<clipPath id="cq"><circle id="q0" cx="540" cy="1180"/></clipPath><g id="Q" clip-path="url(#cq)">{re(0,0,1080,1920,K)}{p('M0 1400C260 1360 560 1440 800 1396S1000 1410 1080 1380V1920H0z',T)}{p('M0 1590C300 1550 600 1640 1080 1570V1920H0z',M)}
{tl('q1',0,118,'What do you buy',P)}{tl('q2',0,118,'every day?',M)}<g id="qg">{glass+steam}</g><g id="qs">{samosa}</g></g>
<clipPath id="ce"><circle id="e0" cx="540" cy="1180"/></clipPath><g id="E" clip-path="url(#ce)">{re(0,0,1080,1920,N)}{p('M0 1500C300 1440 700 1560 1080 1480V1920H0z',K)}<g id="em">{mark}</g>
<g id="en">{tx(0,0,64,f'<tspan fill="{M}">Personal</tspan><tspan fill="{G}">Finance</tspan><tspan fill="{T}">Gurukul</tspan>')}</g>
{tl('e1',0,106,'Where does your',P)}{tl('e2',0,106,'money go?',M)}<g id="pl">{re(-310,-56,620,112,G,56)}{tx(0,17,50,'Free check: link in bio')}</g>
<g id="sm">{tx(0,0,32,'For learning only. Not investment advice.','#DBE6EE',w=600)}{tx(0,46,32,'₹100 for chai and a samosa is an example.','#DBE6EE',w=600)}</g><g id="ms"><g id="f-e">{brows(FIG['meera'])}</g></g></g></svg>
<div id="wt">{REV}{WM}</div>'''
css='''*{animation:none!important;transition:none!important}.stg{width:1080px;height:1920px}.stg .hd,.stg .bw0,.stg .bw1{transform-box:view-box;transform-origin:0 0}.stg text{font-variant-numeric:tabular-nums;letter-spacing:-.045em}#sm text{letter-spacing:-.01em}
#wt{position:absolute;left:335px;top:236px;width:410px;height:66px;border-radius:18px;background:#0B1B32e6;display:flex;align-items:center;justify-content:center;gap:10px}#wt svg{width:50px;height:50px}#wt .wm{font:800 30px/1 Manrope,sans-serif;letter-spacing:-.045em}'''
js=f'const LAND={json.dumps([round(x,3) for x in LAND])},SPOT={json.dumps(SPOT)},B={B},SLAM={SLAM},ASK={ASK},END={END},STOP={STOP};'+grab('const cl=(v','const rnd=')+grab('function face(','// Arnav')+grab('function raise(','\n\n')+'''
const pop=(i,x,y,t,t0,s=1)=>put(i,x,y,Math.max(.001,s*back(seg(t,t0,t0+.28))));
const hand=(v)=>{const [u,d]=ARM.meera;return [mix(d[10],u[10],v),mix(d[11],u[11],v)]};
function frame(f){const t=f/30,n=LAND.filter(x=>x<=t).length,go=t>=LAND[0]-.25,big=t>=SLAM,quiet=big&&t<ASK-.1;
 show('A',t<ASK+.5);show('Q',t>=ASK&&t<END+.5);show('E',t>=END);
 if(t<ASK+.5){
  const z=key(t,[[0,1.32],[2.3,1.27],[3.8,1.25],[5.9,1]])*(1+.02*hit(t,SLAM,.5)),sh=big?10*hit(t,SLAM,.45):0;S('cam',`translate(${540+sh} ${1600+sh*.6}) scale(${z}) translate(-540 -1600)`);
  LAND.forEach((l,i)=>{const d=i<3?.3:i==364?.4:.24,q=seg(t,l-d,l);if(q<=0)return show('g'+i,false);show('g'+i,true);const [x,y]=SPOT[i],w=hit(t,l,.3)*.18;put('g'+i,x,mix(Math.max(728,y-420),y,q*q),.4,q<1?(i%2?14:-14)*(1-q):0,w)});
  // Meera: proud of her small glass, then she sees where it goes
  const up=key(t,[[0,0],[.35,1],[2.2,1],[2.5,.55],[4.6,.55],[5,0],[6.4,0],[6.5,1],[7.3,1],[7.7,.3]]),fast=seg(t,3.9,5.2),hop=t<1?-26*Math.sin(seg(t,.1,.5)*Math.PI):big?-70*Math.sin(seg(t,SLAM,SLAM+.32)*Math.PI):0;
  put('me',540,1606+hop,2.1,Math.sin(t*2)*.6+(quiet?0:fast*Math.sin(t*22)*.8),big?hit(t,SLAM+.3,.4)*.05:0);raise('m',up,'meera');const [hx,hy]=hand(up),drop=seg(t,4.55,4.9);show('hc',drop<1);put('hc',hx,hy-10+drop*300,.42*(1-drop*.6),drop*60);
  face('m',big?{o:t<SLAM+1?1:.6,c:.01,brow:1.4,wor:1,eye:1.32,look:0,bl:blink(t,.3),tilt:-4+hit(t,SLAM,.5)*6}:go?{o:.12+.8*fast,c:mix(.6,.01,fast),brow:.5+fast,wor:fast,eye:1+.25*fast,look:n<4?-1:Math.sin(t*(5+fast*9)),bl:blink(t,.3)*(1-fast),tilt:n<4?-5:Math.sin(t*(5+fast*9))*6}:{o:.25+.25*Math.sin(t*9),c:1,brow:.6,look:.6,bl:blink(t,1),tilt:4+Math.sin(t*4)*2});
  const away=1-seg(t,2.25,2.42);show('h1',away>0);show('h2',away>0);if(away){S('h1',`translate(540 ${470-60*(1-away)}) scale(${Math.max(.001,(f?back(seg(t,-.12,.2)):.9)*away)})`);S('h2',`translate(540 ${612-60*(1-away)}) scale(${Math.max(.001,back(seg(t,B,B+.25))*away)})`)}
  show('lab',n>0);show('num',n>0);if(n){const j=n<4?hit(t,LAND[n-1],.3)*.16:big?hit(t,SLAM,.5)*.2:Math.sin(t*40)*.008;put('lab',540,396,1);$('lt').textContent=big?'In one year':'Day '+n;put('num',540,592,big?1.06+j:.94+j,big?hit(t,SLAM,.4)*2:0);$('nt').textContent='₹'+(n*100).toLocaleString('en-IN');$('nt').setAttribute('fill',big?'#087F78':'#0B1B32')}
 }
 if(t>=ASK&&t<END+.5){const a=t-ASK;$('q0').setAttribute('r',1500*out(cl(a/.45)));pop('q1',540,500,t,ASK+.3);pop('q2',540,632,t,ASK+.55);
  put('qg',400,1440-46*Math.abs(Math.sin(Math.max(0,a-.6)*Math.PI/B))*(a>.6),2.5*Math.max(.001,back(seg(a,.25,.55))),Math.sin(a*4)*2);put('qs',738,1440-34*Math.abs(Math.sin(Math.max(0,a-.9)*Math.PI/B))*(a>.9),1.75*Math.max(.001,back(seg(a,.75,1.05))),Math.sin(a*4+1)*3)}
 if(t>=END){const a=t-END;$('e0').setAttribute('r',1500*out(cl(a/.45)));S('em',`translate(540 330) scale(${1.25*Math.max(.001,back(seg(a,.2,.5)))}) translate(-60 -60)`);pop('en',540,470,t,END+.3);pop('e1',540,630,t,END+.6);pop('e2',540,744,t,END+.8);put('pl',540,874,Math.max(.001,back(seg(a,1.15,1.45)))*(1+.025*Math.sin(Math.max(0,a-1.5)*5)));pop('sm',540,982,t,END+1.3);
  put('ms',540,1650-24*Math.sin(seg(a,.5,.85)*Math.PI),1.7,Math.sin(t*3));raise('e',key(a,[[0,0],[.5,0],[.8,1]])-.14*(a>.8)*(1+Math.sin(a*11))/2,'meera');face('e',{o:.35+.2*Math.sin(t*8),c:1,brow:.6,bl:blink(t,.6),tilt:Math.sin(t*4)*4})}
 $('wt').style.opacity=seg(t,.3,.7)*(1-seg(t,END,END+.15));
}'''
FX=[(.02,whoosh),(.12,pop),(B,ding(988,.12,.4)),(2.2,swish)]+[(LAND[i],ding((784,880,988)[i],.16,.5)) for i in range(3)]+[(LAND[i],pop) for i in range(3)]
last=0
for i in range(3,DAYS-1): # the glasses landing, never closer than a sound every 0.06 seconds
    if LAND[i]-last>.06:last=LAND[i];FX.append((last,ding(700+1100*i/DAYS,.05,.18)))
FX+=[(SLAM-.4,noise(.38,.5,.04,.2)),(SLAM-.02,thud),(SLAM+.08,shake),(ASK,whoosh),(ASK+.3,pop),(ASK+.55,ding(1318.5,.12)),(ASK+.75,pop),(END,whoosh),(END+.6,pop),(END+.8,ding(1318.5,.1)),(END+1.15,ding(1760,.14))]
to='../../../videos/hundred-a-day/final/instagram-reel.mp4';os.makedirs(os.path.dirname(to),exist_ok=True)
with tempfile.TemporaryDirectory() as d: # the music stops dead at the big number
    music=d+'/music.wav';subprocess.run(['ffmpeg','-v','error','-i','voice/welcome-music.mp3','-t',str(STOP),'-af',f"volume='if(between(t,{SLAM},{ASK}),0,1)':eval=frame",music],check=True)
    film=d+'/film.mp4';render(os.path.relpath(film),'₹100 a day',css,f'<div class="stg">{scene}</div>',js,FRAMES,[(int(t*RATE),a) for t,a in FX],music,-17,size=(1080,1920))
    # as loud as our other videos (about -16 LUFS), with the peaks held down; then the cover picture
    subprocess.run(['ffmpeg','-v','error','-y','-i',film,'-c:v','copy','-af','volume=5.2dB,alimiter=limit=0.8:level=false','-c:a','aac','-b:a','192k','-ar','48000','-movflags','+faststart',to],check=True)
subprocess.run(['ffmpeg','-v','error','-y','-ss','7.3','-i',to,'-frames:v','1',os.path.dirname(to)+'/cover.png'],check=True)
