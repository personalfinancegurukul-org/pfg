from last import *
S7,P8='07-sign-up.html','08-my-progress.html'
PET=lambda bg:f'<path d="M0 -350C-80 -290 -120 -210 -120 -130C-120 -50 -70 6 0 6C70 6 120 -50 120 -130C120 -210 80 -290 0 -350z" fill="{bg}"/>'
# ---- SIGN UP
su_css=C2+'''
body{background:var(--navy)}.su{display:grid;grid-template-columns:1fr minmax(0,500px);gap:clamp(30px,6vw,100px);align-items:center;padding-block:clamp(14px,3vw,44px) 60px}
.su .who{display:grid;grid-template-columns:230px 1fr;gap:30px;align-items:center}.su .who svg{width:100%;height:auto}.su .who h1{font-size:clamp(34px,3.6vw,52px)}
.su dl{margin:20px 0 0}.su dt{color:#c3d2de;font-size:16px}.su dd{margin:0;font-weight:700;color:#fff;font-size:20px;letter-spacing:-.02em;line-height:1.3}
.cd{background:#fff;border-radius:28px;padding:clamp(24px,3.4vw,42px);color:var(--ink)}.cd h2{color:var(--navy);font-size:clamp(27px,2.7vw,36px);outline:0}.cd .btn{width:100%;margin-top:22px}.cd .btn:hover{background:var(--navy);color:#fff}
.cd :focus-visible{outline-color:var(--navy)}
.fl{display:block;margin-top:18px;font-weight:700;color:var(--navy);font-size:17px}.fl input{display:block;width:100%;margin-top:7px;font:600 18px Manrope,sans-serif;border:2px solid #8fa3b3;border-radius:16px;padding:14px 18px;color:var(--navy);background:#fff}.fl input[aria-invalid=true]{border-color:#A33A22}
.er{color:#A33A22;font-weight:600;font-size:16px;min-height:0}.age{display:flex;gap:13px;align-items:center;margin-top:20px;font-weight:600;color:var(--navy);min-height:44px;cursor:pointer}.age input{width:26px;height:26px;accent-color:var(--tdk);flex:none}
.cd .lk{font-size:17px}.dn{border-top:1px solid var(--line);margin-top:22px;padding-top:14px;font-size:15px;color:var(--soft)}
#code{letter-spacing:.35em;font-variant-numeric:tabular-nums;font-size:24px}
@media(max-width:960px){.su{grid-template-columns:minmax(0,1fr)}.su .who{grid-template-columns:120px 1fr;gap:18px}}
'''
su=f'''<header class="nv"><div class="w"><nav aria-label="Main"><a class="logo" href="{F1}" aria-label="Personal Finance Gurukul home">{REV}{WM}</a></nav></div></header>
<main class="nv"><div class="w su"><div class="who"><div id="pic"></div><div><h1 id="wh"></h1><p class="lead" id="wp"></p><dl id="wd" hidden><dt>Your first lesson</dt><dd id="wl"></dd></dl></div></div><div class="cd" id="cd"></div></div></main>
{FOOT("Free to join.")}<div hidden id="tp">{"".join("<div>"+svg("-120 -350 240 358",PET(s[4])+at(0,-6,.86,s[3]()))+"</div>" for s in STY)}</div>'''
page(S7,'Save your place',su_css,su,'''
const $=i=>document.getElementById(i),q=new URLSearchParams(location.search),N_=['Free Spirit','Steady Keeper','Bold Builder','Long Planner'],L=['Where does your salary go?','Understand the value of money','Understand debt and borrowing','Understand the investment landscape','Protect against fraud and financial scams'];
let login=q.has('login'),mail='',name='';const s=/^[0-3]$/.test(q.get('s'))?+q.get('s'):-1,l=/^[0-4]$/.test(q.get('l'))?+q.get('l'):-1;
const side=()=>{$('pic').innerHTML=$('tp').children[s<0?0:s].innerHTML;$('wh').textContent=login?'Welcome back.':s<0?'Save your place on the road.':`You’re a ${N_[s]}.`;$('wp').textContent=login?'Your road is just as you left it.':'Keep your result and carry on from any phone or computer.';$('wd').hidden=login||l<0;if(l>=0)$('wl').textContent=L[l]};
const note='<p class="dn">This is a design preview. Nothing you type is sent or saved.</p>';
const bad=(i,m)=>{$(i).setAttribute('aria-invalid',!!m);$(i+'e').textContent=m;return !m};
const start=f=>{side();$('cd').innerHTML=`<h2 id="t" tabindex="-1">${login?'Log in':'Create your free account'}</h2><form novalidate id="fm">${login?'':'<label class="fl">What should we call you?<input id="nm" autocomplete="given-name" aria-describedby="nme"></label><p class="er" id="nme"></p>'}<label class="fl">Email<input id="em" type="email" autocomplete="email" inputmode="email" aria-describedby="eme"></label><p class="er" id="eme"></p>${login?'':'<label class="age"><input type="checkbox" id="ag" aria-describedby="age"><span>I’m 18 or older</span></label><p class="er" id="age"></p>'}<button class="btn">Email me a code</button></form><p style="margin-top:14px">No password to remember. No bank details.</p><button class="lk" id="sw">${login?'New here? Create a free account':'Already have an account? Log in'}</button>${note}`;
 $('sw').onclick=()=>{login=!login;start(1)};
 $('fm').onsubmit=e=>{e.preventDefault();const r=[];if(!login)r.push(['nm',bad('nm',$('nm').value.trim()?'':'Add a name, or a nickname.')]);r.push(['em',bad('em',/^\\S+@\\S+\\.\\S+$/.test($('em').value.trim())?'':'Check your email. It should look like name@example.com.')]);if(!login)r.push(['ag',bad('ag',$('ag').checked?'':'You need to be 18 or older to join.')]);const x=r.find(v=>!v[1]);if(x)return $(x[0]).focus();mail=$('em').value.trim();name=login?'':$('nm').value.trim();code()};
 if(f)$('t').focus()};
const code=()=>{$('cd').innerHTML=`<h2 id="t" tabindex="-1">Check your email</h2><p style="margin-top:8px">Type the 6-digit code we sent to <b id="ml" style="overflow-wrap:anywhere"></b>.</p><form novalidate id="fm"><label class="fl">Code<input id="code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" aria-describedby="codee"></label><p class="er" id="codee"></p><button class="btn">${login?'Log in':'Save my place'}</button></form><button class="lk" id="bk" style="margin-top:10px">Use a different email</button>${note.replace('</p>',' Type any 6 numbers to continue.</p>')}`;$('ml').textContent=mail;$('bk').onclick=()=>start(1);
 $('fm').onsubmit=e=>{e.preventDefault();if(bad('code',/^\\d{6}$/.test($('code').value.trim())?'':'The code has 6 numbers.'))done();else $('code').focus()};$('t').focus()};
const H=()=>'#'+new URLSearchParams({n:name,s:Math.max(s,0),l:Math.max(l,0)});
const done=()=>{$('cd').innerHTML=`<h2 id="t" tabindex="-1"></h2><p style="margin-top:10px">${login?'Ready to carry on?':'Your place on the road is saved. Let’s start with one short lesson.'}</p><a class="btn" href="${login?'01-dashboard.html':'10-first-lesson.html'+H()}">${login?'Go to my road':'Start my first lesson'}</a>${login?'':'<p style="margin-top:16px;text-align:center"><a href="09-first-day.html${H()}">See my road first</a></p>'}${note}`;$('t').textContent=login?'You’re in.':`Welcome, ${name}!`;$('t').focus()};
start();''')
# ---- MY PROGRESS
psc=scene(at(800,4,.62,home())+at(1130,4,.95,hill())+at(1090,16,.88,aarav()),'Arnav on the road, with home behind and the hilltop ahead')
WK=[41,46,52,55,61,66,70,74];DT=['4 Nov','11 Nov','18 Nov','25 Nov','2 Dec','9 Dec','16 Dec','23 Dec']
X=lambda i:90+i*128;Yy=lambda v:470-v*3.6
pt=[(X(i),Yy(v)) for i,v in enumerate(WK)]
line='L'.join(f'{a} {b:.1f}' for a,b in pt)
ch=''.join(ln(f'M70 {Yy(v)}H1080','#0B1B32',1.5,'opacity=".14"')+f'<text x="56" y="{Yy(v)+6:.0f}" text-anchor="end" font-size="18" font-weight="600" fill="#4d6176">{v}</text>' for v in(0,25,50,75,100))
ch+=p(f'M{line}L{X(7)} 470L{X(0)} 470z',M)+ln('M'+line,N,5)
ch+=''.join(ci(a,f'{b:.1f}',7,P,f'stroke="{N}" stroke-width="4"') for a,b in pt[:-1])+ci(X(7),f'{pt[7][1]:.1f}',11,G,f'stroke="{N}" stroke-width="4"')
ch+=f'<text x="{X(0)+2}" y="{pt[0][1]-20:.0f}" text-anchor="middle" font-size="28" font-weight="800" fill="{N}">41</text><text x="{X(7)+24}" y="{pt[7][1]+10:.0f}" font-size="34" font-weight="800" fill="{N}">74</text>'
ch+=at(X(7)-64,f'{Yy(72):.0f}',.42,aarav())
ch+=''.join(f'<text x="{X(i)}" y="502" text-anchor="middle" font-size="18" font-weight="600" fill="#4d6176">{d}</text>' for i,d in enumerate(DT) if i%2 or 1)
hillc=svg('0 70 1130 445',ch,'plot','Overall score each week, from 41 on 4 November to 74 on 23 December. '+', '.join(f'{d} {v}' for d,v in zip(DT,WK)))
D3=[('Knowing','You understand the ideas',81),('Using','You can work with numbers',76),('Deciding','You choose well in real life',65)]
g4=svg('0 -320 620 322',''.join(at(110+i*200,-12,1,pot(0,v*2))+f'<text x="{110+i*200}" y="{-88-v*2}" text-anchor="middle" font-size="28" font-weight="800" fill="{N}">{v}</text>' for i,(a,b,v) in enumerate(D3))+re(10,-12,600,12,K,6),'','Knowing 81, using 76, deciding 65, out of 100')
def tests(k):
    o=''
    for n,s in M8[k]:
        m=R.search(r'assessment (\d+)%',s)
        if m:v=int(m[1]);o+=f'<li><a href="{R6}"><b>{n.strip()}</b><span class="{"sg" if v>=85 else ""}">{v}% {"Strong" if v>=85 else "Passed"}</span></a></li>'
    return o
assert tests(0).count('<li>')==8 and tests(1).count('<li>')==2
def medal(ic,on=1):
    return svg('0 0 150 180',p('M48 104l-14 70 30 -14 11 14V104z',K if on else '#DCE5EB')+p('M102 104l14 70 -30 -14 -11 14V104z',T if on else '#C9D7E0')+ci(75,68,62,G if on else '#DCE5EB')+(p('M75 6a62 62 0 010 124z',F,'opacity=".6"') if on else '')+ci(75,68,48,CR if on else P)+f'<g{"" if on else " opacity=.45"}>'+at(43,36,1,I2(ic))+'</g>')
BD=[('Problem Solver','Solved a real-life case','scale',1),('Improver','Raised a test score by 20 points','seeds',1),('Home complete','Finished all 8 modules','house',1),('Next: Research skills','Check a money claim yourself','sign',0)]
bd=''.join(f'<li>{medal(ic,on)}<b>{t}</b><span>{d}</span></li>' for t,d,ic,on in BD)
pr_css=C2+'''
.st3{display:flex;flex-wrap:wrap;gap:8px clamp(18px,2.4vw,34px);margin-top:22px;color:#dbe6ee;line-height:1.25}.st3 b{display:block;color:#fff;font-size:34px;font-weight:800;letter-spacing:-.04em}
.lh .lead{font-size:clamp(18px,1.5vw,21px)}.hs{overflow-x:auto;margin-top:16px}.hs svg{min-width:760px}
.ts{display:grid;grid-template-columns:1fr 1fr;gap:0 60px;margin-top:14px}.ts a{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:16px;align-items:center;padding:13px 0;border-bottom:1.5px solid var(--line);text-decoration:none;line-height:1.3}.ts b{color:var(--navy);font-weight:700}.ts a:hover b{text-decoration:underline}.ts span{white-space:nowrap;font-weight:700;color:var(--soft)}.ts .sg{color:var(--tdk)}
.pl2{display:flex;align-items:center;gap:20px;margin-top:40px}.pl2 svg{width:110px;height:82px;flex:none}
.bg{display:grid;grid-template-columns:repeat(4,1fr);gap:24px;margin-top:40px;text-align:center}.bg svg{width:130px;height:156px}.bg b{display:block;font-weight:800;font-size:21px;color:var(--navy);letter-spacing:-.03em;margin-top:10px}.bg span{display:block;line-height:1.35;color:var(--soft);font-size:17px}
.lm{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0 12px;max-width:340px}.lm svg{width:48px;height:48px}
@media(max-width:960px){.ts{grid-template-columns:minmax(0,1fr)}.bg{grid-template-columns:1fr 1fr}}
@media(max-width:640px){.bg svg{width:104px;height:125px}}
'''
prog=hero('My Progress','','','Look how far <em>you’ve come</em>','Your road from Home to the Market, all in one place.',psc,'<div class="st3"><span><b>66</b>topics done</span><span><b>10</b>modules passed</span><span><b>12</b>days in a row</span></div>')+f'''<main>
<section class="sec" style="padding-top:20px"><div class="w c"><h2>You climbed from 41 to 74</h2><p class="lead">That’s your overall score out of 100, week by week. It’s about what you know, never how much money you have.</p><div class="hs" tabindex="0" role="group" aria-label="Weekly score chart">{hillc}</div></div></section>
{curve(CR)}<section class="cr"><div class="w half"><div><h2>Three ways you’re growing</h2><p class="lead">Your ideas are strong. Real-life choices are the next thing to grow.</p><div class="cta"><a class="btn" href="{B_}">Practise some choices</a></div></div><div>{g4}<ul style="display:grid;grid-template-columns:repeat(3,1fr);text-align:center;line-height:1.3;margin-top:12px;font-size:16px">{"".join(f"<li><b style='display:block;color:{N};font-size:19px'>{a}</b>{b}</li>" for a,b,v in D3)}</ul></div></div></section>
<div style="background:{CR};padding-top:40px">{curve('#fff')}</div>
<section class="sec" style="padding-top:16px"><div class="w"><h2>Your tests</h2><p class="lead">70% is a pass. 85% is strong. You can take any of them again.</p>
<div class="pl2">{svg("0 -312 420 316",home())}<div><h3>Home</h3>All 8 passed</div></div><ul class="ts">{tests(0)}</ul>
<div class="pl2">{svg("0 -312 420 316",market())}<div><h3>Market</h3>2 of 8 passed</div></div><ul class="ts">{tests(1)}</ul></div></section>
{curve(W)}<section class="ws"><div class="w c"><h2>Your badges</h2><p class="lead">For learning, never for money earned.</p><ul class="bg">{bd}</ul></div></section>
<div style="background:{W};padding-top:40px">{curve('#fff')}</div>
<section class="sec" style="padding-top:16px"><div class="w half"><div class="say" style="grid-template-columns:190px 1fr;margin:0;gap:26px">{fig(aarav,0,CR)}<div><h3>Your money style</h3><p style="font-weight:800;font-size:30px;letter-spacing:-.04em;color:var(--navy);line-height:1.15;margin-top:6px">The Free Spirit</p><p style="margin-top:8px">Has it changed since you started?</p><p style="margin-top:12px"><a href="{F1}#check" style="font-weight:700">Take the Money Style Quiz again</a></p></div></div><div><h3>12 lamps, 12 days</h3><div class="lm" role="img" aria-label="12 days of learning in a row">{"".join(diya(1) for _ in range(12))}</div><p>You also have 1,620 practice points. They’re for effort, so they never change your test scores.</p><p style="margin-top:14px"><a href="11-challenges.html#group" style="font-weight:700">Learn with a small group, if you like</a></p></div></div></section></main>{curve(N)}{FOOT("Arnav and these scores are sample data.")}'''
# a new learner's own page, swapped in by the script: m lessons done, won when the first module is passed
bare3=lambda h:svg('0 -210 620 212',''.join(at(110+i*200,-12,1,pot(0,h)) for i in range(3))+re(10,-12,600,12,K,6),'','Three pots'+(' with a first leaf in each' if h else ', ready to grow'))
BN=[('Problem Solver','Solve a real-life case','scale'),('Improver','Raise a test score by 20 points','seeds'),('Home complete','Finish all 8 modules at Home','house'),('Research skills','Check a money claim yourself','sign')]
newp=f'''<template id="nb">
<section class="sec" style="padding-top:20px"><div class="w c"><h2 id="q1"></h2><p class="lead" id="q2"></p><div class="lm" id="q3" role="img" style="max-width:none;justify-content:center"></div><p id="q4" style="font-weight:700"></p><div class="cta" style="justify-content:center"><a class="btn" id="q5"></a></div></div></section>
{curve(CR)}<section class="cr"><div class="w half"><div><h2>Three ways you’ll grow</h2><p class="lead" id="q6">Each test checks all three. Your pots start growing with the first one.</p></div><div><div class="q7">{bare3(0)}</div><div class="q7">{bare3(30)}</div><ul style="display:grid;grid-template-columns:repeat(3,1fr);text-align:center;line-height:1.3;margin-top:12px;font-size:16px">{"".join(f"<li><b style='display:block;color:{N};font-size:19px'>{a}</b>{b}</li>" for a,b,v in D3)}</ul></div></div></section>
<div style="background:{CR};padding-top:40px">{curve('#fff')}</div>
<section class="sec" style="padding-top:16px"><div class="w"><h2>Your tests</h2><p class="lead">70% is a pass. 85% is strong. You can take any of them again.</p>
<div class="pl2">{svg("0 -312 420 316",home())}<div><h3>Home</h3><span id="q8"></span></div></div><ul class="ts"><li><a id="q9"><b>Where does your salary go?</b><span></span></a></li></ul></div></section>
{curve(W)}<section class="ws"><div class="w c"><h2>Badges you can earn</h2><p class="lead">For learning, never for money earned.</p><ul class="bg">{"".join(f"<li>{medal(ic,0)}<b>{t}</b><span>{d}</span></li>" for t,d,ic in BN)}</ul></div></section>
<div style="background:{W};padding-top:40px">{curve('#fff')}</div>
<section class="sec" style="padding-top:16px"><div class="w half"><div>{"".join(f'''<div class="say sty" style="grid-template-columns:190px 1fr;margin:0;gap:26px">{fig(s[3],0,s[4])}<div><h3>Your money style</h3><p style="font-weight:800;font-size:30px;letter-spacing:-.04em;color:var(--navy);line-height:1.15;margin-top:6px">{s[0]}</p><p style="margin-top:12px"><a href="{F1}#check" style="font-weight:700">Take the Money Style Quiz again</a></p></div></div>''' for s in STY)}</div><div><h3 id="qa"></h3><div class="lm" id="qb" role="img" style="max-width:none"></div><p>Learn a little on any day to light that day’s lamp.</p><p style="margin-top:14px"><a href="11-challenges.html" style="font-weight:700">Learn with a small group, if you like</a></p></div></div></section><i>{diya(1)}{diya(0)}</i></template>'''
prog=prog.replace('<main>',newp+'<main>',1)
page(P8,'My progress',pr_css,prog,"""const E=document.documentElement.dataset,$=i=>document.getElementById(i);
if('m' in E){const m=+E.m,won=E.won,r=+E.r,c=$('nb').content,D=c.querySelector('i'),lamps=(e,n,of,t)=>{e.replaceChildren(...Array.from({length:of},(_,i)=>D.children[i<n?0:1].cloneNode(true)));e.setAttribute('aria-label',t)};
D.remove();document.querySelector('main').replaceChildren(...c.children);
const s=+new URLSearchParams(location.hash.slice(1)).get('s');document.querySelectorAll('.sty').forEach((e,i,a)=>{if(i!=(a[s]?s:0))e.remove()});document.querySelectorAll('.q7')[won?0:1].remove();
document.querySelector('.lh h1').innerHTML=m?'You’re <em>on your way</em>':'Your road <em>starts here</em>';document.querySelector('.lh .lead').textContent=m?'Everything you finish shows up here.':'Finish your first lesson and this page starts to fill up.';
[m,won?1:0,m?1:0].forEach((v,i)=>{const b=document.querySelectorAll('.st3 b')[i];b.textContent=v;if(v==1)b.nextSibling.textContent=['topic done','module passed','day in a row'][i]});
const left=6-m;$('q1').textContent=won?r?`You scored ${r}% on your first test`:'You passed your first test':left?`${left==1?'One short lesson':['','','Two','Three','Four','Five','Six'][left]+' short lessons'} to your first test`:'You’re ready for your first test';
$('q2').textContent=won?'You know where a salary goes, and you’ve built a budget.':'Your first score shows here after the test. It’s about what you know, never how much money you have.';
lamps($('q3'),m,6,m+' of 6 lessons done');$('q4').textContent=`“Where does your salary go?”: ${m} of 6 lessons done`;
$('q5').textContent=won?'See what’s next':left?m?'Continue':'Start lesson 1':'Take the test';$('q5').href=won?'02-learning-path.html':left?m?'12-module-salary.html':'10-first-lesson.html':'14-module-test.html';
if(won)$('q6').textContent='You’ve started all three. They grow with every test.';
$('q8').textContent=(won?1:0)+' of 8 passed';$('q9').href=left?'12-module-salary.html':'14-module-test.html';const g=$('q9').querySelector('span');g.textContent=won?(r?r+'% ':'')+(r>=85?'Strong':'Passed'):left?'After 6 lessons':'Ready to take';if(r>=85)g.className='sg';
$('qa').textContent=m?'1 lamp, 1 day':'Light your first lamp';lamps($('qb'),m?1:0,7,(m?1:0)+' of 7 days lit');
document.querySelector('footer p').lastChild.textContent='For learning only. Not investment advice. For adults aged 18 and over. In this preview, progress isn’t saved.'}
else{const h=document.querySelector('.hs');h.scrollLeft=h.scrollWidth}""")
