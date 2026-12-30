// The scenes of "The four money boxes". The helpers above come from m01_1_street.js.
const BC=[K.k,RD,'#D7A94B','#5b7083'],BD=['#066A63','#b9523a',K.f,'#435768'],BN=['Income','Expenses','Assets','Liabilities'];
// a money box, feet at x,y. op: 0 shut, 1 open; ins: drawn inside, behind the front; hole: a small door at the side
const BOX=(n,x,y,s,{op=0,ins='',name=1,sq=0,r=0}={})=>at(x,y,[s*(1+sq),s*(1-sq)],(op>0?re(-140,-204-84*op,280,84*op+20,BC[n-1],14)+re(0,-204-84*op,140,84*op+20,BD[n-1],14)+re(-122,-204-66*op,244,66*op+20,K.n,8,'opacity=".55"')+re(-134,-214,268,40,K.n,8):'')+ins+(op<1?at(0,-196,[1,Math.max(0,1-op)],re(-140,-34,280,36,BC[n-1],10)+re(0,-34,140,36,BD[n-1],10)+re(-20,-44,40,14,K.n,6)):'')+re(-140,-200,280,200,BC[n-1],16)+p('M0 -200H124a16 16 0 0116 16V-16a16 16 0 01-16 16H0z',BD[n-1])+ci(0,name?-128:-100,42,K.cr)+tx(0,name?-110:-82,54,n)+(name?tx(0,-34,BN[n-1].length>9?46:52,BN[n-1],n==3?K.n:W):''),r);
const HD=(n,h,e,c=K.n)=>{if(t<h||t>e)return;U+=at(150,170,pp(h),ci(0,0,58,K.g)+tx(0,25,72,n))+at(230,170,pp(h+.12),tx(0,30,88,BN[n-1],c,'start'))};
const STK=(x,y,n,s)=>[...Array(Math.max(0,Math.floor(n)))].map((_,i)=>at(x+Math.sin(i*2.3)*4,y-i*21*s,s,re(-52,-22,104,22,i%2?K.f:K.g,10)+re(-52,-22,52,22,i%2?K.g:'#E3BC68',10))).join('');
const cwalk=(x,y,s,i,sad=0)=>at(x,y-Math.abs(Math.sin(t*9+i))*10*s,s,at(0,36,1,legs(14,28,t*11+i))+u('cn')+eyes(-3,-14,8,1),Math.sin(t*9+i)*6);
const drop=(x,y0,y1,a,b,n=8,s=.6,rate=2.2)=>{let g='';if(t>a&&t<b)for(let i=0;i<n;i++){const q=((t-a)*rate/2+i/n)%1;if((t-a)*rate/2+i/n>=1||i/n<.02+(t-a)*rate/2)g+=at(x+Math.sin(i*3)*40*s*1.6,mix(y0,y1,q*q),s,u('cn'),q*200)}return g};
const conf=(h,x,y,n=36)=>{const a=t-h;if(a<0||a>3)return'';let g='';for(let i=0;i<n;i++){const d=rnd(i)*6.28,v=180+rnd(i+50)*420;g+=at(x+Math.cos(d)*v*(1-Math.exp(-a*2)),y+Math.sin(d)*v*(1-Math.exp(-a*2))-120+170*a*a,1,re(-9,-14,18,28,COL[i%5],4),i*40+a*200)}return g};
// a block of flats: four floors, the first `mine` of them bright
const FLAT=(x,y,s,mine=4,sq=0)=>at(x,y,[s*(1+sq),s*(1-sq)],[0,1,2,3].map(i=>{const g=i>=mine,Y=-(i+1)*104;return re(-150,Y,300,106,g?'#A3B1BD':W)+re(0,Y,150,106,g?'#8E9DAA':L)+re(-158,Y+98,316,10,g?'#74838f':K.f)+(i?[-104,-34,38,106]:[-104,106]).map(X=>re(X-24,Y+22,48,54,g?'#6f7f8d':'#F1C766',6)+ln(`M${X} ${Y+22}v54`,g?'#5f6e7b':W,4)).join('')+(i?'':re(-30,Y+18,60,82,K.k,6)+ci(16,Y+62,5,K.g))}).join('')+re(-166,-436,332,24,mine>3?RD:'#74838f',8)+re(0,-436,166,24,mine>3?'#b9523a':'#66747f',8));
// a balance: tilt in degrees, + means the left pan goes down
const SCALE=(x,y,s,tilt,lft,rgt)=>{const a=-tilt*Math.PI/180,X=330*Math.cos(a),Y=330*Math.sin(a),pan=(q,Yp,g,c)=>at(q,Yp-430,1,ln('M0 0L-110 210M0 0L110 210',ST,6)+at(0,212,1,g)+p('M-130 210H130q-20 56 -130 56t-130 -56z',c)+p('M0 210H130q-20 56 -130 56z',K.n,'opacity=".18"'));return at(x,y,s,re(-120,-24,240,24,K.f,10)+re(-14,-450,28,440,K.g)+re(0,-450,14,440,K.f)+pan(-X,-Y,lft,K.m)+pan(X,Y,rgt,RD)+at(0,-430,1,re(-340,-11,680,22,K.g,11)+re(0,-11,340,22,K.f,11),-tilt)+ci(0,-430,26,K.cr)+ci(0,-430,12,K.n))};
const wgt=(txt,w,h,c,fc=W,s=54)=>re(-w/2,-h,w,h,c,18)+re(0,-h,w/2,h,K.n,18,'opacity=".12"')+tx(0,-h/2+s*.35,s,txt,fc);
// the winners' steps
const STEP=(x,h,c,d,lab,small)=>re(x-150,790-h,300,h+4,c,14)+re(x,790-h,150,h+4,d,14)+re(x-162,784-h,324,24,K.cr,10)+tx(x,790-h+92,50,lab,W)+(small?tx(x,790-h+134,28,small,W,'middle',700):'');
// ==== 1. who is better off?
function sHook(){floor('#E2C27A','#D3AF5E',782);const a=back(seg(t,.15,.6)),b=back(seg(t,.55,1.0)),hA=300*a,hG=150*b,q1=Q(1,0),q2=Q(1,1),tw=seg(t,2.1,2.7),me=t>A(2)-.15,mm=t>A(3)-.35;
 B+=ci(1010,150,0,K.g)+at(150,782,1,u('tree'));if(t>q1+.9)B+=FLAT(-40,0,.001)+at(slide(q1+.9,-400,215,.6),0,1,FLAT(0,782,.95));
 Z+=STEP(560,hA,K.k,'#066A63',rup(100000*ou(.9,1.5)),'a month')+STEP(1060,hG,'#5b7083','#435768',rup(50000*ou(1.2,1.7)),'a month');
 C('a',560,772-hA,.98,{m:me?'joy':t>2.6?'happy':'shock',look:t<2.6?.5:me?0:.6,Rh:t>2.55?[92,me?-250+Math.sin(t*14)*10:-196]:[88,-150],Lh:me?[-84,-236]:null,hop:me&&!mm?Math.abs(Math.sin(t*9))*26:0});
 C('g',1060,772-hG,.98,{m:t>q2?'happy':'calm',look:-.6,arm:t>q2&&t<q2+1?.8:undefined});
 if(t>2.0){const hx=mix(1200,560+92*.98,tw),hy=mix(-160,772-hA-(me?258:215),tw)-Math.sin(tw*Math.PI)*60;Z+=at(hx,hy+(tw<1?0:me&&!mm?-Math.abs(Math.sin(t*9))*26:0),.72,u('trophy'),(1-tw)*200+Math.sin(t*5)*3)}
 if(t>q1+.3)Z+=at(slide(q1+.3,-500,250,.7),796,.95,u('car'));if(t>q2+.5)Z+=at(slide(q2+.5,1900,1390,.6),796,1.15,u('bike'));
 H(Q(1,2)-.05,A(3)-.4,905,130,66,[['Who is',K.n],['better off?',K.k]]);
 if(mm)C('m',815,slide(A(3)-.35,1400,806,.45),1.3,{m:t>Q(3,1)?'sly':'think',look:-.7,arm:.85});
 const z=io2(A(3)-.3,A(3)+.4);cam(mix(800,790,z),mix(450,485,z),1+.07*z)}
function sTitle(){const T0=A(4)-4.2;B+=u('vane')+p('M-400 700C300 660 900 720 2000 680V1300H-400z',K.d);
 for(let i=0;i<4;i++){const h=T0+.35+i*.3,q=inn(seg(t,h-.25,h)),k=hit(t,h,.3);if(t>h-.25)Z+=BOX(i+1,275+i*350,mix(-200,770,q),1.08,{sq:k*.12,op:t>CUT-.75+i*.07?back(seg(t,CUT-.75+i*.07,CUT-.4+i*.07)):0})}
 H(T0+1.55,CUT+9,800,250,150,[['The four',W],['money boxes',K.g]])}
// ==== 2. income
function s4(){floor('#A9E3CC','#8FD6BA');NOTE();const o=Q(4,1),q=Q(5,1),l=A(4)-.25;C('a',420,790,1.5,{m:t>A(5)-.1?'joy':'happy',look:.8,Rh:t>q?[96,-216]:null,Lh:t>q?[-80,-216]:null,hop:t>q&&t<E(5)?Math.abs(Math.sin(t*8))*22:0});
 const full=ou(q,q+1.3);Z+=BOX(1,1060,mix(-300,790,inn(seg(t,l,l+.3))),1.7,{op:back(seg(t,o,o+.4)),sq:hit(t,l+.3,.3)*.1,ins:full>0?[...Array(9)].map((_,i)=>at(-104+i*26,-198-full*(18+16*Math.sin(i*1.9+1)),.62,u('cn'))).join(''):''});Z=drop(1060,60,440,q-.1,q+1.5,9,.75)+Z;
 if(t<A(5)-.2)U+=chip(A(4)+.35,420,255,'Let’s pretend',W,K.k,46,A(5)-.2);HD(1,Q(4,2)-.05,A(6)-.5);U+=chip(q+.1,1060,330-0,'+ ₹1,00,000',K.g,K.n,64)}
function s6(){floor('#E9CF8C','#DDBE6E');B+=at(890,775,1.75,u('market'));C('f',480,790,1.5,{m:'happy',look:.7,arm:.7});Z+=drop(1150,120,480,A(6)+.4,A(7)-.4,5,.7);U+=chip(A(6)+.55,520,190,'A business',K.k,W,60)}
function s7(){floor('#7FD0B3','#6AC2A3');C('g',560,790,1.5,{m:'happy',look:.7,arm:.6+.3*Math.sin(t*7)});const h=A(7)+.5;Z+=at(1040,790,2,u('tbox')+at(0,-84-30*back(seg(t,h,h+.25)),1,re(-86,-20,172,22,K.k,8)+re(0,-20,86,22,'#066A63',8)+re(-26,-32,52,14,K.g,6),t>h?Math.sin(t*9)*4:0));if(t>h)Z+=[0,1,2,3].map(i=>{const q=((t-h)*.9+i*.25)%1;return at(1040+(i-1.5)*70,590-Math.sin(q*Math.PI)*190,.7,u('cn'),q*300)}).join('');U+=chip(A(7)+.55,560,170,'Repair jobs',W,K.n,60)}
function s8(){floor('#EBC98A','#DDB56A');const h=Q(8,1);B+=at(700,790,1.5,u('chairb'));C('t',700,836,1.32,{m:t>h?'sly':'calm',look:t>h?0:.6});Z+=at(700,800,1.5,u('chairf'));Z+=[0,1,2,3,4].map(i=>{const q=((t-A(8))*.55+i*.2)%1;return t>A(8)-.1?cwalk(mix(1700,940,q),770,.8*(q>.9?1-(q-.9)*10:1),i):''}).join('')+(t>A(8)+.6?STK(400,800,cl((t-A(8)-.6)*4,0,8),1):'');U+=chip(A(8)+.15,1180,300,'Rent',K.k,W,60)+chip(A(8)+.75,1180,420,'Interest',K.k,W,60)}
function s9(){floor('#A9E3CC','#8FD6BA');const d=Q(9,1),op=back(seg(t,d,d+.35));Z+=drop(700,-40,420,A(9)-.4,d+3,9,.8);Z+=BOX(1,700,790,2,{op:1,ins:[...Array(9)].map((_,i)=>at(-104+i*26,-200-14*Math.sin(i*1.9+t*2),.6,u('cn'))).join('')});
 if(op>0){Z+=re(916,660,66*op,120,K.n,8);for(let i=0;i<7;i++){const q=(t-d-.2)*.42-i*.14;if(q>0&&q<1)Z+=cwalk(mix(960,1700,q),740,.95,i)}}
 H(A(9)-.05,d-.05,380,190,100,'Money in',K.k);H(d+.3,A(10)-.6,262,170,84,[['How much',K.n],['stays?',RD]])}
// ==== 3. expenses
function s10(){floor('#E8B98E','#DBA673');const o=Q(10,1)-.2;Z+=BOX(2,560,790,1.8,{op:back(seg(t,o,o+.35)),sq:hit(t,A(10)-.35,.3)*.1});for(let i=0;i<10;i++){const q=(t-Q(10,1)-.2)*.55-i*.1;if(q>0&&q<1){const x=mix(620,1750,q),j=Math.sin(cl(q*4)*Math.PI)*190;Z+=cwalk(x,mix(480,750,cl(q*4))-j*.6,.95,i)}}HD(2,Q(10,0),A(11)-.4);U+=chip(Q(10,2),1130,330,'Money out',RD,W,60)}
const ROWS=[['Home loan EMI','₹25,000'],['Car EMI','₹10,000'],['Food','₹12,000'],['Travel','₹8,000'],['Shopping and fun','₹25,000']];
function s11(){floor('#E9CF8C','#DDBE6E');NOTE();const H_=i=>i<4?Q(11,i):A(12),tot=A(14),lf=Q(14,1),hug=t>A(13)-.2;
 const n=[0,1,2,3,4].filter(i=>t>H_(i)-.05).length,h=mix(100,150+n*76+(t>tot?96:0),1);
 Z+=re(500,130,560,h,W,26)+tx(780,186,36,'One month',K.k,'middle',700);ROWS.forEach(([a,b],i)=>{const k=H_(i);if(t>k-.05)Z+=at(780,258+i*76,pp(k-.05,.2),re(-256,-44,512,64,i==4?'#FBE3DA':'#F1F5F7',14)+tx(-236,2,34,a,K.n,'start',700)+tx(236,2,38,b,i==4?RD:K.n,'end'))});
 if(t>tot)Z+=at(780,664,pp(tot)*(1+.1*hit(t,tot,.4)),re(-256,-50,512,84,RD,16)+tx(-232,8,40,'Out',W,'start')+tx(232,10,52,'₹80,000',W,'end'));
 C('m',270,800,1.42,{m:t>lf?'calm':t>A(12)-.05?'shock':'think',look:.8,arm:.6});
 if(t>A(12)-.1){[[1180,0,1.5],[1420,.12,1.6],[1300,.24,1.8],[1240,.4,1.2],[1390,.52,1.3]].forEach(([x,d,s],i)=>{const k=A(12)+d,q=inn(seg(t,k,k+.25));if(t>k)Z+=at(x,mix(-200,i>2?590:800,q),s,u('sbag'),i>2?(i-3.5)*14:0)});C('a',hug?1300:slide(A(12)+.2,1900,1300),t<lf?700:710,1.3,{m:hug?t>tot?'sad':'scared':'joy',look:-.7,Lh:[-96,-150+(hug?Math.sin(t*20)*4:-60)],Rh:[96,-150+(hug?-Math.sin(t*20)*4:-60)]})}
 U+=chip(lf,1300,215,'₹20,000 left',K.k,W,58)}
function s15(){const w=t>A(16)-.25;floor(w?'#94B7C5':'#16304f',w?'#86aab9':'#0f2440');if(!w)B+=u('vane');B+=at(800,785,2.2,at(-190,0,1,u('home')));
 if(!w){U+=chip(A(15)+.1,260,430,'₹1 lakh in',K.m,K.n,52)+chip(A(15)+1.1,1350,430,'₹1 lakh out',RD,W,52);const k=E(15)-.5;H(A(15)+2.2,A(16)-.3,640,170,100,'Getting richer?',K.g);if(t>E(15))Z+=at(800,300,pp(E(15))*1.0,u('clockf')+ln('M0 0V-36',K.n,7)+at(0,0,1,ln('M0 0V-42',RD,5),((t-E(15))*3|0)*30))}
 for(let i=0;i<12;i++){const q=((t*.16+i/12)%1),x=mix(-100,1700,q);if(x<560||x>1060)Z+=cwalk(x,755,.95,i)}
 if(w){C('a',800,860,1.4,{m:'sad',look:Math.sin(t*2.4)*.9,Lh:[-90,-150],Rh:[90,-150]});H(Q(16,1)+.3,A(17)-.6,600,165,92,'In. And out.',K.n)}}
// ==== 4. assets
function s17(){floor('#EBC98A','#DDB56A');const o=Q(17,1)-.2;Z+=BOX(3,800,790,1.9,{op:back(seg(t,o,o+.35)),sq:hit(t,A(17)-.35,.3)*.1,ins:t>o?[...Array(7)].map((_,i)=>at(-96+i*32,-206-20*Math.sin(i+t*3),.66,u('cn'))).join(''):''});if(t>o)Z=ci(800,380,(190+Math.sin(t*4)*12)*ou(o,o+.4),K.g,'opacity=".25"')+Z;HD(3,Q(17,0),A(18)-.4);U+=chip(Q(17,2)+.2,1290,330,'You own it',K.k,W,56)}
const AS=[[500,2,'Bank','₹2 lakh'],[690,3,'Deposits','₹3 lakh'],[880,5,'Funds','₹5 lakh']];
function s18(){floor('#A9E3CC','#8FD6BA');NOTE();const f=Q(19,1)-.1,tot=A(21)+.6,end=t>A(21)-.3,dance=t>A(22)-.15;
 AS.forEach(([x,n,a,b],i)=>{const k=end?0:Q(18,i);if(t<k)return;const m=end?n*2:n*2*ou(k,k+.45);Z+=STK(x,790,m+.01,1.35)+at(x,752-n*2*28-24,end?1:pp(k+.35),tx(0,0,48,b,K.k)+tx(0,-52,30,a,K.n,'middle',700))});
 if(t>f-.25||end){const q=end?1:inn(seg(t,f-.25,f));Z+=FLAT(1260,mix(-100,794,q),1.02,4,end?0:hit(t,f,.35)*.07);if(t>f+.1)Z+=chip(end?0:f+.15,1260,300,'₹40 lakh',K.g,K.n,54)}
 C('a',240,790,1.45,{m:dance?'joy':'happy',look:dance?0:.8,Rh:dance?[90,-226]:null,Lh:dance?[-90,-226]:null,r:dance?Math.sin(t*12)*7:0,hop:dance?Math.abs(Math.sin(t*9))*46:0});
 if(end)H(tot,A(23)-.55,800,200,130,'₹50 lakh',K.k);if(dance)Z+=conf(A(22),520,380,44);
 if(!end&&t>f)cam(800,450+hit(t,f,.4)*14,1)}
function s20(){floor('#066A63','#055a54');C('f',400,790,1.5,{m:'happy',look:.8,arm:.75});const g=A(20),b=Q(20,1);Z+=at(800,mix(500,480,Math.sin(t*2)),1.7*pp(g),u('bangle'));if(t>b)Z+=at(1000,790,1.35*pp(b),u('market'));U+=chip(g+.3,800,680,'Gold',K.g,K.n,50)+chip(b+.4,1180,350,'A business',W,K.n,50)}
function s23(){floor('#142c48','#0f2440');const h=A(23)+.75;Z+=BOX(3,430,790,1.35,{op:1});C('a',430,540,1.15,{m:'shock',look:.8,Lh:[-84,-170],Rh:[84,-170]});C('t',820,790,1.45,{m:'calm',look:t>h?.7:-.7});if(t>h-.3)Z+=BOX(4,1270,mix(-300,790,inn(seg(t,h-.3,h))),1.35,{sq:hit(t,h,.3)*.12,name:t>h+9});cam(800,450+hit(t,h,.4)*12,1)}
// ==== 5. liabilities
function s24(){floor('#16304f','#0f2440');const o=Q(24,1)-.2,q=back(seg(t,o,o+.5));Z+=BOX(4,800,790,1.9,{op:q,ins:q>0?at(-46,-150-40*q,1.5,u('sack')+tx(0,-18,18,'EMI'),-6)+at(56,-146-36*q,1.2,u('sack'),8):''});HD(4,Q(24,0),A(25)-.4,W);U+=chip(Q(24,2)+.1,1290,330,'You owe it',RD,W,56)}
function s25(){floor('#94B7C5','#86aab9');NOTE();const a=A(25)+.5,b=Q(25,1)+.4,c=A(26)+.1,d=Q(26,1)+.3,n=[a,b,c,d].filter(h=>t>h).length,q=x=>inn(seg(t,x-.22,x)),low=mix(0,1,ou(a,a+.3))*8+(t>b?5:0)+(t>c?3:0)+(t>d?4:0),kn=[a,b,c,d].reduce((s,h)=>s+hit(t,h,.35),0);
 C('a',800,800+kn*10,1.55,{m:n>3?'sad':n?'worry':'think',look:-.5,r:0,Lh:[-110,-196],Rh:[110,-196]});const Y=800-1.55*300+kn*10;
 if(t>a-.22)Z+=SACK(620,mix(-300,800,q(a)),4.4,'HOME','₹30 lakh',0,hit(t,a,.3)*.08);if(t>b-.22)Z+=SACK(1000,mix(-300,800,q(b)),3.2,'CAR','₹5 lakh',0,hit(t,b,.3)*.08);
 if(t>c-.22)Z+=SACK(1230,mix(-300,800,q(c)),2.5,'CARD','',4);if(t>d-.22)Z+=SACK(370,mix(-300,800,q(d)),2.5,'FRIEND','',-4);
 H(A(25)-.2,A(26)-.2,560,170,92,'Still to pay',K.n);H(A(26)+.1,A(27)-.5,560,170,92,'These count too',K.n)}
function s27(){floor('#A9E3CC','#8FD6BA');NOTE();const g=t<A(28)?4:4-[0,1,2].filter(i=>t>Q(28,1)+.35+i*.28).length,z=io2(A(29)-.7,A(29)-.1);B+=FLAT(860,794,1.3,g);
 const own1=t>A(29)-.6;C('a',own1?570:t<A(28)-.1?610:520,802,own1?1.05:1.2,{m:own1?'sad':t>Q(28,1)+.4?'shock':'scared',look:.8,Rh:t<A(28)-.1?[150,-190]:[96,-160],Lh:t<A(28)-.1?[120,-120]:null,r:t<A(28)-.1?6:0});
 if(t>A(28)-.4&&!own1)C('t',slide(A(28)-.4,-250,270),795,1.4,{m:'calm',look:.7});
 U+=(z>0?'':chip(Q(28,0)+.2,1310,290,'₹40 lakh flat',K.k,W,50)+chip(Q(28,1)+.4,1310,420,'₹30 lakh loan','#5b7083',W,50)+chip(Q(28,2)+.3,1310,690,'₹10 lakh yours',K.g,K.n,50));cam(mix(800,740,z),mix(450,600,z),mix(1,1.5,z))}
// ==== 6. net worth
function s30(){const v=Q(30,1),v2=v+1.15,sm=t>A(31)-.4,w1=A(31)+.2,w2=A(31)+1.25,r=Q(31,1);floor('#07574F','#054a44');if(sm)NOTE();
 let tl=0,l='',rr='';if(!sm){const a=inn(seg(t,v-.2,v)),b=inn(seg(t,v2-.2,v2));if(t>v-.2)l=at(0,mix(-500,0,a),1,wgt('Own',190,130,K.g,K.n,66));if(t>v2-.2)rr=at(0,mix(-500,0,b),1,wgt('Owe',150,100,'#5b7083',W,56));tl=12*back(seg(t,v,v+.5))-5*back(seg(t,v2,v2+.5))}
 else{const a=inn(seg(t,w1-.2,w1)),b=inn(seg(t,w2-.2,w2));if(t>w1-.2)l=at(0,mix(-500,0,a),1,wgt('₹50 lakh',236,150,K.g,K.n,50));if(t>w2-.2)rr=at(0,mix(-500,0,b),1,wgt('₹35 lakh',216,106,'#5b7083',W,46));tl=13*back(seg(t,w1,w1+.5))-7*back(seg(t,w2,w2+.5))}
 Z+=SCALE(800,800,1.12,tl+Math.sin(t*1.7)*.5,l,rr);
 H(Q(30,2)-.05,A(31)-.5,560,150,82,'Own − Owe = Net worth',K.g);
 if(sm){U+=tx(1340,190,32,'Car and bike value left out',W,'middle',700);C('m',150,800,1.25,{m:t>A(33)-.1?'sly':'think',look:.8,arm:.6});if(t>r)U+=at(570,165,pp(r)*(1+.08*hit(t,r,.4)),re(-330,-74,660,148,K.g,30)+tx(0,-22,34,'Arnav’s net worth',K.n,'middle',700)+tx(0,50,84,'₹15 lakh',K.n));if(t>A(32)-.35)C('a',slide(A(32)-.35,1900,1440),800,1.25,{m:t>Q(33,1)?'think':'happy',look:-.7,Rh:t<A(33)?[60,-250]:null})}}
function s34(){floor('#A9E3CC','#8FD6BA');NOTE();const a=Q(34,1),q=seg(t,a,A(35)-.5),yr=cl(1+Math.floor(q*8),1,8);C('g',430,790,1.5,{m:'happy',look:.7,arm:.5+.25*Math.sin(t*6)});const lev=ou(a,A(35)-.4);Z+=drop(1040,40,440,a,A(35)-.5,7,.75,2.6);Z+=BOX(3,1040,790,1.8,{op:1,ins:[...Array(9)].map((_,i)=>at(-104+i*26,-190-lev*(26+16*Math.sin(i*1.9+1)),.62,u('cn'))).join('')});
 U+=chip(A(34)+.1,430,190,'₹50,000 a month',W,K.n,50,a)+chip(a+.4,440,190,'Keeps ₹15,000 a month',K.k,W,46);if(t>a+.9)U+=at(1400,400,pp(a+.9),re(-110,-84,220,168,W,22)+p('M-110 -30v-32a22 22 0 0122 -22H88a22 22 0 0122 22v32z',RD)+tx(0,-44,32,'YEAR',W)+tx(0,54,86,yr))}
function s35(){floor('#07574F','#054a44');NOTE();const a=A(35)+.6,b=Q(35,1)+.6,r=Q(35,2);const l=t>a-.2?at(0,mix(-500,0,inn(seg(t,a-.2,a))),1,wgt('₹17 lakh',220,130,K.g,K.n,48)):'',rr=t>b-.2?at(0,mix(-500,0,inn(seg(t,b-.2,b))),1,wgt('₹1 lakh',130,56,'#5b7083',W,32)):'';
 Z+=SCALE(800,800,1.12,14*back(seg(t,a,a+.5))-1.5*back(seg(t,b,b+.5))+Math.sin(t*1.7)*.5,l,rr);C('g',150,800,1.25,{m:'happy',look:.8});U+=tx(1340,190,32,'Car and bike value left out',W,'middle',700);C('m',1440,800,1.25,{m:t>r?'happy':'think',look:-.8,arm:.6});if(t>r)U+=at(570,165,pp(r)*(1+.08*hit(t,r,.4)),re(-330,-74,660,148,K.m,30)+tx(0,-22,34,'Gurpreet’s net worth',K.n,'middle',700)+tx(0,50,84,'₹16 lakh',K.n))}
function s36(){const m=A(36)-1.15,q=io2(m,m+.7),hA=mix(300,225,q),hG=mix(150,240,q),j=E(36)+1.0,tw=seg(t,j,j+.6),w=t>A(37)-.2;floor('#E2C27A','#D3AF5E',782);NOTE();
 Z+=STEP(560,hA,K.k,'#066A63',q<.5?'₹1,00,000':'₹15 lakh',q<.5?'a month':'net worth')+STEP(1060,hG,q<.5?'#5b7083':K.f,q<.5?'#435768':'#8a6320',q<.5?'₹50,000':'₹16 lakh',q<.5?'a month':'net worth');
 C('a',560,772-hA,.98,{m:w?'happy':t>A(36)-.1?'shock':'worry',look:.8,Rh:tw>0?[96,-190]:[92,-196],Lh:t>A(36)-.1&&!w?[-84,-226]:null});C('g',1060,772-hG,.98,{m:tw>.9?'joy':'happy',look:-.7,arm:tw>.9?.95:.2});
 const x=mix(560+90,1060-120,tw),y=mix(772-hA-215,772-hG-232,tw)-Math.sin(tw*Math.PI)*150;Z+=at(x,y,.72,u('trophy'),tw*360);Z+=conf(j+.6,1060,330,40);
 Z+=at(250,796,.95,u('car'))+at(1390,796,1.15,u('bike'));H(A(37)+.1,Q(37,1)-.05,790,150,60,'Salary isn’t everything',K.k);H(Q(37,1)+.1,A(38)-.6,790,150,60,'Small salary isn’t weak',K.k)}
function s38(){floor('#94B7C5','#86aab9');const a=Q(38,1),b=Q(38,2);C('t',360,790,1.45,{m:'calm',look:.7});if(t>a-.1)Z+=at(0,0,1,TANK(slide(a-.1,1900,820,.5),795,1.2,.62*ou(a+.2,a+1.2)));if(t>b-.1)Z+=at(1270,560,1.25*pp(b-.1),re(-140,-150,280,300,W,26)+p('M-140 -84v-40a26 26 0 0126 -26H114a26 26 0 0126 26v40z',K.k)+tx(0,-102,34,'EMI DAY',W)+(t>b+.45?at(0,40,pp(b+.45),ci(0,0,72,K.m)+ln('M-32 2l22 24 42 -48',K.n,15)):''));
 H(A(38)+.2,a-.1,960,300,84,[['Not the whole',K.n],['picture',K.k]]);U+=chip(a+.5,820,240,'Bad-day savings',K.k,W,40)+chip(b+.5,1270,290,'On time',K.k,W,46)}
// ==== 7. again, and your turn
function s39(){const j=A(40)-.35,q=io2(j,j+.6),two=t>j;floor('#142c48','#0f2440');B+=u('vane');const X=[230,610,990,1370];
 for(let i=0;i<4;i++){const h=Q(39,i),k=t>h-.25?inn(seg(t,h-.25,h)):0;if(t<h-.25)continue;const x=i<2?X[i]-q*(1200+i*0):mix(X[i],i==2?330:830,q);const in_=i==3?at(-40,-172,1.5,u('sack'),Math.sin(t*3)*5)+at(62,-170,1.2,u('sack'),-Math.sin(t*3)*5):i==1?'':[...Array(7)].map((_,j)=>at(-96+j*32,-200-Math.abs(Math.sin(t*4+j*1.3))*(i==2?26:10),.6,u('cn'))).join('');
  if(i==0&&!two&&t>h)Z+=drop(x,80,470,h+.1,h+9,4,.6,1.8);Z+=BOX(i+1,x,mix(-200,760,k),mix(1.18,1.3,two&&i>1?q:0),{sq:hit(t,h,.3)*.1+Math.sin(t*5+i)*.008,op:back(seg(t,h+.05,h+.35)),ins:t>h+.1?in_:''});if(i==1&&!two)for(let j=0;j<5;j++){const w=(t-h-.4)*.5-j*.2;if(w>0&&w<1)Z+=cwalk(mix(x,x+1150,w),mix(490,790,cl(w*5))-Math.sin(cl(w*5)*Math.PI)*110,.62,j)}
  if(!two)U+=chip(h+.15,x,345,['Money in','Money out','You own','You owe'][i],[K.m,RD,K.g,W][i],i==1?W:K.n,44)}
 if(two){const e=A(40);U+=q>.9?at(580,640,pp(j+.6),re(-44,-11,88,22,W,8)):'';const w=A(40)+1.0;if(t>w)U+=at(1090,640,pp(w),re(-40,-24,80,18,W,8)+re(-40,10,80,18,W,8))+at(1360,630,pp(w+.1),re(-190,-120,380,240,K.g,34)+tx(0,-14,70,'Net')+tx(0,64,70,'worth'))}}
function s41(){floor('#E9CF8C','#DDBE6E');const n=Q(41,2);C('a',330,795,1.5,{m:t>Q(41,1)?'happy':'think',look:.8,Rh:[100,-170+Math.sin(t*(t>n?14:3))*10]});
 Z+=at(1010,slide(A(41)-.4,1300,455,.5),1,re(-330,-300,660,600,W,30)+[0,1,2,3].map(i=>at(0,-206+i*138,1,ci(-262,0,40,BC[i])+tx(-262,17,48,i+1,i==2?K.n:W)+tx(-200,16,46,['Comes in','Goes out','I own','I owe'][i],K.n,'start',700)+ln('M60 24H290',L,7)+(t>n+i*.28?ln(`M70 10q14 -34 28 -6t28 -4 28 6 28 -10 ${28*1} 6`,K.k,8,`pathLength="100" stroke-dasharray="${n1(ou(n+i*.28,n+.35+i*.28)*100)} 200"`):''))).join(''),1.5);
 const k=cl(Math.floor((t-n)/.28),0,3);if(t>n-.3)Z+=at(1100+((t*4)%1)*70,455-206+k*138+8,.95,u('pencil'),32);H(A(41)+.1,Q(41,1)-.05,350,185,64,'Your 4 numbers?',K.k);H(Q(41,1),n-.1,400,185,84,'Don’t worry',K.k);H(n,A(42)-.6,400,185,84,'Write them',K.k)}
function s42(){floor('#A9E3CC','#8FD6BA');const a=Q(42,2),b=a+1.0,sg=(x,h,l,c,d)=>t>h?at(x,790,pp(h),ln('M0 0V-300',K.f,22)+re(-215,-470,430,190,c,26)+re(0,-470,215,190,d,26)+tx(0,-390,66,l[0],W)+tx(0,-318,66,l[1],W),Math.sin(t*3+x)*1.6):'';Z+=sg(560,a-.1,['Earn','more'],K.k,'#066A63')+sg(1040,b,['Manage','better'],RD,'#b9523a');C('f',230,795,1.35,{m:'think',look:.7});C('t',1390,795,1.35,{m:'think',look:-.7});H(Q(42,1)-.05,9e9,640,170,84,'What matters more?',K.n);U+=chip(b+1.0,800,640,'Tell us below',W,K.n,48)}
function s43(){floor('#E2C27A','#D3AF5E',800);const v=(t-A(43)+3)*520;B='';for(let i=0;i<6;i++){const x=((i*430-v*.55)%2580+2580)%2580-400;B+=at(x,795,1,u(['tree','home','tree','market','tree','bank'][i]),0,.75)}floor('#E2C27A','#D3AF5E',800);
 const on=A(44)-.35,go=E(45)+.1,bx=slide(A(43)-1.1,-400,840,.9)+inn(seg(t,go,go+.9))*1300,j=Math.sin(t*18)*3,sit=seg(t,on-.35,on),ay=mix(800,712,sit)-Math.sin(sit*Math.PI)*130,ax=(sit<1?mix(1180,bx-120,sit):bx-120);
 const no=t>A(45);if(t>A(43)-1.6)C('a',sit>0?ax:slide(A(43)-1.5,1900,1240,.6),ay+j,1.12,{m:no?'worry':sit>=1?'happy':'calm',look:sit>=1?.8:-.8,Lh:sit>=1&&!no?[-84,-236]:null});C('g',bx+20,730+j,1.2,{m:no?'joy':'happy',look:t>on?-.6:.8,arm:.55});Z+=at(bx,812+j,2.1,u('bike'))+at(bx+172,j+518,.8,u('trophy'),Math.sin(t*5)*4);
 for(let i=0;i<4;i++)Z+=ln(`M${bx-300-i*60} ${640+i*40}h${-80-((t*300+i*70)%80)}`,W,8,'opacity=".7"')}
const SH=[[0,'#F8E3B0',sHook],[A(4)-4.35,K.n,sTitle],[CUT,'#E7FAF1',s4],[A(6)-.45,'#F8E3B0',s6],[A(7)-.3,K.m,s7],[A(8)-.4,'#FBD9A6',s8],[A(9)-.5,'#E7FAF1',s9],[A(10)-.65,'#FBD9A6',s10],[A(11)-.4,'#F8E3B0',s11],[A(15)-.6,K.d,s15],[A(16)-.25,'#CFE3EA',s15],
 [A(17)-.65,'#FBD9A6',s17],[A(18)-.4,'#E7FAF1',s18],[A(20)-.4,K.k,s20],[A(21)-.3,'#E7FAF1',s18],[A(23)-.6,K.d,s23],[A(24)-.45,K.d,s24],[A(25)-.35,'#CFE3EA',s25],[A(27)-.45,'#E7FAF1',s27],
 [A(30)-.6,'#0A6B65',s30],[A(34)-.45,'#E7FAF1',s34],[A(35)-.5,'#0A6B65',s35],[A(36)-1.35,'#F8E3B0',s36],[A(38)-.5,'#CFE3EA',s38],[A(39)-.55,K.d,s39],[A(41)-.55,'#F8E3B0',s41],[A(42)-.55,'#E7FAF1',s42],[A(43)-1.6,'#F8E3B0',s43]];
