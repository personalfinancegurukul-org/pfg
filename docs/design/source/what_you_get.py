# "What you get": four parts of the old channel intro, acted out, then the coin ending (Basic/video/youtube-end-coin-v2.mp4, made by coin_end.py v2).
# Words: 00 Welcome/v4/part-#4_script.md. Run: python3 what_you_get.py LESSONS_FOLDER. Add FOLDER 3 12.5 to save pictures at those seconds instead.
import shutil,sys
from welcome import *
LE=os.path.abspath(sys.argv[1]);TO=LE+'/00 Welcome/v4/part-#4.mp4';ENDING=LE+'/Basic/video/youtube-end-coin-v2.mp4'
# each recording: its first second in the v0 intro, the pause after it, captions with the second (in the v0 intro) they start
LINES=[('g01-n',182.66,.95,[(182.7,'Our focus is India first.'),(185.1,'Practical rules, with examples in rupees.')]),
('g02-n',236.47,.95,[(236.5,'So, what is Personal Finance Gurukul, and what do you get?'),(240.5,'Think of it as your personal finance classroom.'),(243.4,'A short, focused lesson every third day.'),(246.4,'One concept. One video. One experiment.'),(249.8,'A Friday recap, with the key takeaways from the week.'),(253,'And a free guide on our website, to help you get started.')]),
('g03-n',265.19,2.3,[(265.2,'Let’s make money feel less like studying,'),(267.5,'and more like levels in a game.')]),
('g04-n',283.22,1.75,[(283.2,'Our first lesson goes live on the first of January:'),(286.25,'How money works.'),(287.7,'Banks, interest and the economy, in plain English.')])]
said=open(LE+'/00 Welcome/v4/part-#4_script.md').read().replace("'",'’')
AT,END,CAP,t={},{},[],.75
for n,s,gap,caps in LINES:
    for _,c in caps:assert c in said,c # what is shown is what the script says
    AT[n]=t;end=t+len(pcm(n,8000))/8000;END[n]=end
    CAP+=[[t+a-s,t+caps[i+1][0]-s if i+1<len(caps) else end+.15,c] for i,(a,c) in enumerate(caps)];t=end+gap
STOP=t;FRAMES=int(STOP*FPS)
here=lambda s:next(AT[n]+s-o for n,o,_,_ in reversed(LINES) if s>=o) # when second s of the v0 intro is heard here
Q={k:round(here(s),3) for k,s in dict(india=183.75,prac=185.19,rup=186.6,so=236.53,get=239.0,cls=240.61,les=243.51,con=246.5,vid=247.56,exp=248.56,fri=249.91,free=253.1,stu=265.25,more=267.58,first=283.28,jan=285.0,how=286.33,bank=287.8,intr=288.54,eco=289.2,plain=290.23).items()}
HOP=[Q['more']+.95+i*.34 for i in range(6)] # six levels, as in the roadmap

# ---- the drawings
pill=lambda w,h,f,s,c,size:re(-w/2,-h/2,w,h,f,h/2)+tx(0,size*.35,size,s,c,w=600)
bulb=ci(0,-8,26,G)+p('M0 -34a26 26 0 010 52z',F)+re(-12,18,24,16,N,5)
play=re(-34,-25,68,50,K,14)+p('M-9 -14L15 0L-9 14z',P)
flask=p('M-11 -34H11V-10L30 26a8 8 0 01-7 10H-23a8 8 0 01-7 -10L-11 -10z','#DCE5EB')+p('M-19 8H19L30 26a8 8 0 01-7 10H-23a8 8 0 01-7 -10z',T)+re(-15,-38,30,9,F,4)
calp=lambda a,b,s:re(-62,-62,124,124,'#DCE5EB',20)+re(-62,-62,124,42,K,20)+re(-62,-40,124,20,K)+tx(0,-30,30,a,P)+tx(0,42,s,b)
guide=re(-50,-62,100,124,K,12)+re(-50,-62,22,124,N,10)+re(-14,-34,50,12,P,5)+re(-14,-12,50,12,M,5)+ci(12,30,18,G)
bg=lambda k:STAGE%(k,k)
coinx=lambda k:coin.replace('id="coin"',f'id="{k}"').replace('id="lg"',f'id="{k}l"').replace('id="ce"',f'id="{k}e"').replace('id="cp2"',f'id="{k}p"')
GR=re(-80,790,1760,200,M) # the ground
foc=bg('ab')+GR+f'<g id="a1">{tx(0,0,38,"Our focus",K,w=600)}</g><g id="a2">{tx(0,0,112,f"India <tspan fill=\"{K}\">first.</tspan>")}</g>'
foc+=f'<g id="a3">{pill(290,70,M,"Practical rules",N,34)}</g><g id="a4">{pill(290,70,G,"Examples in ₹",N,34)}</g>'+who('aa',free)+who('am',FIG['meera'])+coinx('ac')
que=re(-80,-80,1760,1060,CR)+GR+''.join(f'<g id="q{i}">{tx(0,60,170,"?",(K,F,T)[i%3])}</g>' for i in range(5))+f'<g id="qt">{tx(0,0,88,"What do")}{tx(0,92,88,"you get?",K)}</g>'+who('qa',free)
cla=bg('cb')+GR+f'<g id="cbd">{re(-520,-270,1040,540,F,34)}{re(-494,-244,988,488,K,18)}{re(150,262,200,20,P,8)}{tx(0,-60,106,"Your personal",P)}{tx(0,76,106,"finance classroom",G)}</g>'
card=lambda i,h,ic,a,b,size=58,more='':f'<g id="c{i}">{re(-470,10,940,h,N,28,"opacity=\".1\"")}{re(-470,0,940,h,P,28)}{at(-375,94,1,ic)}{tx(-275,72,42,a,K,"start",600)}{tx(-275,140,size,b,N,"start",700)}{more}</g>'
chips=''.join(f'<g id="h{i}">{re(-146,-42,292,84,W,42)}{at(-116,0,.7,ic)}{tx(-84,10,30,s,N,"start",600)}</g>' for i,(ic,s) in enumerate(((bulb,'One concept'),(play,'One video'),(flask,'One experiment'))))
cla+=card(0,290,calp('DAY','3',74),'Every third day','A short, focused lesson',more=chips)+card(1,186,calp('WEEK','Fri',58),'Every Friday','Recap with key takeaways')+card(2,186,guide,'Free','Starter guide on our website',52)+who('ca',free)+coinx('cc')
BK=((K,320),(F,290),(D,340),(T,300),('#D9684A',280),(N,330))
book=lambda c,w:re(-w/2,0,w,52,c,8)+re(-w/2+16,9,w-32,34,P,4)+re(-w/2,0,34,52,c,8)+re(w/2-70,0,16,52,G,2)
lev=bg('lb')
lev+=f'<g id="l1">{tx(0,0,60,"Less like",N,"start",700)}{tx(0,84,88,"studying.",K,"start")}</g><g id="l2">{tx(0,0,56,"More like",N,"start",700)}{tx(0,80,76,"levels in a game.",K,"start")}</g>'
lev+=''.join(f'<g id="v{i}"><g id="vg{i}">{re(-62,0,124,900,"#C9D6DF",14)}{tx(0,38,26,"LEVEL","#526579",w=600)}{tx(0,88,50,str(i+1),"#526579",w=700)}</g><g id="vo{i}">{re(-62,0,124,900,G,14)}{tx(0,38,26,"LEVEL",w=600)}{tx(0,88,50,str(i+1),w=700)}</g></g>' for i in range(6))+GR
lev+=who('la',free)+''.join(f'<g id="b{i}">{book(*b)}</g>' for i,b in enumerate(BK))+''.join(f'<g id="z{i}">{tx(0,0,90,"z",K)}</g>' for i in range(3))+coinx('lc')
leaf=lambda m,d:re(-200,-230,400,460,G,34)+re(-200,-230,400,130,F,34)+re(-200,-140,400,40,F)+ci(-95,-230,15,P)+ci(95,-230,15,P)+tx(0,-134,88,m,P)+tx(0,154,270,d)
les=bg('eb')+GR+'<g transform="translate(800 470) scale(.76) translate(-800 -440)">'+''.join(who('e'+k[0],free if k=='arnav' else FIG[k]) for k in LEAD)
les+=f'<g id="ecd">{re(-700,0,1400,540,N,46)}</g><g id="p1">{leaf("JAN","1")}</g><g id="p0">{leaf("DEC","31")}</g>'
les+=f'<g id="e1">{tx(0,0,96,"First lesson",P,"start",700)}</g><g id="e2">{tx(0,0,46,"Lesson 1",M,"start",600)}{tx(0,100,92,"How money works",P,"start")}</g>'
sign=lambda i,ic,s:f'<g id="i{i}">{re(-122,-84,244,204,D,28)}{ic}{tx(0,94,36,s,P,w=600)}</g>'
les+=sign(0,at(-68,52,.42,bank()),'Banks')+sign(1,ci(0,-14,52,G)+tx(0,14,76,'%'),'Interest')+sign(2,at(-78,52,.42,market()),'The economy')
les+=f'<g id="e3">{pill(400,78,K,"In plain English",P,42)}</g>'+coinx('ec')+'</g>'
FILM=(('foc',foc),('que',que),('cla',cla),('lev',lev),('les',les))
stage=svg('0 0 1600 900','<defs>'+''.join(f'<clipPath id="o-{i}"><circle id="r-{i}"/></clipPath>' for i,_ in FILM)+'</defs>'+''.join(f'<g clip-path="url(#o-{i})"><g id="{i}">{g}</g></g>' for i,g in FILM),'','')
css+='.cp{font-size:38px;font-weight:600;padding:12px 30px 15px;border-radius:22px}'
body=f'<div class="stg">{stage}<p class="cp" id="cp"></p></div>'
names=R.findall(r'\bid="([^"]+)"',body);assert len(names)==len(set(names)),{n for n in names if names.count(n)>1}

# ---- the movement: the helpers come from welcome.py as text, so the films stay alike
WJ=open('welcome.py').read();cut=lambda a,b:WJ[WJ.index(a):WJ.index(b,WJ.index(a))]
js='const V={},AT={},Q=__Q__,HOP=__HOP__,CAP=__CAP__;'+cut('const cl=','// ---- scene 1')+cut('const K={','// ---- the chai')+cut('function coin(','function promise')+r'''
const C=(k,x,y,s,step,run)=>coin(k,k+'l',k+'e',k+'p',x,y,s,step,run),wob=(t,d=1)=>Math.sin(t*3.1)*2*d;
const hops=(t,L,h=60)=>L.reduce((a,x)=>a+hop(t,x,.36,h),0); // a hop at each of these moments
function focus(t){wipe('ab',t,[[-1,K.cr],[Q.india-.12,K.w,800,330]]);pops('a1',800,210,1,t,.62);
 const f=t-Q.india;show('a2',f>-.06);put('a2',800,mix(-120,330,out(seg(f,-.06,.2))),1,0,hit(t,Q.india+.2,.4)*.05);
 pops('a3',640,430,1,t,Q.prac);pops('a4',960,430,1,t,Q.rup);
 const j=jump(t,.2),m=jump(t,.45),b=hops(t,[Q.india+.05,Q.prac,Q.rup],28);
 F('aa',300,815+j.y-b,1.12,wob(t),j.q);t>Q.india?cheer('aa',t,back(seg(t,Q.india,Q.india+.25))*(t<Q.prac-.2||t>Q.rup?1:.35)):restA('aa');face('aa',{c:1,o:t>Q.india?.7:.1,brow:t>Q.india?1:.3,look:t<Q.india?.4:.8,bl:blink(t,0),tilt:wob(t,2)});
 F('am',1300,815+m.y-b*.8,1.12,-wob(t),m.q);raise('am',out(seg(t,Q.prac-.1,Q.prac+.2))*(.93+.07*Math.sin(t*12)),'meera');face('am',{c:1,o:t>Q.prac?.55:.1,brow:t>Q.prac?.9:.3,look:-.8,bl:blink(t,2),tilt:-wob(t,2)});
 const w=seg(t,Q.india+.5,Q.india+1.35);show('ac',w>0);C('ac',mix(-120,800,w),742-hop(t,Q.rup,.45,60),.6,w<1?t*14:t*3,w<1)}
const qe=Q.cls-.3;
function ask(t){const a=Q.so-.3;show('qt',t>Q.get-.75);put('qt',980,390,back(seg(t,Q.get-.75,Q.get-.45)));
 const j=jump(t,a+.12);F('qa',480,815+j.y,1.25,-3+wob(t),j.q);const u=out(seg(t,Q.so+.5,Q.so+.8)),g=out(seg(t,Q.get-.75,Q.get-.5));armTo('qa',0,mix(32,mix(26,92,g),u),mix(-130,mix(-222,-200,g),u),30);armTo('qa',1,mix(-30,-92,g),mix(-126,-200,g));
 face('qa',{c:g>.5?1:.2,o:g>.5?.6:.08,brow:.9,look:g>.5?.9:Math.sin(t*2.6),bl:blink(t,1),tilt:g>.5?6:-7});
 [[680,300,.5],[790,480,.42],[950,270,.58],[1090,460,.45],[1230,310,.5]].forEach(([x,y,s],i)=>{const go=inn(seg(t,Q.get-.95+i*.03,Q.get-.65+i*.03)),t0=Q.so+.2+i*.3;show('q'+i,t>t0&&go<1);put('q'+i,mix(x,980,go),mix(y,400,go)+Math.sin(t*4+i)*9,s*back(seg(t,t0,t0+.25))*(1-go),Math.sin(t*3+i*2)*12)})}
const CX=[Q.les-.05,Q.fri-.05,Q.free+.05],CY=[104,350,514];
function classroom(t){wipe('cb',t,[[qe,K.y],[CX[0]-.15,K.w,1100,200],[CX[1]-.1,K.s,1100,440],[CX[2]-.1,K.y,1100,640]]);
 const up=inn(seg(t,CX[0]-.35,CX[0]-.05)),b=seg(t,Q.cls-.1,Q.cls+.12);show('cbd',up<1);put('cbd',960,mix(-320,370,out(b))-up*900,.68,hit(t,Q.cls+.12,.5)*2);
 CX.forEach((k,i)=>{show('c'+i,t>k);const q=seg(t,k,k+.26);put('c'+i,mix(2100,1060,out(q)),CY[i],.78,hit(t,k+.24,.4)*.8)});
 [Q.con,Q.vid,Q.exp].forEach((k,i)=>pops('h'+i,-306+i*306,222,1,t,k));
 const j=jump(t,qe+.1),beats=[...CX.map(x=>x+.2),Q.con,Q.vid,Q.exp],h=hops(t,beats,22),pt=out(seg(t,CX[0],CX[0]+.25)),yy=mix(0,34,seg(t,Q.fri,Q.fri+.2))+mix(0,34,seg(t,Q.free,Q.free+.2)),z=pt*Math.abs(Math.sin(t*1.3));
 F('ca',340,815+j.y-h,1.12,wob(t),j.q);armTo('ca',0,mix(32,112,pt),mix(-130,-232+yy,pt)+Math.sin(t*9)*4*pt,18);armTo('ca',1,mix(-30,-70,z),mix(-126,-170,z));
 face('ca',{c:1,o:.12+.55*Math.max(0,...beats.map(k=>t>k&&t<k+.6?1-(t-k)/.6:0)),brow:.4+hops(t,beats,.8),look:.9,bl:blink(t,0),tilt:t>Q.free?-5:3+wob(t,1.5)});
 const w=seg(t,Q.cls+.3,Q.cls+1);show('cc',w>0);C('cc',mix(-120,560,w),744-hops(t,beats.map(x=>x+.08),46),.58,w<1?t*14:t*3,w<1)}
const VX=i=>800+i*134,VY=i=>686-i*46,l0=Q.stu-.4,l1=Q.more-.2;
function levels(t){wipe('lb',t,[[l0,K.s],[l1,K.w,500,560]]);const g=t>l1+.06;
 pops('l1',800,420,1,t,Q.stu+.75);pops('l2',170,300,1,t,Q.more+.02);if(g)show('l1',false);
 for(let i=0;i<6;i++){const k=l0+.25+i*.09,q=out(seg(t,k,k+.2)),s=i%2?1:-1,fly=inn(seg(t,l1-.05,l1+.35));show('b'+i,t>k&&t<l1+.4);put('b'+i,520+s*9+fly*s*1100,mix(-100,752-i*36,q)-fly*300,.8,s*1.5+hit(t,k+.2,.3)*4+fly*s*200)}
 for(let i=0;i<3;i++){const q=(t*.55+i/3)%1;show('z'+i,!g&&t>Q.stu+.4);put('z'+i,600+q*80,450-q*120,.35+q*.35,-10+q*20)}
 for(let i=0;i<6;i++){const k=l1+.12+i*.08,q=back(seg(t,k,k+.3)),on=t>HOP[i]+.24;show('v'+i,t>k);S('v'+i,`translate(${VX(i)} ${mix(1000,VY(i),q)+hit(t,HOP[i]+.24,.3)*12})`);show('vo'+i,on);show('vg'+i,!on)}
 if(!g){F('la',520,815,1.12,-4+Math.sin(t*2)*2);restA('la');face('la',{c:-.3,o:.05,bl:.88,wor:.5,tilt:9+Math.sin(t*2)*5,hy:6});show('lc',false);return}
 let x=620,y=800,h=0,sq=0;const n=HOP.filter(k=>t>=k).length;HOP.forEach((k,i)=>{const q=seg(t,k,k+.26);if(q>0){const px=i?VX(i-1):620,py=i?VY(i-1):800;x=mix(px,VX(i),q);y=mix(py,VY(i),q);h=Math.sin(q*Math.PI)*50;sq=q<1?-.05:hit(t,k+.26,.25)*.1}});
 const top=t>HOP[5]+.26,cy=jump(t,l1+.12);F('la',x,y-h+(n?0:cy.y)-(top?Math.abs(Math.sin((t-HOP[5])*7))*12:0),.86,n&&!top?6:0,sq);top?cheer('la',t):restA('la',n?1:.3);face('la',{c:1,o:top?.9:n?.45:.2,brow:.9,look:top?0:.9,bl:blink(t,0)});
 // the coin waits on the last block and jumps off when he comes
 const s0=l1+.62,e=seg(t,HOP[5]-.1,HOP[5]+.5);show('lc',t>s0&&e<1);C('lc',VX(5)+e*360,VY(5)-50-Math.sin(e*Math.PI*.8)*110+e*e*90,.6*back(seg(t,s0,s0+.25)),t*(e?14:3),e>0)}
const LEADS=['arnav','meera','farida','gurpreet','thomas'],e0=Q.first-.4,flip=Q.jan+.05,run=Q.plain+.95;
function lesson(t){wipe('eb',t,[[e0,K.y],[Q.how-.1,K.cr,1100,500]]);const q=back(seg(t,e0+.12,e0+.42));put('ecd',800,mix(1080,210,q),1,hit(t,flip+.3,.4)*.6);
 const cx=330,cy=mix(1300,482,q),f=inn(seg(t,flip,flip+.42));S('p1',`translate(${cx} ${cy}) scale(${1+Math.abs(hit(t,flip+.2,.5))*.07})`);show('p0',f<1);S('p0',`translate(${cx-f*260} ${cy-f*1100}) rotate(${-f*80})`);
 pops('e1',620,515,1,t,Q.first+.25);if(t>=Q.how-.05)show('e1',false);pops('e2',610,318,1,t,Q.how);
 [Q.bank,Q.intr,Q.eco].forEach((k,i)=>pops('i'+i,735+i*270,566,1,t,k));pops('e3',1120,744,1,t,Q.plain,-2);
 // the friends look over the card, then after the coin
 const cn=seg(t,run,run+.75),cxn=mix(330,2050,cn);
 LEADS.forEach((k,i)=>{const id='e'+k[0],t0=Q.how+.15+i*.1,r=back(seg(t,t0,t0+.35)),X=600+i*200,l=Math.max(-1,Math.min(1,(cxn-X)/260)),up=out(seg(t,Q.plain,Q.plain+.25));F(id,X,mix(700,405,r)-hops(t,[Q.plain+i*.05],30),1,wob(t+i,.8));show('f-'+id,t>t0);if(k=='arnav')up?cheer(id,t,up):restA(id);else if(ARM[k])raise(id,up*(.9+.1*Math.sin(t*13+i)),k);
  face(id,{c:cn?.2:1,o:cn?.8:t>Q.plain?.6:.12,brow:cn?1.2:.5,eye:cn?1.2:1,look:t<Q.plain?-.3:l,bl:cn?0:blink(t,i)})});
 // the coin makes the page fly off the calendar, then runs away
 const dr=out(seg(t,e0+.45,e0+.75));C('ec',cxn,mix(mix(-500,174,dr),128,seg(cn,0,.12))-hops(t,[flip-.2,Q.how,Q.plain],16),.95,cn?t*16:t*3,cn>0)}
const SC=[['foc',-1,focus,800,450],['que',Q.so-.3,ask,800,600],['cla',qe,classroom,960,360],['lev',l0,levels,430,600],['les',e0,lesson,1200,400]];
function frame(f){const t=f/__FPS__;SC.forEach(([id,a,fn,x,y],i)=>{const on=t>=a&&(i==SC.length-1||t<SC[i+1][1]+.45),c=$('r-'+id);show(id,on);c.setAttribute('cx',x);c.setAttribute('cy',y);c.setAttribute('r',i?1500*out(seg(t,a,a+.42)):2000);if(on)fn(t)}); // a new scene opens in a growing circle
 const c=CAP.find(c=>t>=c[0]&&t<c[1]);$('cp').innerHTML=c?c[2]:''}
'''
for a,b in dict(Q=Q,HOP=HOP,CAP=CAP,FPS=FPS).items():js=js.replace(f'__{a}__',json.dumps(b,ensure_ascii=False))

# ---- the sound
FX=[];snap=lambda t,a:FX.append((max(0,t),a))
for a in(.2,.45,.62):snap(a,pop)
snap(Q['india']-.12,whoosh);snap(Q['india']+.05,thud);snap(Q['prac'],pop);snap(Q['prac'],ding(784,.1,.5));snap(Q['rup'],pop);snap(Q['rup'],ding(1174.7,.12,.6));snap(Q['india']+.5,swish)
snap(Q['so']-.3,whoosh)
for i in range(5):snap(Q['so']+.2+i*.3,pop)
snap(Q['get']-.8,swish);snap(Q['get']-.6,ding(988,.1))
snap(Q['cls']-.3,whoosh);snap(Q['cls']+.1,thud);snap(Q['cls']+.3,swish)
for k,f in zip(('les','fri','free'),(659.3,784,988)):snap(Q[k]-.15,whoosh);snap(Q[k]+.2,ding(f,.11,.5))
for k,f in zip(('con','vid','exp'),(784,880,1174.7)):snap(Q[k],pop);snap(Q[k]+.02,ding(f,.09,.4))
snap(Q['stu']-.4,whoosh)
for i in range(6):snap(Q['stu']+.03+i*.09,pop)
snap(Q['stu']+.75,boing);snap(Q['more']-.2,whoosh)
for i,a in enumerate(HOP):snap(a,swish);snap(a+.25,pop);snap(a+.25,ding((587.3,659.3,784,880,987.8,1174.7)[i],.14,.6))
snap(HOP[5],boing);snap(HOP[5]+.36,ding(1760,.12))
snap(Q['first']-.4,whoosh);snap(Q['jan'],swish);snap(Q['jan']+.25,thud);snap(Q['jan']+.3,ding(1318.5,.13));snap(Q['how'],pop);snap(Q['how'],ding(880,.11))
for k,f in zip(('bank','intr','eco'),(784,880,988)):snap(Q[k],pop);snap(Q[k],ding(f,.08,.4))
snap(Q['plain'],pop);snap(Q['plain'],ding(1174.7,.12))
for i in range(6):snap(Q['plain']+.95+i*.11,ding(1480+i%2*220,.07,.2)) # the coin's quick little steps
def level_voice(n,db=-16.5):
    a=pcm(n,RATE);g=min(3,32768*10**(db/20)/(sum(x*x for x in a)/len(a))**.5);return array.array('h',(max(-30000,min(30000,int(x*g))) for x in a))
TALK=[(AT[n]-.08,END[n]) for n in AT];bed=array.array('h');lv=0;h=RATE//100
for k in range(int(STOP*100)):             # the music: quiet under the voice, up between the lines, out at the end
    t=k/100;want=(.2 if any(a<=t<b for a,b in TALK) else .46)*min(1,max(0,(STOP-t)/.5));new=lv+(want-lv)*.09
    for n in range(k*h,(k+1)*h):bed.append(int(mus[n%len(mus)]*(lv+(new-lv)*(n-k*h)/h)))
    lv=new
# the logo, the name and the tagline, the same as in friends_end.py. The sizes are in the video-guideline skill, section 4. Top left, as YouTube covers the other corners
def logo(tmp,name,back=.9):
    font=os.path.abspath('../../../apps/website/public/fonts/manrope-latin.woff2');assert os.path.exists(font)
    open(f'{tmp}/{name}.html','w').write(f'''<meta charset="utf-8"><style>@font-face{{font-family:Manrope;src:url("file://{font}");font-weight:200 800}}
*{{margin:0;box-sizing:border-box}}body{{font-family:Manrope;background:transparent}}
.k{{position:absolute;left:14px;top:40px;height:52px;padding:0 13px 0 9px;display:flex;align-items:center;gap:7px;background:rgba(11,27,50,{back});border-radius:14px;color:#fff}}
.k svg{{height:38px;width:auto;display:block}}.wm{{display:block;font-weight:800;font-size:23px;line-height:1.1;letter-spacing:-.045em;white-space:nowrap}}
.t{{display:block;font-size:14px;font-weight:600;line-height:1.2;letter-spacing:.03em;color:#fff}}.t b{{color:#D7A94B}}</style>
<div class="k">{REV}<span>{WM}<span class="t">Learn <b>•</b> Experiment <b>•</b> Grow</span></span></div>''')
    subprocess.run(['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','--headless=new','--hide-scrollbars','--default-background-color=00000000','--window-size=640,120','--allow-file-access-from-files','--virtual-time-budget=3000',f'--user-data-dir={tmp}/c{name}',f'--screenshot={tmp}/{name}.png',f'file://{tmp}/{name}.html'],check=True,capture_output=True);return f'{tmp}/{name}.png'
if len(sys.argv)>2:
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
        page(os.path.relpath(tmp+'/film.html',OUT),'What you get',FILM_CSS+css,body,FILM_JS+js);todo=list(enumerate(sys.argv[3:]));os.makedirs(sys.argv[2],exist_ok=True)
        for k in range(0,len(todo),8):
            jobs=[]
            for i,s in todo[k:k+8]:
                f=int(float(s)*FPS);os.makedirs(f'{tmp}/{i}');jobs.append((f,i,s,subprocess.Popen(['node','film.mjs',tmp+'/film.html',f'{tmp}/{i}',str(9600+i),str(f),str(f+1)])))
            for f,i,s,j in jobs:assert not j.wait(),s;os.replace(f'{tmp}/{i}/{f:05}.jpg',f'{sys.argv[2]}/{float(s):05.2f}.jpg')
    print({k:round(v,2) for k,v in Q.items()},'STOP',round(STOP,2))
else:
    with tempfile.TemporaryDirectory() as tmp:
        a=tmp+'/a.mp4';render(a,'What you get',css,body,js,FRAMES,[(0,bed)]+[(int(AT[n]*RATE),level_voice(n)) for n in AT]+[(int(t*RATE),x) for t,x in FX],port=9850)
        r=subprocess.run(['ffmpeg','-hide_banner','-nostdin','-i',a,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr;gain=-15.8-float(R.findall(r'I:\s+(-[\d.]+) LUFS',r)[-1]) # as loud as the ending
        # the ending opens in a growing circle, the same join as friends_end.py. The coin leaves on the right and comes in from the left
        fade,join,endf=.5,FRAMES/FPS,1002;NIGHT=13.35 # from here the ending has its headlines at the very top, so the logo loses its dark box
        q='(1-P)';rr=f'(2000*{q}*{q}*(3-2*{q}))'
        subprocess.run(['ffmpeg','-v','error','-y','-i',a,'-i',ENDING,'-loop','1','-framerate','30','-i',logo(tmp,'box'),'-loop','1','-framerate','30','-i',logo(tmp,'plain',0),'-filter_complex',f"[0:v]tpad=stop_mode=clone:stop_duration={fade},format=yuv444p,settb=1/30[a];[1:v]setpts=PTS-STARTPTS,format=yuv444p,settb=1/30[b];[a][b]xfade=transition=custom:duration={fade}:offset={join}:expr='A+(B-A)*clip({rr}-hypot(X-960,Y-540),0,1)',format=yuv444p[v0];[2:v]format=rgba,fade=in:st=0.3:d=0.4:alpha=1,fade=out:st={join+NIGHT-.3}:d=0.3:alpha=1[w1];[3:v]format=rgba,fade=in:st={join+NIGHT}:d=0.3:alpha=1,fade=out:st={join+endf/FPS-.6}:d=0.4:alpha=1[w2];[v0][w1]overlay=0:0:shortest=1[v1];[v1][w2]overlay=0:0:shortest=1,format=yuv420p[v];[0:a]volume={gain:.1f}dB,alimiter=limit=.78:level=0,apad[x];[1:a]adelay={round(join*1000)}:all=1[y];[x][y]amix=inputs=2:duration=longest:normalize=0,atrim=end={join+endf/FPS}[s]",
           '-map','[v]','-map','[s]','-frames:v',str(FRAMES+endf),'-c:v','libx264','-preset','medium','-crf','17','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-b:a','192k','-ar','48000','-movflags','+faststart',tmp+'/o.mp4'],check=True,stdin=subprocess.DEVNULL)
        shutil.copy(tmp+'/o.mp4',TO)
    print(TO,f'join at {join:.2f} s')
