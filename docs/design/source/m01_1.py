# Module 01.1, video 1: "The ₹80,000 card". So far only the hook (8.75 seconds, nobody speaks).
# Run: python3 -B m01_1.py OUT.mp4, or python3 -B m01_1.py FOLDER 0.5 3 for pictures at those seconds.
import shutil
from welcome import *
from house import sack
L='#DCE5EB';RED='#D9684A';STEEL='#8fa3b3' # welcome.py uses the name L for something else
BT=.625;F1=1*BT;F2=2*BT;CROWN=4*BT;T0=5*BT;SLAM=T0+4*BT;SLIP=SLAM+1.15;STOP=8.75 # two cards, the crown, a sack on each beat; the fifth is the slam
BILLS=[('RENT',25000),('CAR LOAN',18000),('LOAN',9000),('CARD',14000),('FOOD',16000)]
LEFT=[80000]
for _,v in BILLS:LEFT.append(LEFT[-1]-v)
assert LEFT[-1]==-2000
POS=[(915,868,2.2),(1305,868,2.2),(1110,878,2.3),(1008,738,2.0),(1212,738,2.0)] # where each sack lands: x, ground, size
def inhead(g,x): # puts a drawing inside the moving head
    i=g.index('<g class="hd">')+14;n=1
    for m in R.finditer(r'<(/?)g\b',g[i:]):
        n+=-1 if m[1] else 1
        if not n:return g[:i+m.start()]+x+g[i+m.start():]
crown=f'<g id="cr">{p("M-46 0L-50 -46L-26 -22L0 -58L26 -22L50 -46L46 0Q0 12 -46 0z",G)}{p("M0 -58L26 -22L50 -46L46 0Q22 6 0 6z",F)}{ln("M-46 -9Q0 3 46 -9",CR,4)}{tx(0,-13,24,"₹",N)}</g>'
def card(i,v):
    return f'<g id="{i}"><g id="{i}b">{re(-135,-180,270,360,K,26)}{re(-117,-162,234,324,T,16)}{ci(0,0,62,G)}{tx(0,28,78,"₹",N)}</g><g id="{i}f">{re(-135,-180,270,360,P,26)}{p("M-135 -154a26 26 0 0126 -26h218a26 26 0 0126 26v48h-270z",K)}{tx(0,-126,38,"SALARY",P)}{tx(0,30,59,v)}{tx(0,96,30,"a month",N,w=600)}</g></g>'
# the board, seen from the front: a ring of coloured squares
def q(u,v):return f'{800+(u-.5)*(1480+560*v):.0f} {650+290*v*(.55+.45*v):.0f}'
cell=lambda a,b,c,d,f:p(f'M{q(a,b)}L{q(c,b)}L{q(c,d)}L{q(a,d)}z',f,f'stroke="{N}" stroke-width="5" stroke-linejoin="round"')
COL5=(M,G,'#CFE3EA',CR,T)
board=p(f'M{q(-.02,-.05)}L{q(1.02,-.05)}L{q(1.02,1.1)}L{q(-.02,1.1)}z',F)+cell(0,0,1,1,'#E7FAF1')+''.join(cell(i/9,j/3,(i+1)/9,(j+1)/3,COL5[(i+j*2)%5]) for j in range(3) for i in range(9) if j in(0,2) or i in(0,8))
box=re(-80,-84,160,84,STEEL,12)+re(0,-84,80,84,'#74899b',12)+re(-86,-100,172,30,L,10)+re(0,-100,86,30,STEEL,10)+ln('M-24 -100q0 -26 24 -26t24 26',N,8)+re(-15,-78,30,28,G,6)+ci(0,-66,5,N)
bag=lambda i,w,v:f'<g id="s{i}">'+R.sub(r'<text.*?</text>',tx(0,-22,13 if len(w)>5 else 17,w)+tx(0,-6,12.5,f'₹{v//1000},000',N,w=700),sack(0,0))+'</g>'
scene=re(-300,-300,2200,1500,'#F8E3B0',0,'id="o0"')+ci(0,0,0,G,'id="o1"')+''.join(f'<g id="k{i}">{re(-9,-15,18,30,(G,K,M,RED,T)[i%5],4)}</g>' for i in range(46))
scene+=who('m',FIG['meera'])+who('a',inhead(free,crown))+f'<g id="bd">{board}</g>'+at(655,775,1.05,box)+card('c1','₹35,000')+card('c2','₹80,000')+''.join(bag(i,*b) for i,b in enumerate(BILLS))
scene+=f'<g id="num"><text id="nt" font-size="142" font-weight="800" text-anchor="middle" style="letter-spacing:-.04em;font-variant-numeric:tabular-nums"></text></g><g id="lb">{re(-92,-30,184,60,N,30)}<text id="lt" y="12" font-size="34" font-weight="700" text-anchor="middle" fill="{P}"></text></g>'
scene+=''.join(f'<g id="d{i}">{p("M0 -14C8 0 10 6 0 10C-10 6 -8 0 0 -14z","#9fd8ea")}</g>' for i in range(3))
note=re(36,848,410,40,N,20)+tx(241,876,23,'Pretend money. Made-up example.',P,w=600)
body=f'<div class="stg">{svg("0 0 1600 900",f"<g id=\"all\">{scene}</g>{note}")}</div>'
own=js[js.index('const cl='):js.index('// ---- scene 1')]+js[js.index('const K={'):js.index('const F=(id')]
js='const B=__B__,F1=__F1__,F2=__F2__,CR=__CR__,T0=__T0__,SL=__SL__,SP=__SP__,LF=__LF__,PS=__PS__,FPS=__FPS__;'+own+r'''
const BG=['#FFF3D6','#D7A94B','#75DDB8','#0B9B91'],rup=v=>(v<0?'−':'')+'₹'+Math.abs(v).toLocaleString('en-IN');
function flip(i,t,h,x,y,s,r){const a=seg(t,h-.12,h+.12),front=a>.5;show(i+'b',!front);show(i+'f',front);S(i,`translate(${x} ${y-70*Math.sin(a*Math.PI)}) rotate(${r+hit(t,h+.12,.3)*3}) scale(${s*Math.max(.03,Math.abs(1-2*a))} ${s})`)}
function frame(f){const t=f/FPS,n=t<T0?-1:Math.min(4,Math.floor((t-T0)/B)),h=T0+n*B,z=t>=SL,s=t-h,w=cl((n+1)/5);
 wipe('o',t,[[0,'#F8E3B0'],[F2,'#CFE3EA',1110,600],...BG.map((c,i)=>[T0+i*B,c,PS[i][0],700]),[SL,'#0B1B32',1110,600]]);
 const j=n>=0?hit(t,h,.35):0,sh=z?hit(t,SL+.03,.5)*22:0,zo=1+.16*(1-out(seg(t,0,.5)))+.05*io(seg(t,SP-.5,SP+.4));
 S('all',`translate(${800*(1-zo)+sh*Math.cos(t*70)} ${480*(1-zo)+j*9+sh}) scale(${zo})`);S('bd',`translate(0 ${Math.abs(j)*7})`);
 // Meera's card turns first and stays with her; Arnav's turns, jumps up and becomes the number
 const dn=io(seg(t,F2+.35,F2+.75));flip('c1',t,F1,mix(430,330,dn),mix(665,712,dn),mix(.92,.6,dn),mix(-4,-6,dn));
 const up=inn(seg(t,F2+.5,F2+.75));show('c2',up<1);flip('c2',t,F2,mix(1110,600,up),mix(665,230,up),mix(.92,.5,up),4-14*up);
 const v=n<0?LF[0]:Math.round(mix(LF[n],LF[n+1],out(cl(s/.3)))/100)*100;$('nt').textContent=rup(v);show('num',t>F2+.73);show('lb',t>F2+.85);
 const land=back(seg(t,F2+.73,F2+.98));put('num',560+j*10,z?mix(150,275,inn(seg(t,SL,SL+.09))):262,land*(z?1.14:1)*(1+.0*w),j*3,z?hit(t,SL+.09,.45)*.16:j*.09);
 $('nt').setAttribute('fill',z?'#FFFFFF':n==3?'#FFFFFF':'#0B1B32');$('lt').textContent=n<0?'Salary':'Left';put('lb',560,90,back(seg(t,F2+.85,F2+1.05)),0);
 for(let i=0;i<46;i++){const a=t-CR,g=(rnd(i+50)-.5)*2.2,x=1110+(rnd(i)-.5)*1300*(1-Math.exp(-a*2.5)),y=420-(200+rnd(i+9)*330)*(1-Math.exp(-a*4))+430*a*a,on=a>0&&t<T0+.5&&!(x>1140&&y<150);show('k'+i,on);if(on)put('k'+i,x,y,1.3,a*400*g)}
 // the bills swing in from the top left, one on each beat, and pile up on him
 PS.forEach(([x,y,c],i)=>{const h=T0+i*B,a=inn(seg(t,h-.24,h)),on=t>h-.24;show('s'+i,on);if(on)put('s'+i,mix(760,x,a),mix(-120,y,a)+(t>h&&n>i?Math.abs(j)*-12:0),c,mix(-50,[-5,6,1,-7,8][i],a),t>h?hit(t,h,.35)*.2:-.1)});
 // Arnav: peeps over his card, jumps for joy, puts on the crown, then sinks under the bills
 const joy=seg(t,F2+.1,F2+.25)*(1-seg(t,T0-.1,T0)),hop=Math.abs(Math.sin((t-F2)*Math.PI/.42))*34*joy,peep=1-out(seg(t,F2+.05,F2+.3));
 put('f-a',1110+j*8,985+30*peep-hop+40*w+(z?hit(t,SL,.4)*16:0),2.05,joy*Math.sin(t*9)*2.5-j*3,Math.abs(j)*.05+.03*w);
 const tk=seg(t,CR-.45,CR-.1),lift=mix(-200,-330,seg(t,F2+.05,F2+.25)*(1-tk)+tk);
 if(t<F2){armTo('a',1,-62,-150);armTo('a',0,62,-150)}
 else if(t<T0){const pl=tk*(1-seg(t,CR+.08,CR+.3)),wv=Math.sin(t*20)*8;armTo('a',1,mix(-92,-46,pl),mix(-262+wv,-318,pl),24);armTo('a',0,mix(92,46,pl),mix(-262-wv,-318,pl),24)}
 else{const u=out(seg(t,T0,T0+.2));armTo('a',1,mix(-92,-78,u),mix(-262,-150+j*20,u),20);armTo('a',0,mix(92,78,u),mix(-262,-150+j*20,u),20)}
 // the crown: goes on with his hands, jumps on every sack, then slides over his eyes
 const sl=t<SP?0:out(seg(t,SP,SP+.16))*.55+out(seg(t,SP+.34,SP+.48))*.45,on=t>CR-.45;show('cr',on);put('cr',2+6*sl,mix(-128,-94,inn(seg(t,CR-.12,CR)))-(n>=0?Math.abs(j)*16:0)+45*sl,mix(.9,1.04,sl)*back(seg(t,CR-.45,CR-.25)),-5*w-6*sl+j*5,hit(t,CR,.3)*.14);
 face('a',t<F2?{o:0,c:.5,look:t<F1+.1?0:-.8,brow:t>F1?.9:.4,eye:1.12,bl:0}:t<T0?{o:.75+.25*Math.sin(t*15),c:1,brow:1,eye:1.05,look:t>CR+.15?-.7:0,tilt:Math.sin(t*9)*5}:z?{o:t<SL+.5?.6:t<SP+.4?.1:.02,c:-1,wor:1,brow:.7,eye:t<SL+.6?1.35:1.1,look:t<SL+.6?-.9:t<SP?.1:0,bl:t>SL+.8&&t<SL+.9?1:0,tilt:3+2*sl}:{o:mix(.55,.35,w)+.3*Math.max(0,j),c:n<1?.4:-.8,wor:w,brow:.7,eye:1.15+.1*w,look:n%2?.7:-.6,tilt:-j*7,bl:0});
 // Meera: a small smile at her card, then she watches the pile grow
 const pm=1-out(seg(t,F1+.05,F1+.3));put('f-m',405,992+30*pm,2,Math.sin(t*2.2)*1.1-(z?2:0)-j*1.2);raise('m',z?0:.15*joy,'meera');
 face('m',t<F1?{o:0,c:.5,brow:.4,eye:1.1}:t<F2?{o:.12,c:.8,brow:.5,look:0,bl:blink(t,1)}:t<T0?{o:.05,c:.7,look:.9,brow:.6,tilt:3,bl:blink(t,2)}:z?{o:0,c:t>SP+.7?.5:-.35,look:.95,brow:t>SP+.6?1:.3,bl:t>SP+.75&&t<SP+.87?1:0,tilt:5}:{o:.1+.25*w,c:.1,look:.95,brow:.5+.6*w,eye:1.02+.13*w,tilt:2});
 [0,1,2].forEach(k=>{const o=(t*1.9+k*.33)%1,on=n>=1&&!z&&k!=1;show('d'+k,on);if(on)put('d'+k,1012+k*98+(k-1)*50*o,420-60*Math.sin(o*Math.PI)+o*70,1.9,(k-1)*25)})}
'''
for a,b in dict(B=BT,F1=F1,F2=F2,CR=CROWN,T0=T0,SL=SLAM,SP=SLIP,LF=LEFT,PS=POS,FPS=FPS).items():js=js.replace(f'__{a}__',json.dumps(b))
soft=lambda a,k:array.array('h',(int(x*k) for x in a))
FX=[(.02,swish),(F1-.12,swish),(F1+.1,pop),(F1+.12,ding(784,.12,.4)),(F2-.12,swish),(F2+.1,pop),(F2+.12,ding(1174.7,.13)),(F2+.4,boing),(F2+.55,whoosh),(F2+.75,pop),(CROWN,pop),(CROWN+.02,ding(1568,.12)),(CROWN+.02,noise(.22,.5,.3,.05))]
for i in range(5):FX+=[(T0+i*BT-.24,swish),(T0+i*BT,soft(thud,.7)),(T0+i*BT+.02,ding((659.3,587.3,523.3,440,329.6)[i],.1,.35))]
FX+=[(SLAM+.03,thud),(SLIP,boing),(SLIP+.36,pop)]
# the music stops dead at the slam, and nothing comes back
mus=pcm('welcome-music',RATE);bed=array.array('h',(int(mus[k]*.6) if k<SLAM*RATE else 0 for k in range(int(STOP*RATE))))
def logo(tmp): # the watermark, as in the video guideline (from what_you_get.py)
    font=os.path.abspath('../../../apps/website/public/fonts/manrope-latin.woff2');assert os.path.exists(font)
    open(f'{tmp}/logo.html','w').write(f'''<meta charset="utf-8"><style>@font-face{{font-family:Manrope;src:url("file://{font}");font-weight:200 800}}
*{{margin:0;box-sizing:border-box}}body{{font-family:Manrope;background:transparent}}
.k{{position:absolute;right:60px;top:60px;height:68px;padding:0 17px 0 12px;display:flex;align-items:center;gap:9px;background:rgba(11,27,50,.9);border-radius:18px;color:#fff}}
.k svg{{height:50px;width:auto;display:block}}.wm{{display:block;font-weight:800;font-size:30px;line-height:1.1;letter-spacing:-.045em;white-space:nowrap}}
.t{{display:block;font-size:18.5px;font-weight:600;line-height:1.2;letter-spacing:.03em;color:#fff}}.t b{{color:#D7A94B}}</style>
<div class="k">{REV}<span>{WM}<span class="t">Learn <b>•</b> Experiment <b>•</b> Grow</span></span></div>''')
    subprocess.run(['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','--headless=new','--hide-scrollbars','--default-background-color=00000000','--window-size=1920,160','--allow-file-access-from-files','--virtual-time-budget=3000',f'--user-data-dir={tmp}/clogo',f'--screenshot={tmp}/logo.png',f'file://{tmp}/logo.html'],check=True,capture_output=True);return f'{tmp}/logo.png'
def make(name,css,body,js,stop,sounds): # OUT.mp4, or a folder and the seconds to take pictures of
    to=os.path.abspath(sys.argv[1])
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
        mark=logo(tmp)
        if len(sys.argv)>2:
            page(os.path.relpath(tmp+'/film.html',OUT),name,FILM_CSS+css,body,FILM_JS+js);jobs=[];os.makedirs(to,exist_ok=True);todo=list(enumerate(sys.argv[2:]))
            for k in range(0,len(todo),8):
                jobs=[]
                for i,s in todo[k:k+8]:
                    f=int(float(s)*FPS);os.makedirs(f'{tmp}/{i}');jobs.append((f,i,s,subprocess.Popen(['node','film.mjs',tmp+'/film.html',f'{tmp}/{i}',str(9700+i),str(f),str(f+1)])))
                for f,i,s,j in jobs:assert not j.wait();subprocess.run(['ffmpeg','-v','error','-y','-i',f'{tmp}/{i}/{f:05}.jpg','-i',mark,'-filter_complex','overlay','-frames:v','1',f'{to}/{i:02}.jpg'],check=True)
        else:
            render(tmp+'/o.mp4',name,css,body,js,int(stop*FPS),sounds)
            subprocess.run(['ffmpeg','-v','error','-y','-i',tmp+'/o.mp4','-loop','1','-i',mark,'-filter_complex','[1]format=rgba,fade=t=in:st=0.3:d=0.4:alpha=1[l];[0][l]overlay=shortest=1,format=yuv420p[v]','-map','[v]','-map','0:a','-c:v','libx264','-crf','17','-af','volume=4.2dB,alimiter=limit=0.78:level=0','-c:a','aac','-b:a','192k','-movflags','+faststart',to],check=True)
if __name__=='__main__':make('Module 1.1 hook',css,body,js,STOP,[(0,bed)]+[(max(0,int(t*RATE)),a) for t,a in FX])
