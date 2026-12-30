# Module 01.1, lesson 1, "11 at night": the hook (m01_1_night.py) and scenes 2 to 8 in one film, without the coin intro and the ending. The script is script-v6.md.
# Run: python3 -B m01_1_story.py OUT.mp4 (also writes OUT.json for the join), or python3 -B m01_1_story.py FOLDER 12 30 for pictures at those seconds.
from m01_1_night import *
S2=STOP;PORT=9700+os.getpid()%200*10
# line, speaker, file, first and last second used, quiet before it, captions with the second of the file they start at
A3,A4,T5,N6='night-03-a','night-04-a','night-05-t','night-06-n'
LINES=[('01','t',T5,.1,2.98,.7,[('Let’s live your month first.',0),('Then we’ll see.',2.1)]),
('02','n','night-09-n',.38,7.36,.75,[('Welcome to Personal Finance Gurukul.',0),('One good salary, one bad night.',2.85),('How will Arnav manage?',5.72)]),
('03','a',A3,.18,3.22,1.75,[('Salary day!',0),('Eighty thousand!',1.65)]),
('04','a',A3,4.5,5.12,1.1,[('Rent.',0)]),('05','a',A3,6.27,7.04,1.2,[('Car loan.',0)]),('06','a',A3,8.37,9.68,1.25,[('Personal loan.',0)]),('07','a',A3,10.67,11.6,1.15,[('Card bill.',0)]),
('08','a',A3,12.68,17.08,1.25,[('And food.',0),('Sixteen thousand…',14.1),('I have fourteen!',15.72)]),
('09','t',T5,4.56,7.51,1.15,[('Two thousand short.',0),('And it’s only bills.',6.2)]),
('10','t',T5,8.72,10.42,1.6,[('Then, at eleven at night…',0)]),
('11','a',A3,17.86,19.6,1.7,[('I have ten thousand in the bank!',0)]),
('12','a',A3,20.56,23.28,1.75,[('Five thousand short.',0),('Tonight.',22.55)]),
('13','n',N6,8.14,8.96,1.9,[('What would you do?',0)]),
('14','a',A4,.08,1.7,2.2,[('The credit card! Fast.',0)]),
('15','t',T5,11.44,15.2,1.0,[('Next month you must find',0),('seven thousand more than you earn.',12.84)]),
('16','a',A4,2.73,4.44,1.0,[('Ask to pay in two parts?',0)]),
('17','t',T5,15.44,18.72,1.05,[('Not every hospital agrees.',0),('But asking is free.',17.34)]),
('18','a','night-08-a',.24,1.5,.85,[('Borrow from a friend?',0)]),
('19','t',T5,19.74,22.56,1.0,[('Kind, if they can wait.',0),('It’s still money you owe.',21.32)]),
('20','a',A4,8.16,11.75,1.4,[('What if it was Meera?',0),('She earns only thirty-five thousand.',9.57)]),
('21','t',T5,23.34,26.8,.9,[('She has seventy thousand saved.',0),('She’d have paid the same night.',25.4)]),
('22','a',A4,12.1,14.16,1.0,[('On less than half the salary!',0)]),
('23','n',N6,10.5,19.5,1.5,[('A salary is only one part of the picture.',0),('Look at what’s left each month,',13.5),('what you’ve saved,',15.25),('what you owe,',16.3),('and if you’re ready for a bad night.',17.34)]),
('24','a',A4,15.05,16.52,1.0,[('So I’m bad with money?',0)]),
('25','t',T5,28.08,31.36,.55,[('No.',0),('It shows where you stand today.',28.39),('It doesn’t judge you.',30.3)]),
('26','n',N6,20.35,25.12,8.2,[('Your turn.',0),('Write down one money worry,',21.26),('and one thing that’s already going well.',23.0)]),
('27','a',A4,17.62,20.24,1.7,[('One good thing…',0),('my phone didn’t break.',18.94)])]
def cut(n,a,b,rate):
    o=pcm(n,rate)[int(a*rate):int(b*rate)];k=int(.012*rate)
    for i in range(min(k,len(o)//2)):o[i]=o[i]*i//k;o[-1-i]=o[-1-i]*i//k
    return o
def louds(a):
    v=[(sum(x*x for x in a[i:i+320])/320)**.5 for i in range(0,len(a)-319,320)];top=sorted(v)[int(len(v)*.95)];return [round(min(1,x/top),2) for x in v]
AT={};FI={};t=S2;V={};CAP2=[['Arnav',x,VO+a,VO+b] for x,a,b in CAP]
for i,who_,n,a,b,gap,c in LINES:
    AT[i]=round(t+gap,3);FI[i]=t=round(t+gap+b-a,3);V[i]=louds(cut(n,a,b,8000))
    for k,(x,o) in enumerate(c):CAP2.append([dict(a='Arnav',t='Thomas',n='')[who_],x,round(AT[i]+max(0,o-a)-.03,2),round(AT[i]+(c[k+1][1]-a-.05 if k+1<len(c) else b-a+.3),2)])
for a,b in zip(CAP2,CAP2[1:]):a[3]=min(a[3],b[2]-.02)
w=lambda i,o=0:AT[i]+o
S3=round((FI['02']+.55)*FPS)/FPS;S4=FI['09']+.7;S5=FI['12']+1.05;S6=FI['19']+.6;S7=FI['22']+.65;S8=FI['25']+.8;STOP=math.ceil((FI['27']+3)*FPS)/FPS
# ---- sums
assert LEFT==[80000,55000,37000,28000,14000,-2000]
HOSP,BANK=15000,10000;NEXT=[2000+(HOSP-BANK),2000+(HOSP-BANK)//2,2000+1000]
assert HOSP-BANK==5000 and NEXT==[7000,4500,3000] and 70000-HOSP==55000 and 35000<80000/2
rs=lambda v:'₹'+(f'{v//1000},{v%1000:03}')
# ---- drawings
big=lambda i,s,f=N:f'<g id="{i}"><text id="{i}t" font-size="{s}" font-weight="800" text-anchor="middle" fill="{f}" style="letter-spacing:-.045em"></text></g>'
PILL=lambda i,w,h,f,s,c,t:g(i,re(-w/2,-h/2,w,h,f,h/2)+tx(0,s*.35,s,t,c,w=700))
disc=re(-36,-10,72,20,G,7)+p('M0 -10h29a7 7 0 017 7v6a7 7 0 01-7 7H0z',F)+ln('M-24 -4v8M-14 -4v8M-4 -4v8',CR,3)
coin1=ci(0,0,26,F)+ci(-2,0,23,G)+tx(-2,10,28,'₹')
def bill(i,n,v):
    c=(K,T,F,D,RED)[i]
    return g(f'b{i}',f'<path id="b{i}l" fill="none" stroke="{N}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>'+re(-105,-290,210,250,P,18)+p('M0 -290h87a18 18 0 0118 18v214a18 18 0 01-18 18H0z',L)+p('M-105 -230v-42a18 18 0 0118 -18h174a18 18 0 0118 18v42z',c)+tx(0,-248,34,n,P,w=700)+ci(-26,-184,17,P,f'stroke="{N}" stroke-width="4"')+ci(26,-184,17,P,f'stroke="{N}" stroke-width="4"')+g(f'b{i}e',ci(-26,-184,8,N)+ci(26,-184,8,N))+ln('M-18 -146Q0 -138 18 -146',N,5)+tx(0,-78,52,rs(v)))
BN=['Rent','Car loan','Loan','Card bill','Food']
ccard=re(-150,-95,300,190,K,22)+p('M0 -95h128a22 22 0 0122 22v146a22 22 0 01-22 22H0z','#066A63')+re(-150,-58,300,32,N)+re(-120,24,60,40,G,8)
WIN=''.join(re(x,y,46,52,CR if (x+y)%3 else '#5b7690',5) for y in(-300,-215) for x in(-150,-80,34,104))
hosp=re(-190,-350,380,350,'#dfeaf0',14)+p('M0 -350h176a14 14 0 0114 14V0H0z','#b9cad6')+re(-210,-366,420,28,K,8)+WIN+re(-62,-440,124,100,P,14)+re(-12,-424,24,68,RED,4)+re(-34,-402,68,24,RED,4)+re(-52,-120,104,120,D,8)+re(-44,-112,42,112,CR,4)+re(2,-112,42,112,CR,4)+re(-190,-128,380,12,K)
JARS=re(-62,-150,124,150,P,22,'opacity=".32"')+f'<rect x="-62" y="-150" width="124" height="150" rx="22" fill="none" stroke="{P}" stroke-width="7"/>'+re(-68,-168,136,24,RED,9)+re(0,-168,68,24,'#b5523a',9)+ln('M-44 -118v64',P,7)
jar=lambda i,b='':g(i,f'<g id="{i}c">{b}</g>'+JARS)
SLOT=[(-148+74*(k%5),-6+76*(k//5)) for k in range(15)]
bcard=re(-220,-250,440,490,P,30)+p('M-220 -176v-44a30 30 0 0130 -30h380a30 30 0 0130 30v44z',RED)+tx(0,-197,40,'Hospital bill',P)+tx(0,-74,100,'₹15,000')+''.join(g(f'e{k}',f'<circle cx="{x}" cy="{y}" r="27" fill="#eef3f6" stroke="{STEEL}" stroke-width="4" stroke-dasharray="9 8"/>') for k,(x,y) in enumerate(SLOT))
glass_=lambda:p('M-40 -100H40L30 0H-30z',P)+p('M-36 -74H36L29 0H-29z',F)+p('M0 -74H36L29 0H0z','#8a6320')
IN=[at(0,-20,.95,re(-90,-330,180,330,P,14)+re(-90,-330,180,60,RED,14)+tx(0,-288,38,'CARD',P)+tx(0,-190,66,'₹₹₹')+''.join(re(-62,-150+k*34,124-30*(k%2),12,L,5) for k in range(4))),
 re(-108,-130,216,130,F)+re(-108,-142,216,20,G)+p('M-44 -150q0 -56 44 -56t44 56z',G)+p('M0 -206q44 0 44 56H0z',F)+ci(0,-212,9,N)+re(-54,-154,108,12,N,5),
 ln('M112 -96Q40 -84 6 -120','#C48A5E',34)+ci(0,-122,24,'#C48A5E')+ln('M112 -96L76 -92',T,42)+at(-4,-136,.95,glass_())+ln('M-20 -250q-10 -14 0 -28t0 -24M16 -250q-10 -14 0 -28t0 -24',P,6)]
DC=[K,G,T];DX=[610,970,1330];DL=['Card?','Two parts?','A friend?']
door=lambda i:g(f'd{i}',re(-128,-432,256,432,N,16)+re(-108,-412,216,412,('#f3d9cf',CR,'#E7FAF1')[i],6)+g(f'd{i}i',IN[i])+g(f'd{i}l',re(-216,-412,216,412,DC[i],6)+re(-190,-384,164,150,P,10,'opacity=".18"')+re(-190,-206,164,176,P,10,'opacity=".18"')+ci(-190,-196,12,CR)))+PILL(f'l{i}',250,76,N,42,P,DL[i])+g(f'r{i}',re(-160,-62,320,124,P,26)+tx(0,-20,30,'Next month',S0,w=700)+tx(0,38,52,rs(NEXT[i])+' short',RED))
from house import brolly
TL=[('Left',M,N,at(0,0,1,''.join(at((k%2)*58-29,34-20*(k//2),.72,disc) for k in range(6)))),('Saved',G,N,at(0,42,.72,box)),('Owed','#CFE3EA',N,at(0,50,1.05,sack(0,0))),('Ready',CR,N,at(0,26,.31,brolly(0,0)))]
TP=[(-196,-106),(196,-106),(-196,106),(196,106)]
tile=lambda i,n,c,f,d:g(f't{i}',re(-190,-100,380,200,c,26)+at((-122,116)[i%2],0,1,d)+tx((8,-24)[i%2],16,46,n,f))
cal=re(-110,-120,220,240,P,24)+p('M-110 -56v-40a24 24 0 0124 -24h172a24 24 0 0124 24v40z',K)+tx(0,-74,38,'Day',P,w=700)+f'<text id="cd" y="78" font-size="130" font-weight="800" text-anchor="middle" fill="{N}"></text>'
table6=re(430,610,600,26,F,10)+re(430,610,300,26,G,10)+re(470,636,26,140,F,6)+re(964,636,26,140,F,6)
paid=re(-125,-95,250,190,P,20)+p('M-125 -47v-28a20 20 0 0120 -20h210a20 20 0 0120 20v28z',RED)+tx(0,-60,28,'Hospital bill',P)+tx(0,22,56,'₹15,000')+g('ps',f'<g transform="rotate(-10)">{re(-78,34,156,56,K,12)}{tx(0,76,42,"PAID",P)}</g>')
pin=p('M0 0C-44 -52 -52 -72 -52 -98a52 52 0 01104 0C52 -72 44 -52 0 0z',G)+p('M0 -150a52 52 0 0152 52C52 -72 44 -52 0 0z',F)+ci(0,-98,22,P)+re(-92,-236,184,66,N,33)+tx(0,-191,40,'Today',P)
story=re(-300,-300,2200,1500,'#E7FAF1',0,'id="o0"')+ci(0,0,0,G,'id="o1"')+g('sr',STAR)+g('gd',p('M-100 742C300 716 700 766 1000 738S1500 726 1700 742V1000H-100z','currentColor'))
story+=g('mn',ci(0,0,58,CR)+ci(22,-14,50,N))+g('hs',hosp)+''.join(door(i) for i in range(3))+PILL('al',480,84,RED,46,P,'Already ₹2,000 short')+who('e',FIG['meera'])+who('b',free)+who('t',FIG['thomas'])
story+=''.join(g(f'n{i}',disc) for i in range(80))+''.join(bill(i,BN[i],BILLS[i][1]) for i in range(5))+g('cc',ccard)+PILL('cl',290,78,N,42,P,'On the card')+g('tb',table6)+jar('jr')+g('bc',bcard)+''.join(g(f'c{i}',coin1) for i in range(15))+PILL('sh',400,92,RED,56,P,'₹5,000 short')
story+=g('bx',box)+g('pb',paid)+PILL('me',280,80,K,50,P,'₹35,000')+''.join(tile(i,*x) for i,x in enumerate(TL))+g('sc',ci(0,0,108,N)+ci(0,0,96,G)+tx(0,-22,30,'Salary',N,w=700)+tx(0,26,46,'₹80,000'))+g('pi',pin)+g('ca',cal)+big('nl',44)+big('nu',128)+big('tt',104)+big('ts',52)
# scene 8 plays in the night room again
night2=PILL('wk',430,96,M,54,N,'One week later')+g('ta',at(0,0,1,jar('j8',''.join(at(x,y,.8,coin1) for x,y in((-24,-26),)))))+g('cz',at(0,0,.8,coin1))+g('m2',re(-290,-130,580,282,P,34)+p('M-290 40l-46 30l46 14z',P)+tx(-250,-76,36,'Ma',K,'start',800)+tx(250,-76,32,'10:15 pm',S0,'end',600)+tx(-250,14,50,'Papa is home!',N,'start',700)+tx(-250,86,50,f'They took <tspan fill="{K}" font-weight="800">two parts</tspan>.',N,'start',700))
night2+=g('nb',re(-250,-200,500,430,F,26)+re(-236,-200,486,416,P,20)+''.join(ci(-236,-150+k*62,9,N) for k in range(6))+tx(-190,-120,46,'One worry',RED,'start')+ln('M-190 -50H190',STEEL,5)+tx(-190,60,46,'One good thing',K,'start')+ln('M-190 130H190',STEEL,5)+f'<path id="w1" fill="none" stroke="{N}" stroke-width="6" stroke-linecap="round" d="M-186 -62q14 -26 26 0t26 0t26 0t26 0t26 0t26 0t26 0" pathLength="1" stroke-dasharray="1"/><path id="w2" fill="none" stroke="{N}" stroke-width="6" stroke-linecap="round" d="M-186 118q14 -26 26 0t26 0t26 0t26 0t26 0t26 0t26 0t26 0t26 0" pathLength="1" stroke-dasharray="1"/>')+g('pc',p('M0 0l10 -30l96 -96l22 22l-96 96z',G)+p('M0 0l10 -30l20 20z',CR)+p('M106 -126l14 -14a10 10 0 0114 0l8 8a10 10 0 010 14l-14 14z',RED))
css+='.cp{max-width:900px}'
CVID='id="cv"'
i=body.index('<g id="all">');j=body.index('</g>'+note);assert body.count('<g id="all">')==1
body=body[:i]+g('st',story)+body[i:j]+night2+f'</g>{g("cu","".join(ln(f"M{k*34} -200V1100",D,12) for k in range(6)))}{who("p",FIG["thomas"])}{ci(0,0,0,N,CVID)}'+body[j+4:]
ids=R.findall(r'\bid="?([\w-]+)',body);assert len(ids)==len(set(ids)),{x for x in ids if ids.count(x)>1}
ST=[x for x in R.findall(r'\bid="?([\w-]+)',story) if R.fullmatch(r'gd|sr|mn|hs|[dlrt]\d|f-[ebt]|n\d+|b\d|c\d+|cc|cl|al|tb|jr|bc|sh|bx|pb|ps|me|sc|pi|ca|nl|nu|tt|ts',x)]
N2=['wk','ta','cz','m2','nb','pc'];OVER=['cu','f-p']
js=js.replace('function frame(f){','function hook(f){').replace('const G=(i,...a)','const ST=__ST__,N2=__N2__,OV=__OV__,AT=__AT__,FI=__FI__,V2=__V2__,CP=__CP__,S2=__S2__,S3=__S3__,S4=__S4__,S5=__S5__,S6=__S6__,S7=__S7__,S8=__S8__,END=__END__,LF=__LF__,DX=__DX__,SL=__SL__,TP=__TP__,G=(i,...a)',1)+r'''
const w=(n,o=0)=>AT[n]+o,rup=v=>(v<0?'−':'')+'₹'+Math.abs(v).toLocaleString('en-IN'),say=(who,t)=>{let m=0;for(const n in V2)if(who.includes(n)&&t>=AT[n]&&t<FI[n]){const q=(t-AT[n])/.04,i=Math.floor(q),v=V2[n];if(i<v.length-1)m=mix(v[i],v[i+1],q-i)}return m};
const ARN=['03','04','05','06','07','08','11','12','14','16','18','20','22','24','27'],THO=['01','09','10','15','17','19','21','25'];
const txt=(id,s,f)=>{const e=$(id+'t');if(e.textContent!=s)e.textContent=s;if(f)e.setAttribute('fill',f)},hop=(t,a,d,h)=>h*Math.sin(seg(t,a,a+d)*Math.PI),ground=c=>{show('gd',true);$('gd').setAttribute('color',c)};
const hands=(lx,ly,rx,ry,b=20)=>{armTo('b',1,lx,ly,b);armTo('b',0,rx,ry,b)},rest=(t)=>hands(-36,-120+Math.sin(t*2)*2,36,-120+Math.sin(t*2+1)*2,14);
const walkX=(t,a,b,x0,x1)=>{const q=io(seg(t,a,b)),m=q>0&&q<1;return{x:mix(x0,x1,q),y:m?-Math.abs(Math.sin(t*13))*14:0,r:m?Math.sin(t*13)*3:0}};
const thomas=(t,p,s=1.7,o={})=>{const v=say(THO,t);G('f-t',p.x,770+p.y,s,p.r+Math.sin(t*1.8)*.8);face('t',{o:v*.9,c:.25,brow:.3+.5*v,look:-.7,tilt:v*4-1,bl:blink(t,2),...o})};
// 2. Thomas pulls the night away, the month goes back to day 1
function s2(t){const q=io(seg(t,S2+.05,S2+1.35)),px=mix(-140,1380,q),m=q<1;ground(K.m);
 show('all',q<1);if(q<1)S('all',`translate(${mix(0,1720,q)} 0)`);show('cu',m);if(m)S('cu',`translate(${mix(-190,1610,q)} 0)`);
 const v=say(THO,t);G('f-p',px,770-(m?Math.abs(Math.sin(t*12))*18:0),1.75,m?7+Math.sin(t*12)*3:Math.sin(t*1.8)*.8);face('p',{o:v*.9,c:.5,brow:.3+.5*v,look:m?.6:-.8,tilt:v*4-(m?4:1),bl:blink(t,2)});
 const j=S2+.75,y=t<j?700:mix(700,0,out(seg(t,j,j+.32)))-hop(t,j+.12,.32,50),q2=t>w('02',5.45);if(t>j){G('f-b',330,770+y,1.75,0,hit(t,j+.44,.35)*.07);
  const sh=seg(t,w('02',5.4),w('02',5.7));hands(mix(-36,-78,sh),mix(-120,-168,sh),mix(36,78,sh),mix(-120,-168,sh));face('b',{o:t<j+.6?.5:0,c:t<w('02',2.4)?-.15:-.5,wor:q2?.8:.4,brow:q2?1:.5,eye:1.12,look:q2?0:.8,tilt:q2?-5:3,bl:blink(t,0)})}
 const c0=w('01',.55),n=Math.max(1,Math.round(30-29*seg(t,c0+.35,c0+1.6)));pop('ca',850,330,1.25,t,c0,w('02',2.2));$('cd').textContent=n;if(n>1&&t>c0+.35&&t<c0+1.6)S('ca',$('ca').getAttribute('transform')+` rotate(${Math.sin(t*46)*4})`);
 txt('ts',t<w('02',3.9)?'One good salary.':'One good salary. One bad night.',K.k);pop('ts',845,330,1,t,w('02',2.5));txt('tt','How will he manage?',K.n);pop('tt',640,165,.92,t,w('02',5.34))}
// 3. eighty coins, one for each thousand
const PX=c=>560+(c%5-2)*78,ROW=c=>Math.floor(c/5),PY=c=>760-ROW(c)*22,HB=[w('04'),w('05'),w('06'),w('07'),w('08')],TAKE=[25,18,9,14,14],GO=[...HB.slice(0,4).map(h=>h+.2),w('08',3.95)];
function s3(t){ground(K.y);const v=say(ARN,t);let left=80,flown=0;const taken=[];TAKE.forEach((k,i)=>{for(let j=0;j<k;j++)taken.push([i,GO[i]+j/k*.5])});
 const rowsNow=t=>{let n=80;taken.forEach(([i,h])=>{if(t>h)n--});return n/5};const rw=rowsNow(t),fall=S3+.35;
 const n=HB.filter(h=>t>=h).length,sad=seg(t,HB[2]-.2,HB[3]),joy=(1-seg(t,HB[2]-.4,HB[2]))*(t>S3+1.2);
 const beg=t>w('08',1.35),hy=-Math.max(112,(rw*22+26)/1.75),wave=[0,1].some(i=>t>HB[i]-.1&&t<HB[i]+.8);
 G('f-b',560,770-Math.abs(Math.sin(t*8))*14*joy*(t<HB[0]-.4)+18*sad,1.75,Math.sin(t*5)*1.6*joy);
 hands(beg?-60:-118,beg?-150:hy,wave?112:beg?66:118,wave?-226+Math.sin(t*24)*16:beg?-150:hy,18);
 face('b',{o:v*.95,c:n<3?1:beg?-.8:mix(.3,-.5,sad),brow:.6+.3*v,wor:beg?1:sad*.7,eye:beg?1.25:1.05,look:t<HB[0]-.7?0:beg&&t<w('08',3)?.8:.6,tilt:v*4-(t<HB[0]-.7?6:0)*Math.sin(t*4)*joy,bl:blink(t,0)});
 for(let c=0;c<80;c++){const k=79-c,[i,h]=taken[c],x=PX(k),y=PY(k);const f0=fall+ROW(k)*.045+rnd(k)*.05,d=seg(t,f0,f0+.28);if(d<=0||t>h+.36)continue;const e=seg(t,h,h+.36),wb=Math.sin(ROW(k)*.6+t*3)*ROW(k)*.35;
  if(e>0)G('n'+k,mix(x,1110,io(e)),mix(y,600,io(e))-170*Math.sin(e*Math.PI),1,e*220);else G('n'+k,x+wb,mix(y-760,y,inn(d)),1,0,hit(t,f0+.28,.25)*.1)}
 HB.forEach((h,i)=>{const a=h-.75,b=GO[i]+.85,last=i==4;if(t<a||(!last&&t>b+.75)||last&&t>w('09',2.7)+1)return;const inn_=walkX(t,a,h,1760,1120),ou=last?walkX(t,w('09',2.0),w('09',2.75),1120,1800):walkX(t,b,b+.7,1120,1800),x=t<h?inn_.x:ou.x,mv=t<h||ou.y!=0,l=mv?Math.sin(t*15)*22:0;
  G('b'+i,x,766-(mv?Math.abs(Math.sin(t*15))*10:0),1.15,mv?Math.sin(t*15)*3:hit(t,h,.3)*4,t>GO[i]&&t<GO[i]+.8?Math.sin(t*40)*.02:0);$('b'+i+'l').setAttribute('d',`M-34 -46L${-34+l} 0h16M34 -46L${34-l} 0h16`);S('b'+i+'e',`translate(${t<h?-6:mv?6:-6} ${last&&t>w('08',1.3)?0:2})`)});
 let val=80000;for(let i=0;i<4;i++)if(t>GO[i])val=mix(LF[i],LF[i+1],out(seg(t,GO[i],GO[i]+.6)));const g5=GO[4]+.55;if(t>g5)val=-2000;const neg=val<0;
 const nk=GO.findLast?.(h=>t>h)??0,b=t>nk&&nk?Math.abs(hit(t,nk+.1,.4)):0;txt('nu',rup(Math.round(val/1000)*1000),neg?'#D9684A':'#0B1B32');const nx=neg?1000:1060;pop('nu',nx,290,1,t,S3+1.25);if(t>S3+1.6)put('nu',nx,290,1+.08*b,b*2);txt('nl',neg?'Short':'Salary left','#4A5F73');pop('nl',nx,165,1,t,S3+1.35);
 if(t>w('09',-.8))thomas(t,walkX(t,w('09',-.8),w('09',-.05),1760,1420),1.7);
 const cs=w('09',1.35);if(t>cs){const e=out(seg(t,cs,cs+.4));G('cc',mix(-300,860,e),660,1,mix(-30,-4,e)+hit(t,cs+.4,.3)*3);pop('cl',860,515,1,t,cs+.45)}}
// 4. the bill has 15 places for coins; the jar holds 10
function s4(t){show('sr',true);G('mn',170,170,1);ground('#122945');G('hs',1330,756,1.12);const v=say(ARN,t),c0=FI['10']+.45,po=w('11',1.1),em=po+1.0,sh=w('12'),bz=t>c0-.75&&t<c0-.1;
 G('f-b',330,770,1.75,Math.sin(t*1.7)*.8+(t>c0&&t<c0+.4?hit(t,c0,.4)*3:0));
 const hold=t>w('11',-.35),tip=io(seg(t,po-.35,po))*(1-io(seg(t,em+.5,em+.9))),jx=478,jy=600-70*tip;if(hold)pop('jr',jx,jy,1.15,t,w('11',-.35),1e9,102*tip);
 const ha=102*tip*Math.PI/180,gx=-66*1.15,gy=-70*1.15,hx=(jx+gx*Math.cos(ha)-gy*Math.sin(ha)-330)/1.75,hy=(jy+gx*Math.sin(ha)+gy*Math.cos(ha)-770)/1.75;hands(-36,-120,hold?hx:44,hold?hy:-120,20);
 face('b',{o:v*.95,c:t<c0?-.1:t<sh-.6?(t>w('11')?.05:-.6):-1,wor:t<c0?.2:t<sh-.6?.5:1,brow:.7,eye:t>c0&&t<c0+.9?1.35:1.1,look:.8,tilt:v*3-(t>sh?4:0),hy:t>sh?6*seg(t,sh,sh+.5):0,bl:blink(t,0)});
 txt('tt','11:04 pm','#FFFFFF');pop('tt',830,360,1.1,t,w('10',.7),c0-.12);if(bz)S('tt',$('tt').getAttribute('transform')+` rotate(${Math.sin(t*120)*1.6})`);
 pop('al',830,470,1,t,w('10',1.05),c0-.12);pop('bc',880,390,1,t,c0);const on=t>c0+.2;for(let k=0;k<15;k++){const p=k>=10&&t>sh?1+.12*Math.sin((t-sh)*7):1;$('e'+k).firstChild.setAttribute('stroke',k>=10&&t>sh?'#D9684A':'#8fa3b3');$('e'+k).firstChild.setAttribute('r',27*p)}
 if(hold)for(let k=0;k<10;k++){const h=po+k*.1,e=seg(t,h,h+.4),a=102*tip*Math.PI/180,lx=(-30+30*(k%3))*1.15,ly=(-28-Math.floor(k/3)*30)*1.15,x0=jx+lx*Math.cos(a)-ly*Math.sin(a),y0=jy+lx*Math.sin(a)+ly*Math.cos(a),x1=880+SL[k][0],y1=390+SL[k][1],s=back(seg(t,w('11',-.35),w('11',-.1)));if(s>0)G('c'+k,mix(x0,x1,io(e)),mix(y0,y1,io(e))-90*Math.sin(e*Math.PI),s,e*360)}
 pop('sh',880,700,1,t,sh)}
// 5. three doors
const OP=[w('14',.35),w('16',.5),w('18',.45)],CLO=[FI['15']+.05,1e9,1e9];
function s5(t){ground(K.t);const v=say(ARN,t),q=w('13'),st=[0,1,2].map(i=>OP[i]-.65),mv=walkX(t,st[0],OP[0]-.05,385,DX[0]-190),m1=walkX(t,st[1],OP[1]-.05,DX[0]-190,DX[1]-186),m2=walkX(t,st[2],OP[2]-.05,DX[1]-186,DX[2]-186),p=t<st[1]?mv:t<st[2]?m1:m2,cur=t<OP[1]-.6?0:t<OP[2]-.6?1:2;
 txt('tt','What would you do?',K.n);pop('tt',600,190,.86,t,q-.05,w('14',-.1));
 for(let i=0;i<3;i++){const a=S5+.25+i*.16,s=back(seg(t,a,a+.3));if(s<=0)continue;G('d'+i,DX[i],752,s,0,hit(t,OP[i],.3)*.03);const o=io(seg(t,OP[i],OP[i]+.38))*(1-inn(seg(t,CLO[i],CLO[i]+.16))),k=mix(1,-.3,o);S('d'+i+'l',`translate(108 0) skewY(${-8*Math.sin(o*Math.PI/1.0)*1}) scale(${Math.abs(k)<.02?.02:k} 1)`);
  show('d'+i+'i',o>.03);S('d'+i+'i',i==0?`translate(0 0) scale(${mix(.7,1.02,back(seg(t,OP[0]+.2,OP[0]+.6)))})`:i==1?`rotate(${hit(t,OP[1]+.35,.5)*3} 0 -150)`:`translate(${mix(120,0,out(seg(t,OP[2]+.1,OP[2]+.5)))} 0)`);
  const r=[w('15',1.35),w('17',-.45),w('19',-.4)][i];pop('l'+i,DX[i],268,1,t,a+.25,r-.15);pop('r'+i,DX[i]+(i==0?-10:0),180,.98,t,r)}
 const lean=cur==0&&t>CLO[0]-.1&&t<CLO[0]+.5;G('f-b',p.x+(lean?26*Math.sin(seg(t,CLO[0]-.1,CLO[0]+.5)*Math.PI):0),770+p.y,1.6,p.r+(lean?6:0));
 const reach=OP.some(h=>t>h-.15&&t<h+.35),ask=t>w('16')&&t<FI['16']+.3;hands(ask?-60:-36,ask?-160:-120,reach?86:ask?60:36,reach?-170:ask?-160:-120);
 const shock=t>OP[0]+.35&&t<CLO[0]+.4;face('b',{o:Math.max(v*.95,shock&&t<OP[0]+.9?.6:0),c:shock?-.8:t>OP[2]?.4:cur==1?.1:t>w('14',-.2)&&t<OP[0]+.3?.8:-.1,wor:shock?1:.4,brow:.6+.3*v,eye:shock?1.3:1.08,look:t<w('14',-.2)?Math.sin((t-q)*2.4):.8,tilt:v*4,bl:blink(t,0)});
 thomas(t,{x:140,y:0,r:0},1.6,{look:.8,c:cur==0&&shock?-.1:.5})}
// 6. Meera and the steel box
function s6(t){ground(K.t);show('tb',true);const v=say(ARN,t),mi=S6+.35,cl_=mi+1.25,pay=w('21',2.0),wk=walkX(t,mi,mi+1.1,1760,1185),sh=t>w('22',-.2);
 G('f-b',290,770-hop(t,w('22',-.1),.35,34),1.7,0);hands(sh?-84:-36,sh?-230:-120,sh?84:36,sh?-230:-120);face('b',{o:v*.95,c:sh?-.3:.4,brow:sh?1:.6,wor:0,eye:sh?1.38:1.08,look:.85,tilt:v*4,bl:sh?0:blink(t,0)});
 G('f-e',wk.x,770+wk.y,1.62,wk.r+Math.sin(t*2)*.8);raise('e',.9*seg(t,cl_-.35,cl_-.1)*(1-seg(t,cl_+.3,cl_+.6)),'meera');face('e',{o:0,c:.9,brow:.4+.5*(t>w('20',1.4)&&t<w('20',2.4)),look:t<w('21')?-.8:-.6,tilt:Math.sin(t*2)*2,bl:blink(t,1)});
 thomas(t,walkX(t,w('21',-.75),w('21',-.1),1780,1430),1.62);
 G('jr',545,612-hop(t,cl_,.35,46),1,hit(t,cl_+.3,.4)*8);
 const e=inn(seg(t,cl_-.35,cl_));if(t>mi+.1)G('bx',mix(wk.x-110,860,e),t<cl_-.35?560+wk.y:mix(560,612,e)-70*Math.sin(e*Math.PI),1.5,wk.r,hit(t,cl_,.35)*.14+Math.abs(hit(t,pay+.1,.5))*.03);
 pop('me',1185,190,1,t,w('20',1.55),w('21',-.3));
 const val=mix(70000,55000,out(seg(t,pay+.15,pay+1.1)));txt('nu',rup(Math.round(val/1000)*1000),K.n);pop('nu',905,372,.7,t,w('21',.35));txt('nl',t<pay+.2?'Saved':'Still left',t<pay+.2?'#4A5F73':K.k);pop('nl',905,276,1,t,w('21',.4));
 pop('pb',572,300,1,t,w('21',1.55));show('ps',t>pay+1.05);if(t>pay+1.05)S('ps',`scale(${mix(1.8,1,inn(seg(t,pay+1.05,pay+1.17)))})`);
 for(let k=0;k<15;k++){const h=pay+k*.06,q=seg(t,h,h+.36);if(q>0&&q<1)G('c'+k,mix(860,585,io(q)),mix(500,310,io(q))-120*Math.sin(q*Math.PI),.8,q*300)}}
// 7. the whole picture
function s7(t){ground('#066A63');const cx=800,cy=370,h=[w('23',3.1),w('23',4.85),w('23',5.9),w('23',7.0)],v=say(ARN,t),small=io(seg(t,h[0]-.5,h[0]-.1)),qn=t>w('24',-.15),ok=t>w('25',.3),ap=w('25',1.35);
 h.forEach((a,i)=>{if(t<a-.3)return;const e=inn(seg(t,a-.3,a)),d=1-e,[x,y]=TP[i];G('t'+i,cx+x*(1+d*2.6),cy+y*(1+d*3),1+.04*hit(t,a,.3),d*(i%2?25:-25),hit(t,a,.3)*.05)});
 const sb=t<S7+.35?0:back(seg(t,S7+.35,S7+.65));if(sb)G('sc',cx,mix(360,cy,small),sb*mix(2,.86,small)*(1+.03*h.reduce((s,a)=>s+hit(t,a,.3),0)),0);
 if(t>ap-.3){const e=inn(seg(t,ap-.3,ap));G('pi',cx,mix(-200,cy-78,e),.92,0,hit(t,ap,.35)*.16)}
 G('f-b',230,770+(qn&&!ok?10:0),1.7,0);const pr=t>S7+.3&&!qn;hands(-36,-120,pr&&t<h[0]?70:36,pr&&t<h[0]?-190:-120);face('b',{o:v*.9,c:qn?ok?mix(-.6,.75,seg(t,ap,ap+.5)):-.8:t<h[0]?.7:.1,wor:qn&&!ok?1:.2,brow:qn?.8:.5,eye:1.1,look:qn?.9:.7,tilt:qn&&!ok?6:v*3,hy:qn&&!ok?5:0,bl:blink(t,0)});
 thomas(t,walkX(t,w('24',-.6),w('24',.1),1780,1410),1.7,{c:.7})}
// 8. the same room, a calmer night
function s8(t){const a=S8+.4,m0=a+1.9,rd=m0+2.3,j0=rd+.1,cd=j0+.95,nb=w('26',-.45),n1=w('27',-.45),b0=FI['27']+.25,sl=b0+.62,th=sl+.5,v=say(['27'],t),br=Math.sin(t*2.4),slp=t>nb-.2&&t<w('27',-.2);
 ['z0','z1','z2','ms','am','cp0'].forEach(i=>$(i)&&show(i,false));const sk=hit(t,th,.4)*10;S('all',`translate(0 ${sk})`);$('dk').style.opacity=.2;show('cv',true);
 const pn=t<rd,gone=out(seg(t,rd,rd+.45)),lit=t<rd+.3||t>b0;let x=mix(806,1230,gone),y=mix(262,480,gone)+Math.sin(t*2)*2*(1-gone),r=mix(12,-14,gone),s=mix(.86,.8,gone);
 if(t>b0){const z=seg(t,b0,b0+.5);if(t<b0+.55){x+=Math.sin(t*130)*6;r+=Math.sin(t*110)*3}x-=70*z;const e=inn(seg(t,sl,th));x-=150*e;y+=720*e;r-=70*e}
 show('pn',!(t>nb&&t<n1));if(t<nb||t>n1)G('pn',x,y,s,r);show('pl',lit);show('pd',!lit);
 const relief=seg(t,m0+1.2,m0+1.7),give=seg(t,cd-.6,cd-.3)*(1-seg(t,cd+.25,cd+.7)),op=t>w('27',-.25),wake=t>th;
 put('f-a',640,836+br*3-10*relief*(1-seg(t,m0+1.7,m0+2.4))-hit(t,th,.4)*14,2.1,0);armTo('a',1,-34,-120,20);const h=(1-gone);armTo('a',0,mix(mix(34,80,h),118,give),mix(mix(-120,-232,h),-196,give),24);
 const doze=seg(t,w('27',1.6),w('27',2.5))*(t<b0+.1);face('a',wake?{o:.35,c:-.5,wor:.6,brow:1,eye:1.38,look:.7,bl:0}:{o:Math.max(v*.85,relief>0&&relief<1?.35:0),c:t<m0+1.2?-.3:.6,wor:t<m0+1.2?.7:0,brow:.4,look:t<nb?.8:.3,eye:1.02,bl:Math.max(op?.4:slp?.15:0,doze,blink(t,0)),tilt:mix(4,-4,doze)+v*3});
 pop('wk',1285,690,1,t,a+.15,m0-.25);$('pl').querySelector('text').textContent='10:15';pop('m2',1215,335,1,t,m0,rd-.05);
 if(t>j0&&t<nb+.1){pop('ta',1395,520,1.1,t,j0,nb-.15);show('j8c',t>cd+.3);const e=seg(t,cd-.3,cd+.3);if(t>cd-.35&&t<cd+.3)G('cz',mix(890,1370,e),mix(420,492,e)-210*Math.sin(e*Math.PI),1.1,e*360)}
 pop('nb',1250,400,1,t,nb,n1-.2);const p1=seg(t,w('26',1.0),w('26',2.5)),p2=seg(t,w('26',2.9),w('26',4.6));$('w1').setAttribute('stroke-dashoffset',1-p1);$('w2').setAttribute('stroke-dashoffset',1-p2);const two=p2>0;
 pop('pc',1250-186+(two?234*p2:182*p1),400+(two?118:-62)+Math.sin(t*30)*5*(p1>0&&p1<1||p2>0&&p2<1),1,t,w('26',.3),n1-.3);
 const cv=$('cv');cv.setAttribute('cx',800);cv.setAttribute('cy',450);cv.setAttribute('r',1200);cv.style.opacity=1-seg(t,a,a+.5)}
const SC=[[S2,s2],[S3,s3],[S4,s4],[S5,s5],[S6,s6],[S7,s7],[S8+.4,s8]],BGS=[[0,'#E7FAF1'],[S3,K.cr,800,450],[S4,K.n,800,450],[S5,K.s,800,450],[S6,'#E7FAF1',800,450],[S7,K.k,800,450]];
function frame(f){const t=f/FPS;OV.forEach(i=>show(i,false));N2.forEach(i=>show(i,false));show('cv',false);if(t<S2){show('st',false);show('all',true);hook(f);return}
 const late=t>=S8+.4;show('st',!late);show('all',late);ST.forEach(i=>show(i,false));wipe('o',t,BGS);let n=SC.length-1;while(SC[n][0]>t)n--;S('st',`translate(0 ${hit(t,CLO[0]+.16,.4)*8})`);SC[n][1](t);
 if(t>=S8&&!late){const c=$('cv');show('cv',true);c.style.opacity=1;c.setAttribute('cx',800);c.setAttribute('cy',450);c.setAttribute('r',1000*out(seg(t,S8,S8+.38)))}
 const c=CP.find(c=>t>=c[2]&&t<c[3]),h=c?(c[0]?`<b>${c[0]}:</b> `:'')+c[1]:'';if($('cp').innerHTML!=h)$('cp').innerHTML=h}
'''
for a,b in dict(ST=ST,N2=N2,OV=OVER,AT=AT,FI=FI,V2=V,CP=CAP2,S2=S2,S3=S3,S4=S4,S5=S5,S6=S6,S7=S7,S8=S8,END=STOP,LF=LEFT,DX=DX,SL=SLOT,TP=TP).items():js=js.replace(f'__{a}__',json.dumps(b,ensure_ascii=False))
assert not R.search(r'__[A-Z0-9]+__',js)
# ---- sound
tk=synth(.05,lambda t:.14*math.exp(-90*t)*math.sin(6.2832*1900*t));clunk=soft(thud,.8);drum=synth(1.1,lambda t:.4*math.exp(-3*t)*math.sin(6.2832*62*t));slide=noise(.4,.4,.05,.1)
creak=synth(.35,lambda t:.09*min(1,t/.05,(.35-t)/.08)*math.sin(6.2832*(240*t+90*t*t))*(.5+.5*math.sin(6.2832*28*t)))
f=lambda t,*a:[FX.append((t,x)) for x in a]
step=lambda a,b:[f(a+k*.24,soft(thud,.22)) for k in range(int((b-a)/.24))]
f(S2+.05,whoosh);step(S2+.1,S2+1.35);f(S2+.75,boing);c0=w('01',.55);f(c0,pop);[f(c0+.35+i*.09,tk) for i in range(14)];f(c0+1.62,ding(784,.1));f(w('02',2.5),pop);f(w('02',3.9),soft(thud,.4));f(w('02',5.34),pop,ding(987.8,.1))
f(S3+.42,swish);[f(S3+.5+i*.055,ding(1174.7+i*50,.05,.2)) for i in range(16)];f(S3+1.25,pop)
HB=[w(x) for x in('04','05','06','07','08')];GO=[h+.2 for h in HB[:4]]+[w('08',3.95)]
for i,h in enumerate(HB):step(h-.75,h);[f(GO[i]+k*.07,ding(1318.5-i*110-k*30,.05,.18)) for k in range(8)]
f(w('08',1.3),boing);f(GO[4]+.55,soft(thud,.8),ding(329.6,.12));step(w('09',-.8),w('09'));f(w('09',1.35),slide);f(w('09',1.75),clunk);f(w('09',1.8),pop);step(w('09',2.0),w('09',2.75))
f(S4,soft(whoosh,.7));c4=FI['10']+.45;f(w('10',.7),pop);f(c4-.72,buzz);f(c4,pop);f(c4+.05,drum);f(w('11',-.35),pop);[f(w('11',1.15)+k*.1+.36,ding(880+k*45,.07,.25)) for k in range(10)];f(w('11',2.25),soft(boing,.5));f(w('12'),drum,soft(thud,.6))
f(S5,swish);[f(S5+.28+i*.16,pop) for i in range(3)];f(w('13'),pop);[f(FI['13']+.25+i*.45,tk) for i in range(4)]
OP=[w('14',.35),w('16',.5),w('18',.45)];[f(o,creak) for o in OP];[step(o-.65,o-.05) for o in OP];f(OP[0]+.4,soft(thud,.7));f(w('15',1.35),pop,ding(392,.1));f(FI['15']+.2,thud);f(OP[1]+.35,ding(2093,.14));f(w('17',-.45),pop);f(OP[2]+.4,ding(1046.5,.08));f(w('19',-.4),pop)
mi=S6+.35;pay=w('21',2.0);f(S6,swish);step(mi,mi+1.1);f(mi+1.25,clunk);f(mi+1.35,boing);f(w('20',1.55),pop);f(w('21',.35),pop,ding(1046.5,.1));f(w('21',1.55),swish);[f(pay+k*.06+.3,ding(987.8+k*30,.05,.18)) for k in range(15)];f(pay+1.17,soft(thud,.8),ding(1568,.12));f(w('22',-.1),boing)
f(S7,swish);f(S7+.35,pop)
for i,o in enumerate((3.1,4.85,5.9,7.0)):f(w('23',o)-.25,soft(swish,.6));f(w('23',o),clunk,ding((659.3,784,987.8,1318.5)[i],.1,.4))
step(w('24',-.6),w('24',.1));f(w('25',1.35),clunk,ding(1318.5,.12))
m0=S8+2.3;f(S8+.55,pop);f(S8,soft(whoosh,.6));f(m0,tone(1318.5));f(m0+.12,tone(1760));cd=m0+3.35;f(m0+2.4,pop);f(cd+.3,ding(1568,.14),soft(thud,.25));f(w('26',-.45),pop)
for a,b in((1.0,2.5),(2.9,4.6)):[f(w('26',a)+k*.17,noise(.12,.16,.02,.05)) for k in range(int((b-a)/.17))]
b0=FI['27']+.25;f(b0,buzz);f(b0+.62,swish);f(b0+1.12,thud,noise(.3,.5,.12,.02))
# music: none in the night scenes and after "bad with money?"; soft under the voices
TALK=[(AT[i]-.08,FI[i]) for i,*_ in LINES];QUIET=[(0,S2+.4),(w('08',1.2),w('09',1.3)),(S4,S5+.2),(w('24',-.2),w('25',.9)),(S8,m0+2.2),(FI['27'],STOP+1)]
bed=array.array('h',bytes(2*int(STOP*RATE)));level=0;base=0
for k in range(int(STOP*100)):
    t=k/100;q=[b for a,b in QUIET if a<=t<b];h=RATE//100
    want=0 if q else .16 if any(a<=t<b for a,b in TALK) else .32
    if q and level<.004:level=0;base=min(q);continue
    new=level+(want-level)*.09
    for n in range(k*h,min((k+1)*h,len(bed))):bed[n]=int(mus[(n-int(base*RATE))%len(mus)]*(level+(new-level)*(n-k*h)/h))
    level=new
VO_=[(int(VO*RATE),snd('night-07-a',RATE))]+[(int(AT[i]*RATE),cut(n,a,b,RATE)) for i,_,n,a,b,_,_ in LINES]
SOUND=[(0,bed)]+VO_+[(max(0,int(t*RATE)),a) for t,a in FX]
if __name__=='__main__':
    print('scenes',*(f'{x:.2f}' for x in(S2,S3,S4,S5,S6,S7,S8,STOP)))
    to=os.path.abspath(sys.argv[1])
    if to.endswith('.mp4'):render(to,'11 at night',css,body,js,int(round(STOP*FPS)),SOUND);open(to[:-4]+'.json','w').write(json.dumps(dict(S3=S3,STOP=STOP,CAP=CAP2,scenes=[S2,S3,S4,S5,S6,S7,S8]),ensure_ascii=False))
    else:
        with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
            os.makedirs(to,exist_ok=True);mark=logo(tmp);page(os.path.relpath(tmp+'/film.html',OUT),'x',FILM_CSS+css,body,FILM_JS+js);todo=sorted(map(float,sys.argv[2:]));jobs=[]
            js_=open('film.mjs').read()
            open(tmp+'/s.mjs','w').write(js_[:js_.index("await run(`for(let f=0")]+"await run('frame(0)');for(const f of from.split(',').map(Number)){await run(`frame(${f})`);fs.writeFileSync(`${out}/${String(f).padStart(5,'0')}.jpg`,Buffer.from((await send('Page.captureScreenshot',{format:'jpeg',quality:90})).data,'base64'))}\nprocess.exit();")
            for k in range(6):
                part=todo[k::6]
                if part:jobs.append(subprocess.Popen(['node',tmp+'/s.mjs',tmp+'/film.html',tmp,str(PORT+k),','.join(str(int(round(x*FPS))) for x in part),'0']))
            assert not any([j.wait() for j in jobs])
            for x in todo:subprocess.run(['ffmpeg','-v','error','-y','-i',f'{tmp}/{int(round(x*FPS)):05}.jpg','-i',mark,'-filter_complex','overlay','-frames:v','1',f'{to}/{x:06.2f}.jpg'],check=True)
