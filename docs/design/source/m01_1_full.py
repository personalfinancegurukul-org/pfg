# Module 01.1, video 1, "The ₹80,000 card": the hook (m01_1.py) and scenes 2 to 8, in one film without the coin intro and ending. join() adds those.
# Run: python3 -B m01_1_full.py OUT.mp4 END.mp4 SUBTITLES.srt, or python3 -B m01_1_full.py FOLDER 12 30 for pictures at those seconds.
import base64
from m01_1 import *
from icons import SLIP as _s
S2=STOP;PORT=9700+os.getpid()%200*10
# file, speaker, first and last sound in it, quiet before it, captions with the second each one starts
LINES=[('m101-01-a',.04,2.92,.45,[('I have ₹80,000!',0),('How am I losing?',1.9)]),
('m101-02-m',.12,3.06,.25,[('Let’s play that month again.',0),('Slowly.',2.2)]),
('m101-03-n',.2,6.2,1.15,[('Welcome to Personal Finance Gurukul.',0),('Two salaries, one month.',2.7),('Who is really doing better?',4.88)]),
('m101-04-a',.2,6.2,1.2,[('Rent, ₹25,000. Fine.',0),('A car loan?',3.3),('Nice, I have a car!',4.2)]),
('m101-05-a',.14,5.9,.2,[('Another loan.',0),('The card bill.',3.1),('And food.',4.9)]),
('m101-06-m',.08,1.88,.35,[('₹82,000 going out.',0)]),
('m101-07-a',.16,4.78,.25,[('And ₹80,000 coming in.',0),('So who pays the rest?',3.3)]),
('m101-08-m',.04,3.28,.9,[('The card.',0),('And next month its bill is bigger.',1.05)]),
('m101-09-m',.14,5.58,.9,[('My turn.',0),('Rent, food, travel, everything else: ₹29,000.',1.05)]),
('m101-10-a',.16,1.64,.4,[('And the other ₹6,000?',0)]),
('m101-11-m',.04,3.54,.5,[('Into my box.',0),('I’ve done that for about a year.',1.85)]),
('m101-12-a',.14,2.78,3.1,[('I can pay with… another card?',0)]),
('m101-13-m',.14,3.48,.75,[('I pay from here.',0),('And ₹55,000 stays.',1.45)]),
('m101-14-n',.32,1.98,.7,[('So, who is doing better?',0)]),
('m101-15-a',.12,2.2,2.1,[('Not the one with the crown.',0)]),
('m101-16-a',.08,3.1,1.1,[('What comes in.',0),('Ha, I win that one!',1.45)]),
('m101-17-m',.16,1.82,.75,[('What is left each month.',0)]),
('m101-18-a',.14,2.4,1.1,[('What we own.',0),('I have a car!',1.4)]),
('m101-19-m',.46,1.54,.75,[('What we owe.',0)]),
('m101-20-a',.1,2.66,1.1,[('If something goes wrong, are we ready?',0)]),
('m101-21-m',.16,2.06,1.4,[('And which way are we going?',0)]),
('m101-22-a',.3,2.2,1.6,[('So I’m bad with money?',0)]),
('m101-23-m',.14,5.3,.45,[('No.',0),('This is a map, not a school report.',.5),('Now you know where to start.',3.8)]),
('m101-24-n',.04,2.68,1.3,[('Now you.',0),('Which of the six would you check first?',.9)]),
('m101-25-n',.04,3.24,2.2,[('My Finance Check on our website helps you look.',0),('It’s free.',2.65)]),
('m101-26-a',.18,1.84,1.5,[('Then who gets the crown?',0)]),
('m101-27-m',.1,1.82,.35,[('The box.',.95)]),
('m101-28-a',.2,3.9,.9,[('Wait.',0),('Is my car a good thing,',1),('or a bad thing?',2.85)]),
('m101-29-m',.14,1.16,.7,[('Round two.',0)])]
AT={};t=S2
for n,a,b,g,c in LINES:AT[n[5:7]]=t+g-a;t+=g+b-a
LAST=t;STOP=math.ceil((LAST+2.1)*FPS)/FPS
OFF={n[5:7]:b for n,a,b,g,c in LINES};w=lambda n,o:AT[n]+o;fin=lambda n:AT[n]+OFF[n]
S3=round((fin('03')+.55)*FPS)/FPS;S4=fin('08')+.45;S5=fin('11')+.55;S6=fin('15')+.35;SB=fin('21')+.95;S7=fin('23')+.55;S8=fin('25')+.8 # when the scenes start; the coin intro goes in at S3
CAP=[]
for n,a,b,g,c in LINES:
    for i,(x,o) in enumerate(c):CAP.append([dict(a='Arnav',m='Meera',n='')[n[8]],x,round(max(AT[n[5:7]]+o,AT[n[5:7]]+a-.05),2),round(AT[n[5:7]]+(c[i+1][1]-.02 if i+1<len(c) else b+.25),2)])
for a,b in zip(CAP,CAP[1:]):a[3]=min(a[3],b[2]-.02)
MEE=[('Rent',9000),('Food',12000),('Travel',3000),('Everything else',5000)];BOX=70000;BILL=15000
assert sum(v for _,v in BILLS)==82000 and sum(v for _,v in MEE)==29000 and 35000-29000==6000 and abs(6000*12-BOX)<=2000 and BOX-BILL==55000
g=lambda i,x:f'<g id="{i}">{x}</g>'
PILL=lambda i,w,h,f,t,s,c:g(i,re(-w/2,-h/2,w,h,f,h/2)+tx(0,s*.35,s,t,c,w=700))
STL='#74899b'
# ---- new drawings
plain=R.sub(r'<text.*?</text>',tx(0,-12,30,'₹'),sack(0,0))
car=p('M-70 -78q8 -44 46 -44h44q34 0 52 44z',K)+p('M-54 -80q6 -28 32 -28h12v28zM2 -108h18q20 0 32 28h-50z',CR)+re(-120,-82,240,58,T,24)+p('M0 -82h96a24 24 0 0124 24v10a24 24 0 01-24 24H0z',K)+re(100,-66,22,16,G,6)+ci(-64,-20,28,N)+ci(-64,-20,11,G)+ci(66,-20,28,N)+ci(66,-20,11,G)
cc=re(-120,-78,240,156,K,20)+p('M0 -78h100a20 20 0 0120 20v116a20 20 0 01-20 20H0z','#066A63')+re(-120,-52,240,20,N,0)+re(-98,34,44,30,G,6)+ci(-32,2,19,P)+ci(32,2,19,P)+g('cce',ci(-32,2,9,N)+ci(32,2,9,N))+ln('M-22 38Q0 56 22 38',P,7)+g('ccw',ln('M0 0Q28 -8 40 -46',K,14)+ci(40,-50,14,G))
lid=re(-86,-100,172,30,L,10)+re(0,-100,86,30,STEEL,10)+ln('M-24 -100q0 -26 24 -26t24 26',N,8)
bx=re(-80,-84,160,84,STEEL,12)+re(0,-84,80,84,STL,12)+g('bxl',lid)+re(-15,-78,30,28,G,6)+ci(0,-66,5,N)
cal=re(-75,-80,150,160,P,18)+p('M-75 -40v-22a18 18 0 0118 -18h114a18 18 0 0118 18v22z',K)+tx(0,-50,26,'Day',P,w=700)+'<text id="cd" y="48" font-size="86" font-weight="800" text-anchor="middle" fill="#0B1B32">31</text>'
loan=re(-80,-190,160,190,P,14)+re(-80,-190,160,44,F,14)+tx(0,-159,28,'LOAN',P)+''.join(re(-56,-126+k*26,112-26*(k%2),9,L,4) for k in range(3))+ci(34,-34,24,G)+tx(34,-25,28,'₹')
ccard=re(-125,-160,250,160,K,20)+p('M0 -160h105a20 20 0 0120 20v120a20 20 0 01-20 20H0z','#066A63')+re(-125,-132,250,26,N,0)+re(-100,-54,50,34,G,6)
pot=p('M-86 -84h172q0 84 -60 84h-52q-60 0 -60 -84z',T)+p('M0 -84h86q0 84 -60 84H0z',K)+re(-98,-98,196,18,G,9)+''.join(ln(f'M{x} -116q-12 -16 0 -30t0 -30',L,7) for x in(-34,0,34))
bus=re(-140,-150,280,124,T,22)+p('M0 -150h118a22 22 0 0122 22v80a22 22 0 01-22 22H0z',K)+''.join(re(x,-130,54,46,CR,8) for x in(-122,-58,6,70))+re(-140,-72,280,12,G,0)+''.join(ci(x,-22,27,N)+ci(x,-22,10,G) for x in(-76,80))
gift=re(-80,-130,160,130,G,12)+p('M0 -130h68a12 12 0 0112 12v106a12 12 0 01-12 12H0z',F)+re(-14,-130,28,130,CR,0)+re(-80,-86,160,24,CR,0)
IT3=[('Rent',25000,at(-120,0,1.45,home())),('Car loan',18000,at(0,0,1.25,car)),('Loan',9000,at(0,0,1.25,loan)),('Card bill',14000,at(0,0,1.15,ccard)),('Food',16000,at(0,0,1.25,pot))]
IT4=[('Rent',9000,at(-120,0,1.45,home())),('Food',12000,at(0,0,1.25,pot)),('Travel',3000,at(0,0,1.1,bus)),('Everything else',5000,at(0,0,1.2,gift))]
item=lambda k,i,n,v,d:g(f'{k}{i}',g(f'{k}{i}d',d)+g(f'{k}{i}t',tx(0,0,44,n,N,w=700)+tx(0,88,88,f'₹{v//1000},000')))
tiles=''.join(p(f'M{k*350-40} 706H{k*350+310}L{k*350+270} 910H{k*350-80}z',COL5[k%5],f'stroke="{N}" stroke-width="5" stroke-linejoin="round"') for k in range(-3,16))
walk=g('wk',tiles)+''.join(item('q',i,*x) for i,x in enumerate(IT3))+''.join(item('u',i,*x) for i,x in enumerate(IT4))
row=lambda i,l,v,f=N:g(i,tx(-250,10,42,l,f,'start',700)+f'<text id="{i}v" x="290" y="16" font-size="100" font-weight="800" text-anchor="end" fill="{f}" style="letter-spacing:-.04em">{v}</text>')
rows=row('ro','Out','₹82,000')+row('ri','In','₹80,000')+g('rl',ln('M-250 0H290',N,6))+g('rs',re(-300,-62,640,124,N,34)+tx(-250,14,42,'Short',P,'start',700)+tx(290,36,100,'−₹2,000',P,'end'))+g('rf',re(-300,-62,640,124,K,34)+tx(-250,14,42,'Left',P,'start',700)+tx(290,36,100,'+₹6,000',P,'end'))
big=lambda i,s,f=N:f'<g id="{i}"><text id="{i}t" font-size="{s}" font-weight="800" text-anchor="middle" fill="{f}" style="letter-spacing:-.045em"></text></g>'
sur=lambda i:g(i,g(i+'b',re(-135,-180,270,360,G,26)+p('M0 -180h109a26 26 0 0126 26v308a26 26 0 01-26 26H0z',F)+re(-112,-157,224,314,CR,16)+tx(0,60,170,'!',N))+g(i+'f',re(-135,-180,270,360,P,26)+p('M-135 -154a26 26 0 0126 -26h218a26 26 0 0126 26v48h-270z',RED)+tx(0,-126,34,'SURPRISE',P)+tx(0,-44,36,'Hospital bill',w=700)+tx(0,42,64,'₹15,000')+re(-20,84,40,60,RED,5)+re(-30,94,60,40,RED,5)+re(-6,94,12,40,P,2)+re(-20,108,40,12,P,2)))
# ---- the six things
ar6=p('M8 46L30 24l10 10L56 12',"none",f'stroke="{K}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"')+p('M42 8h18v18z',K)
SIX=[('Comes in',re(8,14,32,13,STEEL,3)+p('M36 14h6a14 14 0 0114 14v8H42v-7h-6z',STL)+re(16,4,16,10,G,4)+ci(49,48,9,G)),('Left over',p('M13 16h38l-6 42H19z',T)+p('M32 16h19l-6 42H32z',K)+re(9,10,46,9,G,4)),
('Own',p('M32 6L4 32h56z',G)+p('M32 6l28 26H32z',F)+re(12,32,40,26,T)+re(32,32,20,26,K)+re(26,40,12,18,CR,3)),('Owe',at(32,58,.72,plain)),
('Ready',ln('M8 58V18M56 58V18',F,6)+ln('M8 26Q32 58 56 26M8 40Q32 70 56 40M20 36V54M32 42V58M44 36V54',K,4)),('Direction',ar6)]
tok=''.join(g(f't{i}',ci(0,0,48,P)+at(-32,-32,1,d)+g(f't{i}n',ci(38,-36,19,G)+tx(38,-28,24,i+1))) for i,(n,d) in enumerate(SIX))
grid=''.join(g(f'n{i}',re(-175,-105,350,210,P,30)+at(-48,-88,1.5,d)+tx(0,72,46,n)+ci(-140,-70,24,G)+tx(-140,-60,30,i+1)) for i,(n,d) in enumerate(SIX))
cup=lambda i,leak:g(i,f'<clipPath id="{i}c">{p("M-74 -160H74L52 0H-52z",N)}</clipPath>'+p('M-74 -160H74L52 0H-52z',L)+f'<g clip-path="url(#{i}c)"><rect id="{i}f" x="-90" y="0" width="180" height="170" fill="{G}"/></g>'+p('M-74 -160H74L52 0H-52z','none',f'stroke="{N}" stroke-width="7" stroke-linejoin="round"')+(ci(38,-34,12,N) if leak else ''))
tap=re(-110,-150,130,36,STEEL,8)+p('M10 -150h14a46 46 0 0146 46v26H34v-20a16 16 0 00-16 -16h-8z',STL)+re(-70,-184,16,36,STL,4)+re(-96,-196,68,18,G,8)
net=lambda hole:ln('M-120 60V-60M120 60V-60',F,12)+ln('M-120 -50Q0 40 120 -50M-120 -20Q0 70 120 -20',K,7)+(ln('M-80 -24V6M80 -24V6M-44 -8V20M50 -8V20',K,6)+p('M-32 4Q0 -26 38 6Q30 44 0 40Q-34 40 -32 4z',P) if hole else ln('M-80 -24V6M-44 -8V20M0 -4V26M44 -8V20M80 -24V6',K,6))
arrow=lambda c,d:p('M0 -150L76 -60H34V40H-34V-60H-76z',c)+p('M0 -150L76 -60H34V40H0z',d)
tick=lambda i:g(i,ci(0,0,30,K)+ln('M-13 1L-4 11L14 -10',P,7))
sheet=g('sh',re(330,150,940,572,P,34)+ln('M800 290V694',L,5)+tx(565,312,34,'Meera',K,w=700)+tx(1035,312,34,'Arnav',K,w=700))+big('hd',80)
sheet+=''.join(g(f'v{k}{s}',tx(0,0,44 if len(x)>8 else 58,x)) for k,(a,b) in enumerate([('₹35,000','₹80,000'),('+₹6,000','−₹2,000'),('₹55,000 saved','A car'),('Nothing','Car, loan, card'),('Box is ready','Not yet'),('Saving more','Owing more')]) for s,x in(('m',a),('a',b)))
sheet+=g('p0m',at(0,0,.9,tap))+g('p0a',at(0,0,.9,tap))+''.join(g(f'co{i}',ci(0,0,13,G)+tx(0,6,17,'₹')) for i in range(14))+cup('p1m',0)+cup('p1a',1)+g('p2m',at(0,0,1.25,box))+g('p2a',at(0,0,.95,car))+g('p3m',f'<circle r="62" cy="-70" fill="none" stroke="{STEEL}" stroke-width="7" stroke-dasharray="16 14"/>')+''.join(g(f'p3a{i}',at(0,0,1.35,bag(f'z{i}',*BILLS[j]).replace('id="sz','id="zz'))) for i,j in enumerate((1,2,3)))
sheet+=g('p4m',net(0))+g('p4a',net(1))+''.join(g(f'pb{s}',re(-34,-42,68,84,P,10)+f'<rect x="-34" y="-42" width="68" height="84" rx="10" fill="none" stroke="{N}" stroke-width="5"/>'+re(-8,-26,16,40,RED,3)+re(-20,-14,40,16,RED,3)) for s in 'ma')+g('p5m',arrow(T,K))+g('p5a',arrow(G,F))+tick('tkm')+tick('tka')
# ---- the map, the report, the phone, the lamp
pts=[(80,330),(200,190),(330,320),(450,170),(570,310),(690,150)]
mapp=g('mp',p('M0 20L250 0L500 20L760 0V430L500 450L250 430L0 450z',CR)+p('M250 0L500 20V450L250 430z',Y if 'Y' in globals() else '#F8E3B0')+ln('M250 0V430M500 20V450',F,3)+p('M'+'L'.join(f'{x} {y}' for x,y in pts),'none',f'stroke="{K}" stroke-width="7" stroke-dasharray="4 18" stroke-linecap="round"')+''.join(at(x,y,.8,ci(0,0,48,P)+at(-32,-32,1,d)) for (x,y),(n,d) in zip(pts,SIX)))
mapp+=g('pin',p('M0 0C-34 -46 -40 -62 -40 -80a40 40 0 0180 0C40 -62 34 -46 0 0z',RED)+ci(0,-80,16,P))+PILL('yh',330,66,N,'You are here',38,P)
rep=g('rp',re(-130,-170,260,340,P,14)+tx(0,-112,34,'School report',w=700)+''.join(re(-96,-74+k*44,120,12,L,5)+re(50,-78+k*44,46,20,L,5) for k in range(4))+g('rx',ln('M-100 -110L100 130M100 -110L-100 130',RED,20)))
shot=base64.b64encode(open(PHONE,'rb').read()).decode() if os.path.exists(PHONE:=os.path.abspath('m01_1_phone.png')) else ''
assert shot,'take the picture of My Finance Check first: ./check.sh shot 20-finance-check-play.html 390 780 $PWD/m01_1_phone.png'
phone=g('ph',re(-172,-336,344,672,N,44)+f'<clipPath id="phc">{re(-158,-322,316,644,N,32)}</clipPath><g clip-path="url(#phc)"><image x="-161" y="-322" width="322" height="644" preserveAspectRatio="none" href="data:image/png;base64,{shot}"/></g>')
phone+=g('w1',tx(0,0,96,'My Finance',N,'start')+tx(0,98,96,'Check',K,'start'))+g('w2',tx(0,0,38,'personalfinancegurukul.com',N,'start',700))+PILL('w3',170,74,K,'Free',44,P)
lamp=g('lm',p('M150 150L-30 900H470L290 150z','#FFF3D6','opacity=".75"')+ln('M220 0V70',N,7)+p('M150 150q0 -84 70 -84t70 84z',K)+p('M220 66q70 0 70 84h-70z','#066A63')+ci(220,152,20,G))
crown2=g('cw',crown.replace('id="cr"',''))
cover=g('cv',re(90,652,1420,270,K,24)+p('M800 652h686a24 24 0 0124 24v222a24 24 0 01-24 24H800z','#066A63')+ln('M90 676H1510',G,8)+tx(800,748,76,'Next: Four boxes',P))
eyes=g('be',ci(-34,-48,13,P)+ci(34,-48,13,P)+ci(-34,-46,6,N)+ci(34,-46,6,N)+ln('M-22 -24Q0 -8 22 -24',N,6))
OLD=set(R.findall(r'\bid="([^"]+)"',scene))
scene=scene.replace(at(655,775,1.05,box),f'<g id="hb" transform="translate(655 775) scale(1.05)">{box}</g>'+eyes,1);assert 'id="hb"' in scene
i=scene.index('<g id="f-m">');scene=scene[:i]+lamp+walk+scene[i:]
scene=scene.replace('<g id="bd">',g('mb',plain)+'<g id="bd">',1)
top=g('cl',cal)+big('tt',88)+g('gc',big('gn',84)+tx(0,-78,38,'Going out',w=700))+rows+g('bx',bx)+g('cn',ci(0,0,34,G)+tx(0,14,40,'₹'))+big('sv',120)+big('sl',40)+sur('h1')+sur('h2')+g('cc',cc)+sheet+tok+mapp+rep+grid+phone+cover+g('cg',car+g('cge',ci(28,-92,13,P)+ci(66,-92,13,P)+ci(31,-91,6,N)+ci(69,-91,6,N)))+g('mbx',box+at(0,0,1,eyes.replace('"be"','"be2"')))+crown2
top+=g('sc','')
css+='.cp{bottom:50px;max-width:820px;font:600 38px/1.3 Manrope,sans-serif;padding:12px 34px 15px;border-radius:26px;text-align:center;text-wrap:balance}'
ids=R.findall(r'\bid="([^"]+)"',scene+top);assert len(ids)==len(set(ids)),{x for x in ids if ids.count(x)>1}
NEWIDS=set(ids)-OLD-{'hb'}
body=f'<div class="stg">{svg("0 0 1600 900",f"<g id=\"all\">{scene}{top}</g>{note}")}<p class="cp" id="cp"></p></div>'
HIDE=[x for x in ids if x not in('o0','o1') and R.fullmatch(r'f-[am]|bd|hb|be|c[12]|s\d|k\d+|num|lb|d\d|wk|[qu]\d|gc|r[oilsfp]|bx|cn|sv|sl|h[12]|cc|sh|hd|v\d[ma]|p[0-5][ma]|p3a\d|co\d+|pb[ma]|tk[ma]|t\d|mp|pin|yh|n\d|ph|w\d|lm|cw|cv|cg|mbx|cl|tt|mb',x)]
JS2=r'''
const NEW=__NEW__,AT=__AT__,OF=__OF__,V=__V__,CAP=__CAP__,H=__H__,PC=__PC__,S2=__S2__,S3=__S3__,S4=__S4__,S5=__S5__,S6=__S6__,SB=__SB__,S7=__S7__,S8=__S8__,END=__END__;
const w=(n,o)=>AT[n]+o,fin=n=>AT[n]+OF[n],ton=(who,t)=>{let m=0;for(const n in V)if(n[8]==who)m=Math.max(m,talk(n,AT[n.slice(5,7)],t));return m};
const G=(id,...a)=>{show(id,true);put(id,...a)},pop=(id,x,y,s,t,a,b=1e9,r=0)=>{if(t>a&&t<b+.2)G(id,x,y,s*back(seg(t,a,a+.26))*(1-inn(seg(t,b,b+.2))),r)};
const txt=(id,s,f)=>{const e=$(id+'t');if(e.textContent!=s)e.textContent=s;if(f)e.setAttribute('fill',f)};
const hop=(t,a,d,h)=>h*Math.sin(seg(t,a,a+d)*Math.PI),up=(t,a)=>({y:mix(900,0,out(seg(t,a,a+.34)))-hop(t,a+.12,.34,40),q:hit(t,a+.42,.35)*.07});
const crown=(t,down=0,r=0)=>{show('cr',true);put('cr',2+6*down,-94+45*down,1.04,-5+r)},noCrown=()=>show('cr',false);
const restA=(v=0)=>{armTo('a',1,mix(-34,-62,v),mix(-120,-150,v),12);armTo('a',0,mix(34,66,v),mix(-120,-150,v),12)};
const cheer=(t,u=1)=>{armTo('a',1,mix(-34,-88,u),mix(-120,-256+Math.sin(t*20)*9,u),22);armTo('a',0,mix(34,88,u),mix(-120,-256-Math.sin(t*20)*9,u),22)};
const front=on=>{const b=$('bd'),m=$('f-m'),a=$('f-a');if(on?b.nextSibling!=m:a.nextSibling==null||b.previousSibling!=a){if(on){b.after(m,a)}else{b.before(m,a)}}};
const sacks=(t,f)=>[0,1,2,3,4].forEach(f);
const tock=(t,a)=>Math.abs(hit(t,a,.3));

// 2. the month is wound back, and they step onto the board
function s2(t){const rw=fin('02')+.02,re=rw+1.05,n=AT['03'],two=w('03',2.75),q=w('03',4.85),g=out(seg(t,n+.05,n+.55));show('bd',true);front(g>.4);S('bd',`translate(${-800*.16*g} ${-650*.1*g+16*g}) scale(${1+.16*g} ${1+.1*g})`);
 const va=ton('a',t),vm=ton('m',t),rew=seg(t,rw,re),peek=out(seg(t,S2+.1,S2+.42)),hj=g>0&&g<1?90*Math.sin(g*Math.PI):0;
 G('f-m',mix(405,330,g),mix(992,742,g)-hj,mix(2,1.12,g),Math.sin(t*2)*1.2+vm*2,g>=1?0:0);raise('m',Math.max(.95*seg(t,AT['02'],AT['02']+.25)*(1-seg(t,re+.1,re+.4)),0),'meera');
 G('f-a',mix(1110,1270,g),mix(1025,742,g)-hj-hop(t,re-.2,.35,40),mix(2.05,1.12,g),va*2-1,.03*(1-rew));
 crown(t,(1-peek)*1+0,-13*peek*(1-seg(t,re,re+.3)));
 if(t<fin('01')+.3){armTo('a',1,-70,-150);armTo('a',0,mix(70,47,peek),mix(-150,-290,peek),40)}else if(t<re){armTo('a',1,-86,-230+Math.sin(t*30)*10*rew);armTo('a',0,86,-230-Math.sin(t*30)*10*rew)}else restA(.3);
 face('a',{o:t>rw&&t<re?.6:va*.95,c:t<re?-.5:.8,wor:1-rew,brow:.7,eye:1.15,look:t<fin('01')?-.5:t<re?-.8:Math.sin(t*1.7)*.6,tilt:-4+va*4,bl:blink(t,0)});
 face('m',{o:vm*.95,c:.9,brow:.5+.4*vm,look:t<n?.8:Math.sin(t*1.4+1)*.6,tilt:Math.sin(t*5)*3*(vm>.1),bl:blink(t,1)});
 const m=1-seg(t,n+.1,n+.45);if(m>0){G('hb',655,775,1.05*m);const d=1-m;G('c1',mix(330,330,d),mix(712,900,d),.6*m,-6);show('c1b',false);show('c1f',true)}
 // the number winds back with the sacks
 const left=PS.map((_,i)=>rw+.05+(4-i)*.19),k=left.filter(h=>t>h).length,base=LF[5-k],prev=LF[Math.max(0,6-k)]??LF[5];
 if(t<n+.3){const v=k?mix(LF[6-k],base,out(seg(t,left[5-k],left[5-k]+.17))):LF[5];show('num',true);const e=inn(seg(t,n,n+.3));put('num',500,275-e*500,1.02+(k?.06*tock(t,left[5-k]):0));$('nt').textContent=rup(Math.round(v/100)*100);$('nt').setAttribute('fill','#0B1B32');}
 PS.forEach(([x,y,c],i)=>{const a=inn(seg(t,left[i],left[i]+.24));if(a<1)G('s'+i,mix(x,700,a),mix(y,-220,a),c,mix([-5,6,1,-7,8][i],-60,a))});
 const c0=AT['02']+.9;if(t>c0&&t<n+.5){const e=inn(seg(t,n,n+.3));pop('cl',955,190-e*500,1.12,t,c0);$('cl').setAttribute('transform',$('cl').getAttribute('transform')+` rotate(${rew>0&&rew<1?Math.sin(t*50)*4:0})`);$('cd').textContent=Math.max(1,Math.round(31-30*rew))}
 [[1,360],[2,1010]].forEach(([i,x],k)=>{const h=two+k*.35;if(t>h){pop('c'+i,x+110,k?330:330,.62,t,h,1e9,k?5:-5);show('c'+i+'b',false);show('c'+i+'f',true)}});
 if(t>n+.45&&t<q){txt('tt','The ₹80,000 card','#0B1B32');pop('tt',620,130,1,t,n+.45,q-.2)}if(t>q){txt('tt','Who is doing better?','#0B1B32');pop('tt',620,130,1,t,q)}}

// 3 and 4. one square after another; the person stays, the board moves
const st3=[S3+.35,w('04',3.25),w('05',.9),w('05',3.12),w('05',4.9)],cross=w('06',-.15),TOT3=[0,25000,43000,52000,66000,82000];
const st4=[w('09',1.05),w('09',1.88),w('09',2.58),w('09',3.4)],cr4=w('09',4.4),TOT4=[0,9000,21000,24000,29000];
const PILE=[[-150,0],[-285,0],[-420,0],[-218,-92],[-352,-92]];
function pan(t,st,x,d){let v=-1;st.forEach(h=>v+=io(seg(t,h-d,h+.06)));return v+io(seg(t,x-.3,x+.25))}
function world(t,v,st,k,N){show('wk',true);S('wk',`translate(${-((v*700)%1750)+0} 0)`);
 for(let i=0;i<N;i++){const x=1080+(i-v)*700;if(x<430||x>2000)continue;const o=seg(x,600,850);show(k+i,true);S(k+i,`translate(${x} 0)`);S(k+i+'d',`translate(0 738) scale(${o*(1+.08*hit(t,st[i]+.08,.4))} ${o*(1-.08*hit(t,st[i]+.08,.4))})`);S(k+i+'t',`translate(-10 ${230}) scale(${o*back(seg(t,st[i]+.02,st[i]+.26))||.001})`)}}
function s3(t){const v=pan(t,st3,cross,.42),n=st3.filter(h=>t>=h).length,fr=v-Math.floor(v),mv=fr>.02&&fr<.98,va=ton('a',t),vm=ton('m',t),load=n/5;world(t,v,st3,'q',5);
 const carT=st3[1],hug=t>carT+.3&&t<st3[2]-.35,who=w('07',3.4),ccin=fin('07')+.12,grow=w('08',2.45),q=t>cross;
 const step=mv?Math.abs(Math.sin(fr*Math.PI*2))*(34-14*load):0,j=hug?Math.abs(Math.sin((t-carT)*7))*40:0;
 G('f-a',500,752-step-j,1.36*(1-.02*load),mv?6+4*load:va*3-1+2*load,.02*n*(1)+(n?tock(t,st3[n-1]+.2)*.06:0));crown(t,0,n>3?-4:0);
 if(hug)cheer(t);else if(n>1||t>st3[0]+.3){armTo('a',1,-88,-128+Math.sin(t*9)*(mv?6:1));q&&t>who?armTo('a',0,58,-150+va*10):armTo('a',0,46,-120)}else restA(.4);
 const wr=n<3?0:cl((n-2)/3);face('a',{o:Math.max(va*.95,hug?.5:0),c:n<3?1:q?-.7:.2-.6*wr,wor:wr,brow:hug?1:.5,eye:1+.18*wr,look:q?(t>ccin?1:.8):t<st3[n]-.1||1?.7:0,tilt:mv?4:Math.sin(t*6)*3*(va>.1),hy:4*wr,bl:blink(t,0)});
 // the sacks he drags along
 PILE.forEach(([x,y],i)=>{const h=st3[i]+.22,a=inn(seg(t,h-.22,h));if(t<h-.22)return;const g=i==3?out(seg(t,grow,grow+.5))*.95+hit(t,grow+.45,.6)*.12:0,drag=mv?Math.sin(t*22+i)*3:0;G('s'+i,500+x*1+(i==3?-0:0),mix(-150,752+y,a)+drag*.6-(i!=3&&y?0:0),1.62*(1+g),mix(-40,[-3,4,-5,5,-4][i],a)+drag,t>h?hit(t,h,.35)*.18:-.08)});
 if(t>st3[0]+.05&&!q){let c=0;st3.forEach((h,i)=>c+=(TOT3[i+1]-TOT3[i])*out(seg(t,h+.1,h+.4)));txt('gn',rup(Math.round(c/100)*100));$('gnt').setAttribute('text-anchor','middle');show('gc',true);put('gc',270,225,(back(seg(t,st3[0]+.1,st3[0]+.35))||.001)*(1+(n?.1*tock(t,st3[n-1]+.22):0)))}
 $('s3').querySelectorAll('text')[1].textContent=t>grow+.1?'bigger!':'₹14,000';
 // the sum
 if(q){const y0=60*seg(t,ccin-.2,ccin+.1)*0;const mx=up(t,cross-.05);G('f-m',1395,765+mx.y,1.42,vm*3-1,mx.q);raise('m',.25+.7*Math.min(1,vm*1.5)*(t<fin('06')+.2||t>AT['08']),'meera');face('m',{o:vm*.95,c:t>grow-.6?.1:.6,look:-.9,brow:.4+.5*vm,tilt:-3+Math.sin(t*5)*3*(vm>.1),bl:blink(t,1)});
  pop('ro',935,215,1,t,cross+.15);$('rov').textContent=rup(Math.round(82000*out(seg(t,cross+.15,w('06',1.3)))/1000)*1000);pop('ri',935,335,1,t,w('07',.2));$('riv').textContent='₹80,000';if(t>who-.1)pop('rs',915,455,1,t,who)}
 if(t>ccin){const a=out(seg(t,ccin,ccin+.4)),nod=t>AT['08']&&t<fin('08')?hit(t,AT['08']+.05,.6)*8:0;G('cc',mix(590,905,a),mix(640,628,a)-Math.abs(Math.sin((t-ccin)*5))*10,mix(.2,.98,a),nod+Math.sin(t*4)*4);S('ccw',`translate(112 6) rotate(${Math.sin(t*13)*24})`);S('cce',`translate(${t>grow-.3?-7:3} 0)`)}}
function s4(t){const v=pan(t,st4,cr4,.3),n=st4.filter(h=>t>=h).length,fr=v-Math.floor(v),mv=fr>.02&&fr<.98,va=ton('a',t),vm=ton('m',t),q=t>cr4,ask=AT['10'],bin=fin('10')+.05,coin=w('11',.35),yr=w('11',1.75);world(t,v,st4,'u',4);
 const mx=up(t,S4+.05);G('f-m',500,752+mx.y-(mv?Math.abs(Math.sin(fr*Math.PI*2))*34:0)-hop(t,coin+.3,.35,26)*(t>coin),1.36,mv?5:vm*3-1,mx.q);raise('m',q?.35+.6*Math.min(1,vm*1.4):.2,'meera');face('m',{o:vm*.95,c:1,look:t<st4[0]?0:.8,brow:.4+.4*vm,tilt:Math.sin(t*5)*3*(vm>.1),bl:blink(t,1)});
 if(n)G('mb',352,752,back(seg(t,st4[0]+.05,st4[0]+.3))*(1+.14*n),mv?Math.sin(t*22)*3:0,tock(t,st4[n-1]+.1)*.12);
 if(n&&!q){let c=0;st4.forEach((h,i)=>c+=(TOT4[i+1]-TOT4[i])*out(seg(t,h+.05,h+.3)));txt('gn',rup(Math.round(c/100)*100));show('gc',true);put('gc',270,225,back(seg(t,st4[0]+.05,st4[0]+.3))||.001)}
 if(q){const ax=up(t,ask-.35),lk=seg(t,w('10',.2),w('10',.6))*(1-seg(t,coin,coin+.3));if(t>ask-.35){G('f-a',1395,765+ax.y+30*lk,1.42,-11*lk+va*2,ax.q+.05*lk);crown(t,0,-6*lk);if(t>yr)restA(.4);else{armTo('a',1,mix(-40,-92,lk),mix(-130,-150,lk));armTo('a',0,46,-120)}
   face('a',{o:Math.max(va*.95,t>yr+.5?.5*(1-seg(t,yr+1.4,yr+1.8)):0),c:t>yr?.6:.3,wor:.3*lk,brow:t>yr?1:.7,eye:t>yr+.4?1.25:1.08,look:-.9,tilt:-8*lk,hy:8*lk,bl:blink(t,0)})}
  const ro=yr-.1;pop('ri',900,215,1,t,ask-.3,ro);$('riv').textContent='₹35,000';pop('ro',900,335,1,t,cr4+.1,ro);$('rov').textContent=rup(Math.round(29000*out(seg(t,cr4+.1,w('09',5.2)))/1000)*1000);pop('rf',880,455,1,t,w('10',.85),coin+.05);
  if(t>bin){const e=out(seg(t,bin,bin+.35)),op=out(seg(t,bin+.35,bin+.55))*(1-inn(seg(t,coin+.55,coin+.68)));G('bx',mix(1900,930,e),752,1.62,0,hit(t,coin+.68,.45)*.1);S('bxl',`rotate(${-64*op} -86 -84)`);
   if(t>coin&&t<coin+.62){const c=inn(seg(t,coin,coin+.55));G('cn',mix(1040,930,c),mix(455,650,c),1.1,c*200)}}
  if(t>yr){const m=out(seg(t,yr+.05,yr+1.2));txt('sv','₹'+(Math.round(70*m)*1000).toLocaleString('en-IN'),'#087F78');pop('sv',925,330,.95,t,yr);txt('sl',t>yr+1.15?'saved in about a year':'month '+Math.max(1,Math.round(12*m)),'#0B1B32');pop('sl',915,400,1,t,yr+.05)}}}

// 5. the surprise card: everything stops
const l5=S5+.45,f5=S5+1.25,cc5=w('12',1.8),pay=w('13',.35),st5=w('13',1.4),who5=AT['14'],dr5=w('15',.0);
function s5(t){const va=ton('a',t),vm=ton('m',t),sh=t>pay+.5;G('f-m',255,912,1.72,vm*2-1);raise('m',t>AT['13']-.2&&t<st5?.8:.1,'meera');face('m',{o:vm*.95,c:t<AT['13']-.2?-.1:.8,brow:t>f5?.8:.3,eye:t>f5&&t<f5+1?1.2:1,look:t<who5?.8:t<dr5?.3:.9,tilt:3*vm,bl:t>f5&&t<f5+.8?0:blink(t,1)});
 const pn=t>f5&&t<fin('13')?1:0,sk=pn&&t<AT['13']?Math.sin(t*26)*3:0;G('f-a',1365+sk,912,1.72,va*2);crown(t,t>dr5+1.9?out(seg(t,dr5+1.9,dr5+2.1))*.9:0,0);
 if(t>AT['12']-.2&&t<AT['13'])cheer(t,.8);else restA(t>who5?.1:.5);face('a',{o:Math.max(va*.95,t>f5&&t<f5+.9?.7:0),c:t>f5?-1:0,wor:t>f5?1:.2,brow:.7,eye:t>f5&&t<fin('12')?1.3:1.05,look:t<f5+.3?-.7:t<AT['13']?Math.sin(t*5):t<who5?-.95:t<dr5?0:-.3,tilt:t>who5?5:va*4,hy:t>who5?6:0,bl:t>f5&&t<f5+.8?0:blink(t,0)});
 const flp=(i,x,y,s,k)=>{const d=inn(seg(t,l5+k*.0,l5+.18)),a=seg(t,f5,f5+.26),fr=a>.5;show(i,true);show(i+'b',!fr);show(i+'f',fr);S(i,`translate(${x} ${mix(-300,y,d)-60*Math.sin(a*Math.PI)}) rotate(${hit(t,l5+.18,.3)*4+(k?3:-3)}) scale(${s*Math.max(.03,Math.abs(1-2*a))} ${s})`)};
 const pq=inn(seg(t,pay,pay+.5));if(pq<1)flp('h1',mix(620,600,pq),mix(290,600,pq),mix(.98,.12,pq),0);const aw=inn(seg(t,who5-.05,who5+.25));if(aw<1)flp('h2',mix(945,1000,aw),290-aw*600,.98,1);
 // his answer: another card. Hers: the box
 if(t>cc5&&t<who5+.25){const a=out(seg(t,cc5,cc5+.3)),b=inn(seg(t,who5-.05,who5+.25));G('cc',mix(1250,1010,a),mix(760,600,a)+b*500-Math.abs(Math.sin((t-cc5)*6))*14,.86*a+.05,Math.sin(t*5)*6);S('ccw',`translate(112 6) rotate(${Math.sin(t*13)*26})`);S('cce','translate(6 0)')}
 const bi=AT['13']-.45,bo=who5-.05;if(t>bi){const e=out(seg(t,bi,bi+.35)),op=out(seg(t,bi+.35,bi+.6))*(1-inn(seg(t,pay+.55,pay+.68))),b=inn(seg(t,bo,bo+.3));if(b<1){G('bx',600,mix(1150,728,e)+b*500,1.45,0,hit(t,pay+.68,.45)*.1);S('bxl',`rotate(${-64*op} -86 -84)`)}
  if(t>pay+.6){txt('sv',rup(Math.round(mix(70,55,out(seg(t,pay+.9,st5+.9))))*1000),'#75DDB8');pop('sv',565,320,.84,t,pay+.62,bo);txt('sl','still in the box','#FFFFFF');pop('sl',565,385,1,t,st5+1.4,bo)}}
 if(t>who5+.2){[[1,555],[2,1040]].forEach(([i,x],k)=>{pop('c'+i,x,330,.86,t,who5+.22+k*.12,1e9,k?4:-4);show('c'+i+'b',false);show('c'+i+'f',true)});txt('tt','Who?','#D7A94B');pop('tt',797,350+Math.sin(t*3)*8,.92,t,w('14',.8),dr5+.2)}}

// 6. six things, for both of them
const r6=[S6+.4,AT['17'],AT['18'],AT['19'],AT['20'],AT['21']],NM=['Comes in','Left over','Own','Owe','Ready','Direction'];
function s6(t){let k=r6.filter(h=>t>=h).length-1;const a=k<0?0:t-r6[k],va=ton('a',t),vm=ton('m',t),o=back(seg(t,S6+.1,S6+.4))||.001;show('sh',true);S('sh',`translate(${800*(1-o)} ${440*(1-o)}) scale(${o})`);
 const mi=up(t,S6+.12);G('f-m',165,880+mi.y,1.5,vm*3,mi.q);raise('m',.15+.8*Math.min(1,vm*1.5),'meera');face('m',{o:vm*.95,c:.9,look:.8,brow:.4+.4*vm,tilt:3*Math.sin(t*4)*(vm>.1),bl:blink(t,1)});
 const ai=up(t,S6+.2),win=k==0||(k==2&&a>1.2),sad=[0,.7,.1,.6,.8,.9][Math.max(0,k)];G('f-a',1435,880+ai.y-(win&&va>.05?Math.abs(Math.sin(t*8))*30:0),1.5,va*3,ai.q);crown(t,0,win?Math.sin(t*9)*5:0);if(win&&t>r6[k]+.9)cheer(t,.9);else restA(.3);
 face('a',{o:va*.95,c:win?1:.5-1.4*sad,wor:sad,brow:.5,eye:1.05,look:-.85,tilt:win?Math.sin(t*9)*4:5*sad,hy:5*sad,bl:blink(t,0)});
 for(let i=0;i<6;i++){const h=S6+.35+i*.07;if(t<h)continue;const on=i==k;G('t'+i,215+i*170,82+(on?Math.sin(t*5)*4:0),(on?1.08+.14*back(seg(a,0,.25)):.8)*back(seg(t,h,h+.25)),on?hit(t,r6[i]+.1,.4)*8:0);$('t'+i).style.opacity=i<=k?1:.45}
 if(k<0)return;txt('hd',(k+1)+'. '+NM[k],'#0B1B32');G('hd',800,248,back(seg(a,0,.25))||.001);const b=back(seg(a,.12,.4))||.001,X=[565,1035],s=(i,x)=>{G(i,x,520,b)};
 const vt=[.7,.8,.6,.7,1.3,.75][k];['m','a'].forEach((c,i)=>{pop('v'+k+c,X[i],k==3&&i?668:668,1,t,r6[k]+vt+i*.12)});
 const wins=[[0,1],[1,0],[1,1],[1,0],[1,0],[1,0]][k];['m','a'].forEach((c,i)=>{if(wins[i])pop('tk'+c,X[i]+175,350,1,t,r6[k]+vt+.45)});
 if(k==0){s('p0m',X[0]);s('p0a',X[1]);for(let i=0;i<14;i++){const me=i<4,c=((t*(me?1.1:1.5)+(me?i/4:i/10)))%1;if(a<.35)continue;G('co'+i,(me?X[0]:X[1])+48+(me?0:((i%3)-1)*20),450+c*165,me?.9:1.1);$('co'+i).style.opacity=c>.88?(1-c)/.12:1}}
 if(k==1){G('p1m',X[0],600,b*1.05);G('p1a',X[1],600,b*1.05);const u=out(seg(a,.3,1.4));$('p1mf').setAttribute('y',-120*u);$('p1af').setAttribute('y',-120*(1-out(seg(a,.3,1.5)))-0);for(let i=0;i<3;i++){const c=(t*1.8+i/3)%1;if(a<1.5&&a>.3){G('co'+i,X[1]+48+c*70,566+c*c*60,.8)}G('co'+(i+4),X[0],330+c*110,.9);if(a>1.4||c>.95)show('co'+(i+4),false)}}
 if(k==2){G('p2m',X[0],590,b);G('p2a',mix(1500,X[1],out(seg(a,1.25,1.7))),590-Math.abs(Math.sin(t*9))*8*(a>1.2),1);if(a<1.25)show('p2a',false)}
 if(k==3){G('p3m',X[0],590,b);[[-75,0],[75,0],[0,-88]].forEach(([x,y],i)=>{const q=seg(a,.25+i*.18,.45+i*.18);if(q>0)G('p3a'+i,X[1]+x,mix(330,602+y,inn(q)),1,[-4,4,0][i],hit(a,.45+i*.18,.3)*.15)})}
 if(k==4){G('p4m',X[0],540,b*1.25,0,-hit(a,1.0,.5)*.1);G('p4a',X[1],540,b*1.25);const f=seg(a,.6,1.0);if(a>.6){const bo=a>1?-Math.abs(Math.sin((a-1)*5.2))*80*Math.exp(-(a-1)*1.3):0;G('pbm',X[0],mix(350,505,f*f)+bo,.85,a<1?-20*(1-f):hit(a,1,.6)*12);const d=a>1?(a-1)*560:0;if(505+d<720)G('pba',X[1],mix(350,505,f*f)+Math.min(d,130),.85,a*60);if(d>110)show('pba',false)}}
 if(k==5){G('p5m',X[0],560-16*Math.abs(Math.sin(t*5)),b);G('p5a',X[1],mix(560,470,1)+16*Math.abs(Math.sin(t*5)),b,180)}}

// 6b. a map, not a school report
const no=AT['23'],mp=w('23',.55),rp=w('23',1.95),pn=w('23',3.85);
function s6b(t){const va=ton('a',t),vm=ton('m',t),m=up(t,SB+.05),a=up(t,SB+.15),h=t>pn;G('f-m',235,930+m.y,1.72,vm*3,m.q);raise('m',.2+.75*Math.min(1,vm*1.5),'meera');face('m',{o:vm*.95,c:t<no?.1:.9,look:.9,brow:.5+.3*vm,wor:t<no?.4:0,tilt:3*Math.sin(t*4)*(vm>.1)+4,bl:blink(t,1)});
 G('f-a',1360,(h?930:1040)+a.y-hop(t,pn+.35,.35,40),1.72,h?0:-3,a.q);[[1222,900,1.7],[1512,900,1.7],[1366,908,1.8]].forEach(([x,y,s],i)=>G('s'+[1,2,3][i],x,y+a.y,s,[-5,5,0][i]));crown(t,h?0:.3,h?0:-10);h?restA(.6):restA(0);
 face('a',{o:va*.95,c:h?.9:t>mp?0:-.9,wor:h?0:1,brow:h?.8:.4,look:t<mp?-.4:-.9,tilt:h?0:8,hy:h?0:9,eye:h?1.1:1,bl:blink(t,0)});
 if(t>mp){const u=back(seg(t,mp,mp+.4));show('mp',true);S('mp',`translate(${760-330*u} 150) scale(${.9*u||.001} .98) `)}
 if(t>rp){const u=out(seg(t,rp,rp+.25)),e=inn(seg(t,rp+1.4,rp+1.8));G('rp',mix(1900,770,u)-e*0,360+e*800,1,5+e*50);const c=seg(t,rp+.55,rp+.7);show('rx',c>0);S('rx',`scale(${mix(1.8,1,c)})`)}
 if(t>pn){const q=inn(seg(t,pn,pn+.2)),X=430+200*.9,Y=150+190*.98-20;G('pin',X,mix(-150,Y,q),1.05,0,hit(t,pn+.2,.4)*.2);pop('yh',X+230,Y-86,1,t,pn+.35)}}

// 7. your turn
const wh=w('24',.85),fc=AT['25']-.35;
function s7(t){const e=inn(seg(t,fc-.05,fc+.3));for(let i=0;i<6;i++){const h=wh+i*.13,c=i%3,r=Math.floor(i/3),hot=t>fin('24')+.1&&Math.floor((t-fin('24')-.1)/.33)%6==i;if(e<1)pop('n'+i,400+c*400,(r?590:355)+e*700+Math.sin(t*3+i)*5,1*(1+(hot?.08*Math.sin(cl(((t-fin('24')-.1)%.33)/.33)*Math.PI):0)),t,h,1e9,(i%2?1.5:-1.5))}
 if(t>S7+.05&&e<1){txt('tt',t<wh?'Now you':'Which one first?','#0B1B32');G('tt',mix(800,600,seg(t,wh-.05,wh+.1)),(t<wh?330:150)-e*400,(t<wh?1.5:1)*back(seg(t,t<wh?S7+.05:wh,(t<wh?S7+.05:wh)+.25)))}
 if(t<wh+.5){const x=inn(seg(t,wh-.4,wh-.05)),v=ton('n',t),m=up(t,S7+.05),a=up(t,S7+.12);G('f-m',300-x*600,930+m.y,1.72,2,m.q);raise('m',.9+.08*Math.sin(t*14),'meera');face('m',{o:.3,c:1,look:0,brow:.7,tilt:4,bl:blink(t,1)});G('f-a',1300+x*600,930+a.y,1.72,-2,a.q);crown(t);armTo('a',1,-96,-210+Math.sin(t*14)*8);armTo('a',0,46,-125);face('a',{o:.35,c:1,look:0,brow:.7,tilt:-4,bl:blink(t,0)})}
 if(t>fc){const u=out(seg(t,fc,fc+.45)),d=inn(seg(t,S8-.3,S8+.02));G('ph',965,mix(1300,392,u)+d*900+Math.sin(t*2)*4,1,mix(14,3,u));pop('w1',230,320,1,t,AT['25']);pop('w2',234,490,1,t,w('25',.95));pop('w3',318,580,1,t,w('25',2.65));}
 if(t<S7+.1&&0)show('tt',false)}

// 8. who gets the crown?
const cr8=w('27',1.0),car8=fin('27')+.25,sl8=AT['29']-.12;
function s8(t){show('bd',true);front(false);S('bd','');show('lm',true);S('lm',`rotate(${Math.sin(t*1.5)*1.2} 220 0)`);const va=ton('a',t),vm=ton('m',t),shut=t>sl8,sh=hit(t,sl8+.1,.4);
 G('f-m',405,992,2,vm*2+(t>AT['27']&&t<cr8?Math.sin(t*22)*1.5:0));raise('m',t>cr8-.1&&t<car8||t>sl8-.35?.9:.1,'meera');face('m',{o:Math.max(vm*.95,t>AT['27']&&t<cr8-.1?.35+.3*Math.sin(t*22):0),c:1,look:t>car8&&t<sl8?.9:.7,brow:.5+.4*vm,tilt:4*Math.sin(t*4)*(vm>.1),bl:blink(t,1)});
 const give=t<cr8;G('f-a',1110,985+sh*14,2.05,va*2+(shut?-2:0),0);noCrown();const hx=-98,hy=-222;
 if(give){armTo('a',1,hx,hy+Math.sin(t*4)*4,18);armTo('a',0,46,-130)}else if(shut){armTo('a',1,-72,-164+Math.sin(t*40)*5*Math.exp(-(t-sl8)*1.5),14);armTo('a',0,88,-230+Math.sin(t*18)*8)}else{armTo('a',1,mix(-98,-52,seg(t,cr8,cr8+.3)),mix(-222,-140,seg(t,cr8,cr8+.3)));armTo('a',0,mix(46,62,seg(t,car8+.6,car8+.9)),mix(-130,-205,seg(t,car8+.6,car8+.9)))}
 face('a',shut?{o:.8*Math.exp(-(t-sl8)*1.1)+.1,c:-.6,wor:.8,brow:1,eye:1.3,look:-.6,tilt:hit(t,sl8+.1,.5)*8,bl:0}:{o:va*.95,c:t<car8?.8:-.2,wor:t>w('28',1)?.7:0,brow:.7,look:t<car8?-.8:-.5,eye:t>AT['28']?1.15:1,tilt:t>car8?-6+va*4:3,bl:blink(t,0)});
 // the box, on the board and later on its lid
 const j=out(seg(t,sl8-.3,sl8+.1)),bx=mix(655,640,j),by=mix(775,652,j)-hop(t,sl8-.3,.4,120);G('mbx',bx,by,1.05,0,hit(t,cr8+.45,.4)*.1);const ey=t>cr8+.5;show('be2',ey);if(ey)S('be2',`translate(0 0) scale(1 ${1-blink(t,2)*.9})`);
 const q=io(seg(t,cr8,cr8+.42)),cx=1110+2.05*hx,cy=985+2.05*hy;G('cw',mix(cx,bx,q),mix(cy-6,by-128,q)-150*Math.sin(q*Math.PI),mix(1.7,1.15,q),mix(6,-4,q)+q*0,hit(t,cr8+.44,.35)*.15);
 if(t>car8){const u=out(seg(t,car8,car8+.6)),k=w('28',3.5),x=mix(-260,905,u),y=mix(782,652,j)-hop(t,sl8-.3,.4,110);G('cg',x,y,1.12,(1-u)*-3,t>k?hit(t,k,.6)*.08:hit(t,car8+.6,.4)*.06);S('cge',`translate(${t>AT['28']?3:0} ${t>AT['28']?-2:0})`);const r=out(seg(t,car8+.25,car8+.8)),z=inn(seg(t,sl8-.3,sl8));if(z<1)G('s1',mix(-420,1085,r),842+z*300,1.6,Math.sin(t*20)*3*(1-r))}
 if(t>sl8-.02){const u=inn(seg(t,sl8-.02,sl8+.1));show('cv',true);S('cv',`translate(0 ${mix(-420,0,u)+0}) translate(800 920) scale(1 ${1+sh*.05}) translate(-800 -920)`)}}

const SC=[[S2,s2],[S3,s3],[S4,s4],[S5,s5],[S6,s6],[SB,s6b],[S7,s7],[S8,s8]],BGS=[[0,K.n],[S2,'#E7FAF1',1110,600],[S3,K.s,500,600],[S4,K.cr,500,600],[S5,K.n,800,450],[S6,K.k,800,450],[SB,'#CFE3EA',1290,700],[S7,'#E7FAF1',800,450],[S8,'#F8E3B0',800,450]];
function frame(f){const t=f/FPS;if(!f)NEW.forEach(i=>show(i,false));if(t<S2){hook(f);return}H.forEach(i=>show(i,false));$('s3').querySelectorAll('text')[1].textContent='₹14,000';for(let i=0;i<14;i++)$('co'+i).style.opacity=1;
 wipe('o',t,BGS);let n=SC.length-1;while(SC[n][0]>t)n--;const sk=[f5,sl8+.1].reduce((a,h)=>a+hit(t,h,.4)*(h==f5?0:9),0);S('all',`translate(0 ${sk})`);SC[n][1](t);
 const c=CAP.find(c=>t>=c[2]&&t<c[3]),h=c?(c[0]?`<b>${c[0]}:</b> `:'')+c[1]:'';if($('cp').innerHTML!=h)$('cp').innerHTML=h}
'''
js=js.replace('function frame(f){','function hook(f){')
for a,b in dict(NEW=[x for x in HIDE if x in NEWIDS],AT=AT,OF=OFF,V={n:loud(n) for n,*_ in LINES},CAP=CAP,H=HIDE,PC=0,S2=S2,S3=S3,S4=S4,S5=S5,S6=S6,SB=SB,S7=S7,S8=S8,END=STOP).items():JS2=JS2.replace(f'__{a}__',json.dumps(b,ensure_ascii=False))
js+=JS2
# ---- sound
horn=lambda a,b,d=.32,v=.1:synth(d,lambda t:v*min(1,t/.02,(d-t)/.05)*(math.sin(6.2832*(a+(b-a)*t/d*.5)*t)+math.sin(6.2832*1.26*(a+(b-a)*t/d*.5)*t)))
tick_=synth(.05,lambda t:.16*math.exp(-90*t)*math.sin(6.2832*1900*t));clunk=soft(thud,.8);infl=synth(.5,lambda t:.16*min(1,t/.05,(.5-t)/.05)*math.sin(6.2832*(160*t+260*t*t)))
f=lambda t,*a:[FX.append((t,x)) for x in a]
f(S2-.02,swish);f(S2+.15,boing)
rw=fin('02')+.02;f(w('02',.9),pop)
for i in range(5):f(rw+.05+i*.19,swish,ding((440,523.3,587.3,659.3,784)[i],.1,.3))
for i in range(12):f(rw+i*.085,tick_)
n3=AT['03'];f(n3+.02,whoosh);f(n3+.55,soft(thud,.4));f(w('03',2.75),pop);f(w('03',3.1),pop);f(w('03',4.85),ding(1174.7,.1))
f(S3,swish)
st3=[S3+.35,w('04',3.25),w('05',.9),w('05',3.12),w('05',4.9)];st4=[w('09',1.05),w('09',1.88),w('09',2.58),w('09',3.4)]
for i,h in enumerate(st3):f(h-.35,soft(whoosh,.7));f(h+.02,pop);f(h+.22,soft(thud,.75))
f(st3[1]+.42,horn(392,392,.16));f(st3[1]+.64,horn(392,392,.26))
f(w('06',-.3),whoosh);f(w('06',.1),pop);f(w('06',1.3),ding(523.3,.1));f(w('07',.2),pop);f(w('07',3.4),soft(thud,.7),ding(392,.1));f(fin('07')+.12,boing);f(w('08',2.45),infl);f(w('08',2.9),soft(thud,.6))
f(S4,swish);[f(h+.02,pop,ding(659.3+i*110,.08,.35)) for i,h in enumerate(st4)];f(w('09',4.3),whoosh);f(w('10',-.35),pop);f(w('10',.85),ding(1318.5,.12))
f(fin('10')+.05,swish);f(fin('10')+.42,pop);f(w('11',.9),ding(1568,.12));f(w('11',1.03),clunk);[f(w('11',1.8)+i*.095,ding(784+i*70,.05,.2)) for i in range(12)];f(w('11',2.95),ding(1568,.13))
l5=S5+.45;f(S5,soft(whoosh,.8));f(l5+.17,thud);f(S5+1.25,swish);f(S5+1.42,synth(1.1,lambda t:.4*math.exp(-3*t)*math.sin(6.2832*62*t)))
for i in range(6):f(w('12',-.25)+i*.17,tick_)
f(w('12',1.8),boing);f(AT['13']-.45,swish);f(AT['13']-.05,pop);f(w('13',.85),whoosh);f(w('13',1.02),clunk);f(w('13',2.3),ding(1174.7,.12))
f(AT['14']+.22,pop);f(AT['14']+.34,pop);[f(fin('14')+.25+i*.45,tick_) for i in range(4)];f(w('15',1.9),boing)
f(S6,swish);[f(S6+.35+i*.07,ding(659.3+i*90,.05,.2)) for i in range(6)]
r6=[S6+.4]+[AT[k] for k in('17','18','19','20','21')]
for i,h in enumerate(r6):f(h,ding((659.3,740,784,880,987.8,1174.7)[i],.12,.6),pop);f(h+[.7,.8,.6,.7,1.3,.75][i]+.45,ding(1568,.06,.3))
f(r6[2]+1.35,horn(392,392,.2));[f(r6[3]+.45+i*.18,soft(thud,.6)) for i in range(3)];f(r6[4]+1.0,boing);f(r6[4]+1.05,noise(.3,.35,.12,.03))
f(SB,swish);f(w('23',.55),noise(.4,.5,.2,.08));f(w('23',2.15),swish);f(w('23',2.75),soft(thud,.6));f(w('23',3.2),swish);f(w('23',4.05),thud);f(w('23',4.2),ding(1318.5,.13))
f(S7,swish);f(S7+.05,pop);[f(w('24',.85)+i*.13,ding(659.3+i*80,.08,.3)) for i in range(6)];[f(fin('24')+.15+i*.33,tick_) for i in range(6)];f(AT['25']-.35,swish);f(AT['25'],pop);f(w('25',.95),pop);f(w('25',2.65),ding(1568,.12))
f(S8,swish);f(w('27',1),swish);f(w('27',1.43),clunk,ding(1318.5,.13));f(w('27',1.6),ding(1760,.1));f(fin('27')+.25,soft(whoosh,.8));f(fin('27')+.85,horn(392,392,.18));f(w('28',3.95),horn(330,220,.6,.09))
f(AT['29']-.02,thud,noise(.3,.5,.12,.02));f(AT['29']+.1,boing);f(fin('29')+.4,ding(987.8,.1))
# music: quiet under the voices; none from the slam until the month is wound back, at the surprise card and after "bad with money?"
TALK=[(AT[n[5:7]]+a-.08,AT[n[5:7]]+b) for n,a,b,_,_ in LINES];QUIET=[(SLAM,rw),(S5,AT['13']-.4),(AT['14'],S6)]
bed=array.array('h',bytes(2*int(STOP*RATE)));level=0;base=0
for k in range(int(STOP*100)):
    t=k/100;q=[b for a,b in QUIET if a<=t<b]
    if q:level=0;base=min(q);continue
    want=.6 if t<SLAM else .17 if any(a<=t<b for a,b in TALK) else .36
    if t>SB and t<S7:want*=.7
    want*=min(1,max(0,(STOP-t)/.8));new=want if level==0 else level+(want-level)*.09;h=RATE//100
    for n in range(k*h,min((k+1)*h,len(bed))):bed[n]=int(mus[(n-int(base*RATE))%len(mus)]*(level+(new-level)*(n-k*h)/h))
    level=new
SOUND=[(0,bed)]+[(int(AT[n[5:7]]*RATE),snd(n,RATE)) for n,*_ in LINES]+[(max(0,int(t*RATE)),a) for t,a in FX]
if __name__=='__main__':
    print('scenes',*(f'{x:.2f}' for x in(S2,S3,S4,S5,S6,SB,S7,S8,STOP)))
    to=os.path.abspath(sys.argv[1])
    if to.endswith('.mp4'):render(to,'The 80,000 card',css,body,js,int(round(STOP*FPS)),SOUND);open(to[:-4]+'.json','w').write(json.dumps(dict(S3=S3,STOP=STOP,CAP=CAP,scenes=[S2,S3,S4,S5,S6,SB,S7,S8]),ensure_ascii=False))
    else:
        with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
            os.makedirs(to,exist_ok=True);mark=logo(tmp);page(os.path.relpath(tmp+'/film.html',OUT),'x',FILM_CSS+css,body,FILM_JS+js);todo=sorted(map(float,sys.argv[2:]));jobs=[]
            js_=open('film.mjs').read();a='for(let f=+from;f<+to;f++){';assert a in js_
            # one Chrome per part, frames in order, without drawing the ones in between
            open(tmp+'/s.mjs','w').write(js_[:js_.index("await run(`for(let f=0")]+"await run('frame(0)');for(const f of from.split(',').map(Number)){await run(`frame(${f})`);fs.writeFileSync(`${out}/${String(f).padStart(5,'0')}.jpg`,Buffer.from((await send('Page.captureScreenshot',{format:'jpeg',quality:90})).data,'base64'))}\nprocess.exit();")
            for k in range(6):
                part=todo[k::6]
                if part:jobs.append(subprocess.Popen(['node',tmp+'/s.mjs',tmp+'/film.html',tmp,str(PORT+k),','.join(str(int(round(x*FPS))) for x in part),'0']))
            assert not any([j.wait() for j in jobs])
            for x in todo:subprocess.run(['ffmpeg','-v','error','-y','-i',f'{tmp}/{int(round(x*FPS)):05}.jpg','-i',mark,'-filter_complex','overlay','-frames:v','1',f'{to}/{x:06.2f}.jpg'],check=True)
