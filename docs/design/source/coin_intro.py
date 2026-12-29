# The intro for every video: a coin runs away, everybody chases it, and it becomes the gold dot of the logo. The user approved the script on 27 December 2026 and wants no salary in it; "My money!" is fine.
# python3 coin_intro.py       ../../Lessons (no voiceover)/Basic/video/youtube-intro-coin.mp4, wide.
# python3 coin_intro.py reel  ../../Lessons (no voiceover)/Basic/reel/reel-intro-coin.mp4, tall and shorter: it has no chase. Add FOLDER 0.5 3 to either to save pictures at those seconds.
import sys
REEL='reel' in sys.argv
if REEL:sys.argv.remove('reel')
import shutil
from welcome import *
O=f'../../Lessons (no voiceover)/Basic/{"reel/reel" if REEL else "video/youtube"}-intro-coin.mp4'
# the dive starts at 0. CH the chase, P the heap, LN the main line, LAND the coin becomes the dot, Q the voice says the name
if REEL:CH,P_,LN,LAND,Q,STOP=99,1.3,1.78,4.93,4.76,7.2
else:CH,P_,LN,LAND,Q,STOP=1.28,2.13,2.68,5.83,5.66,8.1
SAID=dict(name=(0,.66,1.25),tag=(1.5,1.62,1.74)) # when each word is said in y43, and when the tagline pops up
SAY=[(LN,('Stop',.02),('*chasing.',.4)),(LN+1.42,('Start',.02),('*understanding.',.34))]
# the tall picture looks at the same scene through a tall window: x 350 to 1250, y -250 to 1350
VB,Z,LOW,MS,MY=('350 -250 900 1600',(1080,1920),90,2.5,20) if REEL else ('0 0 1600 900',(1920,1080),0,1.9,36)
petals,dot,base=R.fullmatch(r'<g ([^>]*)>(.*)</g>(<circle.*?/>)(<path.*/>)',mark).groups()[1:]
petals=R.findall('<path[^>]*/>',petals);assert len(petals)==5
scene=re(-300,-300,2200,2200,CR,0,'id="o0"')+ci(0,0,0,G,'id="o1"')+f'<g id="spd">{"".join(ln(f"M{(i*397)%1500} {(-170+i*150) if REEL else 70+i*83}h{150+i*37%160}",P,7,"opacity=\".5\"") for i in range(10))}</g>'
scene+=f'<g id="rays">{"".join(p("M0 0L-150 -1700H150z",T,f"transform=\"rotate({a})\"") for a in range(0,360,30))}</g>'
scene+=''.join(f'<g id="ob{i}">{x}</g>' for i,x in enumerate((bag,re(-58,-210,116,210,N,18)+re(-46,-192,92,160,M,8)+ci(0,-16,8,P),glass)))
shadow=lambda g:R.sub(r'<ellipse cx="4" cy="1"[^>]*>','',g)
scene+=''.join(who(k,shadow(FIG[k])) for k in('thomas','meera','farida','gurpreet'))+who('a',free.replace(grnd(),''))
night=re(-80,-300,1760,1700,N)+STAR+(at(0,-190,1,STAR) if REEL else '')+at(0,LOW,1,at(0,765,1.12,city(1440,5))+ground+re(0,812,1600,600,D)+at(0,812,1,rails))+f'<g id="ft">{tr}</g>'
scene+=f'<clipPath id="nc"><circle id="nr" cx="800" cy="330"/></clipPath><g id="night" clip-path="url(#nc)">{night}</g>'
scene+=at(800-60*MS,MY,MS,f'<g id="base">{base}</g><g stroke="{N}" stroke-width="3" stroke-linejoin="round">{"".join(f"<g id=\"pt{i}\">{x}</g>" for i,x in enumerate(petals))}</g><g id="dot">{dot}</g>')+coin
css+='#fg{font-size:62px;top:500px}#fw>*>*{display:inline-block;transform-origin:50% 80%}#fg *{transform-origin:50% 80%}#fade{position:absolute;inset:0;background:var(--navy)}'
if REEL:css+='.stg{width:1080px;height:1920px}#fw{top:705px;font-size:87px}#fg{top:835px;font-size:62px}'
css+=f'.say{{position:absolute;left:0;right:0;top:{700 if REEL else 478}px;text-align:center;font:800 {134 if REEL else 168}px/1.06 Manrope,sans-serif;letter-spacing:-.045em;color:#fff}}.say span{{display:inline-block;transform-origin:50% 80%}}.say .hi{{color:var(--mint)}}#h2{{top:70px;font-size:210px;color:var(--navy)}}'
words=''.join(f'<div class="say" id="h{i}">'+('<br>' if REEL else ' ').join(f'<span class="{"hi" if "*" in w else ""}">{w.strip("*")}</span>' for w,_ in ws)+'</div>' for i,(_,*ws) in enumerate(SAY))+'<div class="say" id="h2"><span>Catch it!</span></div>'
body=f'<div class="stg">{svg(VB,f"<g id=\"all\">{scene}</g>")}{words}<div id="fw">{WM}</div><div id="fg"><span>Learn</span><i></i><span>Experiment</span><i></i><span>Grow</span></div><div id="fade"></div></div>'
own=js[js.index('const cl='):js.index('// ---- scene 1')]+js[js.index('const K={'):js.index('const F=(id')]
js='const V=__V__,CH=__CH__,P=__P___,LN=__LN__,SAY=__SAY__,LD=__LAND__,Q=__Q__,SAID=__SAID__,END=__STOP__,FPS=__FPS__,REEL=__REEL__,MS=__MS__,MY=__MY__,LOW=__LOW__;'+own+r'''
const SQ=LD-.5,HEAP=[['thomas',-150,-60,10],['meera',-400,0,16],['farida',150,-40,-9],['gurpreet',420,0,-15]],C2=CH+.42;
function legs(k){$('lg').setAttribute('d',`M-20 52L${-20+k} 82h12M16 52L${16-k} 82h12`)}
const hop=(t,t0,d,h)=>h*Math.sin(seg(t,t0,t0+d)*Math.PI);
function frame(f){const t=f/FPS,n=t<CH&&t<P?1:t<P?2:3,nt=t>=SQ+.14;
 wipe('o',t,[[0,K.k],...(REEL?[]:[[CH-.06,K.m,1500,500],[C2,K.y,100,500]]),[P-.05,K.s,800,800],[LN-.1,K.k,800,300]]);
 show('night',nt);$('nr').setAttribute('r',nt?1300*out(seg(t,SQ+.14,SQ+.5)):0);
 show('spd',n==1||n==2);S('spd',`translate(${-((t*2400)%900)+200} 0)`);
 S('all',`translate(0 ${t<LD-.1?hit(t,.34,.3)*(n==1?14:0)+hit(t,P+.12,.35)*22:hit(t,LD,.3)*7})`);
 const ln=t>=LN,rq=out(seg(t,LN,LN+.4)),CY=REEL?110:190;show('rays',ln&&t<SQ+.5);if(ln)put('rays',800,CY,rq*1.1,t*14);
 // Arnav dives after it and misses
 if(n==1){const a=t,d=out(seg(a,.02,.36)),mis=a>.34;put('f-a',mix(-420,REEL?490:330,d)+seg(a,.36,.85)*70,mix(860,800,d)-Math.sin(d*Math.PI)*190,REEL?1.7:2.35,mix(35,80,d),mis?hit(t,.34,.25)*.06:-.04);
  const g=mis?10:60;armTo('a',1,-g,-352,96);armTo('a',0,g,-352,96);face('a',{o:Math.max(.25,talk('in-money',t<.64?-.1:-.38,t)),c:mis?-1:1,brow:1,wor:mis?1:0,eye:1.12,look:.4,tilt:-22})}
 // everybody runs after it, past the things money goes on
 const run2=n==2;[0,1,2].forEach(i=>{show('ob'+i,run2);if(run2)put('ob'+i,1900+i*500-(t-CH)*2600,845,1.5,Math.sin(t*30+i)*4)});
 ['thomas','meera','farida','gurpreet','a'].forEach((k,i)=>{const id='f-'+k;show(id,k=='a'?true:n>=2);
  if(run2){const X=[90,300,520,745,960][i]+(1-out(seg(t,CH-.02,CH+.3)))*-1100+(t-CH)*70,w=t*21+i*1.9;put(id,X,(i%2?850:890)-Math.abs(Math.sin(w))*52,1.5,9+Math.sin(w)*4,Math.sin(w*2)*.03);
   if(k=='a'){armTo('a',1,70+Math.sin(w)*14,-250,20);armTo('a',0,104,-222-Math.sin(w)*14,20)}else if(ARM[k])raise(k,.9+.1*Math.sin(t*16+i));face(k,{o:t<CH+.62?.85:.4,c:1,look:1,brow:.8,eye:1.08})}
  else if(n==3){const u=out(seg(t,LN-.28,LN+.08)),z=REEL?1.5:1.75,h=HEAP[i],a=k=='a',t0=P-.06+i*.035,q=inn(seg(t,t0,t0+.16)),sq=hit(t,t0+.16,.35)*.09,b=Math.sin(t*2.6+i*1.4);
   if(a)put(id,800-(REEL?250:300),mix(-500,REEL?1130:835,q)+u*(REEL?60:45),z,86+b*.6,sq);
   else{const s=REEL?.8:1;put(id,800+h[1]*s+(1-q)*Math.sign(h[1])*700,(REEL?1330:1050)+h[2]+u*(REEL?40:150),z,h[3]*(1-u*.35)+b,sq)}
   if(a){armTo('a',1,-52,-300,40);armTo('a',0,62,-296,40)}else if(ARM[k])raise(k,.15+.5*u);
   face(k,ln?{o:t>LN+1.4?.45:.2,c:1,look:h?-Math.sign(h[1])*.5:.2,brow:1,eye:1.1,tilt:h?-h[3]*.35:-12,bl:blink(t,i)}:{o:.5,c:-1,wor:.8,brow:.6,eye:t<P+.3?1.2:1,look:h?-Math.sign(h[1])*.6:0,bl:t>P+.3?blink(t,i):0})}});
 if(n==3&&nt&&t>SQ+.5)['thomas','meera','farida','gurpreet','a'].forEach(k=>show('f-'+k,false));
 // the coin, all the way through; it is drawn above everything
 show('coin',t<LD);show('dot',t>=LD);let x,y,s=2.7,r=0,sq=0,run=0,flip=0;
 if(n==1){const a=t,go=inn(seg(a,.62,1.05));run=1;s=REEL?1.8:2.1;x=mix(REEL?640:500,REEL?1120:1290,out(seg(a,0,.34)))+go*620;y=(REEL?530:640)-Math.sin(seg(a,.2,.48)*Math.PI)*250-Math.abs(Math.sin(t*26))*26;r=15}
 else if(n==2){const a=t-CH;run=1;s=1.75;x=mix(1000,1310,out(seg(a,0,.3)))+inn(seg(a,.62,.88))*500;y=690-Math.abs(Math.sin(a*2600/500*Math.PI+.4))*190;r=14}
 else{const u=out(seg(t,LN-.28,LN+.08)),v=out(seg(t,SQ,SQ+.24)),d=io(seg(t,SQ+.24,LD)),y0=mix(REEL?470:215,CY,u)+Math.sin(t*3)*8*u*(1-v);s=mix(mix(mix(1.9,2.15,u),2.9,v),.161*MS,d);x=800;y=mix(mix(mix(-300,y0,inn(seg(t,P+.02,P+.2))),330,v),MY+MS*19,d)-hop(t,P+.2,.16,40);r=360*io(seg(t,SQ+.1,LD));sq=hit(t,P+.2,.3)*.13;flip=t<LN&&t>P+.32}
 put('coin',x,y,s,r,sq);show('lg',!nt);legs(run?Math.sin(t*44)*26:n==3&&ln?Math.sin(t*9)*8:0);
 S('cp2',run?'translate(-7 0)':'translate(0 0)');S('ce',flip?'translate(0 -8) scale(1.25)':'');
 // the words land as they are said
 SAY.forEach(([a,...w],h)=>{const e=h?SQ-.06:SAY[1][0]-.24,on=t>=a-.05&&t<e+.14;$('h'+h).style.display=on?'':'none';if(on){$('h'+h).style.transform=`scale(${1-inn(seg(t,e,e+.14))})`;[...$('h'+h).querySelectorAll('span')].forEach((o,i)=>{const k=t-a-w[i][1];o.style.opacity=k>=-.05?1:0;o.style.transform=`translateY(${40*(1-out(seg(k,-.05,.1)))}px) scale(${k<-.05?.6:back(seg(k,-.09,.13))}) rotate(${hit(k,.12,.3)*2}deg)`})}});
 const c=run2?back(seg(t,CH+.02,CH+.2)):0;$('h2').style.display=c?'':'none';$('h2').style.transform=`scale(${c}) rotate(${-4+hit(t,CH+.45,.3)*3}deg)`;
 // the logo: the dot lands, the petals open, the line under it draws itself
 for(let i=0;i<5;i++){const q=back(seg(t,LD+[.2,.2,.1,.1,0][i],LD+[.5,.5,.4,.4,.3][i]));show('pt'+i,q>0);S('pt'+i,`translate(60 100) scale(${q}) translate(-60 -100)`)}
 const bq=out(seg(t,LD+.25,LD+.5));show('base',bq>0);S('base',`translate(60 0) scale(${bq} 1) translate(-60 0)`);const dq=hit(t,LD,.4)*.35;S('dot',`translate(60 19) scale(${1+dq} ${1-dq}) translate(-60 -19)`);
 S('ft',`translate(${mix(-1300,REEL?389:210,out(seg(t,LD-.1,LD+(REEL?1.5:2.3))))} ${788+LOW}) scale(${REEL?.56:.82})`);
 // each word lands as it is said
 [...$('fw').firstElementChild.children].forEach((e,i)=>{const k=t-Q-SAID.name[i];e.style.opacity=k>=-.05?1:0;e.style.transform=`scale(${mix(1.2,1,out(seg(k,-.05,.09)))}) rotate(${hit(k,.09,.3)*2}deg)`});
 const L=SAID.tag;[L[0],L[1]-.12,L[1],L[2]-.12,L[2]].forEach((o,i)=>{$('fg').children[i].style.transform=`scale(${back(seg(t-Q,o-.05,o+.2))})`});
 $('fade').style.opacity=seg(t,END-.3,END-.04)}
'''
V={k:loud(k) for k in('in-money',)}
for a,b in dict(V=V,CH=CH,P_=P_,LN=LN,SAY=[(a,*w) for a,*w in SAY],LAND=LAND,Q=Q,SAID=SAID,STOP=STOP,FPS=FPS,REEL=REEL,MS=MS,MY=MY,LOW=LOW).items():js=js.replace(f'__{a}__',json.dumps(b))
# ---- sound: the welcome video's effects and music, quiet under the voice
def level_voice(n,db=-16.5):
    a=pcm(n,RATE);g=min(3,32768*10**(db/20)/(sum(x*x for x in a)/len(a))**.5);return array.array('h',(max(-30000,min(30000,int(x*g))) for x in a))
def cut(n,*parts,db=-16.5): # only these seconds of a recording, with a soft edge so nothing clicks
    a=level_voice(n,db);o=array.array('h')
    for x,y in parts:
        q=a[int(x*RATE):int(y*RATE)];e=int(.012*RATE)
        for k in range(min(e,len(q)//2)):q[k]=q[k]*k//e;q[-1-k]=q[-1-k]*k//e
        o.extend(q)
    return o
SQ=LAND-.5
VO=[(.02,cut('in-money',(.12,.74),(1.02,1.7)))]+([] if REEL else [(CH+.03+d,cut(f'in-catch-{k}',(x,x+.66),db=-23)) for k,x,d in(('a',.06,0),('m',.06,.03),('f',.06,.015),('g',.13,.02),('t',.06,.045))])
VO+=[(LN,cut('in-stop',(.32,1.5),(1.9,3.6))),(Q,level_voice('y43'))]
step=synth(.07,lambda t:.22*math.exp(-55*t)*math.sin(6.2832*95*t))
FX=[(0,whoosh),(.2,boing),(.34,thud),(P_-.04,whoosh)]+[(P_+.08+i*.05,thud if i in(0,3) else pop) for i in range(5)]+[(P_+.2,boing)]
FX+=[(k*.075,step) for k in range(13)]
if not REEL:FX+=[(CH-.06,whoosh),(CH+.42,swish)]+[(CH+k*.075,step) for k in range(11)]
FX+=[(LN-.1,swish),(LN+.4,ding(880,.1,.7)),(LN+1.76,ding(1318.5,.1,.8)),(SQ,swish)]
FX+=[(SQ+.05+i*.1,ding(f,.09,.4)) for i,f in enumerate((587.3,659.3,784,880))]+[(LAND,ding(1174.7,.16)),(LAND+.02,pop),(LAND+.1,pop),(LAND+.2,pop),(LAND+.3,noise(1.7,.35,.03,.09))]
FX+=[(Q+t,ding(f,.07,.5)) for t,f in zip(SAID['tag'],(880,1174.7,1760))]
FX=[(t,array.array('h',(x*7//10 for x in a)) if a is thud else a) for t,a in FX]
# the music stops dead while everybody is in the heap
mus=pcm('welcome-music',RATE);bed=array.array('h',(0 if P_<=k/RATE<LN-.05 else int(mus[k]*(.38 if k<P_*RATE else .24)*min(1,(STOP-k/RATE)/.6)) for k in range(int(STOP*RATE))))
# also used by coin_end.py. gain brings the film to about -16, as loud as the other videos
def make(to,title,css,body,js,stop,sounds,gain,size=(1920,1080)):
    if len(sys.argv)>1:
        with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
            page(os.path.relpath(tmp+'/film.html',OUT),title,FILM_CSS+css,body,FILM_JS+js);jobs=[]
            for i,s in enumerate(sys.argv[2:]):
                f=int(float(s)*FPS+.5);os.makedirs(f'{tmp}/{i}');jobs.append((f,i,s,subprocess.Popen(['node','film.mjs',tmp+'/film.html',f'{tmp}/{i}',str(9600+i),str(f),str(f+1),*map(str,size)])))
            for f,i,s,j in jobs:assert not j.wait();os.replace(f'{tmp}/{i}/{f:05}.jpg',f'{sys.argv[1]}/{s}.jpg')
    else:
        render(to,title,css,body,js,round(stop*FPS),sounds,size=size)
        with tempfile.TemporaryDirectory() as tmp:
            subprocess.run(['ffmpeg','-v','error','-i',to,'-c:v','copy','-af',f'volume={gain}dB,alimiter=limit=.78:level=0','-c:a','aac','-b:a','192k','-movflags','+faststart',tmp+'/o.mp4'],check=True);shutil.copy(tmp+'/o.mp4',to)
if __name__=='__main__':make(O,'Intro',css,body,js,STOP,[(0,bed)]+[(int(t*RATE),a) for t,a in VO]+[(int(t*RATE),a) for t,a in FX],-.8 if REEL else -1.3,Z)
