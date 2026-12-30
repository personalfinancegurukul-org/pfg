# Module 01.1, lesson 1: "11 at night". The story is in packages/content/src/modules/1.1-financial-situation.json, the script in videos/m01-1-financial-health/02-script/script-v6.md. So far only the hook.
# Run: python3 -B m01_1_night.py OUT.mp4, or python3 -B m01_1_night.py FOLDER 0.5 3 for pictures at those seconds.
from m01_1 import *
VO=5.35;STOP=14.2;BUZ=[.75,1.55,2.35];LEAP=2.95;LAND=3.25 # the voice starts; the phone buzzes three times, jumps off the table and lands on his face
g=lambda i,x:f'<g id="{i}">{x}</g>'
NIGHT='#1c3353'
bed_=re(300,-20,680,1000,'#8A6420',34)+re(300,-20,680,120,F,34)+re(326,60,628,900,CR,26)+p('M640 60h288a26 26 0 0126 26v834H640z','#F1E2BD')
pillow=re(420,120,440,300,P,70)+p('M640 120h150a70 70 0 0170 70v160a70 70 0 01-70 70H640z',L)
quilt=p('M312 440Q640 396 968 440V960H312z',T)+p('M640 418Q820 420 968 440V960H640z',K)+p('M312 440Q640 396 968 440V506Q640 462 312 506z',M)+''.join(ln(f'M{x} 560V900',M,6)+ln(f'M{x+328} 560V900',T,6) for x in(400,520))
table=re(1050,190,470,390,F,30)+re(1050,190,470,366,G,30)+ci(1420,300,58,CR)+ci(1420,300,30,P)+ci(1435,500,44,L)+ci(1435,500,32,'#CFE3EA')
moon=p('M20 520L250 470V900H20z',NIGHT)+ln('M135 495V900M20 690L250 650',D,12)
phone=g('pn',re(-78,-150,156,300,N,24)+g('pd',re(-66,-136,132,272,'#24405f',14))+g('pl',re(-66,-136,132,272,P,14)+tx(0,-62,38,'11:04')+re(-54,-34,108,86,M,12)+re(-42,-18,60,10,K,5)+re(-42,2,84,10,K,5)+re(-42,22,44,10,K,5)))
msg=g('ms',re(-290,-130,580,296,P,34)+p('M-290 40l-46 30l46 14z',P)+tx(-250,-76,40,'Ma',K,'start',800)+tx(250,-76,32,'11:04 pm',S0,'end',600)+tx(-250,8,46,'Papa is in hospital.',N,'start',700)+tx(-250,78,46,f'They need <tspan fill="{RED}" font-weight="800">₹15,000</tspan>',N,'start',700)+tx(-250,132,46,'tonight.',N,'start',700))
body=f'<div class="stg">{svg("0 0 1600 900",f"<g id=\"all\">{re(-200,-200,2000,1300,D)}{moon}{bed_}{pillow}{who("a",free)}{quilt}{table}<g id=\"dk\">{re(-200,-200,2000,1300,N)}</g>{"".join(g(f"z{i}",tx(0,0,70,"z",M)) for i in range(3))}{phone}{msg}"+g("am",tx(0,0,124,"₹80,000",P)+tx(0,58,42,"a month",M,w=700))+f"</g>{note}")}<p class="cp" id="cp"></p></div>'
css+='.cp{bottom:50px;max-width:820px;font:600 38px/1.3 Manrope,sans-serif;padding:12px 34px 15px;border-radius:26px;text-align:center;text-wrap:balance}'
CAP=[('Papa’s in hospital?',.05,1.6),('I earn ₹80,000 a month.',2.98,5.0),('I’ll manage…',5.05,6.3),('won’t I?',6.82,8.4)]
js='const FPS=__FPS__,V=__V__,VO=__VO__,BZ=__BZ__,LP=__LP__,LD=__LD__,CAP=__CAP__;'+own+r'''
const G=(i,...a)=>{show(i,true);put(i,...a)},pop=(i,x,y,s,t,a,b=1e9,r=0)=>{const on=t>a&&t<b+.2;show(i,on);if(on)put(i,x,y,s*back(seg(t,a,a+.26))*(1-inn(seg(t,b,b+.2)))||.001,r)};
function frame(f){const t=f/FPS,q=t-VO,v=talk('night-07-a',VO,t),UP=LD+.62,DOWN=VO+4.95,WAKE=VO+6.84;
 const shake=hit(t,LD,.45)*20,push=1+.03*io(seg(t,0,LP))+.07*io(seg(t,WAKE-.02,WAKE+.3)),cx=mix(800,900,seg(t,WAKE,WAKE+.3));S('all',`translate(${cx*(1-push)} ${300*(1-push)+shake}) scale(${push})`);
 // the phone walks across the table, one buzz at a time, then jumps
 const bz=BZ.findIndex(b=>t>=b&&t<b+.5),n=BZ.filter(b=>t>=b).length,lit=t>BZ[0];let x=1260,y=400,r=8,s=1;
 BZ.forEach((b,i)=>{const e=seg(t,b,b+.5);x-=48*e;r-=9*e});if(bz>=0){x+=Math.sin(t*130)*6;r+=Math.sin(t*110)*3}
 const j=seg(t,LP,LD);if(t>=LP){x=mix(x,640,j);y=mix(y,276,j)-170*Math.sin(j*Math.PI);r=mix(r,-94,inn(j));s=1+.35*Math.sin(j*Math.PI)}
 const up=out(seg(t,UP,UP+.35)),dn=io(seg(t,DOWN,DOWN+.45));
 if(t>=LD){const k=hit(t,LD,.3)*.12;x=mix(640,806,up);y=mix(276,262,up);r=mix(-94,12,up)+Math.sin(t*2)*1.5*up;s=mix(1,.86,up)*(1+k);x=mix(x,800,dn);y=mix(y,610,dn)+Math.sin(t*1.8)*4*dn;r=mix(r,-24,dn)}
 G('pn',x,y,s,r);show('pl',lit);show('pd',!lit);$('dk').style.opacity=lit?mix(.16,.1,up):.5;
 // Arnav
 const br=Math.sin(t*2.6),asleep=t<LD,flail=seg(t,LD+.04,LD+.14)*(1-up),calm=seg(q,2.7,3.1),awake=t>WAKE;
 put('f-a',640,836+(asleep?br*4:0)-hit(t,LD,.35)*12-hit(t,WAKE,.4)*16,2.1,0);
 const a=up*(1-dn);armTo('a',1,mix(-34,-92,flail),mix(-120,-270+Math.sin(t*40)*14,flail),24);armTo('a',0,mix(mix(34,92,flail),80,a),mix(mix(-120,-270-Math.sin(t*40)*14,flail),-232,a),24);
 face('a',asleep?{o:.12+.16*(br+1)/2,c:.5,bl:1,tilt:-5}:t<UP+.2?{o:.8,c:-.6,wor:.8,brow:.8,eye:1.3,bl:t<UP?1:0,tilt:-5+5*up}
  :awake?{o:Math.max(v*.9,.04),c:-.7,wor:1,brow:1,eye:1.38,look:.55,tilt:4,bl:0}
  :{o:v*.9,c:mix(-.7,-.1,calm),brow:mix(1,.5,calm),wor:mix(1,.35,calm),look:q<2.6?.8:t<DOWN?.3:-.3,eye:mix(1.32,1.06,calm),bl:q>-.2&&q<1.6?0:blink(t,0),tilt:mix(5,-2,calm)+v*3});
 for(let i=0;i<3;i++){const o=((t+.9)*.62+i/3)%1,on=asleep&&t<BZ[1];show('z'+i,on);if(on){put('z'+i,745+90*o+18*Math.sin(o*7),205-150*o,.45+.7*o,12);$('z'+i).style.opacity=Math.min(1,o*5,(1-o)*4)}}
 pop('ms',1215,335,1,t,UP+.3);if(t>WAKE)put('ms',1215,335,1+.05*Math.exp(-(t-WAKE)*3)*Math.cos((t-WAKE)*9),0);
 pop('am',1250,715,1,t,VO+3.55,VO+6.3);
 const c=CAP.find(c=>q>=c[1]&&q<c[2]),h=c?'<b>Arnav:</b> '+c[0]:'';if($('cp').innerHTML!=h)$('cp').innerHTML=h}
'''
for a,b in dict(FPS=FPS,V={'night-07-a':loud('night-07-a')},VO=VO,BZ=BUZ,LP=LEAP,LD=LAND,CAP=CAP).items():js=js.replace(f'__{a}__',json.dumps(b,ensure_ascii=False))
ids=R.findall(r'\bid="([^"]+)"',body);assert len(ids)==len(set(ids))
tick_=synth(.05,lambda t:.09*math.exp(-90*t)*math.sin(6.2832*1500*t));snore=noise(.75,.3,.02,.05)
FX=[(.05,snore)]+[(b+d,buzz) for b in BUZ for d in(0,)]+[(BUZ[0],tone(1318.5)),(BUZ[0]+.12,tone(1760)),(LEAP,swish),(LAND,thud),(LAND+.05,noise(.3,.5,.12,.02)),(LAND+.12,boing),(LAND+.62,swish),(LAND+.92,pop),(LAND+.94,ding(784,.1)),
 (VO+3.55,pop),(VO+3.57,ding(1174.7,.12)),(VO+5.3,soft(thud,.3)),(VO+6.3,swish),(VO+6.84,pop),(VO+6.86,ding(440,.12))]
FX+=[(k*.625,tick_) for k in range(1,int((VO+6.2)/.625)+1)] # the clock stops with everything else
if __name__=='__main__':make('11 at night',css,body,js,STOP,[(int(VO*RATE),snd('night-07-a',RATE))]+[(max(0,int(t*RATE)),a) for t,a in FX])
