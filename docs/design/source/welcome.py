# The welcome video, "The case of the missing salary", acted out instead of told. Every movement is worked out from the time, in frame().
# Builds ../../Lessons (no voiceover)/00 Welcome/PFG_Welcome_Video/welcome-video.mp4. Voices and music are in voice/, made in ElevenLabs;
# the small sounds are made here. Run: python3 welcome.py (film.py draws the frames)
import math,random
from film import *
# the parts of a voice line that are used, in seconds (long pauses and repeated words are left out)
CUT={'w03-f':[(0,.75),(1.06,4.3),(4.72,6)],'w04-m':[(1.1,9.95)],'w05-a':[(0,.6),(.85,2.23)],'w06-t':[(0,2.3),(2.6,3.69)],'09-t':[(0,3.5),(3.55,5.75),(5.9,7.3)],
'11-g':[(0,1.4),(1.75,5.6),(9.1,10.1)],'17-n':[(4.32,8.66)],'w08-n':[(.1,.75),(3,3.85)],'w10-m':[(0,3.8)],'w11-f':[(0,2.75)],'w14-n':[(0,3.15)]}
def snd(n,rate):
    a=pcm(n,rate)
    if n not in CUT:return a
    o=array.array('h');f=int(.006*rate)
    for x,y in CUT[n]:
        b=a[int(x*rate):int(y*rate)]
        for i in range(min(f,len(b))):b[i]=b[i]*i//f;b[-1-i]=b[-1-i]*i//f # no clicks at the cuts
        o+=b
    return o
def loud(n):
    a=snd(n,8000);v=[(sum(x*x for x in a[i:i+320])/320)**.5 for i in range(0,len(a)-319,320)];top=sorted(v)[int(len(v)*.95)]
    return [round(min(1,x/top),2) for x in v] # one value every 40ms
B=.625                                   # one beat of the music
T0=6*B;SLAM=T0+6*B                       # the first thing takes its share; the money is gone
A=SLAM+.95;Gt=A+5.58+.12;Mt=Gt+4.44+.08;Tt=Mt+3.1-.05;C0=Tt+3.7
# the rest of the film, line by line. AT: when each line starts. CAP: who says what
AT={'02-a':A,'03-g':Gt,'w01-m':Mt,'w02-n':Tt};END={}
CAP=[['02-a','Arnav','It’s only the 20th, and my salary is gone. Again!'],['03-g','Gurpreet','Again? My friend, that happens to all of us!'],['w01-m','Meera','Not this time! Come on, let’s find it!']]
t=C0+.35
for n,w,c,gap in (('w03-f','Farida','First clue! Chai and snacks, ₹150 a day. Looks tiny, doesn’t it?',.15),('w04-m','Meera','How much is that in a year? ₹150 × 365 days. That’s ₹54,750!',.45),
('w05-a','Arnav','What? That was my Goa trip!',.35),('w06-t','Thomas','Keep the chai, Arnav. Just know your number.',.35),
('07-a','Arnav','Wait, that’s it? Why did nobody teach me this?',.2),('09-t','Thomas','At school, we learned maths, science, history. But how to manage a salary? Not one class.',.25),
('11-g','Gurpreet','And the big words! NAV, CAGR, XIRR. I got lost!',.3),('12-m','Meera','And too often, the person explaining it is also selling it.',.3),
('17-n','','It’s not your fault. And you can learn it, one small step at a time.',.45),('w07-n','','',.5),('w08-n','','Six stops. All aboard!',.5),
('w09-a','Arnav','Home! I see where my money goes.',.32),('w10-m','Meera','The Market! I learn how money grows, and shrinks.',.32),('w11-f','Farida','Bank Street! I compare before I invest.',.32),
('w12-g','Gurpreet','The Shelter! I prepare for a rainy day.',.32),('w13-t','Thomas','Family House! We plan for the years ahead.',.32),('w14-n','','And the Hilltop, where you make your own choices.',.5),
('later','','',0),('w15-a','Arnav','It’s the 20th, and I still have money!',.1),('w16-g','Gurpreet','Quick! Hide it from his weekend plan!',.45),('w17-n','','',.4)):
    AT[n]=t;t+=(4.35 if n=='later' else len(snd(n,8000))/8000);END[n]=t;t+=gap
    if c:CAP.append([n,w,c])
for n in('02-a','03-g','w01-m','w02-n'):END[n]=AT[n]+len(snd(n,8000))/8000
LAST=t;STOP=t+2.6                        # the closing words, then the end of the film
VOICE=[n for n in AT if n!='later']
def when(n,o):                           # the moment in the film when second o of a voice file is heard
    a=AT[n]
    for x,y in CUT.get(n,[(0,99)]):
        if o<=y:return a+max(0,o-x)
        a+=y-x
    return a
# the salary of the website's example, and where it goes in 20 days (adds up to 30,000; chai is 150 a day)
ITEMS=[('Rent and bills',14000),('Groceries',5000),('Chai and snacks',3000),('Shopping',4000),('Eating out',2500),('Weekend fun',1500)]
assert sum(v for _,v in ITEMS)==30000

# ---- Arnav with both arms free to move; everybody's brows can move
brows=lambda g:R.sub(r'(<path d="M(-18|8) -74q7 -5 14 0"[^>]*/>)',lambda m:f'<g class="bw{0 if m[2]=="-18" else 1}">{m[1]}</g>',g)
sk='#B97B50';full=FIG['arnav'].replace('class="bw0"','').replace('class="bw1"','')
la=arm('M-38 -192Q-66 -160 -40 -132',M,sk,-30,-126);ra=arm('M39 -192Q70 -160 44 -136',T,sk,32,-140)
ph=at(24,-150,1,re(-10,-22,20,36,N,4)+re(-7,-18,14,27,M,2))
assert full.count(la)==1 and full.count(ra)==1 and full.count(ph)==1
def limb2(c,col):return f'<g class="{c}"><path fill="none" stroke="{col}" stroke-width="25" stroke-linecap="round"/><circle r="12" fill="{sk}"/></g>'
free=full.replace(la,'').replace(ra,'').replace(ph,'')+limb2('aL',M)+limb2('aR',T)
who=lambda i,g:f'<g id="f-{i}">{brows(g)}</g>'

# ---- things
wallet=lambda:re(-30,-20,60,40,F,7)+re(-30,-20,60,17,G,7)+re(12,-9,20,15,N,5)+ci(20,-1.5,3,G)
glass=p('M-54 -150H54L40 0H-40z',W)+p('M-49 -112H49L40 0H-40z',F)+p('M0 -112H49L40 0H0z','#8a6320')
samosa=p('M-92 0L0 -140L92 0q-92 16 -184 0z',G)+p('M0 -140L92 0q-46 9 -92 8z',F)
basket=''.join(ci(x,-92-(i%2)*22,30,c) for i,(x,c) in enumerate(((-66,'#D9684A'),(-24,M),(22,G),(64,T))))+p('M-110 -84h220l-24 104h-172z',F)+p('M0 -84h110l-24 104H0z','#8a6320')+ln('M-100 -50H100M-94 -18H94',G,6)
bag=ln('M-40 -150q0 -56 40 -56t40 56',N,12)+p('M-84 -150H84L98 20H-98z',P)+p('M10 -150H84L98 20H10z',L)+ci(0,-70,34,K)+tx(0,-55,44,'%',P)
plate=ci(0,-70,112,P)+ci(0,-70,92,L)+ci(-34,-94,30,G)+ci(34,-94,30,'#D9684A')+ci(0,-34,34,CR)+ci(0,-34,18,F)
ticket=f'<g transform="rotate(-12 0 -60)">{re(-120,-120,240,124,D,16)}{re(-104,-104,150,92,G,8)}{ln("M66 -110v104",P,5,"stroke-dasharray=\"4 14\"")}{tx(-29,-42,46,"SHOW",N)}</g>'
ICON=[at(-125,60,.6,home()),basket,at(-70,20,1,glass)+at(70,20,.8,samosa),bag,plate,ticket]
lens=lambda i,body:f'<g id="{i}">{ln("M20 20L58 58",G,11)}{ln("M30 30L58 58",F,11)}{ci(0,0,30,P)}{ci(0,0,25,W)}{body}</g>'
ring=lambda i,fill:f'<g id="{i}">{ln("M21 21L58 58",G,11)}{ln("M31 31L58 58",F,11)}<circle r="27.5" fill="{fill}" fill-opacity=".14" stroke="{P}" stroke-width="5"/></g>' # see-through
coin=f'<g id="coin"><path id="lg" fill="none" stroke="{N}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>{ci(0,0,62,F)}{ci(-5,0,58,G)}{tx(-5,38,62,"₹",N)}<g id="ce">{ci(-22,-26,13,P)}{ci(14,-26,13,P)}<g id="cp2">{ci(-22,-26,6,N)}{ci(14,-26,6,N)}</g></g></g>'

# ---- the three scenes
mon=re(-80,-80,1760,1060,CR,0,'id="b0"')+ci(480,470,0,G,'id="b1"')+f'<g id="spd">{"".join(ln(f"M{(i*397)%1500} {70+i*83}h{150+i*37%160}",P,7,"opacity=\".5\"") for i in range(10))}</g>'
mon+=f'<g id="cal">{re(0,0,210,210,P,24)}{re(0,0,210,62,"#D9684A",24)}{re(0,36,210,26,"#D9684A")}<text id="day" x="105" y="170" font-size="112" font-weight="800" text-anchor="middle" fill="{N}">1</text></g>'
mon+=f'<g id="num"><text id="nt" x="0" y="70" font-size="205" font-weight="800" text-anchor="middle">₹0</text></g>'
mon+=who('m',free+f'<g id="mph">{ph}</g>')
mon+=''.join(f'<g id="i{i}">{b}</g>' for i,b in enumerate(ICON))
mon+=''.join(f'<g id="t{i}">{re(-300,-48,600,96,N,48)}{tx(-268,18,44,n,P,"start",700)}{tx(268,18,46,f"−₹{v:,}",G,"end")}</g>' for i,(n,v) in enumerate(ITEMS))
mon+=f'<g id="bp">{re(-190,-370,380,760,N,54)}{re(-168,-346,336,712,T,38)}{p("M-168 60C-60 -10 60 110 168 30V328a38 38 0 01-38 38H-130a38 38 0 01-38 -38z",M)}{re(-50,-330,100,22,N,11)}{tx(0,-210,84,"9:00",P)}</g>'
mon+=''.join(f'<g id="bz{i}">{ln(f"M{-230-i*42} -120q-34 120 0 240M{230+i*42} -120q34 120 0 240",G,12)}</g>' for i in range(2))
mon+=f'<g id="msg">{re(-338,-96,676,200,N,42,"opacity=\".16\"")}{re(-330,-100,660,190,P,40)}{ci(-246,-5,50,K)}{ln("M-268 -5l15 16 30 -32",P,11)}{tx(-172,-22,40,"Salary credited",S0,"start",700)}{tx(-172,50,70,"+₹30,000",K,"start")}</g>'
AGAIN=[('Rent and bills',14000),('Groceries',4000),('Chai and snacks',2000),('Shopping',1000),('Eating out',1000)] # a few months later
assert 30000-sum(v for _,v in AGAIN)==8000
mon+=''.join(f'<g id="u{i}">{re(-300,-48,600,96,N,48)}{tx(-268,18,44,n,P,"start",700)}{tx(268,18,46,f"−₹{v:,}",G,"end")}</g>' for i,(n,v) in enumerate(AGAIN))
mon+=''.join(f'<g id="d{i}">{p("M0 -14C8 0 10 6 0 10C-10 6 -8 0 0 -14z","#9fd8ea")}</g>' for i in range(3))
PX=dict(farida=200,gurpreet=500,a=800,meera=1100,thomas=1400)
car=f'<g id="cam">{coach.replace("class=\"mv\"","id=\"mv\"")}'+''.join(who(k,free if k=='a' else FIG[k]) for k in ('farida','thomas','gurpreet','meera','a'))
car+=''.join(f'<g id="w-{k}">{wallet()}</g>' for k in PX)+lens('mg',f'<g id="eye">{ln("M-12 -15q12 -9 24 0",N,5)}<ellipse cx="0" cy="3" rx="11" ry="14" fill="{N}"/>{ci(4,-3,4,P)}</g>')+seat+'</g>'
ttl=re(0,-80,1600,1060,N)+re(0,880,1600,100,D)+STAR+at(0,765,1.12,city(1440,5))+ground+re(0,812,1600,88,D)+at(0,812,1,rails)+f''+coin+f'<g id="trn">{tr}</g>'
ttl+=f'<g id="x0">{tx(0,0,74,"The case of the",M,"start",700)}</g><g id="x1">{tx(0,0,190,"missing",P,"start")}</g><g id="x2">{tx(0,0,190,"salary",P,"start")}</g>'+ring('mt',M)
# ---- the rest of the film
STAGE=re(-80,-80,1760,1060,CR,0,'id="%s0"')+ci(0,0,0,G,'id="%s1"')
stagebg=lambda k:STAGE%(k,k)
steam=ln('M-22 -172q-12 -14 0 -28t0 -28M20 -172q-12 -14 0 -28t0 -28',L,7)
goa='<clipPath id="gc">'+re(0,0,580,440,N,36)+'</clipPath><g clip-path="url(#gc)">'+re(0,0,580,440,'#F8E3B0')+ci(420,120,56,G)+p('M0 200H580V320H0z',T)+ln('M60 236h90M250 262h120M440 230h80',M,7)+p('M0 300C160 270 380 330 580 290V440H0z',CR)+at(110,350,1.1,p('M-8 0C-4 -80 4 -130 26 -190l12 4C20 -120 14 -70 12 0z',F)+''.join(f'<g transform="translate(32 -190) rotate({a})">{p("M0 0C30 -34 76 -34 104 0C70 -12 34 -10 0 0z",K if a%2 else T)}</g>' for a in(-150,-95,-36,15,170)))+'</g>'+f'<rect x="7" y="7" width="566" height="426" rx="30" fill="none" stroke="{P}" stroke-width="14"/>'+re(190,330,350,84,N,24)+tx(365,386,42,'My Goa trip!',P)
plate=lambda i,w,h,f,b:f'<g id="{i}">{re(-w/2,-h/2,w,h,f,34)}{b}</g>'
# 1. the chai: one glass, then a year of them
ROW=[(520+(k-(11-r)/2+.5)*70,765-r*79) for r in range(7) for k in range(11-r)]
clue=stagebg('cb')+f'<g id="cg">{at(-90,0,1.7,glass+steam)}{at(170,0,1.25,samosa)}</g>'+''.join(f'<g id="p{i}">{at(0,0,.52,glass)}</g>' for i in range(len(ROW)))
clue+=plate('ct',520,130,N,tx(0,30,84,'₹150 a day',P))+plate('cy',620,120,N,f'<text id="cyt" y="30" font-size="80" font-weight="800" text-anchor="middle" fill="{P}"></text>')
clue+=who('cf',FIG['farida'])+who('cm',FIG['meera'])+who('ct2',FIG['thomas'])+who('ca',free)+f'<g id="cc">{at(0,60,.62,glass+steam)}</g>'+ring('cl',M)
clue+=plate('cs',900,250,N,tx(0,72,210,'₹54,750',M))+plate('cn',720,210,K,tx(0,-14,76,'Know your number',P)+tx(0,62,48,'₹54,750 a year on chai and snacks',CR,w=700).replace('font-size="48"','font-size="40"'))
clue+=f'<g id="gp"><g transform="scale(1.35) translate(-290 0)">{goa}</g></g>'
# 2. nobody taught us
no=lambda x,y:ci(x,y,30,'#D9684A')+ln(f'M{x-11} {y-11}l22 22M{x+11} {y-11}l-22 22',P,8)
yes=lambda x,y:ci(x,y,30,K)+ln(f'M{x-13} {y}l10 11 18 -21',P,8)
sch=stagebg('sb')+''.join(f'<g id="q{i}">{tx(0,60,170,"?",(K,P,N)[i%3])}</g>' for i in range(7))
sch+=f'<g id="bd">{re(0,0,900,640,F,34)}{re(26,26,848,588,D,18)}{re(330,614,240,20,G,8)}'+''.join(f'<g id="bi{i}">{tx(80,130+i*108,76,a,P,"start")}{yes(780,104+i*108)}</g>' for i,a in enumerate(('Maths','Science','History')))
sch+=f'<g id="bi3">{tx(80,488,76,"Managing a salary",G,"start")}</g><g id="bi4"><g transform="rotate(-7)">{re(-330,-80,660,160,"#D9684A",26)}{tx(0,34,100,"No class!",P)}</g></g></g>'
sch+=who('st',FIG['thomas'])+who('sa',free)+who('sg',FIG['gurpreet'])+who('sm',FIG['meera'])
BW=(('NAV',K),('CAGR',F),('XIRR',T))
sch+=''.join(f'<g id="wo{i}">{re(-230,-115,460,520,c,34)}{re(-230,-115,460,40,P,34,"opacity=\".14\"")}{tx(0,56,150,t,P)}</g>' for i,(t,c) in enumerate(BW))
sch+=f'<g id="bu">{p("M-400 -230H400a44 44 0 0144 44V130a44 44 0 01-44 44H-150l-110 90v-90H-400a44 44 0 01-44 -44V-186a44 44 0 0144 -44z",P)}<g id="bu1">{tx(0,-50,76,"“Trust me, this")}{tx(0,50,76,"one is the best!”")}</g><g id="bu2">{p("M-330 -20L-190 -150H330V110H-190z",G)}{ci(-215,-20,26,P)}{tx(66,24,112,"SELLING")}</g></g>'+ring('sl',M)
# 3. the big words turn into steps
SX=lambda i:780+i*200
SY=lambda i:690-i*95
stp=stagebg('eb')+re(-80,770,1760,210,K)+''.join(f'<g id="s{i}">{re(-108,0,216,900,c,20)}{re(-108,0,216,22,P,11,"opacity=\".3\"")}{tx(0,84,54,t,P)}</g>' for i,(t,c) in enumerate((('₹',G),*BW)))
stp+=f'<g id="fl">{ln("M0 0V-150",N,10)}{p("M4 -150C50 -176 80 -126 130 -148V-76C80 -54 50 -104 4 -78z",G)}</g>'+''.join(who('e'+k[0],FIG[k]) for k in('farida','thomas','gurpreet','meera'))+who('ea',free)
# 4. the promise
pro=stagebg('rb')+f'<g id="r1">{tx(800,190,84,"We won’t tell you",P,w=700)}{tx(800,330,150,"what to buy.",P)}</g><g id="r2">{tx(800,190,84,"We’ll help you understand",P,w=700)}{tx(800,330,150,"your own numbers.",G)}</g><g id="r3">{tx(800,190,84,"So you can",N,w=700)}{tx(800,330,150,"decide for yourself.",N)}</g>'
pro+=''.join(f'<g id="ta{i}">{p("M-150 0L-90 -70H150V70H-90z",c)}{ci(-96,0,13,P)}{tx(34,24,68,"BUY!",P if c!=G else N)}</g>' for i,c in enumerate((T,'#D9684A',G)))
pro+=who('ra',free)+coin.replace('id="coin"','id="rc"').replace('id="lg"','id="rl"').replace('id="ce"','id="re"').replace('id="cp2"','id="rp"')
# 5. one ride through all six places
def trn(k):return tr.replace('id="w',f'id="{k}').replace('url(#w',f'url(#{k}')
PW=1700;SKY=((N,K),(W,M),('#F8E3B0',M),('#BFEEDD',T),('#CFE3EA',K),(CR,M),('#BFEEDD',T))
LEAD=('arnav','meera','farida','gurpreet','thomas')
def panel(i):
    sky,gr=SKY[i];o=re(-10,-10,PW+20,920,sky)
    if i in(2,5):o+=ci(1000,190,90,G)
    if i==0:
        o+=STAR+f'<g id="six">{tx(0,0,190,"Six stops",P)}</g>'
        o+=p('M-10 640C300 560 700 620 1000 590S1500 560 1720 600V900H-10z',gr)+''.join(f'<g id="m{k}">{at(-95,0,.46,PL[k]())}{ci(0,42,22,G)}{tx(0,53,30,str(k+1))}</g>' for k in range(6))
    else:
        o+=p(f'M-10 640C300 590 700 650 1000 620S1500 600 {PW+10} 640V900H-10z',gr)+f'<g id="pl{i}">{PL[i-1]()}</g>'
        o+=f'<g id="nm{i}">{re(-34,-104,(330,550,570,570,660,560)[i-1],142,N,34)}{tx(0,0,94,LV[i-1][0] if i!=2 else "The Market",P,"start")}</g>'
    if i==1:o+=''.join(f'<g id="j{k}">{re(-62,-150,124,150,P,20,"opacity=\".75\"")}<rect id="jf{k}" x="-54" width="108" rx="14" fill="{G}"/>{re(-68,-166,136,26,K,10)}{re(-56,14,112,46,N,14)}{tx(0,47,30,a,P)}</g><g id="jc{k}">{ci(0,0,26,F)}{ci(-3,0,24,G)}{tx(-3,13,30,"₹")}</g>' for k,a in enumerate(('Rent','Food','Save')))
    if i==2:o+=f'<g id="gr">{re(0,0,520,330,P,30)}{ln("M40 280H480M40 210H480M40 140H480M40 70H480",L,4)}<path id="gl" d="M40 270L110 215 165 235 250 120 310 65L375 190 430 150 480 175" pathLength="1" fill="none" stroke="{K}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1"/><circle id="gd" r="17" fill="{G}"/></g>'
    if i==3:o+=''.join(f'<g id="cd{k}">{re(-110,-150,220,300,P,26)}{ci(0,-84,42,c)}{tx(0,-64,56,"AB"[k],P)}'+''.join(re(-76,-16+q*48,152,20,L,10)+re(-76,-16+q*48,w,20,c,10) for q,w in enumerate(v))+'</g>' for k,(c,v) in enumerate(((K,(120,60,90)),(F,(70,130,50)))))+ring('cr',M)
    if i==4:o+=f'<g id="rn">{"".join(ln(f"M{(q*211)%1760} {(q*137)%900-100}l-16 52",K,6,"opacity=\".6\"") for q in range(60))}</g>'+f'<g id="cu">{ci(-90,0,64,"#6f8ba0")}{ci(0,-34,88,"#6f8ba0")}{ci(100,0,70,"#6f8ba0")}{re(-150,0,320,66,"#6f8ba0",33)}</g>'
    if i==5:o+=f'<g id="tg">{tree(0,300)}</g>{re(110,560,250,30,F,12)}<g id="yr">{re(-150,-52,300,104,P,30)}<text id="yt" y="22" font-size="64" font-weight="800" text-anchor="middle" fill="{K}"></text></g>'
    if i==6:o+=re(262,310,20,520,F,8)+''.join(f'<g id="sg{k}"><g transform="scale({d} 1)">{p("M-130 -44H100L150 0L100 44H-130z",c)}</g>{tx(0,20,58,a,P)}</g>' for k,(a,c,d) in enumerate((('Save',K,1),('Spend',F,-1),('Invest',D,1))))
    if i<6 and i:k=LEAD[i-1];o+=who(f'r{i}',free if k=='arnav' else FIG[k])
    if i==6:o+=''.join(who('h'+k[0],free if k=='arnav' else FIG[k]) for k in LEAD)
    return f'<g id="pn{i}" transform="translate({i*PW} 0)">{o}</g>'
ride=f'<g id="rw">{"".join(panel(i) for i in range(7))}</g>'+re(0,812,1600,88,D)+f'<g id="rr">{rails}{at(1564,0,1,rails)}{at(3128,0,1,rails)}</g><g id="rt">{trn("ua")}</g>'
ride+=f'<g id="dots">{re(300,36,1000,76,N,38)}{ln("M370 74H1230","#4d6b85",10)}<path id="dl" fill="none" stroke="{G}" stroke-width="10" stroke-linecap="round"/>'+''.join(f'<g id="do{k}">{ci(0,0,24,P)}{tx(0,12,32,str(k+1))}</g>' for k in range(6))+'</g>'
# 6. the same calendar, a few months later
fun=who('lm',FIG['meera'])+who('lf',FIG['farida'])+who('lt',FIG['thomas'])+who('lg',FIG['gurpreet'])
fun+=''.join(f'<g id="k{i}">{re(-9,-15,18,30,(G,K,M,"#D9684A",T)[i%5],4)}</g>' for i in range(46))
mon2=f'<g id="lt">{re(-80,-80,1760,1060,N)}{STAR}{ci(1330,190,70,G)}<g id="lx">{tx(0,0,120,"A few months later…",P)}</g></g>'
# 7. goodbye
fin=re(0,0,1600,900,N)+STAR+at(0,765,1.12,city(1440,5))+ground+re(0,812,1600,88,D)+at(0,812,1,rails)+f'<g id="ft">{trn("ub")}</g><g id="fm">{mark}</g>'
stage=svg('0 0 1600 900',f'<defs><clipPath id="hole"><circle id="hc" cx="800" cy="450" r="0"/></clipPath><filter id="mb" x="-10%" width="120%"><feGaussianBlur id="mbg" stdDeviation="0 0"/></filter></defs><g id="mon">{mon}</g><g id="fun">{fun}</g>{mon2}<g id="car">{car}</g><g clip-path="url(#hole)"><g id="ti">{ttl}</g></g>{ring("big","none")}<g id="clue">{clue}</g><g id="sch">{sch}</g><g id="stp">{stp}</g><g id="pro">{pro}</g><g id="ride">{ride}</g><g id="fin">{fin}</g>','','')

css='''*{animation:none!important;transition:none!important}.stg .hd,.stg .bw0,.stg .bw1{transform-box:view-box;transform-origin:0 0}.stg text{font-variant-numeric:tabular-nums}
.cp{position:absolute;left:50%;bottom:44px;transform:translateX(-50%);width:max-content;max-width:1560px;background:#0b1b32eb;color:#fff;border-radius:28px;padding:16px 38px 20px;font:700 42px/1.35 Manrope,sans-serif}.cp b{color:var(--mint);font-weight:800}.cp:empty{display:none}
#fw{position:absolute;left:0;right:0;top:352px;text-align:center;font:800 118px/1 Manrope,sans-serif;letter-spacing:-.04em}#fg{position:absolute;left:0;right:0;top:505px;display:flex;justify-content:center;align-items:center;gap:26px;font:700 50px/1 Manrope,sans-serif;color:#fff}#fg i{width:12px;height:12px;border-radius:9px;background:var(--gold)}
#end{position:absolute;inset:0;background:var(--navy);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:34px}#end .logo{font-size:84px;gap:28px;margin:0}#end .logo svg{width:170px;height:170px}#end p{font:600 34px Manrope,sans-serif;color:#c9d7e2}
'''
js=r'''
const B=__B__,T0=__T0__,C0=__C0__,AT=__AT__,EN=__END__,CUT=__CUT__,LAST=__LAST__,ROW=__ROW__,SL=__SLAM__,A=__A__,Gt=__Gt__,Mt=__Mt__,Tt=__Tt__,V=__V__,IT=__IT__,PX=__PX__;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,q)=>a+(b-a)*q,seg=(t,a,b)=>cl((t-a)/(b-a));
const io=q=>q<.5?4*q*q*q:1-Math.pow(-2*q+2,3)/2,out=q=>1-Math.pow(1-q,3),inn=q=>q*q*q,back=q=>q<=0?0:q>=1?1:1+2.7*Math.pow(q-1,3)+1.7*Math.pow(q-1,2);
const hit=(t,t0,d=.35)=>t<t0?0:Math.exp(-(t-t0)/d*4)*Math.cos((t-t0)*28); // a wobble that dies away
const S=(i,s)=>$(i).setAttribute('transform',s),show=(i,v)=>$(i).style.display=v?'':'none';
// keyframes: [time, value or list of values, easing into it]
const key=(t,k)=>{let n=k.findIndex(x=>x[0]>t);if(n==0)return k[0][1];if(n<0)return k[k.length-1][1];const [a,u]=k[n-1],[b,v,e]=k[n],q=(e||io)(seg(t,a,b));return Array.isArray(u)?u.map((x,j)=>mix(x,v[j],q)):mix(u,v,q)};
const rnd=n=>{const x=Math.sin(n*127.1)*43758.5;return x-Math.floor(x)};
const talk=(f,t0,t)=>{const v=V[f],q=(t-t0)/.04,n=Math.floor(q);return n<0||n>=v.length-1?0:mix(v[n],v[n+1],q-n)};
// face: mouth opening 0..1, curve 1 smile .. -1 sad, look -1..1, brow lift, worry 0..1, blink 0..1, eye size, head tilt and drop
function face(id,{o=0,c=1,look=0,brow=0,wor=0,bl=0,eye=1,tilt=0,hx=0,hy=0}){const f=$('f-'+id),m=f.querySelector('.mo'),{x,y,w}=m.dataset,X=+x,Y=+y,W=+w;
 const h=c>0?mix(3+9*c,19,o):mix(2.5,7,o),k=c<0?4*c-3-20*o:4*c,sy=Y+(c<0?5+7*o:0),d=q=>`M${X} ${sy}q${W/2} ${k} ${W} 0q-2 ${q} ${-W/2} ${q}t${-W/2} ${-q}z`,[a,b]=m.children;
 a.setAttribute('d',d(h));b.setAttribute('d',d(c>0&&o<.12?h:Math.min(h*.42,5)));m.setAttribute('transform',`translate(${look*3} 0)`);
 f.querySelectorAll('.ey').forEach(e=>{e.style.transform=`translate(${look*4.5}px,0) scale(${eye},${Math.max(.08,eye*(1-bl))})`;e.style.transformBox='fill-box';e.style.transformOrigin='50% 50%'});
 [0,1].forEach(n=>{const b=f.querySelector('.bw'+n);b.setAttribute('transform',`translate(${look*3} ${-brow*9}) rotate(${(n?1:-1)*wor*17} ${n?15:-11} -74)`)});
 f.querySelector('.hd').setAttribute('transform',`translate(${hx} ${hy}) rotate(${tilt} 0 0)`)}
const blink=(t,n)=>{const q=(t+n*1.37)%3.1;return q<.14?1-Math.abs(q-.07)/.07:0};
// Arnav's arm: from the shoulder to the hand, the elbow bends outwards
function armTo(id,L,x,y,bend=26){const g=$('f-'+id).querySelector(L?'.aL':'.aR'),sx=L?-38:39,sy=-192,dx=x-sx,dy=y-sy,l=Math.hypot(dx,dy)||1,s=L?1:-1,bx=(sx+x)/2-s*bend*Math.abs(dy)/l-s*8,by=(sy+y)/2+bend*Math.abs(dx)/l;
 g.children[0].setAttribute('d',`M${sx} ${sy}Q${bx} ${by} ${x} ${y}`);g.children[1].setAttribute('cx',x);g.children[1].setAttribute('cy',y)}
function raise(k,v,kind=k){const [u,d]=ARM[kind],[a,b,c,e,f,g,h,j,l,m,x,y,q]=u.map((z,n)=>+(d[n]+(z-d[n])*v).toFixed(2)),G=document.querySelector('#f-'+k+' .arm'),P=G.querySelectorAll(':scope>path');
 P[0].setAttribute('d',`M${a} ${b}Q${c} ${e} ${f} ${g}`);if(P[1])P[1].setAttribute('d',`M${a} ${b}Q${h} ${j} ${l} ${m}`);G.querySelectorAll('.ah').forEach(z=>z.setAttribute('transform',`translate(${x} ${y}) rotate(${q})`))}
const put=(id,x,y,s,r=0,sq=0)=>S(id,`translate(${x} ${y}) rotate(${r}) scale(${s*(1+sq)} ${s*(1-sq)})`);

// ---- scene 1: the salary arrives, and six things grab it, one on every beat
const COL=['#FFF3D6','#D7A94B','#087F78','#F8E3B0','#122945','#B8862B','#CFE3EA','#0B1B32'],INK=['#0B1B32','#0B1B32','#fff','#0B1B32','#fff','#0B1B32','#0B1B32','#fff'];
const LEFT=IT.reduce((a,v)=>[...a,a[a.length-1]-v],[30000]);
function money(t){
 const n=t<T0?-1:Math.min(5,Math.floor((t-T0)/B)),z=t>=SL,st=z?7:n+1,since=z?t-SL:t-(T0+n*B);
 $('b0').setAttribute('fill',COL[Math.max(0,st-1)]);$('b1').setAttribute('fill',COL[st]);$('b1').setAttribute('r',st?1500*out(cl(since/.3)):0);
 const ink=st&&since>.04?INK[st]:INK[Math.max(0,st-1)];$('nt').setAttribute('fill',ink);
 show('spd',n>=0&&!z);S('spd',`translate(${-((t*2600)%900)+200} 0)`);
 // the number
 const v=t<T0?30000*out(seg(t,2.25,2.85)):n<0?30000:mix(LEFT[n],LEFT[n+1],out(cl(since/.28)));
 $('nt').textContent='₹'+(z?0:Math.round(v/10)*10).toLocaleString('en-IN');
 const jolt=n>=0&&!z?hit(t,T0+n*B,.4):0;
 if(!z){const up=inn(seg(t,SL-.28,SL-.05));put('num',490+jolt*16,mix(470,-300,up),(t<T0?back(seg(t,2.2,2.45)):1),jolt*3,jolt*.1)}
 else{const q=seg(t,SL,SL+.09);put('num',490,mix(-200,500,inn(q)),1.75,-4,q<1?-.12:hit(t,SL+.09,.5)*.22)}
 // the calendar runs from the 1st to the 20th
 const d=z?20:t<T0?1:Math.min(20,1+Math.floor(19*seg(t,T0,SL-.2)));$('day').textContent=d;const fl=t>T0&&!z?Math.abs(Math.sin((t-T0)*24)):0;
 S('cal',`translate(92 ${72+fl*7}) rotate(${fl*2.5-1})`);
 // the phone buzzes, the message pops out, then the number jumps up in its place
 const buzz=seg(t,.5,.56)*(1-seg(t,1,1.1)),pq=out(seg(t,0,.32)),go=inn(seg(t,2.02,2.26));put('bp',580+Math.sin(t*150)*9*buzz,mix(mix(1400,500,pq),1500,go),1,-5+Math.sin(t*120)*2.5*buzz);
 [0,1].forEach(k=>{show('bz'+k,buzz>0&&Math.sin(t*38+k*2)>-.3);put('bz'+k,580,500,1,-5)});
 for(let i=0;i<5;i++)show('u'+i,false);put('msg',580,mix(430,-220,go),back(seg(t,.62,.88))+hit(t,.88,.4)*.05,hit(t,.7,.5)*4);show('num',t>2.18);show('cal',true);
 // each thing swoops in, bumps the number and carries its share away
 for(let i=0;i<6;i++){const h=T0+i*B,on=t>h-.3&&t<h+.5;show('i'+i,on);show('t'+i,t>h&&t<Math.min(h+B,SL-.1));if(on){const s=i%2?-1:1,q=t<h?inn(seg(t,h-.3,h)):0,e=t>h?inn(seg(t,h+.05,h+.45)):0;
   const x=t<h?mix(s>0?-260:1100,490-s*120,q):mix(490-s*120,s>0?-420:900,e),y=t<h?mix(-260,430,q):mix(430,s>0?800:1250,e)-160*Math.sin(Math.PI*e);put('i'+i,x,y,1.25,mix(-40*s,8*s,q)-e*120*s,t>h?hit(t,h,.3)*.2:-.08)}
  if(t>h)put('t'+i,490,690,back(seg(t,h,h+.2)),-2)}
 // Arnav
 const read=t<1.25,joy=t<T0-.1,wor=cl((n+1)/5),hop=joy?Math.abs(Math.sin((t-1.25)*Math.PI/.42))*46*seg(t,1.25,1.35)*(1-seg(t,3.3,3.45))+26*Math.sin(seg(t,.55,.8)*Math.PI):0,sh=z?hit(t,SL+.09,.45)*20:0;
 const lean=read?-1:joy?Math.sin(t*9)*3:z?-2:-6-jolt*5;S('f-m',`translate(${1165+(z?0:-jolt*14)} ${1160-hop+(z?30*out(seg(t,SL,SL+.2)):0)}) rotate(${lean}) scale(${2.65*(1+(z?hit(t,SL+.09,.4)*.05:0))} ${2.65*(1-(z?hit(t,SL+.09,.4)*.07:0))})`);
 const grab=n>=0&&!z?Math.exp(-since*5):0;
 if(joy){const u=seg(t,1.25,1.45);armTo('m',1,mix(-30,-86,u),mix(-126,-262+Math.sin(t*22)*8,u));armTo('m',0,32,-140);S('mph','translate(0 0)')}
 else if(!z){const a=n%2,r=mix(-70,-128,grab),y=-205-Math.sin(since*18)*18;armTo('m',1,a?r:-92,a?y:-150+since*30,18);armTo('m',0,a?86:40-90*grab,a?-170:-196,20);S('mph',`translate(${a?54:-8+-40*grab} ${a?-30:-56}) `)}
 else{const u=out(seg(t,SL+.1,SL+.5));armTo('m',1,mix(-90,-56,u),mix(-150,-112,u),12);armTo('m',0,mix(60,56,u),mix(-190,-112,u),12);S('mph',`translate(${mix(20,26,u)} ${mix(-50,28,u)}) rotate(0)`)}
 face('m',read?{o:t>.6?.45*back(seg(t,.62,.8)):0,c:.7,brow:t>.6?1.1:0,eye:t>.6?1.25:1,look:t>.5?-1:.2,bl:t<.5?blink(t+2.9,0):0,tilt:t>.5?-5:0}:joy?{o:.75+.25*Math.sin(t*14),c:1,brow:1,eye:1.05,look:-.5,tilt:Math.sin(t*9)*5}:z?{o:t<SL+.45?.55:.05,c:-1,wor:1,brow:.6,eye:t<SL+.45?1.35:1,look:t<SL+.5?-1:0,bl:Math.max(seg(t,SL+.55,SL+.6)-seg(t,SL+.62,SL+.68),seg(t,SL+.74,SL+.79)-seg(t,SL+.81,SL+.87)),tilt:t<SL+.5?-4:5,hy:4*seg(t,SL,SL+.3)}:{o:.35+.5*grab,c:n<1?.4:-.8,wor,brow:.8,eye:1+.3*grab,look:-1,tilt:-7-grab*7,hx:-3});
 [0,1,2].forEach(k=>{const q=((t*1.9+k*.33)%1),on=n>=3&&!z;show('d'+k,on);if(on)put('d'+k,1080+k*85+(k-1)*50*q,300-60*Math.sin(q*Math.PI)+q*90,2,(k-1)*25)});
 S('mon',z?`translate(${sh*Math.cos(t*70)} ${sh})`:`translate(${jolt*5} ${jolt*8})`)}

// ---- scene 2: the train. The camera: middle of the picture and zoom
const CAM=[[A-.4,[800,500,3]],[A,[800,500,3]],[A+1.1,[800,560,2.05]],[A+4.63,[800,540,2.25],q=>q],[A+4.82,[800,480,2.9],out],[Gt-.1,[800,480,2.95],q=>q],[Gt+.16,[590,530,2]],[Gt+2.2,[590,525,2.1],q=>q],[Gt+2.6,[800,450,1],io],[Mt-.12,[800,455,1.04],q=>q],[Mt+.16,[1110,520,2.05]],[Mt+2.2,[1110,505,2.3],q=>q],[Mt+3.2,[1110,480,2.7]]];
const cam=t=>{const [x,y,z]=key(t,CAM);return [Math.max(800-1600*z+800,Math.min(0,800-x*z)),Math.max(900-900*z,Math.min(0,450-y*z)),z]};
const FS=1.75,FY=945,wp=(k,x,y)=>[PX[k]+x*FS,FY+y*FS];
function train(t){const [cx,cy,z]=cam(t),[px]=cam(t-1/30),bl=Math.abs(t-Gt)<.3||Math.abs(t-Mt)<.3?Math.min(40,Math.abs(cx-px)*.16):0;S('cam',`translate(${cx} ${cy}) scale(${z})`);$('mbg').setAttribute('stdDeviation',bl.toFixed(1)+' 0');bl>3?$('car').setAttribute('filter','url(#mb)'):$('car').removeAttribute('filter');
 S('mv',`translate(${-(t*150)%1600} 0)`);const bob=Math.abs(Math.sin(t*Math.PI/B))*-3;
 // everybody
 const a=t-A,g=t-Gt,m=t-Mt,va=talk('02-a',A,t),vg=talk('03-g',Gt,t),vm=talk('w01-m',Mt,t),again=a>4.75&&g<0,all=g>2.35;
 const stand=(k,r=0,dy=0,sq=0,dx=0)=>S('f-'+k,`translate(${PX[k]+dx} ${FY+bob+dy}) rotate(${r}) scale(${FS*(1+sq)} ${FS*(1-sq)})`);
 // Arnav: turns the empty wallet over and shakes it, a moth flies out, sits on his nose. Again!
 const shk=(a>1&&a<2.1)||(a>3&&a<3.75)?Math.sin(a*42)*9:0,flip=io(seg(a,.75,1)),w=again?out(seg(a,4.76,4.93)):0;
 let L1=[-20,-128],R1=[24,-128];if(shk){L1[1]+=shk;R1[1]+=shk}L1=[mix(L1[0],-84,w),mix(L1[1],-238+Math.sin(t*30)*5,w)];R1=[mix(R1[0],86,w),mix(R1[1],-238-Math.sin(t*30)*5,w)];
 if(g>.2){const u=io(seg(g,.2,.6));L1=[mix(-84,-28,u),mix(-238,-126,u)];R1=[mix(86,30,u),mix(-238,-126,u)]}
 if(m>.3){const u=back(seg(m,.3,.6));R1=[mix(30,46,u),mix(-126,-150,u)]}
 armTo('a',1,...L1,again?10:30);armTo('a',0,...R1,again?10:30);
 stand('a',again?0:Math.sin(t*2.2)*1.2,again?-14*Math.abs(Math.sin((a-4.76)*9))*(1-seg(a,4.8,5.5)):0,again?hit(a,4.8,.4)*-.05:0);
 const down=(a>1&&a<2.2)||(a>2.9&&a<3.8);
 face('a',m>-.05?{c:1,o:0,look:1,brow:.5,bl:blink(t,0),tilt:3}:all?{c:-.2,look:-.6,brow:.6,wor:.5,eye:1.15,tilt:-4}:g>0?{c:-1,look:-1,wor:.8,bl:blink(t,1),tilt:-3+Math.sin(t*3)}:{o:va*.95,c:a<3.4?-1:-.5,wor:1,brow:again?1:.3,look:down?0:a>2.2&&a<2.9?-1:a>3.8&&a<4.7?1:0,eye:again?1.25:1,bl:blink(t,0),tilt:again?0:down?9:Math.sin(a*2.5)*4,hy:down?6:0});
 {const [x,y]=wp('a',again||g>0?120:2,again||g>0?-60+400*inn(seg(a,4.78,5.3)):-128);put('w-a',x,y+(shk*FS),FS*.9,180*flip+shk*.8);show('w-a',a<5.35)}
 // Gurpreet leans in; then all of them take out a wallet, turn it over and shake it: empty too
 const gi=out(seg(g,-.1,.25)),order={gurpreet:0,farida:.13,thomas:.26,meera:.39};raise('gurpreet',g>0&&g<2.3?.9+.1*Math.sin(t*11):Math.max(0,1-seg(g,2.3,2.5)));
 stand('gurpreet',g>0?mix(-6,5,gi)+Math.sin(t*6)*1.5*(vg>.1):0,g>0?-26*Math.sin(seg(g,0,.4)*Math.PI):0,0,g>0?20*gi:0);
 face('gurpreet',{o:g>0?vg*.95:0,c:g>0?1:.3,brow:g>0&&g<1.1?1:.2,look:g>0?(all?0:1):.6,bl:blink(t,2),tilt:g>0?Math.sin(t*6)*4*(vg>.1)+(all?0:5):0});
 for(const k in order){const q=g-2.55-order[k],[x,y]=wp(k,k=='meera'?6:0,-148);show('w-'+k,q>0&&m<.1);{const tip=io(seg(g,3.35,3.6)),sh=g>3.6?Math.sin(g*42)*9:0;put('w-'+k,x,y-30*Math.sin(cl(q/.3)*Math.PI)+sh,FS*.95*back(cl(q/.22)),180*tip+sh)}
  if(k!='gurpreet'){stand(k,Math.sin(t*2+x)*1,q>0?-20*Math.sin(cl(q/.3)*Math.PI):0);if(k!='meera'||m<-.05)face(k,{c:q>.3?.3:g<0?.3:1,o:q>.3?.25:0,brow:q>.2?1:0,eye:q>.2?1.2:1,look:m>0?(PX[k]<1100?1:-1):g>0&&q<0?(PX[k]<500?1:-1):0,bl:blink(t,x),tilt:q>.2?Math.sin(t*4+x)*4:0});if(k=='farida')raise(k,0)}}
 // Meera jumps up with the magnifier; one enormous eye
 if(m>-.05){const j=out(seg(m,0,.3)),go=io(seg(m,1.95,2.3));raise('meera',back(seg(m,.05,.4)));stand('meera',mix(0,-3,j)+vm*2+go*6,-44*Math.sin(cl(m/.42)*Math.PI),hit(m,.42,.3)*.06);
  face('meera',{o:vm*.95,c:1,brow:.9,look:go?0:-.7*(m<.5),eye:1.05,tilt:-5+Math.sin(t*8)*3*(vm>.1)+go*5,bl:0})}else raise('meera',0);
 const gm=back(seg(m,.35,.65));show('mg',m>.35&&m<2.42);{const [x,y]=wp('meera',mix(90,18,gm),mix(-200,-264,gm)+(-44*Math.sin(cl(m/.42)*Math.PI))/FS);put('mg',x+vm*3,y+bob,FS*1.05*gm+.01,Math.sin(t*7)*4);const e=1.05+.12*Math.sin(t*9);S('eye',`translate(${Math.sin(t*3.2)*7} 0) scale(${e} ${m>1.35&&m<1.47?.12:e})`)}
}

// ---- scene 3: through the glass, into the title
function title(t){const q=t-(Mt+2.4),k=t-Tt,r=inn(seg(q,0,.72)),[cx,cy,z]=cam(Mt+2.4),[x,y]=wp('meera',18,-264),x0=cx+x*z,y0=cy+y*z,X=mix(x0,800,io(seg(q,0,.6))),Y=mix(y0,450,io(seg(q,0,.6))),s=mix(FS*1.05*z,42,r);
 $('hc').setAttribute('cx',X);$('hc').setAttribute('cy',Y);$('hc').setAttribute('r',q<0?0:25*s);show('big',q>=0&&q<.8);S('big',`translate(${X} ${Y}) scale(${s})`);
 const j=hit(k,1.2,.4)*12+hit(k,1.8,.45)*20;S('ti',`translate(0 ${j})`);
 S('trn',`translate(${mix(-1500,1800,seg(k,-.35,1.75))} 788) scale(.82)`);
 const pop=(id,x,y,t0)=>{const u=seg(k,t0,t0+.13);show(id,k>=t0);S(id,`translate(${x} ${y}) scale(${mix(1.7,1,out(u))}) rotate(${hit(k,t0+.13,.4)*1.5})`)};
 pop('x0',150,250,.08);pop('x1',140,420,1.15);pop('x2',140,590,1.72);
 // the salary itself: hides behind the passing train, tiptoes, gets spotted, runs for it
 const run=inn(seg(k,2.68,3.5)),tip=seg(k,1.35,2.2),eep=k>2.4&&k<2.68,x1=1090+tip*50,wx=x1+run*900,step=run>0?k*42:k*15;show('coin',k>.6);
 put('coin',wx,648-(eep?70*Math.sin((k-2.4)/.28*Math.PI):run>0?Math.abs(Math.sin(step))*34:Math.abs(Math.sin(step))*10*(tip>0&&tip<1)),2,run>0?14:eep?0:-4,eep?-.1:0);
 const l=run>0?Math.sin(step)*26:tip>0&&tip<1?Math.sin(step)*9:0;$('lg').setAttribute('d',`M-20 52L${-20+l} 82h12M16 52L${16-l} 82h12`);S('cp2',eep?'translate(-7 -4)':run>0?'translate(6 0)':`translate(${tip<.55?-6:6} 1)`);S('ce',eep?'translate(0 -8) scale(1.25)':'');
 const mv=io(seg(k,1.95,2.38)),ch=inn(seg(k,2.8,3.6));show('mt',k>1.9);S('mt',`translate(${mix(1900,1140,mv)+ch*900} ${mix(150,640,mv)+Math.sin(k*20)*10*ch}) scale(7) rotate(${mix(40,0,mv)})`)}

// ==== the rest of the film ====
const W=(n,o)=>{let a=AT[n];for(const [p,q] of CUT[n]||[[0,99]]){if(o<=q)return a+Math.max(0,o-p);a+=q-p}return a};
const K={n:'#0B1B32',d:'#122945',t:'#0B9B91',k:'#087F78',m:'#75DDB8',g:'#D7A94B',f:'#B8862B',w:'#E7FAF1',cr:'#FFF3D6',y:'#F8E3B0',s:'#CFE3EA'};
// the background changes with a circle that grows: [time, colour, x, y]
function wipe(id,t,L){let n=0;while(n<L.length-1&&t>=L[n+1][0])n++;const [t0,c,x,y]=L[n],b=$(id+'1');$(id+'0').setAttribute('fill',n?L[n-1][1]:c);b.setAttribute('fill',c);b.setAttribute('cx',x||800);b.setAttribute('cy',y||450);b.setAttribute('r',n?1900*out(seg(t,t0,t0+.4)):1900)}
const F=(id,x,y,s,r=0,sq=0)=>{show('f-'+id,true);put('f-'+id,x,y,s,r,sq)},off=(...a)=>a.forEach(i=>show('f-'+i,false));
const T=(n,t)=>talk(n,AT[n],t),hop=(t,t0,d,h)=>h*Math.sin(seg(t,t0,t0+d)*Math.PI);
// someone jumps in from below and lands with a squash
const jump=(t,t0,d=.32)=>({y:mix(1100,0,out(seg(t,t0,t0+d)))-hop(t,t0+d*.4,d,40),q:hit(t,t0+d*1.25,.35)*.06});
const restA=(id,v=0)=>{armTo(id,1,mix(-30,-62,v),mix(-126,-150,v),12);armTo(id,0,mix(32,66,v),mix(-130,-150,v),12)};
const cheer=(id,t,u=1)=>{armTo(id,1,mix(-30,-84,u),mix(-126,-256+Math.sin(t*24)*9,u));armTo(id,0,mix(32,86,u),mix(-130,-256-Math.sin(t*24)*9,u))};
const pops=(id,x,y,s,t,t0,r=0)=>{show(id,t>=t0);if(t>=t0)put(id,x,y,s*back(seg(t,t0,t0+.24)),r+hit(t,t0+.12,.4)*5)};

// ---- the chai
const c1=C0,cYear=AT['w04-m'],cSum=W('w04-m',6.95),cWhat=AT['w05-a'],cGoa=W('w05-a',.9),cTh=AT['w06-t'],cNum=W('w06-t',2.62);
function chai(t){wipe('cb',t,[[c1,K.y],[cYear-.12,K.t,1200,500],[cSum,K.n,520,500],[cWhat-.12,K.cr,1180,450],[cTh-.18,K.m,300,500]]);
 off('cf','cm','ct2','ca');['cg','ct','cy','cs','cn','cc','cl','gp'].forEach(i=>show(i,false));const v=t>=cYear-.1&&t<cWhat-.1;ROW.forEach((_,i)=>show('p'+i,false));
 if(t<cYear+.15){const j=jump(t,c1+.05),tiny=W('w03-f',4.8),q=back(seg(t,tiny,tiny+.3)),vf=T('w03-f',t),ex=inn(seg(t,cYear-.12,cYear+.12));
  F('cf',1190+ex*900,1130+j.y,2.5,-3+vf*2+(q?4:0),j.q);raise('cf',t<tiny?.85+.1*Math.sin(t*9):1-seg(t,tiny,tiny+.25),'farida');
  face('cf',{o:vf*.95,c:1,look:-1,brow:t<c1+.95?1:q?.9:.2,eye:q?1.12:1,tilt:q?9:-5+Math.sin(t*7)*3*(vf>.1),bl:blink(t,2)});
  show('cg',t<cYear);const s=back(seg(t,c1+.12,c1+.42))*mix(1.25,.36,q);put('cg',480,mix(700,640,q),s*(1-ex),0,hit(t,tiny+.2,.4)*.12);
  pops('ct',480,150,1,t,W('w03-f',2.3),-2);
  show('cl',t<tiny+.3);const li=io(seg(t,c1+.3,c1+.75)),lo=inn(seg(t,tiny-.1,tiny+.3));S('cl',`translate(${mix(1900,400,li)+Math.sin(t*2.6)*60*li-lo*900} ${mix(80,520,li)+Math.cos(t*2.1)*46*li-lo*500}) scale(6.4) rotate(${mix(50,6,li)+Math.sin(t*2)*6})`)}
 if(v){const j=jump(t,cYear-.05),vm=T('w04-m',t),z=t>=cSum,f0=W('w04-m',1.2),f1=W('w04-m',5.9),sh=hit(t,cSum+.09,.5);
  F('cm',1270,1140+j.y-(z?hop(t,cSum+.1,.4,60):0),2.4,vm*2-2,j.q+(z?sh*.05:0));raise('cm',z?1:.55+.4*Math.sin(t*5),'meera');
  face('cm',{o:z?Math.max(vm*.95,.3):vm*.95,c:1,brow:z?1.2:.4,eye:z?1.25:1,look:z?-.8:-.6+.4*Math.sin(t*1.5),tilt:Math.sin(t*6)*3,bl:blink(t,1),hy:-3});
  let on=0;ROW.forEach(([x,y],i)=>{const l=f0+.3+(f1-f0-.3)*Math.pow(i/(ROW.length-1),.62);if(t<l-.32)return;on=i+1;show('p'+i,true);const q=inn(seg(t,l-.32,l)),b=z?Math.abs(hit(t,cSum+.09+x*.00008,.6))*(765-y)*.13:0;put('p'+i,x+Math.sin(i*7)*160*(1-q),mix(y-1000,y,q)-b+hit(t,l,.2)*-5,1,(1-q)*(i%2?50:-50)+(z?Math.sin(t*24+i)*3*seg(t,cSum,cSum+.05)*(1-seg(t,cSum+.5,cSum+1)):0),t>l?hit(t,l,.22)*.12:0)});
  const d=Math.round(mix(1,365,seg(t,f0,f1)));pops('cy',520,z?95:110,z?.8:1,t,cYear+.12);$('cyt').textContent=z?'₹150 × 365 days':'Day '+d;$('cyt').setAttribute('font-size',z?64:80);
  if(z){show('cs',true);const q=seg(t,cSum,cSum+.09);put('cs',540,mix(-250,520,inn(q)),1.05,-5+sh*2,q<1?-.1:sh*.18)}
  S('clue',`translate(${sh*14} ${sh*20})`)}else S('clue','');
 if(t>=cWhat-.1){const a=t-cWhat,th=t>=cTh-.1,j=jump(t,cWhat-.12,.24),va=T('w05-a',t),vt=T('w06-t',t),got=t>cTh+1.35,gq=back(seg(t,cGoa-.08,cGoa+.25)),fall=inn(seg(t,cTh-.45,cTh-.02));
  F('ca',1190,1150+j.y+(got?-hop(t,cTh+1.35,.35,40):0),2.5,th?0:-hit(t,cWhat,.5)*4,j.q);
  if(got)restA('ca',.3);else if(!th&&a<.8)cheer('ca',t,out(seg(a,0,.15))*(1-seg(a,.55,.8))*.8);else restA('ca');
  if(got)armTo('ca',1,-52,-172,20);
  face('ca',th?got?{c:1,o:t>cNum+.4?.3:.1,brow:.7,look:-.7,eye:1.05,bl:blink(t,0),tilt:-4}:{c:-1,o:0,wor:.9,look:-1,bl:blink(t,2),tilt:-6,hy:5}:{o:Math.max(va*.95,a<.6?.7:0),c:-1,wor:1,brow:1,eye:a<.7?1.45:1.15,look:a<.75?0:-1,tilt:fall?-9:-3,hy:fall*8});
  if(!th||fall<1){show('gp',t>cGoa-.08);put('gp',mix(-600,490,gq),mix(60,190,gq)+fall*900,1,-6+Math.sin((t-cGoa)*7)*7*Math.exp(-(t-cGoa)*1.1)+fall*50)}
  if(th){const j2=out(seg(t,cTh-.1,cTh+.22)),q=seg(t,cTh+.7,cTh+1.35);F('ct2',mix(-420,390,j2),1130,2.4,mix(16,2,j2)+vt*2);face('ct2',{o:vt*.95,c:1,look:.9,brow:.4,tilt:Math.sin(t*6)*3*(vt>.1)+3,bl:blink(t,2)});
   show('cc',t>cTh+.15);put('cc',mix(560,1050,io(q)),mix(700,690,q)-Math.sin(q*Math.PI)*330,1.35*back(seg(t,cTh+.15,cTh+.4)),q>0&&q<1?q*360:Math.sin(t*3)*3);pops('cn',800,170,1,t,cNum-.05,-2)}}
}

// ---- nobody taught us
const s1=AT['07-a']-.17,s2=AT['09-t']-.12,s3=AT['11-g']-.15,s4=AT['12-m']-.18,sEnd=AT['17-n']-.2,wd=[1.84,2.94,4.24].map(o=>W('11-g',o)),flip=W('12-m',3.05),noC=W('09-t',5.95);
function school(t){wipe('sb',t,[[s1,K.g],[s2,K.w,1250,500],[s3,K.y,800,500],[s4,K.k,1200,450]]);off('st','sa','sg','sm');['bd','bu','sl','wo0','wo1','wo2'].forEach(i=>show(i,false));for(let i=0;i<7;i++)show('q'+i,false);S('sch','');
 if(t<s2+.05){const a=t-AT['07-a'],j=jump(t,s1),v=T('07-a',t),why=a>1.8;F('sa',800,1200+j.y-(why?hop(t,AT['07-a']+1.85,.4,50):0),2.8,Math.sin(t*3)*1.5,j.q);
  if(why)cheer('sa',t*.25,.62*out(seg(a,1.8,2.05)));else restA('sa',.4);face('sa',{o:v*.95,c:why?-1:.2,wor:why?1:.4,brow:1,eye:1.15,look:a<.6?0:why?Math.sin(a*5):-.8,tilt:why?Math.sin(a*5)*6:7,bl:blink(t,0)});
  [[230,240],[1370,220],[420,520],[1230,520],[140,640],[1470,660],[560,170]].forEach(([x,y],i)=>pops('q'+i,x,y+Math.sin(t*4+i)*14,1+(i%3)*.25,t,AT['07-a']+(i<2?.75+i*.2:1.85+(i-2)*.2),(i%2?14:-14)))}
 else if(t<s3){const v=T('09-t',t),dn=out(seg(t,s2,s2+.35)),z=t>=noC,sh=hit(t,noC+.08,.6);show('bd',true);
  $('bd').setAttribute('transform',`translate(90 ${mix(-760,48,dn)-hop(t,s2+.35,.2,16)}) rotate(${(z?5*back(seg(t,noC+.08,noC+.4))+sh*3:0)} 40 20) scale(.92)`);
  [1.35,2.04,2.7,4.5].forEach((o,i)=>{const k=W('09-t',o)-.05;show('bi'+i,t>k);const q=out(seg(t,k,k+.16));S('bi'+i,`translate(${(1-q)*-60} 0)`)});
  show('bi4',z);if(z){const q=inn(seg(t,noC,noC+.09));put('bi4',640,562,mix(2,.62,q))}
  F('st',1270,1130+mix(900,0,out(seg(t,s2+.05,s2+.35)))-hop(t,W('09-t',1.35),.2,18)-hop(t,W('09-t',2.04),.2,18)-hop(t,W('09-t',2.7),.2,18),2.4,z?3:-2+v*2,z?sh*.05:0);
  face('st',{o:v*.95,c:z?-.3:1,look:-.9,brow:z?1:.3,wor:z?.5:0,tilt:z?6:Math.sin(t*6)*3*(v>.1)-3,bl:blink(t,2)})}
 else if(t<s4){const v=T('11-g',t),j=jump(t,s3),lost=W('11-g',9.15),n=wd.filter(w=>t>=w+.09).length,sh=Math.max(...wd.map(w=>Math.abs(hit(t,w+.09,.4)))),lo=out(seg(t,lost,lost+.3));
  F('sg',800,1045+j.y+(n>2?26:0)+lo*105,2.35,n==1?7*Math.exp(-(t-wd[0])*2):n==2?-7*Math.exp(-(t-wd[1])*2):0,j.q+sh*.05);raise('sg',n<3?.7+.3*Math.sin(t*9):0,'gurpreet');
  face('sg',{o:v*.9,c:n?.1:1,wor:n/3,brow:.6,eye:n>2?1.3:1.05+.1*n,look:lost<t?Math.sin((t-lost)*9):n<1?.2:n==1?-1:n==2?1:0,tilt:Math.sin(t*6)*2,bl:blink(t,2)});
  [[395,640,-5],[1205,640,5],[800,668,0]].forEach(([x,y,r],i)=>{const q=seg(t,wd[i]-.12,wd[i]+.09);show('wo'+i,t>wd[i]-.12);put('wo'+i,x,mix(-250,y,inn(q)),1.08,r+hit(t,wd[i]+.09,.4)*3,q<1?-.1:hit(t,wd[i]+.09,.35)*.14)});
  if(t>lost)[[340,300],[1260,300],[520,170],[1090,170]].forEach(([x,y],i)=>pops('q'+i,x,y,1,t,lost+i*.09,i%2?14:-14));S('sch',`translate(0 ${sh*16})`)}
 else{const v=T('12-m',t),j=jump(t,s4),q=io(seg(t,flip,flip+.36)),f=Math.cos(q*Math.PI),b=back(seg(t,s4+.12,s4+.4)),z=q>.5;show('bu',true);
  S('bu',`translate(520 ${370+Math.sin(t*3)*8}) scale(${b*Math.max(.02,Math.abs(f))} ${b}) rotate(${z?3:-3})`);show('bu1',!z);show('bu2',z);
  F('sm',1270,1140+j.y-hop(t,flip+.2,.35,40),2.4,-3+v*2,j.q);raise('sm',.6+.35*back(seg(t,flip-.3,flip)),'meera');face('sm',{o:v*.95,c:z?.6:.2,look:-1,brow:z?1.2:.1,wor:z?0:.35,eye:z?1.2:1,tilt:z?7:-6,bl:blink(t,1)});
  const li=io(seg(t,flip-.75,flip-.2));show('sl',t>flip-.75);S('sl',`translate(${mix(1800,560,li)+Math.sin(t*5)*40} ${mix(200,350,li)}) scale(5.4) rotate(${mix(40,4,li)})`)}}

// ---- one small step at a time
const e0=sEnd,hops=[7.1,7.5,7.84,8.14].map(o=>W('17-n',o)-.12),learn=W('17-n',5.72),SX=i=>780+i*200,SY=i=>690-i*95;
function steps(t){wipe('eb',t,[[e0,K.cr]]);const n=hops.filter(h=>t>=h).length,v=T('17-n',t);
 for(let i=0;i<4;i++){const k=learn+i*.15,q=back(seg(t,k,k+.35));show('s'+i,t>k);S('s'+i,`translate(${SX(i)} ${mix(900,SY(i),q)})`)}
 let x=610,y=770,h=0,sq=0;hops.forEach((k,i)=>{const q=seg(t,k,k+.26);if(q>0){const px=i?SX(i-1):610,py=i?SY(i-1):770;x=mix(px,SX(i),q);y=mix(py,SY(i),q);h=Math.sin(q*Math.PI)*70;sq=q<1?-.05:hit(t,k+.26,.25)*.1}});
 const ok=t>e0+1.15,top=n==4&&t>hops[3]+.26;F('ea',x,y-h,1.12,n&&!top?6:0,sq);if(top)cheer('ea',t);else restA('ea',n?1:0);face('ea',{c:ok?1:-1,o:top?.9:n?.4:0,wor:ok?0:1,brow:ok?.8:0,look:n?1:ok?-.8:0,bl:blink(t,0),hy:ok?0:5,tilt:ok?0:5});
 [['ef',90,'farida'],['et',230,'thomas'],['eg',360,'gurpreet'],['em',490,'meera']].forEach(([id,X,k],i)=>{const t0=e0+.35+i*.14,q=out(seg(t,t0,t0+.4));F(id,mix(-300,X,q),770-Math.abs(Math.sin(q*Math.PI*2))*50*(1-q*.3)-(n?Math.abs(Math.sin((t-hops[0])*9+i))*24:0),1.12,(1-q)*12,0);
  if(ARM[k])raise(id,n?.9+.1*Math.sin(t*14+i):0,k);face(id,{c:1,o:n?.5+.3*Math.sin(t*12+i):.05,look:1,brow:n?.8:.2,bl:blink(t,i)})});
 show('fl',t>hops[2]);put('fl',SX(3)+70,SY(3),back(seg(t,hops[2],hops[2]+.3)),Math.sin(t*5)*3)}

// ---- the promise
const p0=AT['w07-n']-.25,p1=W('w07-n',1.95),p2=W('w07-n',4.3);
function coin(id,l,e,pu,x,y,s,step,run,eep=0){put(id,x,y-(eep?eep*50:Math.abs(Math.sin(step))*(run?30:9)),s,run?13:-3,eep*-.08);const k=Math.sin(step)*(run?26:9);$(l).setAttribute('d',`M-20 52L${-20+k} 82h12M16 52L${16-k} 82h12`);S(pu,`translate(${run?6:4} 0)`);S(e,'')}
function promise(t){wipe('rb',t,[[p0,K.n],[p1,K.k,300,800],[p2,K.cr,800,800]]);const at=t<p1?0:t<p2?1:2,st=[p0+.2,p1,p2][at];[1,2,3].forEach(i=>show('r'+i,at==i-1));const q=back(seg(t,st,st+.26));S('r'+(at+1),`translate(${800*(1-q)} ${280*(1-q)}) scale(${q})`);
 const kick=W('w07-n',1.12);[0,1,2].forEach(i=>{show('ta'+i,at==0);const b=back(seg(t,p0+.3+i*.12,p0+.6+i*.12)),k=seg(t,kick+i*.09,kick+.55+i*.09);put('ta'+i,420+i*380+(i-1)*900*k,610-Math.sin(k*Math.PI*.8)*500+k*k*500,1.25*b,(i-1)*7+Math.sin(t*7+i)*5+k*(i%2?500:-500))});
 off('ra');show('rc',at>0);if(at==1){const w=seg(t,p1+.05,p1+1.3);coin('rc','rl','re','rp',mix(-150,800,w),600,2.4,w<1?t*13:0,false,w>=1?Math.abs(Math.sin((t-p1-1.3)*7)):0)}
 if(at==2){const j=jump(t,p2+.02);F('ra',640,1130+j.y-Math.abs(Math.sin((t-p2)*7))*26,1.9,-3,j.q);cheer('ra',t,back(seg(t,p2+.2,p2+.45)));face('ra',{c:1,o:.7,brow:1,look:.8,tilt:5});coin('rc','rl','re','rp',mix(800,980,out(seg(t,p2,p2+.3))),640,2.4,0,false,Math.abs(Math.sin((t-p2)*7+1)))}}

// ---- the ride: the camera races along one long street and brakes at every stop
const RD=['w08-n','w09-a','w10-m','w11-f','w12-g','w13-t','w14-n'],RT=RD.map(n=>AT[n]),PWD=1700,rEnd=AT.later-.1;
const RC=[[RT[0]-.4,0]];RT.forEach((a,i)=>{if(i){RC.push([a-.36,(i-1)*PWD+70]);RC.push([a+.1,i*PWD+20])}});RC.push([rEnd,6*PWD+70]);
const rx=t=>{let n=RC.findIndex(k=>k[0]>t);if(n<0)n=RC.length-1;n=Math.max(1,n);const [a,u]=RC[n-1],[b,v]=RC[n],q=seg(t,a,b);return mix(u,v,v-u>500?io(q):q)};
// what belongs to each stop stays hidden until the train gets there
const GAD={1:['nm1','pl1','f-r1','j0','j1','j2','jc0','jc1','jc2'],2:['nm2','pl2','f-r2','gr'],3:['nm3','pl3','f-r3','cd0','cd1','cr'],4:['nm4','pl4','f-r4','cu','rn'],5:['nm5','pl5','f-r5','tg','yr'],6:['nm6','pl6','f-ha','f-hm','f-hf','f-hg','f-ht','sg0','sg1','sg2']};
function rideOn(t){const x=rx(t),sp=x-rx(t-1/30),bl=Math.min(44,sp*.14);let n=0;while(n<6&&t>=RT[n+1]-.13)n++;S('rw',`translate(${-x} 0)`);bl>4?($('mbg').setAttribute('stdDeviation',bl.toFixed(1)+' 0'),$('rw').setAttribute('filter','url(#mb)')):$('rw').removeAttribute('filter');
 for(let i=0;i<7;i++)show('pn'+i,Math.abs(i*PWD-x)<PWD+20);for(const [i,ids] of Object.entries(GAD))ids.forEach(d=>show(d,n>=+i));S('rr',`translate(${-(x+t*260)%1564} 812)`);
 const whip=sp/200,first=RT[0];S('rt',`translate(${mix(-900,40,out(seg(t,first-.45,first+.35)))+whip*70} ${800-Math.abs(Math.sin(t*16))*4}) scale(.44) rotate(${-whip*1.6})`);
 show('dots',n>0);if(n){for(let k=0;k<6;k++){const on=k==n-1;put('do'+k,370+k*172,74,on?1+.55*back(seg(t,RT[n]-.05,RT[n]+.25)):1);$('do'+k).children[0].setAttribute('fill',k<n?K.g:'#fff')}$('dl').setAttribute('d',`M370 74H${370+172*Math.max(0,mix(n-2,n-1,io(seg(t,RT[n]-.13,RT[n]+.2))))}`)}
 if(n==0||x<PWD){const a=t-first;put('six',800,250,back(seg(a,-.1,.2)));for(let k=0;k<6;k++)pops('m'+k,150+k*262,560+(k%2?22:0),1,t,first+.12+k*.09)}
 const a=t-RT[n],w=o=>W(RD[n],o);
 if(n){const s=n<6?1.62:1.9,q=back(seg(a,-.05,.35));S('pl'+n,`translate(${n<6?600:520} ${mix(1100,n<6?655:690,q)}) scale(${s} ${s*(1+hit(t,RT[n]+.3,.4)*.08)})`);put('nm'+n,120,262,back(seg(a,-.05,.2)),-2)}
 if(n&&n<6){const v=T(RD[n],t),k=['','arnav','meera','farida','gurpreet','thomas'][n],j=jump(t,RT[n]-.06,.3),id='r'+n;F(id,1400,905+j.y-(n==2?0:hop(t,w(1.3),.35,34)),1.95,v*3-1,j.q);if(ARM[k])raise(id,.35+.6*Math.min(1,v*1.4),k);if(n==1){const u=back(seg(a,.75,1));armTo(id,1,mix(-30,-92,u),mix(-126,-215,u));armTo(id,0,32,-130)}
  const gl=[0,Math.sin(a*4)*.5-1,-1,-Math.cos(a*5),a>1.3?-.4:-1,-1][n],scared=n==2&&t>w(3);face(id,{o:v*.95,c:scared?.2:1,look:a<.6?0:gl,brow:scared?1.2:.4,eye:scared?1.2:1.02,tilt:Math.sin(t*6)*3*(v>.1)+(n==2&&a>1?(scared?8:-7):-2),bl:blink(t,n)})}
 if(n==1)[0,1,2].forEach(i=>{const X=150+i*178,k=RT[1]+.75+i*.22,q=back(seg(a,.1+i*.08,.4+i*.08));put('j'+i,X,555,q);const c=seg(t,k,k+.34),u=seg(t,k+.34,k+.6),h=[104,64,84][i]*out(u);$('jf'+i).setAttribute('y',-6-h);$('jf'+i).setAttribute('height',Math.max(0,h));show('jc'+i,c>0&&c<1);put('jc'+i,X,mix(200,480,inn(c)),1.1)});
 if(n==2){put('gr',90,312,back(seg(a,.1,.4)));const g=.62*io(seg(t,w(.8),w(2.7)))+.38*io(seg(t,w(2.95),w(3.7))),L=$('gl');L.setAttribute('stroke-dashoffset',1-g);L.setAttribute('stroke',g>.64?'#D9684A':K.k);const pt=L.getPointAtLength(L.getTotalLength()*g);S('gd',`translate(${pt.x} ${pt.y})`)}
 if(n==3){[0,1].forEach(i=>put('cd'+i,220+i*260,500,back(seg(a,.1+i*.1,.4+i*.1)),(i?4:-4)));const q=(1-Math.cos(Math.max(0,a-.7)*5))/2;pops('cr',220+260*q,480,3.2,t,RT[3]+.5)}
 if(n==4){show('rn',a>.25);S('rn',`translate(0 ${(t*1500)%137-60})`);S('cu',`translate(${mix(-400,330,out(seg(a,.1,.6)))} ${470+Math.sin(t*3)*8}) scale(1.35)`)}
 if(n==5){const y=[1,5,10,20][Math.min(3,Math.floor(Math.max(0,a-1)/.42))],g=seg(a,.9,2.5);put('tg',235,560,mix(.3,.82,io(g))*back(seg(a,.05,.3)));$('yt').textContent=y+(y>1?' years':' year');pops('yr',440,430,.9,t,RT[5]+.5)}
 if(n==6){['ha','hm','hf','hg','ht'].forEach((id,i)=>{const k=LEADS[i],t0=RT[6]+.15+i*.13,j=jump(t,t0,.3);F(id,765+i*188,850+j.y-(a>1.5?Math.abs(Math.sin(t*8+i))*22:0),1.3,Math.sin(t*4+i)*2,j.q);if(i)ARM[k]&&raise(id,a>1.4?.85+.15*Math.sin(t*12+i):0,k);else cheer(id,t,seg(a,1.4,1.6));face(id,{c:1,o:a>1.4?.55:.2,brow:.6,look:a<1.4?0:-.6,bl:blink(t,i)})});
  [0,1,2].forEach(i=>pops('sg'+i,272+(i%2?-14:14),375+i*98,.92,t,w(1.5)+i*.2,i%2?3:-3))}}
const LEADS=['arnav','meera','farida','gurpreet','thomas'];

// ---- a few months later: the same calendar, but this time some of it stays
const l0=AT.later-.1,l1=l0+1.35,lB=.42,l2=l1+.5+5*lB,LV2=[30000,16000,12000,10000,9000,8000],hide=AT['w16-g'],pull=W('w16-g',.62),l9=AT['w17-n']-.3;
function later(t){const cover=t<l1;show('lt',t<l1+.35);put('lx',800,480,back(seg(t,l0+.08,l0+.36)));$('lt').style.opacity=1-seg(t,l1,l1+.3);
 ['bp','msg','bz0','bz1','spd','d0','d1','d2'].forEach(i=>show(i,false));for(let i=0;i<6;i++){show('i'+i,false);show('t'+i,false);if(i<5)show('u'+i,false)}
 const s=t-l1-.5,n=s<0?-1:Math.min(4,Math.floor(s/lB)),z=t>=l2,C=[K.cr,K.w,K.y,K.s,K.w,K.m,K.g],st=z?6:n+1,since=z?t-l2:s-n*lB;$('b0').setAttribute('fill',C[Math.max(0,st-1)]);$('b1').setAttribute('fill',C[st]);$('b1').setAttribute('r',st>0?1500*out(cl(since/.3)):0);
 const val=n<0?30000:z?8000:mix(LV2[n],LV2[n+1],out(cl(since/.22)));$('nt').textContent='₹'+(Math.round(val/10)*10).toLocaleString('en-IN');$('nt').setAttribute('fill',K.n);show('num',true);show('cal',true);
 const jolt=n>=0&&!z?hit(t,l1+.5+n*lB,.35):0,dn=inn(seg(t,pull+.35,pull+.85)),tug=t>pull&&t<pull+.35?Math.sin(t*50)*8:0;put('num',490+tug,(z?470-hop(t,l2,.3,70):470)+dn*900,z?1+.16*back(seg(t,l2,l2+.25)):1,jolt*2-dn*14,z?hit(t,l2+.25,.4)*.1:jolt*.06);
 const day=z?20:s<0?1:Math.min(20,1+Math.floor(19*seg(s,0,5*lB-.05)));$('day').textContent=day;const fl=s>0&&!z?Math.abs(Math.sin(s*24)):0;S('cal',`translate(92 ${72+fl*7}) rotate(${fl*2.5-1})`);
 for(let i=0;i<5;i++){const h=l1+.5+i*lB,on=t>h-.25&&t<h+.38;if(on){show('i'+i,true);const d=i%2?-1:1,q=t<h?inn(seg(t,h-.25,h)):0,e=t>h?inn(seg(t,h+.04,h+.36)):0;put('i'+i,t<h?mix(d>0?-260:1100,490-d*120,q):mix(490-d*120,d>0?-420:900,e),t<h?mix(-260,400,q):mix(400,1100,e),[1.15,1,.9,.8,.8][i],-30*d*(1-q)-e*100*d)}if(t>h&&t<Math.min(h+lB,l2-.02)){show('u'+i,true);put('u'+i,490,690,back(seg(t,h,h+.16)),-2)}}
 // Arnav nods along, ticking them off, then celebrates; the others jump up
 const v=T('w15-a',t),vg=T('w16-g',t),g=t>=hide-.05,hp=z&&!g?Math.abs(Math.sin((t-l2)*7.4))*50:0;F('m',1180,1160-hp,2.6,z?Math.sin(t*8)*3:-2);
 if(z&&!g)cheer('m',t,back(seg(t,l2,l2+.25)));else if(g){const u=out(seg(t,hide,hide+.3));armTo('m',1,-70,mix(-230,-160,u));armTo('m',0,70,mix(-230,-160,u))}else{armTo('m',1,-86,-165-Math.max(0,1-since*5)*40);armTo('m',0,32,-140)}show('mph',!z);if(!z)S('mph','translate(0 0)');
 face('m',{o:z?Math.max(v*.95,g?.15:.35):.1,c:1,brow:z?1:.3,eye:g?1.2:1,look:g?-1:z?0:-.9,bl:blink(t,0),tilt:z?Math.sin(t*8)*5:3*Math.sin(s*15),hy:z?0:Math.abs(Math.sin(s*7.5))*5});
 [['lf',95,'farida'],['lm',745,'meera'],['lt',1480,'thomas']].forEach(([id,x,k],i)=>{const t0=l2+.35+i*.12;show('f-'+id,t>t0);if(t<=t0)return;const j=jump(t,t0,.3);F(id,x,1150+j.y-Math.abs(Math.sin((t-t0)*7+i))*26,1.55,Math.sin(t*5+i)*3,j.q);if(ARM[k])raise(id,.9+.1*Math.sin(t*13+i),k);face(id,{c:1,o:g?.35+.25*Math.sin(t*16+i):.5,look:x>800?-1:g?0:1,brow:.8,bl:blink(t,i)})});
 show('f-lg',g);if(g){const j=jump(t,hide-.05,.26);F('lg',450,1130+j.y+dn*40,2.05,mix(5,-4,seg(t,pull,pull+.3))+vg*2,j.q);raise('lg',t<pull?1:.75+.25*Math.sin(t*12),'gurpreet');face('lg',{o:vg*.95,c:1,brow:1,eye:1.1,look:t<pull?.8:Math.sin((t-pull)*3.4)>0?1:-1,tilt:Math.sin(t*6)*4,bl:blink(t,2)});
  const k=W('w16-g',1.6),sn=out(seg(t,k-.35,k+.15)),run=inn(seg(t,k+.9,k+1.4));show('i5',t>k-.35);put('i5',mix(780,740,sn),mix(-250,210,sn)-run*500+Math.sin(t*9)*8,1.15,Math.sin(t*11)*9)}
 for(let i=0;i<46;i++){const q=(t-l2-rnd(i)*.25)/2.6;show('k'+i,z&&q>0&&q<1);if(z&&q>0&&q<1){const d=rnd(i+50)*6.283,r=(300+rnd(i+90)*620)*out(cl(q*2.2));put('k'+i,490+Math.cos(d)*r*1.2,470+Math.sin(d)*r*.8-120*Math.sin(cl(q*2)*Math.PI/2)+q*q*900,1.5,t*300*(rnd(i+7)-.5)+i*40)}}
 S('mon','')}

// ---- goodbye
const f0=AT['w17-n']-.3;function bye(t){const a=t-AT['w17-n'];S('ft',`translate(${mix(-1300,210,out(seg(t,f0,f0+2.4)))} 788) scale(.82)`);const q=back(seg(a,-.15,.15));S('fm',`translate(${800-60*1.9*q} ${36+114*(1-q)}) scale(${1.9*q})`);
 const w=$('fw'),k=back(seg(a,-.05,.25));w.style.transform=`scale(${k})`;[0,.4,.78,1.45,1.8].forEach((o,i)=>{$('fg').children[i].style.transform=`scale(${back(seg(a,o-.05,o+.2))})`});
 if(a>2.65){const h=hit(t,AT['w17-n']+2.7,.6)*.04;w.style.transform=`scale(${1+Math.abs(h)})`}}

const CAP=__CAP__,SC=[['clue',C0-.12,s1,chai],['sch',s1,sEnd,school],['stp',sEnd,p0,steps],['pro',p0,RT[0]-.4,promise],['ride',RT[0]-.4,l0,rideOn]];
function frame(f){const t=f/__FPS__,s1_=t<A-.1,s3=t>Mt+2.4&&t<C0-.12,L=t>=l0&&t<f0;show('mon',s1_||L);show('fun',L);if(!L)show('lt',false);show('car',!s1_&&t<Mt+3.2);if(s1_)money(t);else if(t<Mt+3.2)train(t);show('ti',s3);if(s3)title(t);else{show('big',0);$('hc').setAttribute('r',0)}
 for(const [id,a,b,fn] of SC){const on=t>=a&&t<b;show(id,on);if(on)fn(t)}if(L)later(t);
 const e=t>=f0;show('fin',e);show('fw',e);show('fg',e);if(e){bye(t);$('fw').style.opacity=$('fg').style.opacity=1-seg(t,LAST-.35,LAST-.1)}show('end',t>LAST-.1);$('end').style.opacity=seg(t,LAST-.1,LAST+.3);
 const c=CAP.find(c=>t>=AT[c[0]]-.02&&t<EN[c[0]]&&!(c[0]=='w01-m'&&s3&&t>Mt+2.7));$('cp').innerHTML=c?(c[1]?`<b>${c[1]}:</b> `:'')+c[2]:''}
'''
for a,b in dict(B=B,SLAM=SLAM,A=A,Gt=Gt,Mt=Mt,Tt=Tt,V={f:loud(f) for f in VOICE},T0=T0,C0=C0,AT=AT,END=END,CUT=CUT,LAST=LAST,ROW=ROW,CAP=CAP,IT=[v for _,v in ITEMS],PX=PX,FPS=FPS).items():js=js.replace(f'__{a}__',json.dumps(b,ensure_ascii=False))
body=f'<div class="stg">{stage}<div id="fw">{WM}</div><div id="fg"><span>Learn</span><i></i><span>Experiment</span><i></i><span>Grow</span></div><p class="cp" id="cp"></p><div id="end"><span class="logo">{REV}{WM}</span><p>For learning only. Not investment advice.</p><p>The voices are made with AI.</p></div></div>'
FRAMES=int(STOP*FPS)

# ---- sound: small effects made here from tones and noise, and the welcome music, which stops dead when the money is gone
random.seed(4)
def synth(d,fn):return array.array('h',(int(32767*max(-1,min(1,fn(n/RATE)))) for n in range(int(d*RATE))))
def ding(f,v=.16,d=.9):return synth(d,lambda t:v*min(1,t/.003)*math.exp(-5*t)*(math.sin(6.2832*f*t)+.35*math.sin(12.566*f*t)*math.exp(-7*t)))
def noise(d,v,lo,hi):                      # the soft "whoosh" when a scene changes: smoothed twice so it doesn't hiss, and well under the voices
    y=z=0;o=array.array('h')
    for n in range(int(d*RATE)):
        q=n/RATE/d;a=lo+(hi-lo)*q;y+=a*(random.uniform(-1,1)-y);z+=a*(y-z);o.append(int(32767*max(-1,min(1,.4*v*z*math.sin(math.pi*q)**1.5/a**.5))))
    return o
thud=synth(.6,lambda t:.75*math.exp(-9*t)*math.sin(6.2832*(48*t+5.5*(1-math.exp(-18*t)))))
pop=synth(.09,lambda t:.3*math.exp(-40*t)*math.sin(6.2832*(420*t+2600*t*t)))
boing=synth(.5,lambda t:.2*math.exp(-7*t)*math.sin(6.2832*(170*t+4*math.sin(6.2832*9*t)*math.exp(-6*t))))
whoosh,swish,shake=noise(.36,.5,.02,.16),noise(.32,.5,.03,.2),noise(.25,.2,.1,.2)
buzz=synth(.42,lambda t:.13*(1 if math.sin(6.2832*150*t)>0 else -1)*min(1,t/.02,(.42-t)/.02)*(.6+.4*math.sin(6.2832*24*t)))
tone=lambda f:ding(f,.3,1.1)               # the phone's message tone
rain=synth(2.6,lambda t:.05*random.uniform(-1,1)*min(1,t/.3,(2.6-t)/.5))
FX=[(.02,swish),(.5,buzz),(.6,tone(1318.5)),(.74,tone(1760)),(.92,tone(2637)),(2.05,swish),(2.2,pop)]+[(2.25+k*.075,ding(988+k*70,.07,.25)) for k in range(8)]
for i in range(6):FX+=[(T0+i*B-.3,whoosh),(T0+i*B,ding((880,784,659.3,587.3,493.9,440)[i],.14,.4)),(T0+i*B,pop)]
FX+=[(SLAM-.02,thud),(SLAM+.07,noise(.3,.5,.12,.02)),(A+1,shake),(A+1.35,shake),(A+1.7,shake),(A+3,shake),(A+3.35,shake),(A+4.76,boing),
 (Gt-.12,noise(.32,.5,.03,.2)),(Gt+2.2,noise(.4,.3,.12,.03))]+[(Gt+2.55+d,pop) for d in(0,.13,.26,.39)]+[(Gt+3.6,shake),(Gt+3.95,shake),(Mt-.14,noise(.32,.5,.03,.2)),(Mt+.4,ding(1318.5,.12)),(Mt+2.38,noise(.7,.6,.01,.3)),
 (Tt-.3,noise(1.7,.35,.03,.09)),(Tt+1.2,thud),(Tt+1.78,thud),(Tt+2.4,boing),(Tt+2.3,ding(1568,.12)),(Tt+2.7,noise(.7,.4,.05,.25))]
E=lambda n,o,a:FX.append((when(n,o),a))
L=lambda t,a:FX.append((t,a))
sum0=when('w04-m',6.95);f0,f1=when('w04-m',1.2),when('w04-m',5.9)
L(C0-.12,swish);L(C0+.12,pop);E('w03-f',2.3,pop);E('w03-f',4.8,boing);L(AT['w04-m']-.15,swish)
for i in range(0,len(ROW),2):L(f0+.3+(f1-f0-.3)*(i/(len(ROW)-1))**.62,ding(1200+(i*331)%700,.035,.16)) # glasses landing
L(sum0+.05,thud);L(sum0+.1,noise(.3,.5,.12,.02));L(AT['w05-a']-.12,pop);E('w05-a',.85,swish);L(AT['w06-t']-.45,noise(.45,.4,.16,.02));L(AT['w06-t']+.7,swish);L(AT['w06-t']+1.35,ding(1318.5,.12));E('w06-t',2.6,ding(1760,.12))
L(AT['07-a']-.2,swish)
for o in(.75,.95,1.85,2.05,2.25,2.45,2.65):E('07-a',o,pop)
L(AT['09-t']-.12,swish)
for o,f in((1.35,784),(2.04,880),(2.7,988)):E('09-t',o,ding(f,.1,.5))
E('09-t',4.5,pop);E('09-t',6,thud);L(AT['11-g']-.15,swish)
for o in(1.84,2.94,4.24):E('11-g',o+.05,thud)
E('11-g',9.15,boing);L(AT['12-m']-.18,swish);E('12-m',3.0,swish);E('12-m',3.3,ding(659.3,.12,.6))
L(AT['17-n']-.2,swish)
for i in range(4):E('17-n',5.72+i*.15,pop)
for o,f in((7.1,659.3),(7.5,784),(7.84,880),(8.14,1174.7)):E('17-n',o+.12,ding(f,.13,.6))
L(AT['w07-n']-.25,swish);E('w07-n',1.12,swish);E('w07-n',1.2,swish);E('w07-n',1.9,pop);E('w07-n',3.3,ding(1318.5,.1));E('w07-n',4.3,pop);E('w07-n',4.4,ding(1174.7,.1))
for k in range(6):L(AT['w08-n']+.12+k*.09,pop)
for a in(.62,.86):L(AT['w08-n']+a,synth(.2,lambda t:.09*min(1,t/.02,(.2-t)/.03)*(math.sin(6.2832*622*t)+math.sin(6.2832*784*t)))) # the train's horn
for n,f in zip(('w09-a','w10-m','w11-f','w12-g','w13-t','w14-n'),(587.3,659.3,740,880,987.8,1174.7)):L(AT[n]-.4,noise(.5,.6,.03,.22));L(AT[n]-.02,ding(f,.1,.6))
for i in range(3):L(AT['w09-a']+1.09+i*.22,ding(1480+i*200,.07,.3));E('w14-n',1.5+i*.2,pop)
E('w10-m',3,boing);L(AT['w12-g']+.2,rain)
l0=AT['later']-.1;l1=l0+1.35;l2=l1+.5+5*.42;L(l0,swish);L(l0+.1,ding(880,.09))
for i in range(5):L(l1+.25+i*.42,whoosh);L(l1+.5+i*.42,ding((659.3,740,880,987.8,1174.7)[i],.12,.4))
for k,f in enumerate((1174.7,1480,1760,2349)):L(l2+k*.08,ding(f,.13))
L(AT['w16-g']-.05,swish);E('w16-g',.62,pop);E('w16-g',1,noise(.5,.4,.14,.02));E('w16-g',1.6,boing);L(AT['w17-n']-.3,noise(1.7,.35,.03,.09))
for o in(0,.78,1.8):E('w17-n',o,pop)
# the music is quiet under the voices. It stops dead when the money is gone and when the year's total lands
mus=pcm('welcome-music',RATE);TALK=[(AT[n]-.08,END[n]) for n in VOICE]
QUIET=[(0,2.5),(SLAM,Gt),(sum0,AT['w06-t']-.1)]
bed=array.array('h',bytes(2*int(STOP*RATE)));level=0;base=2.5
for k in range(int(STOP*100)):             # in steps of 10 ms
    t=k/100;q=any(a<=t<b for a,b in QUIET)
    if q:level=0;base=min([b for a,b in QUIET if a<=t<b]);continue
    want=.2 if any(a<=t<b for a,b in TALK) else .6 if t<SLAM else .46
    want*=min(1,max(0,(STOP-t)/1.2));new=want if level==0 else level+(want-level)*.09;h=RATE//100
    for n in range(k*h,min((k+1)*h,len(bed))):bed[n]=int(mus[(n-int(base*RATE))%len(mus)]*(level+(new-level)*(n-k*h)/h))
    level=new
if __name__=='__main__':
    render('../../Lessons (no voiceover)/00 Welcome/PFG_Welcome_Video/welcome-video.mp4','Welcome video',css,body,js,FRAMES,[(0,bed)]+[(int(AT[n]*RATE),snd(n,RATE)) for n in VOICE]+[(max(0,int(t*RATE)),a) for t,a in FX])
