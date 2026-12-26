from pages import *
A,B_,C,Q_='04a-topic-learn-v4.html','04b-topic-practice-v4.html','04c-topic-simulate-v4.html','04d-topic-assess-v4.html'
# one icon family, drawn like the places: solid shapes, light and dark half
def icon(n,s=44):
    b={'book':p('M32 16C24 8 12 8 5 11V50C12 47 24 47 32 54z',M)+p('M32 16C40 8 52 8 59 11V50C52 47 40 47 32 54z',T)+ln('M13 22q7 -1 12 3M13 32q7 -1 12 3',N,3)+p('M46 9h8v18l-4 -4 -4 4z',G),
    'pencil':p('M12 40L42 10l12 12L24 52z',G)+p('M18 46L48 16l6 6L24 52z',F)+p('M12 40l12 12 -17 5z',CR)+p('M9 51l4 4 -6 2z',N)+p('M42 10l5 -5q3 -2 6 1l6 6q3 3 0 6l-5 4z',T),
    'plant':p('M18 42h28l-4 17H22z',F)+re(14,37,36,8,G,3)+ln('M32 37V18',K,4)+p('M32 28C18 28 10 18 10 9C22 8 32 16 32 28z',M)+p('M32 24C46 24 54 14 54 5C42 4 32 12 32 24z',T),
    'flag':re(12,5,6,54,F,3)+p('M18 9C30 2 38 16 56 9V37C38 44 30 30 18 37z',M)+p('M37 11C43 13 49 12 56 9V37C49 40 43 40 37 38z',T),
    'lamp':p('M32 3C43 18 43 28 32 32C21 28 21 18 32 3z',G)+p('M5 35H59C57 51 45 58 32 58S7 51 5 35z',K)+p('M32 35H59C57 51 45 58 32 58z',N,'opacity=".3"'),
    'play':ci(32,32,27,G)+p('M32 5a27 27 0 010 54z',F,'opacity=".5"')+p('M25 19l22 13 -22 13z',N)}[n]
    return svg('0 0 64 64',b,'ic','',f'width="{s}" height="{s}"')
STEPS=[('Learn','book',A),('Practise','pencil',B_),('Try it','plant',C),('Quiz','flag',Q_)]
def steps(cur):
    o='' # the user wants every stop to open the course view
    for i,(n,ic,h) in enumerate(STEPS):
        c='done' if i<cur else 'now' if i==cur else ''
        o+=f'<li class="{c}"><a href="16-course.html"{" aria-current=step" if i==cur else ""}><i>{icon(ic,42)}</i><b>{n}</b></a></li>'
    return f'<nav class="stp" aria-label="Lesson steps"><svg viewBox="0 0 1000 60" preserveAspectRatio="none" aria-hidden="true"><path d="M-10 30C120 -10 200 70 375 30S640 -10 700 30S900 66 1010 26" class="r1"/><path d="M-10 30C120 -10 200 70 375 30S640 -10 700 30S900 66 1010 26" class="r2"/></svg><ol>{o}</ol></nav>'
GR=p('M-2400 0C-1500 40 -500 -20 0 10C300 40 520 -40 800 -34S1240 -70 1440 -44V160H-2400z',K)
def scene(body,label):return svg('0 -330 1440 450',at(740,0,1,city(700,8))+GR+tree(1400,170)+body,'dsc',label,"preserveAspectRatio='xMaxYMax slice'")
bench=at(0,0,1,re(-150,-80,300,14,F,6)+re(-150,-136,300,12,G,6)+re(-150,-112,300,12,G,6)+re(-130,-80,12,80,N,4)+re(118,-80,12,80,N,4))
SC=[scene(at(985,2,.92,market())+at(890,16,.82,aarav())+at(1345,14,.78,farida(),1),'Arnav meets Farida at the kirana store'),
 scene(at(1090,0,1,bench)+at(1030,14,.86,meera())+at(1170,14,.86,aarav())+bush(1300),'Meera and Arnav by a bench'),
 scene(at(960,14,.86,aarav())+at(1070,10,.8,pot(0,150))+at(1200,10,.8,pot(0,90))+at(1310,14,.82,farida(),1),'Arnav and Farida with two growing plants'),
 scene(at(900,6,.86,hill())+at(1300,14,.86,thomas(),1),'Thomas beside the hilltop')]
def head(cur,title,sub):
    return f'<header class="nv top"><div class="w">{appnav("Learn")}<div class="lh"><a class="bk" href="{F3}#l2">Back to the Market</a><h1>{title}</h1><p class="lead">{sub}</p></div></div>{SC[cur]}{curve("#fff")}</header><div class="w">{steps(cur)}</div>'
rng='\n'.join(l for l in demo_css.split('\n') if l.startswith('input[type=range]'))
css=ME+rng+'''
input[type=range]::-webkit-slider-runnable-track{background:#c9d7e0}input[type=range]::-moz-range-track{background:#c9d7e0}
.top>.w{z-index:1}.dsc{position:absolute;left:0;bottom:0;width:100%;height:auto;aspect-ratio:1440/450}
.lh{padding:18px 0 clamp(70px,9vw,130px);max-width:560px}.lh h1{font-size:clamp(38px,4.3vw,60px);margin-top:8px}.bk{color:var(--mint);font-weight:600;font-size:16px;display:inline-block;padding:8px 0}.lh .lead{font-size:17px;max-width:35ch}
.stp{display:block;position:relative;max-width:860px;margin:4px auto 0;padding:0}.stp>svg{position:absolute;left:0;top:14px;width:100%;height:56px}.stp>svg{overflow:visible}.stp>svg path{fill:none;vector-effect:non-scaling-stroke}.r1{stroke:var(--navy);stroke-width:26}.r2{stroke:var(--gold);stroke-width:2.5;stroke-dasharray:12 12}
.stp ol{display:grid;grid-template-columns:repeat(4,1fr);position:relative}.stp a{display:block;text-align:center;text-decoration:none;color:var(--navy)}.stp i{display:grid;place-items:center;width:80px;height:80px;margin:0 auto 8px;border-radius:50%;background:#fff;border:5px solid var(--navy);transition:transform .2s}.stp a:hover i{transform:translateY(-4px)}
.stp .done i{border-color:var(--teal);background:var(--wash)}.stp .now i{background:var(--cream);border-color:var(--gold);transform:scale(1.12)}.stp b{font-size:18px;letter-spacing:-.02em;font-weight:700}.stp .now b{font-weight:800}
.ic{display:block;flex:none}.sec{padding-block:clamp(44px,5vw,76px)}h2{font-size:clamp(30px,3.5vw,50px)}.c{text-align:center}.c .lead{margin-inline:auto}
.st2{display:grid;grid-template-columns:1fr 1fr;gap:30px;margin:44px auto 0;max-width:980px}.st2 li{display:grid;grid-template-columns:200px 1fr;align-items:end}.st2 svg{width:100%;height:auto}
.sp{background:#fff;border:2px solid var(--navy);border-radius:22px;padding:18px 20px;font-weight:700;font-size:19px;line-height:1.35;color:var(--navy);position:relative;align-self:start;margin-top:26px;text-wrap:pretty}.sp::before{content:"";position:absolute;left:-10px;top:34px;width:16px;height:16px;background:#fff;border:solid var(--navy);border-width:0 0 2px 2px;transform:rotate(45deg)}
.cr{background:var(--cream)}.ws{background:var(--wash)}
.plot{display:block;width:100%;height:auto;margin-top:14px}.plot text{font-family:inherit}
.big{font-weight:800;font-size:clamp(24px,2.6vw,36px);letter-spacing:-.04em;line-height:1.2;color:var(--navy);text-align:center;margin-top:20px;min-height:1.2em;text-wrap:balance}
.yr{display:grid;grid-template-columns:auto 1fr auto;gap:20px;align-items:center;max-width:820px;margin:8px auto 0;font-weight:700;color:var(--navy)}.yr output{min-width:80px;font-variant-numeric:tabular-nums}
.nt{font-size:15px;color:var(--soft);margin-top:14px}.c .nt{text-align:center}
.tm{border:0;background:none;padding:0;color:inherit;font-weight:700;text-decoration:underline;text-decoration-color:var(--gold);text-decoration-thickness:3px;text-underline-offset:4px}
[popover]{border:0;border-radius:24px;background:var(--navy);color:#fff;padding:22px 26px;width:min(440px,calc(100vw - 32px));inset:auto 0 24px;margin:0 auto;box-shadow:0 20px 60px #0b1b3280}[popover]:not(.dd,.sd) b{color:var(--mint);font-size:20px;display:block}
.sb{max-width:900px;margin:36px auto 0;display:grid;gap:22px}.sb b{color:var(--navy);display:block;margin-bottom:8px}.sb div{display:flex;gap:3px;height:58px}.sb u{display:flex;align-items:center;padding:0 16px;text-decoration:none;font-weight:700;color:#fff;border-radius:8px;white-space:nowrap}
.say{display:grid;grid-template-columns:260px 1fr;gap:clamp(20px,5vw,70px);align-items:center;max-width:960px;margin:auto}.say svg{width:100%;height:auto}
.nxt{display:flex;flex-wrap:wrap;gap:16px 26px;align-items:center;justify-content:center;margin-top:44px}
.q{display:grid;grid-template-columns:250px 1fr;gap:clamp(20px,5vw,70px);align-items:start;max-width:1040px;margin:auto}.q>svg,.q>div>svg.pp{width:100%;height:auto}.q h2{font-size:clamp(26px,2.9vw,40px);outline:0}
.op{display:flex;justify-content:space-between;gap:12px;align-items:center;width:100%;text-align:left;background:#fff;border:2px solid #b9cad6;border-radius:20px;padding:16px 22px;min-height:62px;margin-top:12px;font-weight:600;color:var(--navy);line-height:1.35}.op:hover:not(:disabled){border-color:var(--tdk);background:var(--wash)}.op:disabled{cursor:default;color:var(--navy)}.op.y{border-color:var(--tdk);background:var(--wash)}.op.n{border-color:var(--gold);background:var(--cream)}.op[aria-pressed=true]{border-color:var(--tdk);background:var(--wash)}
.fb{border-radius:20px;padding:20px 24px;margin-top:18px;background:var(--wash)}.fb.n{background:var(--cream)}.fb b{font-size:21px;color:var(--navy);letter-spacing:-.03em}
.lp{display:flex;gap:10px;justify-content:center;margin-bottom:36px}.lp svg{width:44px;height:44px}
.lk{border:0;background:none;color:var(--tdk);font-weight:700;text-decoration:underline;min-height:46px;padding:0}
.srt li{display:grid;grid-template-columns:1fr auto auto;gap:10px;align-items:center;padding:9px 0;font-weight:700;color:var(--navy);font-size:19px}.srt button{border:2px solid #b9cad6;background:#fff;border-radius:99px;min-height:46px;padding:0 20px;font-weight:700;color:var(--navy)}.srt button[aria-pressed=true]{background:var(--tdk);border-color:var(--tdk);color:#fff}.srt li.n{color:#7a5510}.srt small{display:block;font-weight:500;font-size:16px}
.ty{display:grid;grid-template-columns:minmax(300px,.8fr) 1.4fr;gap:clamp(24px,4vw,64px);align-items:start}.ty fieldset{border:0;margin:0 0 20px;padding:0}.ty legend{display:flex;align-items:center;gap:12px;font-weight:800;font-size:22px;letter-spacing:-.03em;color:var(--navy);margin-bottom:8px;padding:0}.ty legend svg{width:56px;height:56px;border-radius:50%}
.ty label{display:flex;justify-content:space-between;font-weight:600;font-size:17px;color:var(--navy);margin-top:6px}.ty label output{font-weight:800;font-variant-numeric:tabular-nums}
.ch{display:grid;grid-template-columns:200px 1fr;gap:clamp(20px,5vw,60px);align-items:end;max-width:960px;margin:auto}.ch>svg{width:100%;height:auto;display:block}.ch>div{padding-bottom:40px}
.rv{max-width:760px;margin:30px auto 0}.rv li{padding:14px 0;border-bottom:1px solid var(--line)}.rv b{color:var(--navy);display:block}
details summary{cursor:pointer;font-weight:700;color:var(--tdk);padding:12px 0}
@media(max-width:960px){.dsc{position:static;display:block;height:270px;aspect-ratio:auto}.top .cv{margin-top:calc(-1*clamp(44px,7vw,100px))}.lh{padding-bottom:0}.ty{grid-template-columns:minmax(0,1fr)}.ty>div:last-child{order:-1}.st2{grid-template-columns:minmax(0,1fr);max-width:520px}}
@media(max-width:640px){.stp i{width:62px;height:62px;border-width:4px}.stp i svg{width:32px;height:32px}.stp>svg{top:4px}.stp b{font-size:15.500px}.st2 li{grid-template-columns:130px 1fr}.say,.q,.ch{grid-template-columns:minmax(0,1fr)}.say>svg,.q>svg,.ch>svg{max-width:150px;margin:auto}.ch>div{padding-bottom:0}.q>svg{max-width:130px}.yr{grid-template-columns:auto 1fr}.yr input{grid-column:1/-1;grid-row:2}.sb u{padding:0 9px;font-size:14px}.dsc{height:230px}.srt li{grid-template-columns:1fr auto auto;font-size:17px}.srt button{padding:0 13px}.lp svg{width:36px;height:36px}.plot .cast{display:none}.plot text{font-size:27px}}
'''
def fig(fn,flip=0,bg=None):
    if bg:return svg('-120 -350 240 358',f'<path d="M0 -350C-80 -290 -120 -210 -120 -130C-120 -50 -70 6 0 6C70 6 120 -50 120 -130C120 -210 80 -290 0 -350z" fill="{bg}"/>'+at(0,-6,.86,fn(),flip),'pp')
    return svg('-95 -335 190 345',at(0,0,.98,fn(),flip),'pp')
def face_(fn,bg):return svg('-70 -336 140 140',re(-70,-336,140,140,bg)+fn())
PLOT=svg('0 56 860 428',f'<g id="ax"></g>'+re(70,468,770,12,K,6)+f'<g class="cast">{at(190,470,.62,aarav())}{at(545,470,.62,farida())}</g><g id="pl"></g>','plot','Two plants. Their height shows how much each person has.')
LIB='''const $=i=>document.getElementById(i),inr=n=>'₹'+Math.round(n).toLocaleString('en-IN'),lk=n=>n>=1e7?'₹'+(n/1e7).toFixed(2)+' crore':n>=1e5?'₹'+(n/1e5).toFixed(1)+' lakh':inr(n);
// monthly deposits, compounded monthly at an assumed constant yearly rate
const fv=(m,months,rate)=>{const r=rate/1200;return months<=0?0:r?m*((1+r)**months-1)/r:m*months};
const H=300,Y=406;
const plant=(x,h,name,val)=>{let s='';
 if(h>3){s+=`<path d="M${x} ${Y+4}V${Y-Math.max(0,h-14)}" stroke="#087F78" stroke-width="7" stroke-linecap="round"/>`;
  for(let k=12;k<h-26;k+=32)s+=`<path transform="translate(${x} ${Y-k})" d="M0 0C-34 0 -44 -22 -44 -34C-20 -36 -4 -20 0 0z" fill="#75DDB8"/><path transform="translate(${x} ${Y-k})" d="M0 0C34 0 44 -22 44 -34C20 -36 4 -20 0 0z" fill="#0B9B91"/>`;
  const b=Math.min(1,h/46);s+=`<path transform="translate(${x} ${Y-h}) scale(${b})" d="M0 46C-20 34 -20 14 0 0C20 14 20 34 0 46z" fill="#D7A94B"/>`}
 return s+`<path d="M${x-34} ${Y+10}h68l-9 54h-50z" fill="#B8862B"/><rect x="${x-40}" y="${Y}" width="80" height="16" rx="4" fill="#D7A94B"/><text x="${x}" y="${Y-h-14}" text-anchor="middle" font-size="27" font-weight="800" fill="#0B1B32">${val}</text>`};
const axis=max=>{const st=[1e4,2e4,5e4,1e5,2e5,4e5,5e5,1e6,2e6,5e6,1e7,2e7,5e7].find(s=>max/s<=4)||1e8,top=st*Math.ceil(max/st*1.0001);let s='';
 for(let v=0;v<=top;v+=st){const y=Y-v/top*H;s+=`<path d="M70 ${y}H840" stroke="#0B1B32" stroke-opacity=".13" stroke-width="1.5"/><text x="60" y="${y+6}" text-anchor="end" font-size="17" font-weight="600" fill="#4d6176">${v>=1e7?v/1e7+'Cr':v>=1e5?v/1e5+'L':v?v/1e3+'K':'0'}</text>`}
 $('ax').innerHTML=s;return top};
'''
note='<p class="nt">Example only, at an assumed 8% a year, added monthly. Real returns go up and down and are not guaranteed.</p>'
def term(i,t):return f'<button class="tm" popovertarget="{i}">{t}</button>'
def pop(i,t,d):return f'<div popover id="{i}"><b>{t}</b>{d}</div>'
off='Topic 4 of 6. In your roadmap: “Small regular contributions vs large late contributions”.'
# ---- LEARN
gA,gB=1178041-480000,731784-480000
def lc():
    W_,H_=760,300;fv=lambda m,n:m*((1+.08/12)**n-1)/(.08/12) if n>0 else 0
    X=lambda y:60+y*28;Yy=lambda v:270-v/1.2e6*240
    o=''.join(ln(f'M60 {Yy(v)}H620','#c9d7e0',1.5)+f'<text x="50" y="{Yy(v)+6}" text-anchor="end" font-size="16" fill="#4d6176">{t}</text>' for v,t in((0,'0'),(4e5,'4L'),(8e5,'8L'),(12e5,'12L')))
    o+=''.join(f'<text x="{X(y)}" y="296" text-anchor="middle" font-size="16" fill="#4d6176">Year {y}</text>' for y in(0,5,10,15,20))
    for m,s,c,n,v in((2000,0,T,'Arnav','₹11.8 lakh'),(4000,10,F,'Farida','₹7.3 lakh')):
        pts=[(X(y/2),Yy(fv(m,(y/2-s)*12))) for y in range(s*2,41)]
        o+=ln('M'+'L'.join(f'{a:.1f} {b:.1f}' for a,b in pts),c,4)+ci(*pts[-1],7,c)+f'<text x="634" y="{pts[-1][1]:.0f}" font-size="19" font-weight="800" fill="{N}">{v}</text><text x="634" y="{pts[-1][1]+21:.0f}" font-size="16" fill="#4d6176">{n}</text>'
    return svg('0 0 760 306',o,'plot','Line chart. After 20 years Arnav has 11.8 lakh rupees and Farida has 7.3 lakh rupees.')
def bar(n,g,t):
    k=480000;return f'<div style="display:block;height:auto"><b>{n}: {t}</b><div><u style="width:{k/1178041*100:.1f}%;background:{K}">Put in ₹4.8 lakh</u><u style="width:{g/1178041*100:.1f}%;background:{G};color:{N}">Growth {"₹7.0" if g>5e5 else "₹2.5"} lakh</u></div></div>'
learn=head(0,'Start small now, or <em>big later?</em>',off)+f'''<main>
<section class="sec"><div class="w c"><h2>Two friends. Same savings.</h2><p class="lead">Each of them will put in ₹4,80,000 in total. Who ends up with more?</p><ul class="st2" style="text-align:left"><li>{fig(aarav,0,CR)}<p class="sp">I’ll save ₹2,000 a month. I’m starting today.</p></li><li>{fig(farida,1,G)}<p class="sp">My shop needs money now. I’ll start in ten years, with ₹4,000 a month.</p></li></ul>
<div class="nxt" style="margin-top:34px">{icon("play",56)}<a href="#grow">Watch the 7-minute video</a><span>or scroll to see it happen</span></div></div></section>
{curve(CR)}
<section class="cr" id="grow"><div class="w c"><h2>Watch their money grow</h2><p class="big" id="say" aria-live="polite"></p>{PLOT}<div class="yr"><output id="yo" for="yr"></output><input id="yr" type="range" min="0" max="20" value="0" aria-label="Year"><button class="btn s" id="go">Play 20 years</button></div>{note}<details><summary>See it as a line chart</summary>{lc()}</details></div></section>
<div style="background:{CR};padding-top:10px">{curve('#fff')}</div>
<section class="sec" style="padding-top:16px"><div class="w"><div class="c"><h2>Time did the work</h2><p class="lead">Both put in the same {term("t1","contribution")}. Arnav’s money had a longer <span style="white-space:nowrap">{term("t2","time horizon")},</span> so his growth earned more growth.</p></div><div class="sb">{bar("Arnav",gA,"₹11.8 lakh")}{bar("Farida",gB,"₹7.3 lakh")}</div><p class="big">Arnav is ₹4,46,257 ahead without saving a rupee more.</p><p class="nt c">This uses an {term("t3","assumed return")} of 8% a year.</p></div></section>
{curve(W)}
<section class="ws"><div class="w"><div class="say">{fig(thomas)}<div><h2>“I’ll start when I earn more.”</h2><p class="lead">Thomas hears this a lot. A bigger amount later has less time to grow.</p><p class="lead" style="color:var(--navy);font-weight:700">Starting late still helps. A steady amount you can keep up is better than waiting for a big one.</p></div></div><div class="nxt"><a class="btn" href="{B_}">Now practise it</a><span>5 quick questions</span></div></div></section></main>
{pop("t1","Contribution","Money you add, such as an amount you save every month.")}{pop("t2","Time horizon","How long your money stays saved or invested.")}{pop("t3","Assumed return","A guess used for learning. It is not a promise.")}
<div style="background:{W};padding-top:50px">{curve(N)}</div>{FOOT("Characters and figures are examples.")}'''
learn=learn.replace('so his growth earned more growth','so the growth earned more growth')
page(A,'Learn: start small now, or big later',css,learn,LIB+'''
const top_=axis(1199000);let tm;
const draw=y=>{const a=fv(2000,y*12,8),b=fv(4000,(y-10)*12,8);$('yo').textContent='Year '+y;
 $('pl').innerHTML=plant(330,a/top_*H,'',lk(a))+plant(690,b/top_*H,'',b?lk(b):'Not yet');
 $('say').textContent=y==0?'Both start with nothing.':y<10?`Arnav has ${lk(a)}. Farida hasn’t started.`:y==10?`Farida starts now. Arnav already has ${lk(a)}.`:y<20?`Farida is growing too, but Arnav is still ahead.`:'After 20 years, Arnav has ₹4.5 lakh more.'};
$('yr').oninput=e=>{clearInterval(tm);draw(+e.target.value)};
$('go').onclick=()=>{clearInterval(tm);if(matchMedia('(prefers-reduced-motion:reduce)').matches){$('yr').value=20;return draw(20)}let y=0;$('yr').value=0;draw(0);tm=setInterval(()=>{y++;$('yr').value=y;draw(y);if(y>=20)clearInterval(tm)},260)};
draw(0);''')
# ---- PRACTISE
LAMP=lambda on:diya(on)
prac=head(1,'Practise with <em>no pressure</em>',off)+f'''<main><section class="sec"><div class="w"><div class="lp" id="lp" role="img" aria-label="Lamps show your progress"></div><div class="q">{fig(meera,0,M)}<div id="qa"></div></div></div></section></main>{curve(N)}{FOOT("Practice never lowers your score.")}<template id="l1">{LAMP(1)}</template><template id="l0">{LAMP(0)}</template>'''
page(B_,'Practise',css,prac,'''const $=i=>document.getElementById(i);
// [question, answers, index of right answer, why, hint]
const Q=[['Two people save the same total, at the same assumed return. What decides who ends up with more?',['Who checks their account more often','How long the money stays in','Who is older'],1,'Money that stays in longer has more time to grow.','Think about Arnav and Farida. What was different?'],
['Arnav stops saving for two years, then starts again. What’s likely?',['He ends up with less than if he had kept going','Nothing changes','He loses everything'],0,'The missed months can’t grow. What he already saved still can.','Which months are missing?'],
['Meera saves ₹1,500 a month for 20 years. Farida saves ₹3,000 a month for the last 10 of those years. Who is likely to have more?',['They have the same amount','Farida','Meera'],2,'Both put in ₹3,60,000. Meera’s money had longer to grow. “The same” is tempting because the totals match.','Work out how long each person’s first deposit stays in.'],
['You can’t save much this year. What helps most?',['Wait until you can save a big amount','Start with a small amount you can keep up','Borrow money so you can save more'],1,'Small and steady gives your money time. You can raise the amount later.','What gives your money the most time?']];
const S=[['Starting early',1,''],['Taking money out often',0,'Money you take out stops growing.'],['Leaving the growth in',1,'Growth can then earn growth.'],['Skipping months',0,'Missed months have nothing to grow.'],['High fees',0,'Fees leave less money to grow.']];
let n=0,ok=0;
const lamps=()=>$('lp').innerHTML=Array.from({length:5},(_,i)=>$(i<n?'l1':'l0').innerHTML).join('');
const show=()=>{lamps();
 if(n<4){const q=Q[n];$('qa').innerHTML=`<p style="font-weight:600;color:var(--soft)">Question ${n+1} of 5</p><h2 id="h" tabindex="-1">${q[0]}</h2><div style="margin-top:22px">${q[1].map((t,i)=>`<button class="op" data-i="${i}">${t}</button>`).join('')}</div><div id="fb" aria-live="polite"><button class="lk" id="hint">Give me a hint</button></div>`;
  $('hint').onclick=()=>$('fb').innerHTML=`<div class="fb"><b>Hint</b><p>${q[4]}</p></div>`;
  $('qa').querySelectorAll('.op').forEach(b=>b.onclick=()=>{const i=+b.dataset.i,r=i==q[2];ok+=r;$('qa').querySelectorAll('.op').forEach((x,j)=>{x.disabled=true;if(j==q[2]){x.classList.add('y');x.append(' ✓')}else if(j==i)x.classList.add('n')});
   $('fb').innerHTML=`<div class="fb ${r?'':'n'}"><b>${r?'Yes, that’s right.':'Not quite.'}</b><p>${q[3]}</p></div><div class="cta"><button class="btn" id="nx">Next</button></div>`;$('nx').onclick=()=>{n++;show();$('h').focus()}})
 }else if(n==4){$('qa').innerHTML=`<p style="font-weight:600;color:var(--soft)">Question 5 of 5</p><h2 id="h" tabindex="-1">Does it help your money grow, or hurt it?</h2><ul class="srt" style="margin-top:18px">${S.map((s,i)=>`<li><span>${s[0]}<small></small></span><button data-r="${i}" data-v="1" aria-pressed="false">Helps</button><button data-r="${i}" data-v="0" aria-pressed="false">Hurts</button></li>`).join('')}</ul><div id="fb" aria-live="polite"></div><div class="cta"><button class="btn" id="ck">Check</button></div>`;
  const a={};$('qa').querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{a[b.dataset.r]=+b.dataset.v;b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x==b))});
  $('ck').onclick=()=>{if(Object.keys(a).length<5)return $('fb').innerHTML='<div class="fb n"><b>Choose one for each line first.</b></div>';
   let c=0;$('qa').querySelectorAll('.srt li').forEach((l,i)=>{const r=a[i]==S[i][1];c+=r;l.classList.toggle('n',!r);l.querySelector('small').textContent=r?'✓ Right':`This one ${S[i][1]?'helps':'hurts'}. ${S[i][2]}`});
   $('fb').innerHTML=`<div class="fb ${c==5?'':'n'}"><b>${c} of 5 right</b><p>${c==5?'You’ve got this.':'Look at the notes, then carry on. Nothing is lost.'}</p></div>`;ok+=c==5;$('qa').querySelectorAll('.srt button').forEach(b=>b.disabled=true);$('ck').textContent='Finish';$('ck').onclick=()=>{n++;show();$('h').focus()}}
 }else $('qa').innerHTML=`<h2 id="h" tabindex="-1">All five lamps are lit.</h2><p class="lead">You got ${ok} of 5 first time. Now try the idea with your own numbers.</p><div class="cta"><a class="btn" href="04c-topic-simulate-v4.html">Try it yourself</a><button class="lk" id="ag">Practise again</button></div>`,$('ag').onclick=()=>{n=ok=0;show()};
};show();''')
# ---- TRY IT
def sl(i,l,mn,mx,st,v):return f'<label for="{i}"><span>{l}</span><output id="{i}o" for="{i}"></output></label><input type="range" id="{i}" min="{mn}" max="{mx}" step="{st}" value="{v}">'
tr=head(2,'Try it with <em>your own numbers</em>',off)+f'''<main><section class="sec"><div class="w ty"><div><fieldset><legend>{face_(aarav,CR)}Arnav starts now</legend>{sl("am","Saves each month",500,10000,50,2000)}</fieldset><fieldset><legend>{face_(farida,G)}Farida starts later</legend>{sl("bm","Saves each month",500,10000,50,4000)}{sl("bs","Starts after",0,20,1,10)}</fieldset><fieldset><legend>For both</legend>{sl("yr","Total years",5,30,1,20)}{sl("rt","Assumed yearly return",0,15,.5,8)}</fieldset><button class="lk" id="rs">Reset the numbers</button></div><div><p class="big" id="say" aria-live="polite" style="margin-top:0;min-height:2.4em"></p>{PLOT}<p class="nt" id="pi"></p><p class="nt">Practice numbers only. Real returns go up and down and are not guaranteed. Nothing is saved or shared.</p></div></div></section>
{curve(CR)}<section class="cr"><div class="w ch">{fig(farida)}<div><h2>Can Farida catch up?</h2><p class="lead">She starts 10 years late. How much must she save each month to match Arnav’s ₹2,000? Move her slider, then check.</p><div class="cta"><button class="btn" id="ck">Check my answer</button><a href="{Q_}">Go to the quiz</a></div><div id="fb" aria-live="polite"></div></div></div></section></main><div style="background:{CR}">{curve(N)}</div>{FOOT("Characters and figures are examples.")}'''
page(C,'Try it',css,tr,LIB+'''
const I={am:2000,bm:4000,bs:10,yr:20,rt:8},g=i=>+$(i).value;let a,b;
const draw=()=>{const y=g('yr'),r=g('rt');a=fv(g('am'),y*12,r);b=fv(g('bm'),(y-g('bs'))*12,r);
 $('amo').textContent=inr(g('am'));$('bmo').textContent=inr(g('bm'));$('bso').textContent=g('bs')+(g('bs')==1?' year':' years');$('yro').textContent=y+' years';$('rto').textContent=r+'%';
 const t=axis(Math.max(a,b,1e4));$('pl').innerHTML=plant(330,a/t*H,'',lk(a))+plant(690,b/t*H,'',b?lk(b):'Not yet');
 const d=a-b;$('say').textContent=Math.abs(d)<500?`After ${y} years, they are almost equal.`:`After ${y} years, ${d>0?'Arnav':'Farida'} is ahead by ${inr(Math.abs(d))}.`;
 $('pi').textContent=`Arnav put in ${inr(g('am')*y*12)}. Farida put in ${inr(g('bm')*Math.max(0,y-g('bs'))*12)}.`};
Object.keys(I).forEach(k=>$(k).oninput=()=>{draw();$('fb').innerHTML=''});
$('rs').onclick=()=>{for(const k in I)$(k).value=I[k];draw();$('fb').innerHTML=''};
$('ck').onclick=()=>{const same=['am','bs','yr','rt'].every(k=>g(k)==I[k]),need=fv(2000,240,8)/fv(1,120,8),m=g('bm');let h,p,c='n';
 if(!same){h='Set the other numbers back first.';p='The challenge uses ₹2,000 for Arnav, a 10-year wait, 20 years and 8%.'}
 else if(m<need){h='Not yet.';p=`At ${inr(m)} a month, Farida is still ${inr(a-b)} behind. Try a bigger amount.`}
 else if(m>need+100){h='She passes him, with room to spare.';p='Can you find the smallest amount that still catches up?'}
 else{h='Yes! About '+inr(m)+' a month.';p='That’s more than three times Arnav’s ₹2,000. This is the cost of starting ten years later.';c=''}
 $('fb').innerHTML=`<div class="fb ${c}" style="background:#fff"><b>${h}</b><p>${p}</p></div>`};
draw();''')
# ---- QUIZ
qz=head(3,'Show what <em>you know</em>',off)+f'''<main><section class="sec"><div class="w"><div class="q">{fig(thomas,0,"#BFEEDD")}<div id="qa"></div></div><ul class="rv" id="rv"></ul></div></section></main>{curve(N)}{FOOT("Your quiz answers are not saved in this design.")}'''
page(Q_,'Quiz',css,qz,'''const $=i=>document.getElementById(i);
// right answer is listed first; order is rotated when shown
const Q=[['What does compounding mean?',['Growth that earns more growth','The bank doubling your money','Saving the same amount each month']],
['Arnav saves ₹2,000 a month for 20 years. How much does he put in?',['₹4,80,000','₹40,000','₹2,40,000']],
['Farida saves ₹4,000 a month for 10 years. How much does she put in?',['₹4,80,000','₹4,00,000','₹9,60,000']],
['Two people put in the same total at the same assumed return. Who is likely to have more?',['The one who started earlier','The one with bigger monthly amounts','They will have the same']],
['What is an “assumed return”?',['A guess used for learning','A promise from the bank','What you earned last year']],
['You take some money out every year. What happens to the growth?',['It slows down','It speeds up','It stays the same']],
['You can save ₹1,000 a month now, or wait five years and save ₹2,000 a month. What do you compare first?',['The total put in, and for how long','Only the monthly amounts','Which one has a guaranteed return']],
['You earn less than you’d like. What’s a sensible way to start?',['With a small amount you can keep up','With nothing until you earn more','With borrowed money']],
['Someone promises 8% every month, guaranteed. What do you do?',['Treat it as a warning sign','Start early to earn more','Try it with a small amount']],
['You’re starting ten years late. What’s true?',['Starting now can still help','There’s no point any more','You must take big risks to catch up']]];
let n=0,a=[];
const ord=i=>[0,1,2].map(k=>(k+i*2+1)%3);
const show=()=>{$('rv').innerHTML='';
 if(n<10){const q=Q[n];$('qa').innerHTML=`<p style="font-weight:600;color:var(--soft)">Question ${n+1} of 10</p><div class="bar" style="margin:10px 0 24px"><u style="width:${n*10}%"></u></div><h2 id="h" tabindex="-1">${q[0]}</h2><div style="margin-top:20px">${ord(n).map(k=>`<button class="op" data-k="${k}" aria-pressed="${a[n]===k}">${q[1][k]}</button>`).join('')}</div><div class="cta"><button class="btn" id="nx">${n==9?'See my result':'Next'}</button>${n?'<button class="lk" id="bk">Go back</button>':'<span style="font-weight:500;color:var(--soft)">No time limit. Try as often as you like.</span>'}</div><p id="er" role="alert" style="font-weight:700;margin-top:12px"></p>`;
  $('qa').querySelectorAll('.op').forEach(b=>b.onclick=()=>{a[n]=+b.dataset.k;$('qa').querySelectorAll('.op').forEach(x=>x.setAttribute('aria-pressed',x==b));$('er').textContent=''});
  $('nx').onclick=()=>{if(a[n]==null)return $('er').textContent='Choose an answer first.';n++;show();$('h').focus()};
  if(n)$('bk').onclick=()=>{n--;show();$('h').focus()};
 }else{const s=a.filter(x=>x===0).length,p=s*10,w=Q.map((q,i)=>[q,a[i]]).filter(x=>x[1]!==0);
  const [h,t]=p>=85?['Strong mastery!','You really know this one.']:p>=70?['You passed.','Reach 90% for strong mastery whenever you like.']:p>=50?['You’re getting there.','70% is a pass. Look at the notes below and try again.']:['Not yet, and that’s fine.','Go back to the lesson, then try again.'];
  $('qa').innerHTML=`<p style="font-weight:800;font-size:clamp(60px,8vw,104px);letter-spacing:-.05em;line-height:1;color:var(--tdk)">${p}%</p><h2 id="h" tabindex="-1" style="margin-top:8px">${h}</h2><p class="lead">${s} of 10 right. ${t}</p><div class="cta">${p>=70?'<a class="btn" href="01-dashboard-v4.html">Back to my road</a>':'<a class="btn" href="04a-topic-learn-v4.html">See the lesson again</a>'}<button class="lk" id="ag">Take the quiz again</button></div>`;
  $('ag').onclick=()=>{n=0;a=[];show();$('h').focus()};
  $('rv').innerHTML=w.length?'<li><h3>Worth another look</h3></li>'+w.map(([q,x])=>`<li><b>${q[0]}</b>You chose: ${q[1][x]}<br><strong>Right answer: ${q[1][0]}</strong></li>`).join(''):'';
 }};show();'''.replace("Reach 90% for","Get 9 of 10 for"))
