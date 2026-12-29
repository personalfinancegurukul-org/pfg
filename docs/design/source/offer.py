# "What we offer": the last part of the Welcome video (steps, promise, train ride, goodbye) with the user's new words and new voices.
# Builds ../../Lessons (no voiceover)/00 Welcome/PFG_What_We_Offer/what-we-offer-v2.mp4 (v1 said “At Personal Finance Gurukul”). Run: python3 offer.py. python3 offer.py FOLDER 0.5 3 saves pictures at those seconds.
import shutil,sys
from welcome import *
DIR='../../Lessons (no voiceover)/00 Welcome/PFG_What_We_Offer/'
# each line: its name in welcome.py, recording, who, captions with the second they start ('' = the words are big on the screen), the pause after it
LINES=[('17-n','o11-n','',[(.1,'Here at Personal Finance Gurukul,'),(2.2,'we make financial education simple, interactive and practical.')],.19),
('w07-n','o02-n','',[(0,'')],.4),
('w08-n','o03-n','',[(.1,'And we do it through six simple learning stages.'),(3.15,'All aboard!')],.4),
('w09-a','o04-a','Arnav',[(0,'Home! I discover where my money goes.')],.34),
('w10-m','o05-m','Meera',[(0,'The Market! I learn how money grows and shrinks.')],.34),
('w11-f','o06-f','Farida',[(0,'Bank Street! I compare my options before investing.')],.34),
('w12-g','o07-g','Gurpreet',[(0,'The Shelter! I prepare for life’s unexpected moments.')],.34),
('w13-t','o08-t','Thomas',[(0,'Family House! I plan for my family’s future.')],.34),
('w14-n','o09-n','',[(0,'And the Hilltop! Where knowledge helps you make your own choices.')],.5),
('w17-n','o10-n','',[(0,''),(4.9,'Let’s build a financially healthier tomorrow, together!')],.7)]
said=open(DIR+'PFG_What_We_Offer_script.md').read().replace("'",'’')
for *_,caps,_ in LINES:assert ' '.join(w for _,w in caps).strip() in said,caps # what is shown is what the script says
# when a movement of welcome.py (its second in the old recording) happens in the new one
CUE={'17-n':{5.72:3.05,7.1:3.91,7.5:4.69,7.84:5.12,8.14:5.58},'w07-n':{1.12:1.4,1.95:2.13,4.3:5.68},
'w09-a':{1.3:.96},'w10-m':{1.3:1.36,.8:1.7,2.7:3.1,2.95:3.4,3:3.5,3.7:4.2},'w11-f':{1.3:1.2},'w12-g':{1.3:1.28},'w13-t':{1.3:1.6},'w14-n':{1.5:2}}
AT,END,CAP,t={},{},[],.45
for k,f,w,caps,gap in LINES:
    AT[k]=t;end=t+len(pcm(f,8000))/8000;END[k]=end
    CAP+=[[t+a,(t+caps[i+1][0]) if i+1<len(caps) else end+.12,w,c] for i,(a,c) in enumerate(caps)];t=end+gap
AT['later']=AT['w17-n'];LAST=t;STOP=LAST+3;FRAMES=int(STOP*FPS)
def loud(f):
    a=pcm(f,8000);v=[(sum(x*x for x in a[i:i+320])/320)**.5 for i in range(0,len(a)-319,320)];top=sorted(v)[int(len(v)*.95)];return [round(min(1,x/top),2) for x in v] # one value every 40ms

# ---- the drawings: three scenes from welcome.py with the new words on them, and a longer goodbye
assert ride.count('Six stops')==1;ride=ride.replace('Six stops','Six stages')
a,b=pro.index('<g id="r1">'),pro.index('<g id="ta0">')
pro=pro[:a]+f'<g id="r1">{tx(800,190,84,"We don’t tell you",P,w=700)}{tx(800,330,150,"what to buy.",P)}</g>'
pro+=f'<g id="r2"><g id="v0">{tx(0,0,120,"Learn",P)}</g><g id="v1">{tx(0,0,120,"Experiment",P)}</g><g id="v2">{tx(0,0,136,"Understand your money",G)}</g></g>'
pro+=f'<g id="r3">{tx(800,190,84,"So you can make",N,w=700)}{tx(800,330,150,"your own decisions.",N)}</g>'
pro+=''.join(f'<g id="ta{i}">{p("M-150 0L-90 -70H150V70H-90z",c)}{ci(-96,0,13,P)}{tx(34,24,68,"BUY!",P if c!=G else N)}</g>' for i,c in enumerate((T,'#D9684A',G)))
pro+=who('ra',free)+coin.replace('id="coin"','id="rc"').replace('id="lg"','id="rl"').replace('id="ce"','id="re"').replace('id="cp2"','id="rp"')
fin=re(0,0,1600,900,N)+STAR+at(0,765,1.12,city(1440,5))+f'<g id="sun">{ci(0,0,230,G)}</g>'+ground+re(0,812,1600,88,D)+at(0,812,1,rails)+f'<g id="ft">{trn("ub")}</g>'
fin+=''.join(f'<g id="k{i}">{re(-9,-15,18,30,(G,K,M,"#D9684A",T)[i%5],4)}</g>' for i in range(46))+''.join(who('y'+k[0],free if k=='arnav' else FIG[k]) for k in LEAD)+f'<g id="fm">{mark}</g>'
FILM=(('stp',stp),('pro',pro),('ride',ride),('fin',fin))
stage=svg('0 0 1600 900','<defs>'+''.join(f'<clipPath id="o-{i}"><circle id="r-{i}"/></clipPath>' for i,_ in FILM)+'<filter id="mb" x="-10%" width="120%"><feGaussianBlur id="mbg" stdDeviation="0 0"/></filter></defs>'+''.join(f'<g clip-path="url(#o-{i})"><g id="{i}">{b}</g></g>' for i,b in FILM),'','')
body=f'<div class="stg">{stage}<div id="fw">{WM}</div><div id="fg"><span>Learn</span><i></i><span>Experiment</span><i></i><span>Grow</span></div><p class="cp" id="cp"></p><div id="end"><span class="logo">{REV}{WM}</span><p class="tl">Learn. Experiment. Grow.</p><p>For learning only. Not investment advice.</p><p>AI-generated voices.</p></div></div>'
css+='#end .tl{font-size:64px;font-weight:800;color:#fff;letter-spacing:-.03em;margin:0 0 26px}'

# ---- the movement: taken from welcome.py as text, so the two films stay alike
WJ=open('welcome.py').read();cut=lambda a,b:WJ[WJ.index(a):WJ.index(b,WJ.index(a))]
def swap(s,a,b):assert s.count(a)==1,a;return s.replace(a,b)
moves=cut('// ---- one small step at a time','// ---- a few months later')
moves=swap(moves,"put('six',800,250,back(seg(a,-.1,.2)))","put('six',800,250,back(seg(a,1.08,1.36)))")
moves=swap(moves,'t,first+.12+k*.09)','t,first+1.5+k*.2)')
moves=swap(moves,"const kick=","[[2.6,430,190],[3.18,1060,190],[4.3,800,345]].forEach(([o,x,y],i)=>pops('v'+i,x,y,1,t,AT['w07-n']+o));const kick=")
js='const B=__B__,AT=__AT__,V=__V__,CUE=__CUE__,CAP=__CAP__,LAST=__LAST__;'+cut('const cl=','// ---- scene 1')+'const W=(n,o)=>AT[n]+(CUE[n]?.[o]??o);'+cut('const K={','// ---- the chai')+"const sEnd=AT['17-n']-.6;"+moves+r'''
// ---- goodbye: the logo, then the train leaves, the friends jump in and the sun comes up
const z0=AT['w17-n'],f0=z0-.35;
function bye(t){const a=t-z0;S('ft',`translate(${mix(-1300,210,out(seg(t,f0,f0+1.9)))+1700*inn(seg(a,4.3,5.2))} 788) scale(.82)`);const q=back(seg(a,-.15,.15));S('fm',`translate(${800-60*1.9*q} ${36+114*(1-q)}) scale(${1.9*q})`);
 $('fw').style.transform=`scale(${back(seg(a,0,.3))*(1+Math.abs(hit(a,7.7,.6))*.05*(a>7.7))})`;[2.2,2.8,2.94,3.9,4.06].forEach((o,i)=>{$('fg').children[i].style.transform=`scale(${back(seg(a,o-.04,o+.2))})`});
 S('sun',`translate(800 ${mix(1080,745,out(seg(a,6.5,7.7)))})`);
 LEADS.forEach((k,i)=>{const id='y'+k[0],t0=z0+5.2+i*.15,j=jump(t,t0,.32),on=t>=t0,v=seg(a,7.55,7.75);show('f-'+id,on);if(!on)return;
  F(id,460+i*170,800+j.y-Math.abs(Math.sin(a*7.5+i*.5))*20*v,.87,Math.sin(t*4+i)*2.5,j.q);if(!i)cheer(id,t,v);else if(ARM[k])raise(id,v*(.88+.12*Math.sin(t*13+i)),k);
  face(id,{c:1,o:.15+.6*v,brow:.3+.7*v,look:a>6.4&&a<7.5?(i-2)*-.4:0,bl:blink(t,i),tilt:Math.sin(t*5+i)*3})});
 for(let i=0;i<46;i++){const q=a-7.7-rnd(i)*.25,on=q>0;show('k'+i,on);if(on)put('k'+i,800+(rnd(i+50)-.5)*1500*out(cl(q/.9)),620-(260+rnd(i+90)*330)*out(cl(q/.6))+q*q*230,1.15,q*(rnd(i+7)-.5)*700)}}

const SC=[['stp',-1,steps],['pro',p0,promise],['ride',RT[0]-.45,rideOn],['fin',f0,bye]];
function frame(f){const t=f/__FPS__;
 SC.forEach(([id,a,fn],i)=>{const on=t>=a&&(i==3||t<SC[i+1][1]+.45),c=$('r-'+id);show(id,on);c.setAttribute('cx',800);c.setAttribute('cy',i==3?300:450);c.setAttribute('r',i?1150*out(seg(t,a,a+.42)):1200);if(on)fn(t)}); // a new scene opens in a growing circle
 const e=t>=f0;show('fw',e);show('fg',e);if(e)$('fw').style.opacity=$('fg').style.opacity=1-seg(t,LAST-.35,LAST-.1);show('end',t>LAST-.1);$('end').style.opacity=seg(t,LAST-.1,LAST+.25);
 const c=CAP.find(c=>t>=c[0]&&t<c[1]);$('cp').innerHTML=c&&c[3]?(c[2]?`<b>${c[2]}:</b> `:'')+c[3]:''}
'''
for a,b in dict(B=B,AT=AT,V={k:loud(f) for k,f,*_ in LINES},CUE=CUE,CAP=CAP,LAST=LAST,FPS=FPS).items():js=js.replace(f'__{a}__',json.dumps(b,ensure_ascii=False))

# ---- the sound
FX=[];L=lambda t,a:FX.append((t,a));E=lambda n,o,a:L(AT[n]+CUE.get(n,{}).get(o,o),a)
for i in range(4):L(.2+i*.14,pop);L(AT['17-n']+3.05+i*.15,pop)
for o,f in((7.1,659.3),(7.5,784),(7.84,880),(8.14,1174.7)):E('17-n',o,ding(f,.13,.6))
w=AT['w07-n'];L(w-.25,swish);L(w,pop);E('w07-n',1.12,swish);L(w+1.5,swish);E('w07-n',1.95,swish)
for o,f in((2.6,659.3),(3.18,784),(4.3,1174.7)):L(w+o,pop);L(w+o+.03,ding(f,.1,.5))
L(w+3.4,boing);E('w07-n',4.3,pop);L(w+5.8,ding(1174.7,.1))
w=AT['w08-n'];L(w-.45,whoosh);L(w+1.1,thud)
for k in range(6):L(w+1.5+k*.2,pop);L(w+1.52+k*.2,ding((587.3,659.3,740,880,987.8,1174.7)[k],.07,.35))
for a in(3.15,3.4):L(w+a,synth(.2,lambda t:.09*min(1,t/.02,(.2-t)/.03)*(math.sin(6.2832*622*t)+math.sin(6.2832*784*t)))) # the train's horn
for n,f in zip(('w09-a','w10-m','w11-f','w12-g','w13-t','w14-n'),(587.3,659.3,740,880,987.8,1174.7)):L(AT[n]-.4,noise(.5,.6,.03,.22));L(AT[n]-.02,ding(f,.1,.6));L(AT[n]+.12,pop)
for i in range(3):L(AT['w09-a']+1.09+i*.22,ding(1480+i*200,.07,.3));L(AT['w14-n']+2+i*.2,pop)
E('w10-m',3,boing);L(AT['w11-f']+.55,swish);L(AT['w12-g']+.2,rain)
for i in range(4):L(AT['w13-t']+1+i*.42,ding(880+i*150,.08,.35)) # the years go by
w=AT['w17-n'];L(w-.35,noise(1.7,.35,.03,.09))
for o in(0,2.2,2.94,4.06):L(w+o,pop)
L(w+4.3,noise(1.1,.4,.03,.2))
for i in range(5):L(w+5.25+i*.15,pop)
L(w+6.5,noise(1.1,.35,.02,.12));L(w+7.7,noise(.3,.5,.3,.05))
for k,f in enumerate((1174.7,1480,1760,2349)):L(w+7.7+k*.08,ding(f,.13))
def level_voice(f,db=-16.5):               # every voice equally loud
    a=pcm(f,RATE);g=min(3,32768*10**(db/20)/(sum(x*x for x in a)/len(a))**.5);return array.array('h',(max(-30000,min(30000,int(x*g))) for x in a))
TALK=[(AT[k]-.08,END[k]) for k,*_ in LINES];bed=array.array('h');lv=0;h=RATE//100
for k in range(int(STOP*100)):             # the music: quiet under the voices, up between them, out at the end
    t=k/100;want=(.2 if any(a<=t<b for a,b in TALK) else .46)*min(1,max(0,(STOP-t)/1.4));new=lv+(want-lv)*.09
    for n in range(k*h,(k+1)*h):bed.append(int(mus[n%len(mus)]*(lv+(new-lv)*(n-k*h)/h)))
    lv=new
if __name__=='__main__':
    if len(sys.argv)>1:
        with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
            page(os.path.relpath(tmp+'/film.html',OUT),'What we offer',FILM_CSS+css,body,FILM_JS+js);todo=list(enumerate(sys.argv[2:]))
            for k in range(0,len(todo),8):
                jobs=[]
                for i,s in todo[k:k+8]:
                    f=int(float(s)*FPS);os.makedirs(f'{tmp}/{i}');jobs.append((f,i,s,subprocess.Popen(['node','film.mjs',tmp+'/film.html',f'{tmp}/{i}',str(9600+i),str(f),str(f+1)])))
                for f,i,s,j in jobs:assert not j.wait(),s;os.replace(f'{tmp}/{i}/{f:05}.jpg',f'{sys.argv[1]}/{float(s):05.2f}.jpg')
    else:
        to=DIR+'what-we-offer-v2.mp4'
        render(to,'What we offer',css,body,js,FRAMES,[(0,bed)]+[(int(AT[k]*RATE),level_voice(f)) for k,f,*_ in LINES]+[(max(0,int(t*RATE)),a) for t,a in FX],port=9850)
        r=subprocess.run(['ffmpeg','-hide_banner','-nostdin','-i',to,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr;gain=-15.7-float(R.findall(r'I:\s+(-[\d.]+) LUFS',r)[-1]) # as loud as the other videos
        with tempfile.TemporaryDirectory() as tmp:subprocess.run(['ffmpeg','-v','error','-i',to,'-c:v','copy','-af',f'volume={gain:.1f}dB,alimiter=limit=.78:level=0','-c:a','aac','-b:a','192k','-movflags','+faststart',tmp+'/o.mp4'],check=True);shutil.copy(tmp+'/o.mp4',to)
