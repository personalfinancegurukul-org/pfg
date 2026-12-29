# The two endings for our videos: the coin that ran away in coin_intro.py is caught in a jar. The words are the user's (27 December 2026).
# python3 coin_end.py       ../../Lessons (no voiceover)/Basic/video/youtube-end-coin.mp4, wide. From second 14 the two places for YouTube's video box and Subscribe button stay empty.
# python3 coin_end.py reel  ../../Lessons (no voiceover)/Basic/reel/reel-end-coin.mp4, tall, for Reels and Shorts. Add FOLDER 0.5 3 to either to save pictures at those seconds.
# python3 coin_end.py v2 THUMB.png  .../youtube-end-coin-v2.mp4, wide: smaller words and drawings (28 December 2026), the picture THUMB in the video box and the channel's mark in the circle.
import sys
REEL='reel' in sys.argv
if REEL:sys.argv.remove('reel')
V2=sys.argv[1]=='v2' if len(sys.argv)>1 else False
if V2:nextpic=sys.argv[2];del sys.argv[1:3]
from welcome import *
from coin_intro import level_voice,make
B=.625;CATCH=2*B;JOY=3*B;LID=4*B
# VO: voice file, when it starts. SAY: words on screen, size, when each word lands, when they leave (* = mint, | = new line). BADGE, DROP: when those words are said
if REEL:
    VO=[('out-reel-like',1.75),('out-reel-question',5.25),('y44',7.7),('out-secure',10.45)]
    ROW=999;PEEK=7.9;SHUT=9.95;STOP=14.5;LOGO=[(13.05,99)];BADGE=[1.99,2.47,3.35];BEND=5.05;ASK=(5.15,7.65);DROP=6.45;TOPIC=99;KNOCK=[4.4,6.95]
    SAY=[(124,(('Have',5.47),('questions?',5.6)),6.35),(124,(('Drop',6.45),('them',6.77),('in',6.89),('|*the',6.97),('*comments!',7.09)),7.6),
     (116,(('Learn.',7.7),('|Experiment.',8.59),('|*Grow.',9.69)),10.4),(108,(('Learn',11.25),('Today,',11.57),('|*Secure',12.29),('*Tomorrow!',12.85)),99)]
    CHEER=[(JOY,5),(11.1,99)];W,H,Z=900,1600,(1080,1920)
    BIG=dict(meera=(140,1050,1.35),farida=(450,1035,1.35),gurpreet=(765,1050,1.35),arnav=(200,1290,1.7),thomas=(715,1290,1.7),jar=(455,1017,1.1));SM=BIG;TX=75
else:
    VO=[('out-like',1.95),('out-question',8.15),('out-remember',13.9),('out-this',21.95),('y44',25.25),('out-secure',28.1)]
    ROW=13.35;PEEK=25.5;SHUT=27.75;STOP=33.4;LOGO=[(23.05,25.1),(31.5,99)];BADGE=[4.59,5.15,6.03];BEND=8;ASK=(8.05,ROW);DROP=11.83;TOPIC=10.75;KNOCK=[12.6,16.9,19.6]
    SAY=[(170,(('Found',2.39),('this',2.59),('*helpful?',3.07)),4.4),(170,(('Have',8.38),('a',8.45),('question?',8.55)),9.25),(170,(('Or',9.35),('a',10.43),('topic?',11.1)),11.65),(120,(('Drop',11.83),('it',12.07),('in',12.15),('the',12.27),('comments',12.39),('below',12.71)),13.3),
     (100,(('Starts',16.22),('with',16.62),('*learning',16.78)),17.45),(100,(('Grows',17.58),('with',17.98),('*experimentation',18.38)),19.45),(100,(('Succeeds',19.62),('with',20.58),('*better',20.78),('*decisions',21.1)),22.6),
     (112,(('Learn.',25.25),('Experiment.',26.14),('*Grow.',27.24)),27.95),(100,(('Learn',28.9),('Today,',29.22),('*Secure',29.94),('*Tomorrow!',30.5)),31.4),(100,(('Remember,',14.06),('your',15.02),('financial',15.42),('*journey',15.74)),16.12)]
    CHEER=[(JOY,3.5),(4.5,8),(23.1,25.1),(31.5,99)];W,H,Z=1600,900,(1920,1080)
    BIG=dict(meera=(145,985,1.75),farida=(390,985,1.75),arnav=(625,985,1.75),thomas=(1185,985,1.75),gurpreet=(1445,985,1.75),jar=(905,660,1.45));TX=112
    SM=dict(meera=(130,1010,1.12),farida=(370,1010,1.12),arnav=(625,1010,1.12),thomas=(1150,1010,1.12),gurpreet=(1420,1010,1.12),jar=(905,738,.8))
if V2:
    BIG=dict(meera=(330,880,1.22),farida=(505,880,1.22),arnav=(680,880,1.22),thomas=(1105,880,1.22),gurpreet=(1285,880,1.22),jar=(893,748,1))
    SAY=[({170:104,120:80,112:80,100:76}[z],ws,e) for z,ws,e in SAY]
old=arm('M-38 -192Q-60 -160 -36 -134',P,'#8C5A3A',-26,-130)+at(-14,-138,1,f'<g transform="rotate(6)">{re(-22,-18,42,34,M,3)}{re(-1,-18,21,34,"#56C49E",3)}</g>')
assert FIG['thomas'].count(old)==1 # his book goes away, so his hand is free for the lid
tho=FIG['thomas'].replace(old,'')+f'<g class="aL"><path fill="none" stroke="{P}" stroke-width="25" stroke-linecap="round"/><circle r="12" fill="#8C5A3A"/></g>'
FR=dict(meera=FIG['meera'],farida=FIG['farida'],arnav=free,thomas=tho,gurpreet=FIG['gurpreet'])
sheet=re(-300,-300,2200,2200,CR,0,'id="o0"')+ci(0,0,0,G,'id="o1"')
sheet+=f'<g id="night">{STAR}{"" if REEL else p("M-100 700C200 640 420 660 640 690S1200 630 1700 690V1000H-100z","#1b3654")}</g>'
dash=lambda i,x,y,d,l:f'<g id="{i}">{p(d,D)}<path d="{d}" fill="none" stroke="{M}" stroke-width="5"/>{tx(x,y,38,l,M)}</g>'
sheet+=dash('bx',465,190,'M145 208h640a22 22 0 0122 22v352a22 22 0 01-22 22h-640a22 22 0 01-22 -22v-352a22 22 0 0122 -22z','Watch next')+dash('sb',1190,190,'M1190 226a160 160 0 010 320a160 160 0 010 -320z','Subscribe')
if V2:
    import base64
    inside=lambda i,x,y,g:sheet.replace(a:=f'{tx(x,y,38,"Watch next" if i=="bx" else "Subscribe",M)}</g>',a[:-4]+g+'</g>')
    sheet=inside('bx',465,190,'<clipPath id="tc">'+re(126,211,678,390,N,19)+f'</clipPath><image clip-path="url(#tc)" x="126" y="211" width="678" height="390" preserveAspectRatio="xMidYMid slice" href="data:image/png;base64,{base64.b64encode(open(nextpic,"rb").read()).decode()}"/>')
    sheet=inside('sb',1190,190,ci(1190,386,157,N)+REV.replace('<svg','<svg x="1075" y="265" width="230" height="230"',1))
    assert sheet.count('id="tc"')==1 and sheet.count('aria-label="Golden Guru mark, reversed"')==1
# on a light background these are white with navy words
bub=lambda i,t,w:f'<g id="{i}">{p(f"M{-w} -48h{2*w}a24 24 0 0124 24v48a24 24 0 01-24 24h{-w+18}l-34 34v-34h{18-w}a24 24 0 01-24 -24v-48a24 24 0 0124 -24z",P)}{tx(0,24,66,t,K)}</g>'
bubs=''.join(bub(f'qa{i}','?',34) for i in range(3))+''.join(bub(f'qb{i}',t,w) for i,(t,w) in enumerate((('Budget?',118),('Tax?',68),('EMI?',68))))
like=re(-48,-10,24,54,F,7)+p('M-16 -8L4 -50c16 -2 22 10 19 22l-4 18h26c12 0 17 9 15 18l-9 34c-2 9 -9 12 -16 12h-37c-10 0 -18 -5 -18 -10z',K)
share=ln('M-42 34C-38 -4 -12 -18 16 -18',K,15)+p('M10 -50L54 -18L10 14z',K)
bell=ci(0,40,11,F)+ci(0,-46,7,K)+p('M-46 30c12 -9 12 -20 12 -38c0 -24 14 -38 34 -38s34 14 34 38c0 18 0 29 12 38z',K)
follow=ci(-14,-20,20,K)+p('M-52 38c0 -26 16 -36 38 -36s38 10 38 36z',K)+ln('M40 -16v36M22 2h36',F,11)
badge=''.join(f'<g id="bd{i}">{ci(0,0,86,P)}{at(0,0,1.15,x)}{tx(0,142,54,t,P)}</g>' for i,(x,t) in enumerate(((like,'Like'),(share,'Share'),(follow,'Follow') if REEL else (bell,'Subscribe'))))
# learning, experimentation, better decisions
book=p('M0 -44C-22 -60 -62 -60 -86 -50V46C-62 36 -22 36 0 52z',M)+p('M0 -44C22 -60 62 -60 86 -50V46C62 36 22 36 0 52z',T)+ln('M-66 -26C-50 -30 -32 -28 -20 -22M-66 0C-50 -4 -32 -2 -20 4',K,6)+tx(44,16,54,'₹',P)
flask=p('M-20 -76h40v50l44 80a16 16 0 01-14 24h-100a16 16 0 01-14 -24l44 -80z',P)+p('M-42 14h84l22 40a16 16 0 01-14 24h-100a16 16 0 01-14 -24z',M)+p('M0 14h42l22 40a16 16 0 01-14 24H0z',T)+re(-30,-88,60,18,G,8)+ci(-16,46,9,P)+ci(16,34,6,P)+ci(8,-6,7,G)+ci(-6,-30,5,G)
sign=re(-7,-84,14,170,F,5)+p('M-74 -72H52L80 -48L52 -24H-74z',M)+ln('M-26 -48l12 12l24 -26',K,9)+p('M74 -10H-52L-80 14L-52 38H74z',P)+re(74,-10,0,48,P)+ln('M-4 4l22 22M18 4l-22 22',"#D9684A",9)
sheet+=''.join(f'<g id="pr{i}">{x}</g>' for i,x in enumerate((book,flask,sign)))
sheet+=''.join(who(k,FR[k]) for k in('farida','meera','gurpreet','arnav'))+who('thomas','')
sheet+=f'<g id="jb"><path d="M-92 -118h184q28 30 28 62v150q0 41 -41 41h-158q-41 0 -41 -41v-150q0 -32 28 -62z" fill="{"#CFEBE6" if REEL else P}" opacity="{.96 if REEL else .3}"/></g>'+coin
sheet+=f'<g id="jf"><path id="jo" d="M-92 -118h184q28 30 28 62v150q0 41 -41 41h-158q-41 0 -41 -41v-150q0 -32 28 -62z" fill="none" stroke="{P}" stroke-width="9"/>{ln("M-94 -46V66",P,13)}{re(-104,-136,208,24,P,10)}</g>'
sheet+=f'<g id="ld">{re(-116,-22,232,46,"#D9684A",14)}{p("M0 -22h102a14 14 0 0114 14v18a14 14 0 01-14 14H0z","#b9523a")}</g>'
# Thomas stands in front of the jar, so his hand is on top of the lid
sheet=sheet.replace(who('thomas',''),'')+who('thomas',tho)
sheet+=''.join(f'<g id="k{i}">{re(-9,-15,18,30,(G,P,M,"#D9684A",CR)[i%5],4)}</g>' for i in range(46))
note=('For learning only. Not investment advice.','The voices are made with AI.')
sheet+=badge+bubs+'<g id="low">'+(re(-100,1165,1100,600,D)+tx(450,1210,30,note[0],'#c9d7e2',w=600)+tx(450,1252,30,note[1],'#c9d7e2',w=600) if REEL else re(-100,846,1800,160,N)+tx(800,884,30,' '.join(note),'#c9d7e2',w=600))+'</g>'
css+=f'''.stg{{width:{Z[0]}px;height:{Z[1]}px}}.say{{position:absolute;left:0;right:0;top:{250 if REEL else 44}px;text-align:center;font:800 100px/1.08 Manrope,sans-serif;letter-spacing:-.04em;color:#fff}}.say.lt{{color:var(--navy)}}.say span{{display:inline-block;transform-origin:50% 80%}}.say .hi{{color:var(--mint)}}.say.lt .hi{{color:{K}}}
#lg4{{position:absolute;left:0;right:0;top:{530 if REEL else 34}px;display:flex;justify-content:center}}#lg4 .logo{{font-size:{76 if REEL else 92}px;gap:{16 if REEL else 24}px;margin:0}}#lg4 .logo svg{{width:{94 if REEL else 124}px;height:{94 if REEL else 124}px}}#fade{{position:absolute;inset:0;background:var(--navy)}}'''
if V2:css+='.say{top:58px}#lg4{top:46px}#lg4 .logo{font-size:70px;gap:18px}#lg4 .logo svg{width:94px;height:94px}'
light=lambda ws:ASK[0]<=ws[0][1]<ASK[1]
words=''.join(f'<div class="say{" lt" if light(ws) else ""}" id="h{i}" style="font-size:{z}px{";top:96px" if z>=120 and not REEL else ""}">'+' '.join(('<br>' if '|' in w else '')+f'<span class="{"hi" if "*" in w else ""}">{w.strip("|*")}</span>' for w,_ in ws)+'</div>' for i,(z,ws,_) in enumerate(SAY))
body=f'<div class="stg">{svg(f"0 0 {W} {H}",f"<g id=\"all\">{sheet}</g>")}{words}<div id="lg4"><span class="logo">{REV}{WM}</span></div><div id="fade"></div></div>'
own=js[js.index('const cl='):js.index('// ---- scene 1')]+js[js.index('const K={'):js.index('const F=(id')]
js='const B=__B__,CT=__CATCH__,JOY=__JOY__,LID=__LID__,ROW=__ROW__,PK=__PEEK__,SH=__SHUT__,LG=__LOGO__,END=__STOP__,KN=__KNOCK__,SAY=__SAY__,BIG=__BIG__,SM=__SM__,TX=__TX__,CH=__CHEER__,BDG=__BADGE__,BE=__BEND__,ASK=__ASK__,DR=__DROP__,TP=__TOPIC__,W=__W__,REEL=__REEL__,FPS=__FPS__;'+own+r'''
const WHO=['meera','farida','arnav','thomas','gurpreet']; // BIG, SM: where they stand and how big, in the big scene and under the boxes
const win=(t,L)=>Math.max(0,...L.map(([a,b])=>seg(t,a,a+.22)*(1-seg(t,b-.22,b))));
const hop=(t,t0,d,h)=>h*Math.sin(seg(t,t0,t0+d)*Math.PI),pop=(id,x,y,t,t0)=>{show(id,t>=t0);const q=back(seg(t,t0,t0+.3));S(id,`translate(${x*(1-q)} ${y*(1-q)}) scale(${q})`)};
function frame(f){const t=f/FPS,m=io(seg(t,ROW,ROW+.45)),row=t>=ROW+.2,gone=t>PK&&t<SH,laugh=t>SH+.05&&t<SH+1.7,cw=win(t,CH),cheer=cw>.5,ask=win(t,[ASK]),[JB,JT]=[BIG.jar,SM.jar],AX=BIG.arnav[0],AY=BIG.arnav[1];
 wipe('o',t,[[0,K.y],[JOY-.08,K.k,JB[0],JB[1]],[ASK[0]-.05,K.s,BIG.farida[0],JB[1]],...(REEL?[[ASK[1],K.k,JB[0],JB[1]],[LG[0][0]-2.6,K.n,JB[0],JB[1]]]:[[ROW,K.n,900,700]])]);show('night',REEL?t>LG[0][0]-2.3:t>ROW+.3);
 const sh=hit(t,CT,.35)*20+hit(t,SH,.3)*8;S('all',`translate(0 ${sh})`);
 // the jar: up over his head, down on the coin, then the right way up
 const up=back(seg(t,.55,.85)),dn=inn(seg(t,CT-.16,CT)),fl=io(seg(t,JOY-.12,JOY+.3)),rat=t>CT+.1&&t<JOY-.12?Math.sin(t*75)*5:0,kn=KN.reduce((a,k)=>a+hit(t,k,.3),0);
 const js=mix(JB[2],JT[2],m),JX=mix(mix(AX+35,JB[0],dn),JT[0],m)+rat,JY=mix(mix(mix(AY+700,AY-795,up),JB[1],dn)-hop(t,JOY-.12,.42,190),JT[1],m),jr=180*(1-fl)+rat*.5+kn*3+hit(t,JOY+.3,.3)*4;
 $('jo').setAttribute('stroke',t<JOY-.02||(t>ASK[0]&&t<ASK[1])?K.k:'#fff');['jb','jf'].forEach(i=>put(i,JX,JY,js,jr));
 // the coin
 let x,y,s=JB[2],r=0,sq=0,run=0,look=0,eye=0;
 if(t<CT){const q=seg(t,0,.42);run=q<1;x=mix(W+150,JB[0],out(q));y=JB[1]+45-(run?Math.abs(Math.sin(t*26))*40:0);r=run?-14:0;look=t>.6?-6:run?-6:Math.sin(t*20)*2;eye=t>.95}
 else{const pk=back(seg(t,PK,PK+.25))*(1-inn(seg(t,SH-.07,SH+.02))),jump=KN.reduce((a,k)=>a+hop(t,k-.13,.26,30),0),idle=t>LID+.5&&!gone?Math.abs(Math.sin(t*5))*7:0;
  s=mix(JB[2],.86,m)*(1-.12*(t<JOY));x=JX+(t<JOY?-rat*3:0)+(row&&!pk?Math.sin(t*1.7)*8:0);y=JY+mix(js*24,js*24-150*js,pk)-jump-idle+(t<JOY?28:0);r=(t<JOY+.3?360*fl:0)+Math.sin(t*3)*3;look=gone?Math.sin((t-PK)*7)*7:Math.sin(t*1.7)*6;eye=t<JOY+.5||gone||(t>SH&&t<SH+.6);sq=kn*.05}
 put('coin',x,y,s,r,sq);S('cp2',`translate(${look} 0)`);S('ce',eye?'translate(0 -6) scale(1.2)':'');const k=run?Math.sin(t*44)*26:Math.sin(t*9)*5;$('lg').setAttribute('d',`M-20 52L${-20+k} 82h12M16 52L${16-k} 82h12`);
 // the lid: dropped on, knocked from below, lifted by the coin, pressed down by Thomas
 show('ld',t>LID-.25);const tilt=gone?out(seg(t,PK,PK+.2)):t<SH?0:1-seg(t,SH,SH+.02),pr=inn(seg(t,SH-.07,SH+.02)),lh=(gone?100*js*back(seg(t,PK,PK+.25))*(1-pr):0)+KN.reduce((a,k)=>a+hop(t,k,.16,16),0),lx=JX+(gone?12*(1-pr):0),ly=mix(-120,JY-138*js,inn(seg(t,LID-.25,LID)))-lh;
 put('ld',lx,ly,js,gone?(-9+Math.sin(t*22)*2)*tilt*(1-pr):hit(t,LID,.3)*4,hit(t,LID,.25)*.06+hit(t,SH,.25)*.08);
 // the friends
 WHO.forEach((k,i)=>{const ar=k=='arnav',t0=ar?.45:JOY+.02+i*.07,on=t>=t0;show('f-'+k,on);if(!on)return;const j=ar?{y:mix(900,0,out(seg(t,.45,.75))),q:0}:{y:mix(900,0,out(seg(t,t0,t0+.3)))-hop(t,t0+.12,.3,40),q:hit(t,t0+.38,.35)*.06};
  let X=mix(BIG[k][0],SM[k][0],m),Y=mix(BIG[k][1],SM[k][1],m)+j.y,sc=mix(BIG[k][2],SM[k][2],m),rt=Math.sin(t*2.2+i*1.4)*1.2;
  if(t>LID+.1)Y-=Math.abs(Math.sin((t-t0)*7.4+i*.5))*19*sc*cw+Math.abs(Math.sin(t*Math.PI/B/2+i*.6))*(laugh?18:6)*sc*(1-cw);
  const jx=k=='gurpreet'||k=='thomas'?-1:1;let F={c:1,o:.12,look:0,brow:.25,bl:blink(t,i),tilt:Math.sin(t*2+i)*2.5};
  if(cheer)F={c:1,o:.65,brow:.9,look:t<LID?jx:0,tilt:Math.sin(t*8+i)*4,bl:0};if(KN.some(a=>t>a-.05&&t<a+.75))F={...F,look:jx,o:.3,brow:1,bl:0};
  if(ask>.5&&!KN.some(a=>t>a-.05&&t<a+.75))F={...F,o:.2+.15*Math.sin(t*9+i),brow:.8,look:t<DR?0:jx};if(gone&&t>PK+.12)F=k=='thomas'?{c:.5,o:0,look:-1,brow:t<PK+.6?.9:-.1,bl:0,tilt:-3}:{c:.1,o:.8,look:jx,brow:1.2,eye:1.2,bl:0,tilt:-jx*5};
  if(laugh)F=k=='thomas'?{c:1,o:.15,look:t<SH+.8?-1:0,brow:.5,bl:t>SH+.8&&t<SH+1.1?1:0,tilt:3}:{c:1,o:.55+.25*Math.sin(t*20+i),brow:.8,bl:t<SH+1.4?.85:blink(t,i),tilt:Math.sin(t*9+i)*5};
  if(k=='thomas'){const g=io(seg(t,PK+.55,SH-.12))*(1-io(seg(t,SH+.5,SH+.95)));X-=TX*g;Y-=34*g;const c=.75*cw;const hx=mix(mix(-34,-82,c),(lx+34-X)/sc,g),hy=mix(mix(-128,-250+Math.sin(t*20)*7*c,c),(ly-24*js-Y)/sc,g);if(g>0)rt=0;put('f-'+k,X,Y,sc,rt,j.q);armTo(k,1,hx,hy,mix(26,14,g))}
  else if(ar){if(t<LID+.05)rt=0;const h=1-seg(t,LID,LID+.15),w=Math.sin(t*22)*8*cw;
   // his hands stay on the jar until the lid is on
   const a=[mix(-32,-58,cw),mix(-128,-256+w,cw)],b=[mix(34,86,cw),mix(-130,-256-w,cw)];const lx0=(JX-118*js-X)/sc,rx0=(JX+118*js-X)/sc,hy=(JY-Y)/sc;
   armTo(k,1,mix(a[0],Math.max(-90,lx0),h),mix(a[1],hy,h),14);armTo(k,0,mix(b[0],mix(rx0,Math.min(rx0,lx0+22),seg(t,CT-.06,CT)),h),mix(b[1],hy+26*seg(t,CT-.06,CT),h),14);
   if(t<JOY)F={c:1,o:t>CT-.2?.7:.2,look:t>.85?1:0,brow:t>CT?1:.2,bl:0,tilt:t>CT?6:0};put('f-'+k,X,Y,sc,rt,j.q)}
  else{raise(k,(.9+.1*Math.sin(t*13+i))*Math.max(cw,k=='farida'?ask:laugh?.8:0));put('f-'+k,X,Y,sc,rt,j.q)}
  face(k,F)});
 // paper confetti
 for(let i=0;i<46;i++){const q=(t-JOY-.1-rnd(i)*.25)/2.4;show('k'+i,q>0&&q<1);if(q>0&&q<1){const d=rnd(i+50)*6.283,R=(300+rnd(i+90)*620)*out(cl(q*2.2));put('k'+i,JB[0]+Math.cos(d)*R*1.2,JB[1]-140+Math.sin(d)*R*.8-120*Math.sin(cl(q*2)*Math.PI/2)+q*q*900,1.5,t*300*(rnd(i+7)-.5)+i*40)}}
 // the empty places and the small print
 pop('bx',465,400,t,ROW+.1);pop('sb',1190,386,t,ROW+.2);const l0=REEL?JOY:ROW;show('low',t>l0);S('low',`translate(0 ${mix(REEL?500:90,0,out(seg(t,l0,l0+.35)))})`);
 // like, share, subscribe: each lands as it is said, then bounces in turn
 BDG.forEach((b,i)=>{const on=t>=b-.04&&t<BE+.1;show('bd'+i,on);if(on)put('bd'+i,W/2+(i-1)*(REEL?265:380),(REEL?300:150)-hop(t,b+1.5+i*.12,.4,26)-600*inn(seg(t,BE-.12,BE+.1)),(REEL?.95:1)*back(seg(t,b-.04,b+.24)),hit(t,b+.16,.4)*9)});
 // questions, then topics; "drop it" makes them fall
 [0,1,2].forEach(i=>{const x=W/2+(i-1)*(REEL?285:470),y=(REEL?462:318)+Math.sin(t*4+i*2)*6,a=ASK[0]+.45+i*.14,b=TP+i*.16,fall=inn(seg(t,DR+i*.1,DR+.65+i*.1))*900,qa=t>=a&&t<Math.min(b,DR+.8);
  show('qa'+i,qa);if(qa)put('qa'+i,x,y+(TP<99?0:fall),back(seg(t,a,a+.26)),hit(t,a+.18,.4)*7+(TP<99?0:fall*.03));const qb=t>=b&&t<DR+.9;show('qb'+i,qb);if(qb)put('qb'+i,x,y+fall,back(seg(t,b,b+.26)),hit(t,b+.18,.4)*7+fall*.03*(i-1))});
 // learning, experimentation, better decisions: one picture for each
 [4,5,6].forEach((n,i)=>{const w=REEL?0:SAY[n],on=w&&t>=w[1][0][1]&&t<w[2];show('pr'+i,on);if(on)put('pr'+i,918,365+Math.sin(t*3)*5,1.02*back(seg(t,w[1][0][1],w[1][0][1]+.3))*(1-inn(seg(t,w[2]-.14,w[2]))),hit(t,w[1][0][1]+.2,.4)*8+Math.sin(t*2.4)*2)});
 SAY.forEach(([z,w,e],h)=>{const id='h'+h,on=t>=w[0][1]-.1&&t<e+.18;$(id).style.display=on?'':'none';if(on){$(id).style.transform=`translateY(${-(REEL?800:320)*inn(seg(t,e,e+.16))}px)`;[...$(id).querySelectorAll('span')].forEach((n,i)=>{const k=t-w[i][1];n.style.opacity=k>=-.05?1:0;n.style.transform=`translateY(${40*(1-out(seg(k,-.05,.1)))}px) scale(${k<-.05?.6:back(seg(k,-.09,.13))}) rotate(${hit(k,.12,.3)*2}deg)`})}});
 $('lg4').style.transform=`scale(${Math.max(0,...LG.map(([a,b])=>back(seg(t,a,a+.3))*(1-inn(seg(t,b-.14,b)))))})`;$('fade').style.opacity=seg(t,END-.35,END-.04)}
'''
if V2: # the same movement, smaller; the coin runs in from the left, where it is heading in the scene before
    for a,b in (('AY-795','AY-560'),('x=mix(W+150,JB[0],out(q));y=JB[1]+45','x=mix(-150,JB[0],out(q));y=JB[1]+40'),('r=run?-14:0;look=t>.6?-6:run?-6:','r=run?14:0;look=t>.6?-6:run?6:'),
     ("(REEL?265:380),(REEL?300:150)","270,190"),("(REEL?.95:1)*back(seg(t,b-.04",".7*back(seg(t,b-.04"),("(REEL?285:470),y=(REEL?462:318)","300,y=375"),
     ("back(seg(t,a,a+.26))",".68*back(seg(t,a,a+.26))"),("back(seg(t,b,b+.26))",".68*back(seg(t,b,b+.26))")):assert js.count(a)==1,a;js=js.replace(a,b)
for a,b in dict(B=B,CATCH=CATCH,JOY=JOY,LID=LID,ROW=ROW,PEEK=PEEK,SHUT=SHUT,LOGO=LOGO,STOP=STOP,KNOCK=KNOCK,SAY=SAY,BIG=BIG,SM=SM,TX=TX,CHEER=CHEER,BADGE=BADGE,BEND=BEND,ASK=ASK,DROP=DROP,TOPIC=TOPIC,W=W,REEL=REEL,FPS=FPS).items():js=js.replace(f'__{a}__',json.dumps(b))
# ---- sound
clink=ding(2093,.06,.25)
FX=[(k*.07,ding(900+k%2*160,.05,.12)) for k in range(6)]+[(.45,swish),(.95,pop),(CATCH-.2,whoosh),(CATCH,thud),(CATCH+.02,clink),(CATCH+.15,shake),(CATCH+.35,shake),(JOY-.1,swish),(LID,pop),(LID+.02,clink)]
if not REEL:FX+=[(ROW-.02,swish),(ROW+.12,pop),(ROW+.24,pop)]+[(SAY[n][1][0][1],pop) for n in(4,5,6)]+[(SAY[n][1][-1][1],ding(f,.08,.5)) for n,f in((4,880),(5,1046.5),(6,1318.5))]+[(TOPIC+i*.16,pop) for i in range(3)]
FX+=[(JOY+.05+k*.08,ding(f,.1)) for k,f in enumerate((1174.7,1480,1760,2349))]+[(JOY+.1+k*.07,pop) for k in range(4)]+[(b,pop) for b in BADGE]+[(b+.03,ding(f,.1,.5)) for b,f in zip(BADGE,(880,1046.5,1318.5))]+[(ASK[0]-.05,swish)]+[(ASK[0]+.45+i*.14,pop) for i in range(3)]+[(DROP+.05,noise(.6,.4,.14,.02))]
for k in KNOCK:FX+=[(k,clink),(k+.02,pop),(k+.17,clink)]
FX+=[(PEEK,boing),(PEEK+.02,clink),(PEEK+.7,swish),(SHUT,thud),(SHUT+.01,clink),(SHUT+.25,ding(1174.7,.09,.5)),]
for a,_ in LOGO:FX+=[(a,swish),(a+.1,ding(1174.7,.12)),(a+.2,ding(1760,.12))]
FX=[(t,array.array('h',(x*7//10 for x in a)) if a is thud else a) for t,a in FX]
TALK=[(a-.1,a+len(pcm(n,8000))/8000) for n,a in VO]
assert all(x[1]<=y[0]+.4 for x,y in zip(TALK,TALK[1:])) and TALK[-1][1]<STOP-.35 # no two lines overlap (they end with about 0.3 s of silence), and none is cut off
mus=pcm('welcome-music',RATE);bed=array.array('h');level=.6
for k in range(int(STOP*100)):             # in steps of 10 ms: quiet under the voice
    t=k/100;level+=((.24 if any(a<=t<b for a,b in TALK) else .5)-level)*.09;g=level*min(1,max(0,(STOP-t)/1.2))
    bed.extend(int(x*g) for x in mus[k*RATE//100:(k+1)*RATE//100])
def voice(n):
    a=level_voice(n)
    if n=='out-secure':a[:int(.68*RATE)]=array.array('h',bytes(2*int(.68*RATE))) # a small click before the first word
    return a
if __name__=='__main__':make(f'../../Lessons (no voiceover)/Basic/{"reel/reel" if REEL else "video/youtube"}-end-coin{"-v2" if V2 else ""}.mp4','Ending',css,body,js,STOP,[(0,bed)]+[(int(a*RATE),voice(n)) for n,a in VO]+[(int(t*RATE),a) for t,a in FX],.3 if REEL else .6,Z)
