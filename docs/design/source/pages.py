import re as R,sys,json,os,base64
os.chdir(os.path.dirname(os.path.abspath(__file__)))
from art import *
from gurpreet import gurpreet
from house import *
OUT='../v9/'  # the current version folder
g=open('logo.html').read();sv=R.findall(r'<svg.*?</svg>',g,R.S)
REV=next(x for x in sv if 'mark, reversed"' in x)
WM='<span class="wm"><span style="color:#75DDB8">Personal</span><span style="color:#D7A94B">Finance</span><span style="color:#0B9B91">Gurukul</span></span>'
WT=f'<span>{WM}<span class="lgt" aria-hidden="true">Learn <b>•</b> Experiment <b>•</b> Grow</span></span>' # the name with its tagline
HC='19-health-check.html'
PC='20-finance-check-play.html' # My Finance Check as scenes; the landing page opens this one
F1,F2,F3='00-landing-home-v4.html','01-dashboard-v4.html','02-learning-path-v4.html'
def svg(vb,body,cls='',label='',x=''):
    return f'<svg class="{cls}" viewBox="{vb}" {x} '+(f'role="img" aria-label="{label}"' if label else 'aria-hidden="true"')+f'>{body}</svg>'
def curve(c,cls=''):return f'<svg class="cv {cls}" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 70C240 0 460 0 720 48S1220 108 1440 24V101H0z" fill="{c}"/></svg>'
CK='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>'
CSS='''
:root{color-scheme:light;--navy:#0B1B32;--deep:#122945;--teal:#0B9B91;--tdk:#087F78;--mint:#75DDB8;--gold:#D7A94B;--paper:#F5F8FA;--wash:#E7FAF1;--ink:#15263A;--soft:#4d6176;--line:#DCE5EB;--cream:#FFF3D6}
*{box-sizing:border-box;min-width:0}html{scroll-behavior:smooth}
body{margin:0;background:#fff;color:var(--ink);font:400 18px/1.55 Manrope,system-ui,-apple-system,"Segoe UI",sans-serif;overflow-x:clip}
h1,h2,h3,p,ul,ol,figure{margin:0;padding:0}ul,ol{list-style:none}
h1,h2,h3{color:var(--navy);text-wrap:balance}
h1{font-weight:800;font-size:clamp(42px,5.4vw,78px);line-height:1.03;letter-spacing:-.05em}
h2{font-weight:800;font-size:clamp(34px,4.2vw,60px);line-height:1.07;letter-spacing:-.045em}
h3{font-weight:800;font-size:clamp(23px,2vw,28px);line-height:1.18;letter-spacing:-.035em}
.w{max-width:1280px;margin:auto;padding-inline:max(4vw,20px);position:relative}
.lead{font-size:clamp(18px,1.5vw,21px);color:var(--soft);margin-top:16px;max-width:44ch;text-wrap:pretty}
button{font:inherit;cursor:pointer}a{color:var(--tdk)}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:58px;padding:0 30px;border:0;border-radius:99px;background:var(--tdk);color:#fff;font-weight:700;font-size:18px;text-decoration:none;white-space:nowrap;transition:background .2s,color .2s}
.btn:hover{background:var(--navy)}.btn.s{min-height:46px;padding:0 22px;font-size:16px}.nv .btn:hover{background:#fff;color:var(--navy)}
:focus-visible{outline:3px solid var(--navy);outline-offset:3px;border-radius:6px}.nv :focus-visible{outline-color:var(--mint)}
.wm{font-weight:800;letter-spacing:-.045em;white-space:nowrap}
/* the tagline under the name, as in the brand guidelines */
.lgt{display:block;font-size:max(11px,.56em);font-weight:500;letter-spacing:.07em;line-height:1.3;color:#dbe6ee;white-space:nowrap}.lgt b{font-weight:800;color:var(--gold)}.logo>span>.wm{display:block;line-height:1.2}
.logo{display:flex;align-items:center;gap:10px;text-decoration:none;font-size:22px;margin-right:auto}.logo svg{width:46px;height:46px;flex:none}
nav{display:flex;align-items:center;gap:6px 26px;padding:16px 0}
nav a.o{font-weight:600;font-size:16px;color:#fff;text-decoration:none;padding:11px 0;white-space:nowrap;border-bottom:3px solid transparent}nav a.o:hover{color:var(--mint)}nav a.o[aria-current]{border-color:var(--gold)}
.nv{background:var(--navy);color:#dbe6ee;position:relative}.nv h1,.nv h2,.nv h3{color:#fff}.nv .lead{color:#dbe6ee}.nv em{font-style:normal;color:var(--mint)}
.cv{display:block;width:100%;height:clamp(44px,7vw,100px);margin-bottom:-1px;position:relative}.hero .cv,.top .cv{margin-bottom:-2px}.hero,.top{overflow:hidden}
.cta{display:flex;flex-wrap:wrap;gap:12px 20px;align-items:center;margin-top:30px;font-size:16px;font-weight:600}
.bar{height:12px;border-radius:9px;background:var(--line);overflow:hidden}.bar u{display:block;height:100%;background:var(--teal);border-radius:9px}
footer{padding:0 0 44px;font-size:15px}footer .w{display:flex;flex-wrap:wrap;gap:14px 30px;align-items:center;padding-top:30px}footer a:not(.logo){color:var(--mint);font-weight:600}footer p{flex-basis:100%;color:#c3d2de}
@media(max-width:1080px){nav a.x{display:none}}
@media(max-width:640px){.logo{font-size:18px;gap:7px}.logo svg{width:38px;height:38px}}
@media(prefers-reduced-motion:reduce){*,*::before{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
'''
def page(fn,title,css,body,js=''):
    m=R.search(r'<!--sd-->(.*?)<!--/sd-->',body,R.S)
    if m:
        # the panel takes PW px, so desktop breakpoints move up by that much
        css=R.sub(r'(@media\((?:max|min)-width:)(\d+)px',lambda x:f'{x[1]}{int(x[2])+(PW if int(x[2])>851 else 0)}px',css)+SD_CSS
        body=m[1]+f'<script>{{{SD_JS}}}</script>'+body.replace(m[0],'')
    h=f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>PFG | {title}</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap">
<style>{CSS}{css}</style>
</head>
<body>
{body}
{"<script>{"+js+"}</script>" if js else ""}
</body>
</html>
'''
    h=h.replace('-v4.html','.html');open(OUT+fn.replace('-v4',''),'w').write(h)
FOOT=lambda t:f'<footer class="nv"><div class="w"><a class="logo" href="{F1}" aria-label="Personal Finance Gurukul home">{REV}{WT}</a><p>For learning only. Not investment advice. For adults aged 18 and over. {t}</p></div></footer>'
# side panel for every page behind the log-in: who you are and language, the menu, then the account menu.
# page() moves it to the top of <body>. Below 1100px it is a popover opened from the top bar.
PW=248
MW=76 # width when collapsed
NI={'Home':re(13,30,38,28,P)+re(32,30,19,28,L)+p('M5 32L32 8L59 32z',G)+p('M32 8L59 32H32z',F)+re(26,42,12,16,K,2),
'Learn':p('M32 16C24 8 12 8 5 11V50C12 47 24 47 32 54z',M)+p('M32 16C40 8 52 8 59 11V50C52 47 40 47 32 54z',T),
'Practise':re(5,6,54,52,F,5)+re(11,12,42,40,CR,2)+''.join(ln(f'M11 {y}H53',N,2) for y in(20,32,44))+''.join(ci(x,y,5,c) for x,y,c in((18,20,T),(29,20,T),(18,32,G),(46,32,G),(35,44,M),(46,44,K))),
'Challenges':re(12,5,6,54,F,3)+p('M18 9C30 2 38 16 56 9V37C38 44 30 30 18 37z',M)+p('M37 11C43 13 49 12 56 9V37C49 40 43 40 37 38z',T),
'My Progress':re(6,36,14,22,M,3)+re(25,24,14,34,T,3)+re(44,8,14,50,G,3)+p('M51 8h4a3 3 0 013 3v44a3 3 0 01-3 3h-4z',F)}
BELL=p('M32 6c-13 0-20 9-20 21v12l-6 9h52l-6-9V27C52 15 45 6 32 6z',M)+p('M32 6c13 0 20 9 20 21v12l6 9H32z',T)+p('M24 52a8 8 0 0016 0z',CR)
# sample notifications, all about things already on Arnav's pages
NT=[(NI['Learn'],'Your next lesson is ready','Start small now, or big later? 15 minutes','04a-topic-learn.html','Start lesson','#BFEEDD'),(NI['Challenges'],'Note today’s spends','2 days done. Today is next.','11-challenges.html','Note spends',CR),(NI['My Progress'],'You passed “Understand interest”','80%. See what to grow next.','06-assessment-results.html','See result','#E3EBF2')]
PFG='<span class="wm pf" aria-hidden="true"><span style="color:#75DDB8">P</span><span style="color:#D7A94B">F</span><span style="color:#0B9B91">G</span></span>'
GLOBE=ci(32,32,27,M)+p('M32 5a27 27 0 010 54z',T)+f'<g fill="none" stroke="{N}" stroke-width="3.500"><path d="M5 32H59M32 5V59"/><ellipse cx="32" cy="32" rx="13" ry="27"/></g>'
def appnav(cur):
    it=[('Home',F2),('Learn',F3),('My Progress','08-my-progress.html'),('Practise','05a-simulator-library.html'),('Challenges','11-challenges.html')]
    logo=f'<a class="logo" href="{F1}" aria-label="Personal Finance Gurukul home">{REV}{WM}</a>'
    me='<span class="me" aria-hidden="true">'+svg('-68 -338 136 136',re(-68,-338,136,136,CR)+aarav())+'</span>'
    links=''.join(f'<a class="o" href="{h}"{" data-me" if n=="Challenges" else ""}{" aria-current=page" if n==cur else ""}>{svg("0 0 64 64",NI[n],"","")}<span>{n}</span></a>' for n,h in it)
    acc=''.join(f'<li><a href="{h}" data-me{" aria-current=page" if n==cur else ""}>{n}</a></li>' for n,h in(('View profile','17-profile.html'),('Change password','18-change-password.html')))
    nt=''.join(f'<li><a href="{h}"><i style="background:{c}">{svg("0 0 64 64",ic,"","")}</i><span><b>{a}</b><small>{b}</small><em>{go}</em></span></a></li>' for ic,a,b,h,go,c in NT)
    return f"""<!--sd--><div class="sdb"><button id="mn" aria-controls="sd" aria-label="Open menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g class="i1"><path d="M4 7h16M4 12h16M4 17h16"/></g><g class="i2"><rect x="3" y="4.500" width="18" height="15" rx="3.500"/><path d="M9 4.500v15"/><path class="ar" d="M16.500 9.500L14 12l2.500 2.500"/></g></svg></button>{logo.replace("</a>",PFG+"</a>")}
<label class="lg">{svg("0 0 64 64",GLOBE,"","")}<select aria-label="Language"><option>English</option><option disabled>हिन्दी (coming soon)</option></select></label><button class="bl" popovertarget="nt" aria-label="Notifications, {len(NT)} new">{svg("0 0 64 64",BELL,"","")}<i id="nc" aria-hidden="true">{len(NT)}</i></button><button class="pr0" popovertarget="ac" aria-label="Your account">{me}<b class="un">Arnav</b></button></div>
<div class="dd" id="nt" popover role="region" aria-label="Notifications"><h2>Notifications <span id="nn">{len(NT)} new</span></h2><ul>{nt}</ul><p>Sample notifications.</p></div>
<div class="dd" id="ac" popover role="region" aria-label="Your account"><ul>{acc}<li><a href="{F1}">Log out</a></li></ul></div>
<aside class="sd" id="sd" popover aria-label="Menu">{logo.replace("</a>",PFG+"</a>")}
<nav aria-label="Main">{links}</nav></aside><!--/sd-->"""
ME='.me{width:46px;height:46px;border-radius:50%;overflow:hidden;flex:none;background:var(--mint)}.me svg{display:block;width:100%;height:100%}.me.in{display:grid;padding:0;place-items:center;color:var(--navy);font-weight:800;font-size:17px;letter-spacing:-.02em}'
SD_CSS=ME+f"""
.sd.sd{{position:fixed;inset:0 auto 0 0;z-index:30;width:{PW}px;height:100dvh;max-height:none;margin:0;border:0;border-right:1px solid #24405f;border-radius:0;padding:20px 14px 12px;overflow:auto;background:var(--navy);color:#c9d7e2;flex-direction:column;gap:16px;box-shadow:none}}.sd:popover-open{{display:flex}}.sd::backdrop{{background:#0b1b3299}}
.sd .logo{{padding:0 8px;gap:8px}}.sd .logo .wm{{font-size:15px}}.sd .logo svg{{width:30px;height:auto}}
.sd .un,.pr0 .un{{color:#fff;font-weight:600;font-size:15px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:140px}}
.lg{{margin-left:auto;display:flex;align-items:center;gap:6px;height:44px;padding-left:10px;border-radius:12px}}.lg:hover{{background:#15304e}}.lg svg{{width:22px;height:22px;flex:none}}.lg select{{height:44px;width:88px;padding:0 6px 0 2px;border:0;border-radius:12px;font:600 15px Manrope,sans-serif;color:#fff;background:transparent;cursor:pointer}}.lg option{{color:var(--navy);background:#fff}}
.sd nav{{display:grid;gap:2px;padding:0;align-content:start}}.sd nav a.o{{display:flex;gap:12px;align-items:center;min-height:44px;padding:0 12px;border:0;border-radius:12px;font-size:15px;font-weight:500;letter-spacing:0;color:#c9d7e2}}.sd nav svg{{width:22px;height:22px;flex:none}}.sd nav a.o:hover{{background:#15304e;color:#fff}}.sd nav a.o[aria-current]{{background:#1b3a5c;color:#fff;font-weight:700}}.sd nav a.o[aria-current]::after{{content:"";width:8px;height:8px;margin-left:auto;border-radius:50%;background:var(--gold)}}
.pf{{display:none}}
/* top bar */
.sdb{{position:fixed;inset:0 0 auto;z-index:20;height:56px;display:flex;gap:6px;align-items:center;padding:0 12px;background:var(--navy);color:#fff;border-bottom:1px solid #24405f}}.sdb button{{display:flex;align-items:center;justify-content:center;gap:9px;min-width:44px;height:44px;padding:0 8px;border:0;border-radius:12px;background:none;color:#fff;font:600 15px Manrope,sans-serif;cursor:pointer;position:relative}}.sdb button:hover{{background:#15304e}}.sdb button>svg{{width:24px;height:24px;flex:none}}.sdb .i2{{display:none}}
.sdb .logo{{font-size:clamp(13px,4vw,17px);margin:0}}.sdb .logo svg{{width:30px;height:auto}}.bl i{{position:absolute;right:4px;top:3px;min-width:18px;height:18px;padding:0 4px;border-radius:99px;background:#fff;color:var(--navy);font:800 11px/18px Manrope,sans-serif;text-align:center}}.sdb .me{{width:34px;height:34px;font-size:13px}}.pr0::after{{content:"";width:7px;height:7px;margin:0 3px 3px 0;border:solid #c9d7e2;border-width:0 2px 2px 0;transform:rotate(45deg)}}
.dd{{position:fixed;inset:62px 12px auto auto;margin:0;width:min(350px,calc(100vw - 24px));max-height:calc(100dvh - 76px);overflow:auto;border:0;border-radius:18px;padding:8px;background:#fff;color:var(--ink);box-shadow:0 10px 34px #0b1b3240}}#ac{{width:210px}}.dd h2{{font-size:18px;letter-spacing:-.02em;padding:8px 10px 6px}}.dd>p{{font-size:13px;color:var(--soft);padding:8px 10px 4px}}
.dd a{{display:block;border-radius:12px;padding:11px 12px;font-size:15px;font-weight:600;color:var(--navy);text-decoration:none}}.dd a:hover{{background:var(--wash)}}.dd [aria-current]{{background:var(--wash)}}#ac li:last-child{{border-top:1px solid var(--line);margin-top:4px;padding-top:4px}}
#nt{{width:min(390px,calc(100vw - 24px));padding:10px}}#nt h2{{display:flex;align-items:center;justify-content:space-between;font-size:20px;color:var(--navy);padding:8px 10px 12px}}#nn{{font-size:13px;font-weight:700;letter-spacing:0;color:#fff;background:var(--tdk);border-radius:99px;padding:3px 11px}}#nt li+li{{border-top:1px solid var(--line)}}
#nt a{{display:grid;grid-template-columns:48px minmax(0,1fr);gap:14px;align-items:start;line-height:1.35;padding:14px 26px 14px 10px;position:relative}}#nt a>i{{display:grid;place-items:center;width:48px;height:48px;border-radius:50%}}#nt i svg{{width:27px;height:27px}}#nt b{{display:block;font-size:16px;font-weight:700;letter-spacing:-.01em;color:var(--navy)}}#nt small{{display:block;font-size:14px;font-weight:500;color:var(--soft);margin-top:2px}}#nt em{{display:block;font-style:normal;font-size:14px;font-weight:700;color:var(--tdk);margin-top:6px}}#nt a:hover em{{text-decoration:underline;text-underline-offset:3px}}
#nt li a::after{{content:"";position:absolute;right:8px;top:21px;width:9px;height:9px;border-radius:50%;background:var(--teal)}}#nt.old li a::after,.old #nn{{display:none}}#nt>p{{border-top:1px solid var(--line);margin-top:4px;padding-top:10px}}.dd :focus-visible{{outline-color:var(--navy)}}
html{{scroll-padding-top:56px}}body{{padding-top:56px}}.rn{{top:56px}}
@media(max-width:600px){{.lg{{position:relative;width:44px;padding:0;justify-content:center}}.sdb .wm:not(.pf){{display:none}}.sdb .pf{{display:block;font-size:20px;letter-spacing:0}}.lg select{{position:absolute;inset:0;width:100%;opacity:0}}.lg:focus-within{{outline:3px solid var(--gold)}}.pr0 .un,.pr0::after{{display:none}}.sdb{{gap:2px;padding:0 8px}}}}
.sd :focus-visible,.sdb :focus-visible{{outline-color:var(--gold)}}header.nv.top{{padding-top:clamp(14px,2.4vw,34px)}}
@media(min-width:1100px){{body{{padding-left:{PW}px}}.sd.sd{{display:flex}}.mv body{{transition:padding .2s}}.mv .sd.sd{{transition:width .2s}}.mv .sdb{{transition:left .2s}}
.sdb{{left:{PW}px;padding:0 16px 0 10px}}.sdb .logo,.sdb .i1{{display:none}}.sdb .i2{{display:block}}.sd nav span{{white-space:nowrap}}.menu{{top:70px;max-height:calc(100vh - 84px)}}
/* collapsed: icons only, with PFG under the lotus */
.mini body{{padding-left:{MW}px}}.mini .sdb{{left:{MW}px}}.mini .ar{{transform:translateX(30.500px) scaleX(-1)}}.mini .sd.sd{{width:{MW}px;padding-inline:12px;overflow-x:hidden}}.mini .sd .logo{{align-self:center;margin:0;flex-direction:column;gap:3px;padding:0}}.mini .sd .wm:not(.pf){{display:none}}.mini .sd .logo .pf{{display:block;font-size:17px;letter-spacing:0;line-height:1.1}}
.mini .sd nav a.o{{justify-content:center;padding:0;position:relative}}.mini .sd nav a.o span{{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}}.mini .sd nav a.o[aria-current]::after{{position:absolute;right:4px;top:4px;margin:0}}}}
/* desktop headers: room to breathe, while the page's first content still shows without scrolling */
@media(min-width:1100px){{header.nv.top{{padding-top:32px}}h1,.lh h1,.dh h1,.hg h1,.hd h1,.mh h1{{font-size:clamp(32px,2.9vw,46px);line-height:1.12;letter-spacing:-.04em;margin-top:8px}}h2{{font-size:clamp(26px,2.3vw,36px)}}.sec{{padding-block:28px 40px}}
.cv{{height:56px;margin-bottom:-2px}}.top .cv:not(.gc,.gd){{height:52px;margin-top:0}}.lh .hg0{{font-size:64px;line-height:1;margin-top:8px!important}}.top>.dsc{{position:absolute;left:auto;right:0;width:auto;height:330px;aspect-ratio:1440/450;overflow:visible}}.top:has(.dh)>.dsc{{height:430px;aspect-ratio:1440/600}}
.lh,.dh>div{{padding:0 0 48px;max-width:min(600px,56%);min-height:244px}}.dh{{display:block;padding:0}}.lh .lead,.dh .lead,.mh .lead{{font-size:18px;margin-top:12px;max-width:46ch}}.lh .cta,.dh .cta,.mh .cta{{margin-top:22px}}.lh .btn,.dh .btn,.mh .btn{{min-height:52px;padding:0 28px;font-size:17px}}.lh .bar,.dh .bar{{margin-top:14px;height:8px}}.dh small{{font-size:14px;margin-top:6px}}.bk{{font-size:14px;padding:2px 0}}.st3{{margin-top:20px;font-size:16px}}.st3 b{{font-size:32px}}
.hg{{grid-template-columns:minmax(0,1fr) 330px}}.hg .tx1,.hg .tx{{padding:0 0 60px}}.hg .tx1{{display:flex;flex-wrap:wrap;align-items:center;gap:0 28px}}.tx1>p,.tx1>h1{{flex:0 0 100%}}.hg .kick{{font-size:15px}}.hg .ab,.about{{font-size:16px;margin-top:10px;max-width:none}}.hg .ac{{order:1;margin-top:20px;font-size:16px}}.hg .lps{{order:2;margin-top:20px}}.hg .lps svg{{width:28px;height:28px}}
.rn .w{{padding-block:12px 10px;gap:24px}}.rn .pct{{font-size:13px}}.rn .pct b{{font-size:28px}}.rn .seg :is(.s0,.s1) path{{stroke-width:24px}}.rn .pin{{margin-top:-18px;width:36px;height:36px;border-width:4px;font-size:15px}}.rn .pin svg{{width:17px;height:17px}}.rn a{{font-size:14px}}.rn a>b{{display:inline-block;margin:9px 6px 0 0}}.rn .now1 a>b{{padding:0 9px;margin-left:-4px}}.rn small{{font-size:13px}}
.gd .pr{{padding-block:2px 0}}.gd .cv{{margin-top:0}}.mh{{grid-template-columns:minmax(0,1fr) 380px}}.mh .tx{{padding:0 0 56px}}.mh h1{{margin-top:10px}}.fx{{margin-top:18px;gap:6px 22px}}.fx li{{font-size:15px}}.pb dl{{padding-block:6px 4px}}.pb dt{{font-size:14px}}.pb dd{{font-size:24px}}
.stp i{{width:60px;height:60px;border-width:4px}}.stp i svg{{width:30px;height:30px}}.stp>svg{{top:2px}}.stp b{{font-size:16px}}}}
@media(min-width:1100px) and (max-width:1440px){{.rn small{{display:block}}}}
@media(min-width:1100px) and (max-width:1300px){{.top>.dsc{{height:260px}}.top:has(.dh)>.dsc{{height:330px}}.lh,.dh>div{{max-width:52%}}}}
div:has(>.cv){{display:flow-root}}
@media(min-width:801px) and (max-width:1099px){{.hg .ac{{max-width:400px}}.menu{{top:72px;max-height:calc(100vh - 84px)}}}}
"""
# a new learner has no picture, so show their initials; name comes from the URL hash
SD_JS="""const H=document.documentElement,$=i=>document.getElementById(i),mb=$('mn'),a=$('sd'),mq=matchMedia('(min-width:1100px)'),keep=(k,v)=>{try{if(v)localStorage.setItem(k,v);return localStorage.getItem(k)}catch{}};
// one button: collapses the panel on desktop, opens it on smaller screens
const lab=()=>{const on=H.classList.contains('mini'),t=mq.matches?on?'Expand menu':'Collapse menu':'Open menu';mb.setAttribute('aria-label',t);mb.title=t;if(mq.matches)mb.setAttribute('aria-expanded',!on);else mb.removeAttribute('aria-expanded');
a.querySelectorAll('nav a').forEach(e=>on&&mq.matches?e.title=e.textContent.trim():e.removeAttribute('title'))};
if(keep('pfg-menu')=='mini')H.classList.add('mini');lab();mq.onchange=lab;
mb.onclick=()=>{if(!mq.matches)return a.showPopover();H.classList.add('mv');keep('pfg-menu',H.classList.toggle('mini')?'mini':'full');lab()};
const P=new URLSearchParams(location.hash.slice(1)),nu=a.dataset.new||P.has('s')||P.has('m');
if(nu){const n=(P.get('n')||'').trim().slice(0,24),w=n.split(/\\s+/),c=x=>[...x][0].toUpperCase(),t=n?c(w[0])+(w[1]?c(w.at(-1)):''):'You';
document.querySelectorAll('.sdb .me').forEach(m=>{m.textContent=t;m.classList.add('in')});document.querySelectorAll('.un').forEach(u=>u.textContent=n||'You');document.querySelectorAll('[data-me]').forEach(x=>x.href+=location.hash);
const st=new URLSearchParams({s:0});for(const k of ['n','s','l','d','w'])if(P.has(k))st.set(k,P.get(k));
// w: welcome watched; m: lessons done in the first module; d=2: module passed; r: the test score, once passed
const won=P.get('d')=='2',m=won?6:Math.min(6,Math.max(P.get('d')=='1'?1:0,parseInt(P.get('m'))||0)),r=+P.get('r');if(m){st.set('m',m);st.set('d',won?2:1)}if(won&&r>=70&&r<=100)st.set('r',H.dataset.r=r);H.dataset.m=m;if(won)H.dataset.won=1;
// a new learner has one notification, and takes their own progress along to Learn
const go=m,li=$('nt').querySelectorAll('li');li[1].remove();li[2].remove();li[0].querySelector('b').textContent=go?'Your next step is ready':n?`Welcome, ${n}`:'Welcome';li[0].querySelector('small').textContent=go?'Carry on from where you stopped.':'Your first lesson is ready. About 5 minutes.';li[0].querySelector('a').href=go?'02-learning-path.html':'10-first-lesson.html#'+st;li[0].querySelector('em').textContent=go?'Continue':'Start lesson';$('nn').textContent='1 new';$('nc').textContent=1;$('nc').parentNode.setAttribute('aria-label','Notifications, 1 new');
document.addEventListener('click',e=>{if(H.dataset.w)st.set('w',1);const x=e.target.closest('a[href]'),f=x?x.getAttribute('href'):'',menu=x&&x.closest('.sd nav');if(menu&&/^0[19]-/.test(f))x.href='09-first-day.html#'+st;else if(menu||/^(0[2589]|1[0-4])/.test(f)&&!x.hash.includes('s=')){const q=new URLSearchParams(st);if(f[1]=='2'&&/^#l\\d$/.test(x.hash))q.set('go',x.hash.slice(1));if(f.startsWith('13'))q.set('t',1);x.hash=q}},true)}
const sk='pfg-seen'+(nu?'-new':''),seen=()=>{$('nc').hidden=true;$('nc').parentNode.setAttribute('aria-label','Notifications')};if(keep(sk)){seen();$('nt').classList.add('old')}$('nt').addEventListener('beforetoggle',e=>{if(e.newState=='open'){seen();keep(sk,'1')}})"""
# scenery
def city(w=1440,seed=3):
    o='';x=0;i=seed
    while x<w:
        bw=62+(i*37)%58;h=70+(i*53)%120
        o+=re(x,-h,bw,h,D)+(re(x+bw*.3,-h-16,22,16,D,3) if i%3==0 else '')
        o+=''.join(re(x+12+c*22,-h+16+r*28,10,13,G if (i+r*2+c)%5==0 else '#1d3a5e',2) for r in range(int(h//28)-1) for c in range(int((bw-16)//22)))
        x+=bw+4+(i*11)%20;i+=1
    return o
STAR=''.join(ci((i*197)%1440,20+(i*61)%130,1.6+(i%3)*.5,P,'opacity=".7"') for i in range(26))
def rick(x):return at(x,0,1,p('M0 -22C0 -80 16 -112 44 -116H124C142 -112 150 -84 152 -22z',K)+p('M10 -70C14 -92 22 -104 44 -106H84V-66H10z',CR)+p('M94 -106h30c10 4 14 20 16 40H94z',CR)+p('M-4 -40H156V-20H-4z',G)+p('M76 -40H156V-20H76z',F)+ci(24,-12,14,N)+ci(24,-12,5,L)+ci(124,-12,14,N)+ci(124,-12,5,L))
# ---------- LANDING ----------
STY=[('The Free Spirit','You enjoy today. Money comes, money goes.','Arnav, first job in Delhi',aarav,CR,N,'My salary is gone before the month ends.'),
('The Steady Keeper','You plan, save and keep things safe.','Meera, runs a home in Tamil Nadu',meera,M,N,'We save, but prices keep going up.'),
('The Bold Builder','You try things and take chances.','Farida, owns a shop in Hyderabad',farida,G,N,'Is this loan a good idea for my shop?'),
('The Long Planner','You think years ahead.','Thomas, retiring soon in Mumbai',thomas,W,N,'Will my savings last?')]
hero=svg('0 -250 1440 380',city()+p('M0 -40C300 -90 560 -20 800 -40S1240 -90 1440 -50V140H0z',K)+tree(60,150)+tree(1384,170)+rick(170)+
 at(1010,14,.62,market())+at(432,40,.72,aarav())+at(572,46,.7,meera())+at(706,42,.72,farida())+at(848,46,.72,gurpreet())+at(985,50,.72,thomas()),'scene','Arnav, Meera, Farida, Gurpreet and Thomas together on an evening street',"preserveAspectRatio='xMidYMax slice'")
def style_card(s,i):
    n,d,who,fn,bg,tx,q=s
    return f'<li class="st st{i}" style="--b:{bg};--t:{tx}"><q>{q}</q>'+svg('-120 -350 240 358','<path d="M0 -350C-80 -290 -120 -210 -120 -130C-120 -50 -70 6 0 6C70 6 120 -50 120 -130C120 -210 80 -290 0 -350z" fill="var(--b)"/>'+at(0,-6,.86,fn()))+f'<h3>{n}</h3><p>{d}</p><small>{who}</small></li>'
LV=[('Home','Money Foundations','Control your money'),('Market','Understanding Money','Understand your money'),('Bank Street','Investment Fundamentals','Grow your money'),('The Shelter','Financial Protection','Protect your money'),('Family House','Financial Planning','Plan your future'),('The Hilltop','Financial Decision Making','Make informed decisions')]
def road6(here=None):
    xs=[130,366,602,838,1074,1300];ys=[250,300,250,300,250,300]
    d=f'M-20 {ys[0]+30}'
    px,py=-20,ys[0]+30
    for x,y in list(zip(xs,ys))+[(1460,250)]:
        d+=f' C{(px+x)/2} {py} {(px+x)/2} {y+30} {x} {y+30}';px,py=x,y+30
    o=ln(d,N,40)+ln(d,G,3,'stroke-dasharray="14 16"')
    for i,(x,y) in enumerate(zip(xs,ys)):
        o+=at(x-105,y+8,.5,PL[i]())
    return o,xs,ys
r6,xs,ys=road6()
lab=''.join(f'<li><b>{i+1}. {a}</b><span>{c}</span></li>' for i,(a,b,c) in enumerate(LV))
def frame(body,bg):return svg('0 0 480 400',f'<path d="M240 6C380 6 474 96 470 206C466 324 360 396 240 396S14 324 10 206C6 96 100 6 240 6z" fill="{bg}"/>'+body,'fr')
phone=re(150,60,180,300,N,26)+re(160,72,160,276,P,16)+re(160,72,160,130,M,16)+at(240,214,.42,meera())+re(160,202,160,20,P)+ci(240,140,24,P)+p('M233 127l20 13 -20 13z',K)+re(178,226,124,12,N,5)+re(178,248,90,10,L,5)+re(178,282,124,10,L,5)+re(178,282,78,10,T,5)+re(178,308,124,26,K,13)
choice=at(130,380,.86,farida())+re(222,90,206,76,P,18)+p('M240 160l-22 24 44 -18z',P)+f'<text x="325" y="122" text-anchor="middle" font-size="20" font-weight="800" fill="{N}">₹5,000 left.</text><text x="325" y="148" text-anchor="middle" font-size="18" font-weight="600" fill="{N}">What first?</text>'+re(240,206,180,50,P,25)+f'<text x="330" y="238" text-anchor="middle" font-size="18" font-weight="700" fill="{N}">New headphones</text>'+re(240,270,180,50,K,25)+f'<text x="330" y="302" text-anchor="middle" font-size="18" font-weight="700" fill="#fff">Safety savings</text>'
def pot(x,h,s=1,c=G):
    y=-62-h
    return at(x,0,s,(ln(f'M0 -60V{y+30}',K,7)+''.join(at(0,-62-k,1,p('M0 0C-34 0 -44 -22 -44 -34C-20 -36 -4 -20 0 0z',M)+p('M0 0C34 0 44 -22 44 -34C20 -36 4 -20 0 0z',T)) for k in range(14,max(15,int(h)-30),34))+p(f'M0 {y+46}C-20 {y+34} -20 {y+14} 0 {y}C20 {y+14} 20 {y+34} 0 {y+46}z',c) if h>0 else ln('M0 -60q0 -12 8 -16',T,5))+p('M-34 -56h68l-9 56h-50z',F)+re(-40,-66,80,16,G,4))
grow=re(60,356,360,8,K,4)+at(128,356,.95,pot(0,60))+at(240,356,.95,pot(0,130))+at(352,356,.95,pot(0,220))
MV=[('Learn one idea','Watch a short video with an everyday example. Five to fifteen minutes.',phone,M),('Experiment safely','Make choices with pretend money and see what happens.',choice,CR),('Grow step by step','See what you know now, and what to try next.',grow,W)]
moves=''.join(f'<li>{frame(b,bg)}<div><h3>{t}</h3><p class="lead">{d}</p></div></li>' for t,d,b,bg in MV)
teach=svg('0 -330 620 345',ln('M0 0H620',K,6)+tree(60,230)+tree(570,190)+re(150,-96,330,16,F,6)+re(150,-160,330,14,G,6)+re(150,-134,330,14,G,6)+re(170,-96,14,96,N,4)+re(446,-96,14,96,N,4)+at(236,0,.94,thomas())+at(400,0,.94,aarav()),'','Thomas and Arnav talking by a park bench')
end=svg('0 -300 1440 330',p('M0 -40C300 -110 560 -10 800 -40S1240 -110 1440 -60V40H0z',K)+at(180,6,.8,home())+at(880,6,.86,hill())+at(640,16,.74,aarav())+at(790,16,.74,thomas()),'scene','',"preserveAspectRatio='xMidYMax slice'")
b3=open('landing_v3.py').read()
demo_css=R.search(r'(\.demo\{.*?)/\* worries \*/',b3,R.S)[1]
demo_css='\n'.join(l for l in demo_css.split('\n') if not l.startswith(('.hero','.hero>')))
demo_js=R.search(r"(const \$=i=>.*?draw\(\);)\n// topic",b3,R.S)[1]
faq=R.search(r'(<details open>.*?</details>)</div></div></section>',b3,R.S)[1]
faq=faq.replace('You see what you’re good at and which lesson to start with.','You see your money style today and which lesson to start with. Styles are habits, so they can change.')
faq=faq.replace('<details><summary>Do I need','<details><summary>Is it really free?</summary><p>Yes. Every lesson, practice tool and quiz is free. We don’t ask for card details.</p></details>\n<details><summary>Do I need',1)
# months as people say them
LAST='''const lasts=m=>{const d=Math.floor(m*30);if(d<1)return 'less than a day';if(d<45)return `about ${d}\\u00a0day${d==1?'':'s'}`;const h=Math.round(m*2)/2;return h>=24?'more than 2 years':`about ${h%1?Math.floor(h)+'½':h} months`};
'''
land_css=demo_css+'''
.hg{display:grid;grid-template-columns:1fr 1.02fr;gap:clamp(30px,4vw,68px);align-items:center;padding-top:clamp(20px,3vw,44px)}
.scene{display:block;width:100%;height:clamp(280px,27vw,460px);margin-top:26px}
.hero .cv{margin-top:calc(-1*clamp(44px,7vw,100px))}
.pad{padding-block:clamp(50px,6vw,90px)}
.sts{display:grid;grid-template-columns:repeat(4,1fr);gap:26px;margin-top:44px}
.st{text-align:center;display:flex;flex-direction:column;align-items:center}
.st:nth-child(even){margin-top:46px}
.st q{quotes:none;position:relative;background:#fff;border:2px solid var(--navy);border-radius:20px;padding:13px 16px;font-weight:700;font-size:16.500px;line-height:1.35;color:var(--navy);min-height:76px;display:flex;align-items:center;margin-bottom:24px;text-wrap:balance}
.st q::after{content:"";position:absolute;left:50%;bottom:-10px;width:16px;height:16px;background:#fff;border:solid var(--navy);border-width:0 2px 2px 0;transform:translateX(-50%) rotate(45deg)}
.st svg{width:100%;max-width:270px;height:auto;transition:transform .35s}.st:hover svg{transform:translateY(-8px)}
.st h3{margin-top:20px}.st p{color:var(--soft);line-height:1.45;margin-top:5px}.st small{font-size:15px;font-weight:600;color:var(--tdk);margin-top:8px}
.jr{background:var(--cream)}.map{display:block;width:100%;height:auto;margin-top:10px}
.lab{display:grid;grid-template-columns:repeat(6,1fr);max-width:1440px;margin:auto;padding-inline:1vw;text-align:center;gap:10px}
.lab li:has(.lq){display:flex;flex-direction:column}.lq{quotes:none;margin-top:auto;background:#fff;border-radius:16px;padding:10px 12px;font-size:16px;line-height:1.35;font-weight:600;color:var(--navy)}.lab li:has(.lq) span{margin:4px 0 14px}.lq strong{color:var(--tdk)}
.lab b{display:block;font-weight:800;font-size:clamp(17px,1.5vw,22px);letter-spacing:-.03em;color:var(--navy)}.lab span{font-size:16px;color:var(--soft);line-height:1.35;display:block}
.mv li{display:grid;grid-template-columns:1fr 1fr;gap:clamp(24px,7vw,110px);align-items:center;margin-top:26px}
.mv li:nth-child(even)>svg{order:2}.mv svg{width:100%;max-width:470px;justify-self:center}.mv h3{font-size:clamp(28px,3vw,42px);letter-spacing:-.045em}
.tc{background:var(--wash)}.tg{display:grid;grid-template-columns:1fr 1.15fr;gap:clamp(24px,5vw,80px);align-items:end}
.tg ul{margin:26px 0 clamp(30px,5vw,70px)}.tg li{display:flex;gap:12px;align-items:center;font-weight:700;font-size:clamp(19px,1.6vw,23px);color:var(--navy);padding:9px 0;letter-spacing:-.02em}.tg li svg{color:var(--tdk);width:28px;height:28px;flex:none}.tg>svg{display:block;width:100%;height:auto}
.fg{display:grid;grid-template-columns:1fr 1.5fr;gap:clamp(20px,6vw,100px)}
details{border-bottom:1px solid var(--line)}summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;gap:20px;font-weight:700;font-size:21px;letter-spacing:-.02em;color:var(--navy);padding:22px 0}
summary::-webkit-details-marker{display:none}summary::after{content:"";flex:none;width:12px;height:12px;border:solid var(--tdk);border-width:0 2.5px 2.5px 0;transform:rotate(45deg);margin:6px 6px 0}details[open] summary::after{transform:rotate(225deg);margin-top:12px}details p{padding:0 50px 24px 0;color:var(--soft)}
.end{text-align:center;padding-top:20px}.end .lead{margin:16px auto 28px}
dialog{width:min(640px,calc(100vw - 28px));max-height:calc(100dvh - 24px);border:0;border-radius:28px;padding:clamp(20px,4vw,38px);color:var(--ink);box-shadow:0 30px 90px #0b1b3266}dialog::backdrop{background:#0b1b32c9}
.dt{display:flex;justify-content:space-between;align-items:center;font-weight:600;color:var(--soft);font-size:16px}.dt button{border:0;background:var(--paper);border-radius:99px;min-height:44px;padding:0 18px;font-weight:700;color:var(--navy)}
dialog .bar{margin:14px 0 22px}dialog h2{font-size:clamp(25px,3.4vw,34px);outline:0}
.op{display:block;width:100%;text-align:left;background:#fff;border:2px solid #b9cad6;border-radius:18px;padding:13px 20px;min-height:56px;margin-top:10px;font-weight:600;color:var(--navy);line-height:1.35}.op:hover{border-color:var(--tdk);background:var(--wash)}
.rs{display:grid;grid-template-columns:190px 1fr;gap:26px;align-items:center;margin-top:8px}.rs svg{width:100%;height:auto}.rs p{margin-top:8px}.rs dl{margin:14px 0 0;font-size:16.500px;line-height:1.4}.rs dt{font-weight:800;color:var(--navy)}.rs dd{margin:0 0 9px;color:var(--soft)}
#tpl{display:none}
@media(max-width:960px){.hg,.tg,.fg{grid-template-columns:minmax(0,1fr)}.sts{grid-template-columns:1fr 1fr;row-gap:40px}.mw{overflow-x:auto}.mw>div{width:1180px}}
@media(max-width:640px){.sts{gap:36px 14px}.st:nth-child(even){margin-top:30px}.st q{font-size:15px;padding:10px 11px;min-height:92px}.st h3{font-size:20px}.st p{font-size:16px}.mv li{grid-template-columns:minmax(0,1fr);gap:8px;margin-top:40px}.mv li:nth-child(even)>svg{order:0}.scene{height:225px}.rs{grid-template-columns:96px 1fr;gap:14px;align-items:start}nav .btn{display:none}}
'''
def busts():
    o=''
    for i,(fn,yy) in enumerate(((aarav,0),(meera,-10),(farida,0),(gurpreet,-12),(thomas,0))):
        x=110+i*224
        o+=f'<clipPath id="w{i}"><rect x="{x}" y="-262" width="172" height="150" rx="18"/></clipPath>'+re(x-8,-270,188,166,D,24)+re(x,-262,172,150,CR,18)+f'<g clip-path="url(#w{i})">'+p(f'M{x} -150q60 -40 172 -16v60h-172z','#BFEEDD')+at(x+86,96-yy*0,1.02,fn() if fn!=aarav else aarav(0))+'</g>'+re(x-8,-116,188,12,F,5)
    return o
TRN=svg('0 -350 1440 400',ln('M0 30H1440','#2c4562',6)+''.join(ln(f'M{x} 22v16','#2c4562',6) for x in range(10,1440,46))+
 p('M40 -290Q40 -318 70 -318H1250Q1390 -318 1420 -120V-10H40z',T)+p('M40 -98H1420V-10H40z',K)+re(40,-88,1380,14,G)+re(60,-332,1180,16,F,6)+p('M1262 -262H1300Q1352 -250 1372 -130H1262z',CR)+p('M1310 -258Q1356 -240 1372 -130H1330z','#F8E3B0')+ci(1396,-52,13,CR)+
 busts()+''.join(ci(x,6,27,D)+ci(x,6,27,'none','stroke="#4d6b85" stroke-width="6"')+ci(x,6,8,G) for x in(150,230,480,560,880,960,1210,1290)),'trn','A train. Arnav, Meera, Farida, Gurpreet and Thomas each look out of a window')
SAYS=[('Where your money comes in and goes out: budget, savings, bank, loans.', 'Arnav', 'I write down what I spend. Now my salary lasts the month.'), ('Where prices keep rising. See why, and how savings can grow.', 'Meera', 'I ask why the price went up. Then I plan for next year’s price.'), ('Where people put money to grow: shares, funds, FDs and gold.', 'Farida', 'I compare before I make a move. I ask what I could lose, too.'), ('Your cover for a bad day: insurance, and spotting scams.', 'Gurpreet', 'I get my umbrella before it rains, not after.'), ('Your big plans: a home, children, tax and retirement.', 'Thomas', 'I give every plan a price and a date.'), ('The top of the road. You see the whole picture and decide for yourself.', 'All five', 'We stop, look at everything, then decide.')]
labq=''.join(f'<li><b>{i+1}. {l[0]}</b><span>{m}</span><q class="lq"><strong>{w}</strong> {q}</q></li>' for i,(l,(m,w,q)) in enumerate(zip(LV,SAYS)))
FIVE=[('Arnav','Delhi','My salary never lasts.'),('Meera','Tamil Nadu','Prices keep rising.'),('Farida','Hyderabad','Should I take this loan?'),('Gurpreet','Punjab','My pay changes every month.'),('Thomas','Mumbai','Will my savings last?')]
train=f'''<section class="nv tr5" id="five"><div class="w"><h2>Five friends. <em>One train.</em></h2><p class="lead">They share food, stories and money worries, and help each other out. You’ll learn along with them.</p></div><div class="tw" tabindex="0" role="group" aria-label="The five friends"><div>{TRN}<ol>{"".join(f"<li><b>{a}</b><i>{b}</i><span>{c}</span></li>" for a,b,c in FIVE)}</ol></div></div></section>'''
mix=f'''<div class="mix">{svg("-80 -352 160 160",f'<circle cx="0" cy="-272" r="80" fill="#E6EDF2"/><clipPath id="mx"><circle cx="0" cy="-272" r="80"/></clipPath><g clip-path="url(#mx)">'+gurpreet()+"</g>")}<p><b>Careful one month, bold the next?</b> So is Gurpreet. Most of us are a mix.</p></div>'''
land_css+='''
.mix{display:flex;gap:20px;align-items:center;justify-content:center;margin:44px auto 0;max-width:620px}.mix svg{width:96px;flex:none}.mix p{font-size:19px;line-height:1.4}.mix b{display:block;color:var(--navy);font-weight:800;font-size:22px;letter-spacing:-.03em}
@media(max-width:640px){.hero .scene{height:200px}}
.tr5{padding:30px 0 40px}.tw{overflow-x:auto;margin-top:30px}.tw>div{min-width:900px;max-width:1500px;margin:auto}.trn{display:block;width:100%;height:auto}.tw ol{display:grid;grid-template-columns:repeat(5,1fr);margin-left:5.83%;width:77.78%;text-align:center;margin-top:16px;line-height:1.35}.tw li{padding:0 6px}.tw b{display:block;color:#fff;font-weight:800;font-size:23px;letter-spacing:-.03em}.tw i{display:block;font-style:normal;font-weight:700;color:var(--mint);font-size:16px}.tw span{font-size:16px}
'''
# the money house, held up by the five friends (v9)
five_h=svg('0 -404 1440 464',p('M0 -8C300 -34 560 6 800 -8S1240 -34 1440 -10V60H0z',K)+
 ln('M0 -150H196V-118',L,16)+ln('M0 -150H196V-118',M,7)+p('M180 -120h32v16h-32z',G)+drop(196,-84,1.3)+drop(196,-52,1)+p('M160 -34h72l-8 40h-56z',G)+p('M196 -34h36l-8 40h-28z',F)+at(98,8,.8,aarav())+
 at(388,8,.8,farida())+sack(482,8,1)+sack(562,8,1)+sack(522,-46,1)+
 brolly(746,-248,.96)+at(528,4,1,base)+at(628,16,.76,meera())+
 at(950,10,.8,gurpreet())+at(1078,2,1.12,tank(0,'',.62))+
 tree(1392,190)+ln('M1292 -330Q1330 -170 1318 -96',L,2)+kite(1290,-360,.9)+kite(1385,-300,.75,G,F)+at(1256,10,.8,thomas()),'trn','Arnav by a leaking pipe, Farida by sacks of EMIs, Meera at a house under an umbrella, Gurpreet by a water tank and Thomas with kites and a tree')
PARTS=[('The leaking pipe','Card dues you didn’t clear','Arnav, a Free Spirit, paid only the minimum. The drip never stopped.'),('The heavy sacks','Your loans and EMIs','Farida, a Bold Builder, has slow months at her shop. Her EMI doesn’t.'),('The umbrella','Health and life insurance','Meera, a Steady Keeper, had a policy. She’d never read what it covers.'),('The water tank','Money for sudden trouble','Gurpreet, a mix of styles, fills his in good months, for the slow ones.'),('The garden and kites','Investments and goals','Thomas, a Long Planner, said “one day” for years. Then he set a date.')]
concept=f'''<section class="tc" id="house" style="padding-top:20px"><div class="w"><h2>Think of your money as a house.</h2><p class="lead">You only notice a weak spot when it rains. Five friends each found theirs. The check helps you find yours.</p></div><div class="tw hz" tabindex="0" role="group" aria-label="The five parts of a money house"><div>{five_h}<ol>{"".join(f"<li><b>{a}</b><i>{b}</i><span>{c}</span></li>" for a,b,c in PARTS)}</ol></div></div><div class="w"><div class="cta" style="justify-content:center"><a class="btn" href="{PC}">Check my finances</a></div><p class="like">Which friend are you most like? <button class="lk0" data-check>Find my money style</button></p></div></section>'''
land_css+=HCSS+'''
.like{text-align:center;margin-top:14px}.lk0{border:0;background:none;padding:0;font-weight:700;color:var(--tdk);text-decoration:underline;min-height:44px}
.tc .hz ol{margin:18px 0 0;width:100%}.hz b{color:var(--navy)}.hz i{color:var(--tdk)}.hz span{color:var(--soft);display:block;margin-top:4px}.tw.hz{margin-top:14px}.hz>div{min-width:1080px}.hz li{padding:0 16px}
.hs h1{font-size:clamp(38px,4.6vw,66px)}.demo .mh{display:block;width:100%;height:auto;max-height:310px;background:var(--wash);border-radius:18px}.demo .r{min-height:1.12em}.demo label{margin-top:10px}.demo output{flex:none}.demo input{height:40px}
'''
faq=faq.replace('<details><summary>What is the Money Style Quiz?','<details><summary>What is My Finance Check?</summary><p>Seven short parts about your home and money. You see what to fix first, why it matters and which lesson helps. About 5 minutes.</p></details>\n<details><summary>Who sees my numbers?</summary><p>Only you. The sums happen in your browser. Nothing is sent to us, and your answers go when you close the page.</p></details>\n<details><summary>What is the Money Style Quiz?',1)
land=f'''<header class="nv hero" id="top"><div class="w"><nav aria-label="Main"><a class="logo" href="#top" aria-label="Personal Finance Gurukul home">{REV}{WT}</a><a class="o x" href="#house">Your money house</a><a class="o x" href="#road">What you’ll learn</a><a class="o" href="07-sign-up.html?login">Log in</a><a class="btn s" href="{PC}">Check my finances</a></nav>
<div class="hg hs"><div><h1>If your income stopped today, <em>how long would you be okay?</em></h1><p class="lead">Salary, business, rent or pension: check how ready you are, and what to fix first.</p><div class="cta"><a class="btn" href="{PC}">Check my finances</a><span>Free. 5 minutes. No sign-up. Nobody else sees your numbers.</span></div></div>
<div class="demo">{svg('0 30 640 440',mhouse(.2),'mh')}<p class="r" id="say" aria-live="polite" style="margin-top:14px"></p><label for="sv"><span>Money you could use today</span><output id="svo" for="sv"></output></label><input id="sv" type="range" min="0" max="300000" step="5000" value="40000"><label for="sp"><span>What your home needs each month</span><output id="spo" for="sp"></output></label><input id="sp" type="range" min="10000" max="100000" step="1000" value="40000"><small>The tank is full at 6 months. Example figures.</small></div></div></div>
{hero}{curve(N)}</header>
<main>
{train}
<div style="background:{N}">{curve(W)}</div>
{concept}
<div style="background:{W};padding-top:40px">{curve(CR)}</div>
<section class="jr" id="road"><div class="w"><h2>One road. Six places.</h2><p class="lead">Each place is one part of your money life. A friend shows you around.</p></div><div class="mw" tabindex="0" role="group" aria-label="The six places on the learning road"><div>{svg('0 40 1440 320',r6,'map')}<ol class="lab">{labq}</ol></div></div><div class="w"><div class="cta" style="justify-content:center"><a class="btn" href="{F3}">See the whole road</a></div></div></section>
<div style="background:{CR};padding-top:20px">{curve('#fff')}</div>
<section class="pad" id="how" style="padding-top:20px"><div class="w"><h2>Learn. Experiment. Grow.</h2><ul class="mv">{moves}</ul></div></section>
{curve(W)}
<section class="tc"><div class="w tg"><div><h2>We teach.<br>We don’t sell.</h2><ul><li>{CK}Free lessons, tools and quizzes</li><li>{CK}No bank details, ever</li><li>{CK}No tips on what to buy</li><li>{CK}Every new word explained</li></ul></div>{teach}</div></section>
<section class="pad"><div class="w fg"><h2>Good questions.</h2><div>{faq}</div></div></section>
</main>
{curve(N)}
<section class="nv end"><div class="w"><h2>Find your weak spot before the rain does.</h2><p class="lead">Seven short parts. One clear place to start.</p><a class="btn" href="{PC}">Check my finances</a></div>{end}</section>
{FOOT('Figures and characters on this page are examples.')}
<div id="tpl">{"".join('<div>'+svg('-120 -350 240 358',f'<path d="M0 -350C-80 -290 -120 -210 -120 -130C-120 -50 -70 6 0 6C70 6 120 -50 120 -130C120 -210 80 -290 0 -350z" fill="{s[4]}"/>'+at(0,-6,.86,s[3]()))+'</div>' for s in STY)}</div>
<dialog id="dlg" aria-labelledby="dq"><div class="dt"><span id="dn"></span><button id="dx">Close</button></div><div class="bar"><u id="db"></u></div><div id="dc"></div></dialog>'''
land_js=HJS+LAST+'''const $=i=>document.getElementById(i),rs=n=>'₹'+n.toLocaleString('en-IN');
function draw(){const a=+$('sv').value,m=+$('sp').value;$('svo').textContent=rs(a);$('spo').textContent=rs(m);$('say').textContent=a?`You’d be okay for ${lasts(a/m)}.`:'You’d have nothing to fall back on.';house(document.querySelector('.mh'),{tank:a/m/6,health:1,life:0,leak:0,income:0,sacks:1,garden:1,kites:1,feet:3})}
$('sv').oninput=$('sp').oninput=draw;draw();
'''+'''
// style questions: answer value = style (0 Free Spirit, 1 Steady Keeper, 2 Bold Builder, 3 Long Planner). Knowledge questions: 0 = right, 9 = needs a lesson
const Q=[['Your salary arrives. What happens first?',[['I treat myself a little',0],['I pay bills, then put some aside',1],['I put it to work on something new',2],['I check it against my yearly plan',3]]],
['A friend tells you about a “great opportunity”. You…',[['Sleep on it and check the details',3],['Get excited and want in',2],['Say no, my money is safe where it is',1],['Forget about it by evening',0]]],
['You get ₹10,000 you didn’t expect.',[['It goes into savings',1],['Dinner with friends, of course',0],['It goes towards a goal years away',3],['I try an idea I’ve been thinking about',2]]],
['Prices rise 6% a year and your savings grow 3%. What happens?',[['My savings buy more',9],['My savings buy less',0],['I’m not sure',9]]],
['Your phone breaks. A new one costs ₹20,000. You…',[['Take a loan and sort it out later',2],['Use my emergency savings',1],['Use the money I set aside for this',3],['Buy it now and hope the month works out',0]]],
['A message says you won a prize. Pay a small fee to claim it. You…',[['Call them to check',9],['Pay, it’s a small amount',9],['Ignore and report it',0]]]];
const S=[['The Free Spirit','You enjoy today and don’t let money rule your life.','You’re generous and relaxed about money.','Small daily spends can add up quietly.','Where does your salary go?'],
['The Steady Keeper','You plan, save and keep your family’s money safe.','You’re careful and consistent.','Money that sits still can lose value as prices rise.','Understand the value of money'],
['The Bold Builder','You try things, take chances and learn by doing.','You act when others only talk.','Loans and quick decisions can cost more than they seem.','Understand debt and borrowing'],
['The Long Planner','You think years ahead before you decide.','You stay calm and patient.','Waiting for the perfect plan can delay a good one.','Understand the investment landscape']];
let n,a;
const show=()=>{
 $('db').style.width=n/6*100+'%';
 if(n<6){$('dn').textContent=`Question ${n+1} of 6`;
  $('dc').innerHTML=`<h2 id="dq" tabindex="-1">${Q[n][0]}</h2><div style="margin-top:20px">`+Q[n][1].map(([t,v])=>`<button class="op" data-v="${v}">${t}</button>`).join('')+'</div>';
 }else{$('dn').textContent='Your money style today';
  const c=[0,0,0,0],h=[a[0],a[1],a[2],a[4]];h.forEach(v=>c[v]++);
  const m=Math.max(...c),k=h.find(v=>c[v]==m),s=S[k],li=a[5]?4:a[3]?1:k,l=li==4?'Protect against fraud and financial scams':S[li][4];
  $('dc').innerHTML=`<div class="rs">${$('tpl').children[k].innerHTML}<div><h2 id="dq" tabindex="-1">${s[0]}</h2><p>${s[1]}</p><dl><dt>Your strength</dt><dd>${s[2]}</dd><dt>Watch out for</dt><dd>${s[3]}</dd><dt>Start with this lesson</dt><dd>${l}</dd></dl></div></div><div class="cta" style="margin-top:14px"><a class="btn" href="10-first-lesson.html#s=${k}&l=${li}">Start this lesson</a><button class="btn s" id="cp" style="background:var(--wash);color:var(--navy)">Copy to share</button><a href="07-sign-up.html?s=${k}&l=${li}">Save my result</a></div><p style="font-size:15px;color:var(--soft);margin-top:14px">Styles are habits, not labels, and they can change. For learning only.</p>`;
  $('cp').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(`My money style is ${s[0]}. ${s[1]} What’s yours? Take the 2-minute Money Style Quiz on PersonalFinanceGurukul.`);b.textContent='Copied'}catch{b.textContent='Couldn’t copy'}};
 }$('dq').focus();$('dlg').scrollTop=0;
};
document.querySelectorAll('[data-check]').forEach(b=>b.onclick=()=>{n=0;a=[];$('dlg').showModal();show()});
$('dx').onclick=()=>$('dlg').close();
if(location.hash=='#check')document.querySelector('[data-check]').click();
$('dc').onclick=e=>{const b=e.target.closest('[data-v]');if(b){a.push(+b.dataset.v);n++;show()}};
'''
page(F1,'Make money make sense',land_css,land,land_js)
# ---------- DASHBOARD ----------
dscene=svg('0 -470 1440 600',at(690,0,1,city(760,5))+p('M-2400 0C-1500 40 -500 -20 0 10C300 40 520 -40 800 -34S1240 -70 1440 -44V140H-2400z',K)+tree(1400,190)+at(905,4,1.06,market())+at(800,14,.92,aarav())+at(1330,12,.86,farida(),1),'dsc','Arnav at the market with Farida, who owns the kirana store',"preserveAspectRatio='xMaxYMax slice'")
def mini(i):
    st='done' if i==0 else 'now' if i==1 else 'later'
    a,b,c=LV[i]
    t={'done':CK+'Done','now':'You’re here','later':f'{[0,0,81,67,70,73][i]} topics'}[st]
    return f'<li class="{st}"><a href="{F3}#l{i+1}">'+svg('0 -310 420 316',PL[i]())+f'<b>{i+1}. {a}</b><span>{t}</span></a></li>'
SK=[('Everyday money',89),('Saving for emergencies',86),('Loans and credit',76),('Money maths and rising prices',71)]
MAX=210
garden=''.join(at(110+i*170,-14,1,pot(0,v/100*MAX))+f'<text x="{110+i*170}" y="{-14-62-v/100*MAX-14:.0f}" text-anchor="middle" font-size="26" font-weight="800" fill="{N}">{v}</text>' for i,(n,v) in enumerate(SK))
garden+=at(815,-14,.9,pot(0,0))+at(905,-14,.9,pot(0,0))+at(995,-14,.9,pot(0,0))+at(1085,-14,.9,pot(0,0))+re(20,-14,1130,14,K,6)
gl=''.join(f'<li>{n}</li>' for n,v in SK)
NX=[('Compare an early and a late saver','Practice tool. It builds on today’s topic.','8 min','04c-topic-simulate-v4.html',farida,CR),('Try “Start early vs start late” again','Your last quiz was 70%. One more go could lift it.','6 min','04d-topic-assess-v4.html',thomas,W),('Yearly or monthly growth?','A quick refresh. You missed both questions.','10 min','04a-topic-learn-v4.html',meera,M)]
nx=''.join(f'<li><a href="{h}">'+svg('-70 -336 140 140',re(-70,-336,140,140,bg)+at(0,0,1,fn()))+f'<div><b>{t}</b><span>{d}</span></div><i>{m}</i></a></li>' for t,d,m,h,fn,bg in NX)
diya=lambda on:svg('0 0 60 60',(p('M30 4C40 18 40 28 30 32C20 28 20 18 30 4z',G) if on else '')+p('M4 34H56C54 50 42 56 30 56S6 50 4 34z',K if on else L)+p('M30 34H56C54 50 42 56 30 56z',N if on else '#C3D2DE','opacity=".35"'))
wk=''.join(f'<li>{diya(i<3)}<span>{d}</span></li>' for i,d in enumerate(['Mon','Tue','Wed','Thu','Fri','Sat','Sun']))
dash_css=ME+'''
.top{overflow:hidden}.top>.w{z-index:1}.dsc{position:absolute;left:0;bottom:0;width:100%;height:100%}.dh{display:grid;grid-template-columns:1fr 1.15fr;padding-top:26px}
.dh>div{padding-bottom:clamp(60px,10vw,150px)}.dh h1{font-size:clamp(40px,4.6vw,66px)}
.dh .bar{background:#2c4562;margin-top:22px;max-width:420px}.dh .bar u{background:var(--mint)}.dh small{display:block;font-size:16px;margin-top:9px}
.top .cv{margin-top:0}
.sec{padding-block:clamp(26px,4vw,56px)}
.rd{display:grid;grid-template-columns:repeat(6,1fr);gap:14px;margin-top:34px;position:relative;align-items:end}
.rd::before{content:"";position:absolute;left:0;right:0;bottom:83px;height:12px;border-radius:9px;background:linear-gradient(90deg,var(--teal) 17%,var(--line) 17%)}
.rd a{display:block;text-align:center;text-decoration:none;color:var(--soft)}.rd li>a>svg{position:relative;width:100%;height:auto;margin-bottom:20px;transition:transform .3s}.rd a:hover>svg{transform:translateY(-6px)}
.rd b{display:block;color:var(--navy);font-weight:800;letter-spacing:-.03em;font-size:19px;line-height:1.25}.rd span{display:flex;justify-content:center;align-items:center;gap:5px;font-weight:600;font-size:16px;min-height:32px}.rd span svg{width:20px;height:20px}
.rd .later>a>svg{opacity:.5}.rd .done span{color:var(--tdk)}.rd .now>a>svg{transform:scale(1.14);transform-origin:50% 100%}.rd .now span{background:var(--gold);color:var(--navy);border-radius:99px;width:max-content;margin:auto;padding:0 14px}
.gd{background:var(--cream)}.gs{overflow-x:auto}.gs>div{min-width:900px}.gs svg{display:block;width:100%;height:auto}
.gl{display:grid;grid-template-columns:repeat(4,170fr) 446fr;padding-left:2.1%;text-align:center;font-weight:700;color:var(--navy);line-height:1.3;font-size:17px;margin-top:14px}.gl li{padding:0 8px}
.two{display:grid;grid-template-columns:1.45fr 1fr;gap:clamp(30px,6vw,96px)}
.nx{margin-top:20px}.nx a{display:grid;grid-template-columns:84px 1fr auto;gap:20px;align-items:center;padding:14px 0;text-decoration:none;color:var(--soft);line-height:1.4}.nx svg{width:84px;height:84px;border-radius:50% 50% 50% 14px;transition:transform .25s}.nx a:hover svg{transform:scale(1.06)}
.nx b{display:block;color:var(--navy);font-size:21px;letter-spacing:-.03em;line-height:1.25;font-weight:800}.nx i{font-style:normal;font-weight:700;color:var(--tdk);white-space:nowrap}
.wk{display:grid;grid-template-columns:repeat(7,1fr);gap:8px;margin:26px 0 18px;text-align:center;font-weight:600;font-size:15px}.wk svg{width:100%;max-width:52px}
h2{font-size:clamp(30px,3.2vw,46px)}
@media(max-width:960px){.dh,.two{grid-template-columns:minmax(0,1fr)}.dh>div{padding-bottom:20px}.dsc{position:static;display:block;height:320px}.top .cv{margin-top:calc(-1*clamp(44px,7vw,100px))}.rw{overflow-x:auto;padding-top:20px;margin-top:-10px}.rd{width:980px}}
@media(max-width:640px){.nx a{grid-template-columns:62px 1fr;gap:14px}.nx svg{width:62px;height:62px}.nx i{grid-column:2;margin-top:-8px}nav{gap:6px 14px}}
'''
dash=f'''<header class="nv top"><div class="w">{appnav('Home')}<div class="dh"><div><h1>Hi Arnav. You’re at <em>the market.</em></h1><p class="lead">Next: small savings every month, or one big amount later?</p><div class="bar" role="img" aria-label="3 of 6 topics complete"><u style="width:50%"></u></div><small>Topic 4 of 6 in “Understand the power of compounding”</small><div class="cta"><a class="btn" href="04a-topic-learn-v4.html">Continue learning</a><span>15 minutes</span></div></div></div></div>{dscene}{curve('#fff')}</header>
<main>
<section class="sec" style="padding-top:10px"><div class="w"><h2>Your road so far</h2><p class="lead">66 of 397 topics done. Home is complete.</p><div class="rw" tabindex="0" role="group" aria-label="Your six places"><ol class="rd">{"".join(mini(i) for i in range(6))}</ol></div></div></section>
{curve(CR)}
<section class="gd"><div class="w"><h2>Your skills are growing</h2><p class="lead">You’re at 74 out of 100, up 19 points in four weeks. Taller plants mean stronger skills.</p><div class="gs" tabindex="0" role="group" aria-label="Skill scores out of 100"><div>{svg('0 -330 1170 332',garden,'','Skill scores out of 100. '+', '.join(f"{n} {v}" for n,v in SK)+'. Four more skills not started.')}<ul class="gl">{gl}<li>Four seeds for later: investing, insurance, planning and big decisions</li></ul></div></div><div class="cta"><a href="08-my-progress.html">See all my progress</a></div></div></section>
<div style="background:{CR};padding-top:14px">{curve('#fff')}</div>
<section class="sec"><div class="w two"><div><h2>Good to do next</h2><ul class="nx">{nx}</ul></div><div><h2>12 days in a row</h2><ul class="wk" aria-label="Learning days this week: Monday, Tuesday and Wednesday done">{wk}</ul><p>One lamp for each day you learn. Missing a day is fine. Just light the next one.</p></div></div></section>
</main>
{curve(N)}
{FOOT('Arnav and these scores are sample data.')}'''
page(F2,'Dashboard',dash_css,dash)
# ---------- LEARNING PATH ----------
txt=open('road.txt').read().split('\n')
MOD=[];cur=None
for i,l in enumerate(txt):
    m=R.match(r'Level (0\d): ',l)
    if m:cur=[];MOD.append(cur);continue
    if l.startswith(('You are here','Unlock Level','Tracks')) :skip=True
    if cur is not None:cur.append(l)
def parse(k,ls):
    out=[]
    for j,l in enumerate(ls):
        l=l.replace('₹1,0006 topics','₹1,000 6 topics')
        m=R.match(r'(.+?)(\d+ (?:of \d+ )?topics.*)$',l)
        if k<2:
            if m and not R.match(r'(Control|Understand) your money\.',l):out.append((m[1],m[2]))
        elif l in('Always open',) or R.match(r'^\d+ topics$',l):out.append((ls[j-1],l))
    return out[:8]
M8=[parse(i,x) for i,x in enumerate(MOD)]
assert [len(x) for x in M8]==[8]*6,[len(x) for x in M8]
BG=[W,CR,'#BFEEDD',D,'#E6EDF2',N];WHO=[(aarav,0),(meera,1),(farida,0),(lambda:gurpreet('#B9CAD6','#9FB2C0'),0),(thomas,1),(thomas,0)]
# drawings shared with the course view: a street scene and a round picture of each place
def scn(k):
    who=''.join(at(60+i*108,4,.52,f()) for i,f in enumerate(FIVE)) if k==5 else at(56,6,.86,WHO[k][0](),WHO[k][1])
    return svg('-30 -350 620 366',at(-150,0,1,city(1300,8+k))+p('M-420 80C-300 20 -120 -14 120 -12S760 -26 1500 10V200H-420z',K)+tree(560,150)+tree(-20,110)+at(120,0,1,PL[k]())+who,'','')
FIVE=(lambda:aarav(1),meera,farida,gurpreet,thomas)
THUMB=[svg('0 0 100 100',re(0,0,100,100,N)+at(x,80,z,PL[k]())+p('M0 78C30 70 70 74 100 80V100H0z',K)) for k,(x,z) in enumerate([(-1,.24),(-3,.25),(-3,.25),(1,.23),(-4,.24),(0,.22)])]
INFO=['All 8 modules passed. Tap one to see its topics.','2 of 8 modules passed. Tap one to see its topics.','8 modules. Tests open after the Market.','8 modules. Tests open after Bank Street.','8 modules. Tests open after the Shelter.','8 modules. Tests open after the Family House.']
# Arnav's sample progress: topics done and topics in each place
CNT=[(51,51),(15,55),(0,81),(0,67),(0,70),(0,73)];ST=['Finished','You’re here']+['Not started']*4
assert (sum(d for d,_ in CNT),sum(n for _,n in CNT))==(66,397)
NEXT=['Small regular contributions vs large late contributions','The effect of interruptions in investing','Compounding mistakes and unrealistic expectations'];GO='04a-topic-learn.html'
lamps=lambda d,n:f'<span class="lps" role="img" aria-label="{d} of {n} topics done">'+''.join(diya(i<d) for i in range(n))+'</span>'
SUB=['Arnav’s salary never lasts the month. Help him see where it goes and save his first ₹1,000.','Meera’s bills keep going up. Learn why, how savings grow and what risk really means.','Farida wants her money to grow. See how shares, funds and gold work before you choose any.','Gurpreet has a new baby and uneven pay. Keep one bad day from undoing years of work.','Thomas is about to retire. Get ready for a home, children, tax and life after work.','All five friends meet again. Weigh up any money choice calmly, on your own.']
# every topic, read from the roadmap: TOP[level][module] is a list of titles
MODS=R.findall(r'^Module 0(\d)\.(\d) — ([^\n]+)\n(.*?)(?=^Module 0\d\.\d —|^Level 0\d completion|\Z)',open('roadmap_text.txt').read(),R.M|R.S)
topics=lambda body:R.search(r'^Videos\n(.*?)^(?:Concepts|Playground)',body,R.M|R.S)[1].strip().split('\n')
TOP=[[topics(b) for l,_,_,b in MODS if int(l)==k+1] for k in range(6)]
assert [sum(map(len,x)) for x in TOP]==[n for _,n in CNT]
def tlist(k,i,done,now=None):
    return '<ol class="nx3">'+''.join(f'<li class="{"dn" if j<done else "on" if j==now else ""}"><b>{t}</b>{"<small>Next</small>" if j==now else ""}</li>' for j,t in enumerate(TOP[k][i]))
# one card for every module: ring, title, status line, arrow. st is ok (finished), cur (in progress) or no (not started)
def card(st,ring,p,n,status,body):
    return f'<li class="{st}"><details class="dm"{" open" if st=="cur" else ""}><summary><span class="sr" style="--p:{p}%"><b>{ring}</b></span><span><b>{n}</b><small>{status}</small></span></summary><div class="lk0">{body}</div></details></li>'
def mods(k,nw=0):
    o=''
    for i,(n,s) in enumerate(M8[k]):
        n=n.strip();T=TOP[k][i];see='12-module-salary.html' if k==0 and i==1 else '03-module-detail.html'
        if nw and k==0 and i==1:
            o+=card('cur',i+1,0,n,'You’re here, 0 of 6',f'{lamps(0,6)}<h4>6 topics, then the test</h4>{tlist(k,i,0,0)}<li><b>Take the module test</b><small>70% is a pass.</small></li></ol><p class="ga"><a class="btn s go1" href="10-first-lesson.html">Start</a><a class="om" href="{see}">Open module</a></p>')
        elif nw and k<2:
            o+=card('no',i+1,0,n,f'Not started, {len(T)} topics',f'{tlist(k,i,0)}</ol><p class="ga"><a class="btn s" href="{see}">Open module</a></p>')
        elif k==0 or(k==1 and i<2):
            sc=int(R.search(r'(\d+)%',s)[1]);hi=sc>=85
            msg='You know this well. A quick look back now and then keeps it fresh.' if hi else f'You passed. {85-sc} more point{"s" if sc<84 else ""} would make it strong.'
            o+=card('ok',sc,sc,n,f'{"Strong" if hi else "Passed"}, {sc}%',f'<div class="mk" aria-hidden="true"><u style="width:{sc}%"></u><i style="left:70%"></i><i style="left:85%"></i></div><p class="mt" aria-hidden="true"><span style="left:70%">70 pass</span><span style="left:85%">85 strong</span></p><p>{msg}</p>{tlist(k,i,len(T))}</ol><p class="ga"><a class="btn s" href="{see}">Open module</a></p>')
        elif k==1 and i==2:
            o+=card('cur',i+1,50,n,'You’re here, 3 of 6',f'{lamps(3,6)}<h4>6 topics, then the test</h4>{tlist(k,i,3,3)}<li><b>Take the module test</b><small>70% is a pass. Then module 4 is next.</small></li></ol><p class="ga"><a class="btn s" href="{GO}">Continue with topic 4</a><a href="{see}">Open module</a></p>')
        else:
            t=s.split(',')[0];free=s=='Always open';assert free or t==f'{len(T)} topics',(n,t,len(T))
            o+=card('no',i+1,0,n,f'Not started, {len(T)} topics, test always open' if free else f'{"Up next" if k==1 and i==3 else "Not started"}, {t}',f'{tlist(k,i,0)}</ol><p class="ga"><a class="btn s" href="{see}">Open module</a></p>')
    return f'<ol class="ms mc">{o}</ol>'
def band(k,nw=0):
    dk=k in(3,5);a,b,c=LV[k];fn,fl=WHO[k]
    sc=svg('0 -340 560 356',f'<ellipse cx="280" cy="2" rx="270" ry="12" fill="{N}" opacity=".14"/>'+at(110,0,1.02,PL[k]())+at(70,4,.8,fn(),fl)+(at(515,4,.8,farida(),1) if k==1 else ''),'pl')
    if k==1:sc=svg('0 -340 560 356',f'<ellipse cx="280" cy="2" rx="270" ry="12" fill="{N}" opacity=".14"/>'+at(130,0,1.02,market())+at(60,4,.82,meera())+at(500,4,.82,aarav(),1),'pl')
    if k==5:sc=svg('0 -340 560 356',at(70,0,1.02,hill())+''.join(at(60+i*108,4,.52,f()) for i,f in enumerate((lambda:aarav(1),meera,farida,lambda:gurpreet('#B9CAD6','#9FB2C0'),thomas))),'pl')
    det=mods(k,nw)
    d,n=CNT[k];btn='';here,st,info=k==1-nw,ST[k],INFO[k]
    if nw:d=0;st='You’re here' if k==0 else 'Not started';info=['Tap any module to see its topics.','8 modules. Tests open after Home.'][k]
    safe='<p class="sf">The scam test is open any time too.</p>' if k==3 else ''
    done=k==0 and not nw  # finished places stay full sections, as in v7
    # road alternates its swing
    s=1 if k%2 else -1
    A,B=50+s*21,50-s*21;path=f'M50 0V12C50 20 {A} 18 {A} 26C{A} 34 50 32 50 40V48C50 58 {B} 56 {B} 67C{B} 78 50 76 50 86V100' if k<5 else f'M50 0V10C50 17 {A} 15 {A} 23C{A} 32 50 30 50 42'
    rd=f'<svg class="road" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="{path}" class="r1"/><path d="{path}" class="r2"/></svg>'
    return f'<section class="bd {"fin0" if done else ""} {"dk" if dk else ""} {"rv" if k%2 else ""}" id="l{k+1}" style="--b:{BG[k]}">{curve(BG[k])}<div class="in">{rd}<div class="w"><div class="tx"><h2>{a}</h2><h3>Level {k+1}: {b}</h3><p class="lead">{SUB[k]}</p><div class="lp"><p><span class="tg {"fin" if done else "here" if here else ""}">{st}</span><b>{d} of {n} topics</b></p><div class="bar" aria-hidden="true"><u style="width:{d/n*100:.0f}%"></u></div></div><p class="if">{info}</p>{safe}{btn}{det}</div><span class="ms0 {"g" if here else ""}" aria-hidden="true">{CK if done else k+1}</span><div class="pc">{sc}</div></div></div></section>'
TR=['Increase your earning ability','Students aged 18 and over','Couples and families','Self-employed people','Senior citizens']
path_css=ME+'''
.top{padding-bottom:clamp(60px,9vw,130px)}.ph{display:grid;grid-template-columns:1.2fr 1fr;gap:20px 70px;align-items:end;padding-top:clamp(20px,3vw,44px)}
.ph .bar{background:#2c4562}.ph .bar u{background:var(--mint)}.ph b{color:#fff;font-size:21px;display:block;margin-bottom:10px}
.bd{position:relative;margin-top:calc(-1*clamp(44px,7vw,100px));scroll-margin-top:-60px}.in{background:var(--b);position:relative;padding:clamp(10px,2vw,30px) 0 clamp(110px,13vw,190px)}
.road{position:absolute;left:50%;top:-70px;width:200px;height:calc(100% + 70px);transform:translateX(-50%)}.road path{fill:none;vector-effect:non-scaling-stroke}.r1{stroke:var(--navy);stroke-width:46}.r2{stroke:var(--gold);stroke-width:3;stroke-dasharray:16 16}.dk .r1{stroke:#2c4562}
.bd .w{display:grid;grid-template-columns:1fr 150px 1fr;align-items:center}.bd.rv .tx{order:3}.bd.rv .pc{order:1}.ms0{order:2;justify-self:center;width:76px;height:76px;border-radius:50% 50% 50% 14px;transform:rotate(-45deg);background:#fff;border:5px solid var(--navy);display:grid;place-items:center;font-weight:800;font-size:28px;color:var(--navy);position:relative}
.ms0{font-size:0}.ms0::after{content:attr(data-n);font-size:28px;transform:rotate(45deg)}.ms0 svg{transform:rotate(45deg);width:36px;height:36px}.ms0:has(svg)::after{display:none}.ms0.g{background:var(--gold)}
.pl{display:block;width:100%;height:auto}.tx{order:1}.pc{order:3}.tx h3{color:var(--tdk);margin-top:6px;font-size:21px;font-weight:700}.if{font-weight:700;margin-top:12px;color:var(--navy);font-size:17px}
.sf{font-weight:600;margin-top:6px}
.dk{color:#dbe6ee}.dk h2,.dk .if,.dk .ms b,.dk summary{color:#fff}.dk h3{color:var(--mint)}.dk .lead,.dk small{color:#dbe6ee!important}.dk :focus-visible{outline-color:var(--mint)}
summary{cursor:pointer;font-weight:700;color:var(--tdk);padding:12px 0;width:max-content}
.ms{margin-top:14px}.ms>li>*{display:grid;grid-template-columns:36px 1fr;gap:13px;align-items:center;padding:7px 0;text-decoration:none;color:inherit;line-height:1.3}.ms b{display:block;color:var(--navy);font-weight:700;font-size:18px}.ms small{font-size:15px;color:var(--soft)}.ms a:hover b{text-decoration:underline}
.n{width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-weight:800;font-size:16px;border:2px solid currentColor;color:var(--soft)}.dk .n{color:#c3d2de}.ok .n{background:var(--tdk);border-color:var(--tdk);color:#fff}.cur .n{background:var(--gold);border-color:var(--gold);color:var(--navy)}.ms .open .n{background:var(--mint);border-color:var(--mint);color:var(--navy)}
.tr{padding-block:20px 60px}.tr ul{display:flex;flex-wrap:wrap;gap:12px;margin-top:24px}.tr li{border:2px solid var(--mint);border-radius:99px;padding:12px 22px;font-weight:700;color:#fff}
@media(max-width:900px){#l0 .road{top:-14px;height:calc(100% + 14px)}.ph{grid-template-columns:minmax(0,1fr)}.road{left:34px;width:44px}.r1{stroke-width:24}.r2{stroke-width:2}.bd .w{grid-template-columns:minmax(0,1fr);padding-left:84px}.bd.rv .tx,.tx{order:2}.bd.rv .pc,.pc{order:1}.ms0{position:absolute;left:11px;top:40px;width:50px;height:50px;border-width:4px}.ms0::after{font-size:20px}.ms0 svg{width:26px;height:26px}.pl{max-width:440px}}@media(max-width:900px){.road{z-index:0}}
/* next step, road navigation and progress */
.tg{display:inline-block;width:max-content;border-radius:99px;padding:3px 13px;font-size:14px;font-weight:700;line-height:1.5;background:#dfe7ed;color:var(--navy)}.tg.fin{background:var(--mint)}.tg.here{background:var(--gold)}
.lps{display:flex;gap:4px;margin-top:12px}.lps[hidden]{display:none}.lps svg{width:38px;height:38px;display:block}
/* header and progress road, as on the course view */
.top{padding-bottom:0;overflow:hidden}.hg{display:grid;grid-template-columns:minmax(0,1fr) 380px;gap:30px;align-items:end;position:relative;z-index:1}.hg .tx1{padding:14px 0 58px}.kick{font-size:15px;font-weight:700;color:var(--mint)}.hg h1{font-size:clamp(30px,3.6vw,52px);margin-top:6px}.hg .ab{font-size:clamp(17px,1.4vw,20px);line-height:1.45;margin-top:10px;max-width:52ch}.hg .ab b{color:#fff}
.hg .ac{display:flex;flex-wrap:wrap;gap:12px 24px;align-items:center;margin-top:18px}.hg .ac a:not(.btn){font-weight:700;color:var(--mint)}.hg .lps{margin-top:14px}.nv .lps svg:nth-child(n){filter:none}.scn svg{display:block;width:100%;height:auto;overflow:visible}.gc{height:clamp(30px,4vw,60px)!important;margin-top:-34px;margin-bottom:-1px;position:relative}
.rn{display:block;position:sticky;top:0;z-index:5;background:var(--tdk);color:#fff}.rn .w{display:grid;grid-template-columns:auto minmax(0,1fr);gap:28px;align-items:center;padding-block:16px 10px}.rn .pct{font-size:15px;line-height:1.15;font-weight:600}.rn .pct b{display:block;font-size:44px;font-weight:800;letter-spacing:-.05em;line-height:1}
.rn ol{display:grid;grid-template-columns:repeat(7,1fr)}.rn a{display:block;position:relative;color:#fff;text-decoration:none;font-size:15px;line-height:1.3}.seg{display:block;height:60px;position:relative}.seg>svg,.seg u svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}.seg :is(.s0,.s1,.s2) path{fill:none;stroke:var(--navy);stroke-width:26px;vector-effect:non-scaling-stroke}.rn li:last-child .s0 path{stroke-linecap:round}.rn li:first-child :is(.s0,.s1,.s2){clip-path:inset(-16px -14px -16px 16px)}.seg u{position:absolute;inset:0;clip-path:inset(-16px calc(100% - var(--w)) -16px 0)}.fin1 .seg u{clip-path:inset(-16px -1px -16px 0)}.seg .s1 path{stroke:var(--mint)}.seg .s2 path{stroke:var(--gold);stroke-width:2px;stroke-dasharray:7 7}
.pin{position:absolute;left:0;margin-top:-20px;width:40px;height:40px;border-radius:50%;background:#fff;border:4px solid var(--navy);display:grid;place-items:center;font-weight:800;font-size:16px;color:var(--navy);z-index:1;transition:transform .2s}.pin svg{width:20px;height:20px}.rn a:hover .pin{transform:translateY(-3px)}.fin1 .pin{background:var(--mint)}.now1 .pin{background:var(--gold)}.rn [aria-current] .pin{border-color:#fff;transform:scale(1.15)}
.rn a>b{display:block;width:max-content;margin-top:13px;font-weight:700}.rn .now1 a>b{color:var(--navy);background:var(--gold);border-radius:99px;padding:1px 12px;margin-left:-6px}.rn [aria-current]>b{text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:2.5px}.rn small{font-size:14px}
/* module cards: finished is mint, in progress is gold, not started is grey */
.mc{display:grid;gap:10px;margin-top:20px;--c:#8fa1b2;--t:#e3e9ee;--b:#d3dce3}.mc .ok{--c:var(--teal);--t:#cfe5dd;--b:var(--mint)}.mc .cur{--c:var(--gold);--t:#ecdcb5;--b:var(--gold)}
.mc>li{background:#fff;border:2px solid var(--b);border-radius:22px;transition:transform .2s}.mc>.ok{background:#f3fcf8}.mc>.cur{border-width:3px}.mc>li:not(:has(.dm[open])):hover{transform:translateY(-3px);border-color:var(--tdk)}
.sr{position:relative;width:54px;height:54px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(#fff 57%,#0000 59%),conic-gradient(var(--c) var(--p),var(--t) 0)}.cur .sr{background:radial-gradient(var(--gold) 53%,#fff 55% 57%,#0000 59%),conic-gradient(#8a641c var(--p),var(--t) 0)}.ms .sr b{font-size:18px;font-weight:800;letter-spacing:-.03em}.no .sr b{color:var(--soft)}
.ok .sr::after{content:"✓";position:absolute;right:-4px;bottom:-3px;width:21px;height:21px;border-radius:50%;background:var(--tdk);color:#fff;border:2px solid #fff;font:800 11px/17px Manrope,sans-serif;text-align:center}
.ms .dm>summary small{display:block;margin-top:2px;font-weight:700;color:var(--soft)!important}.ms .ok .dm>summary small{color:var(--tdk)!important}.ms .cur .dm>summary small{color:var(--navy)!important;background:var(--gold);border-radius:99px;width:max-content;padding:1px 11px;margin-top:4px}.dk .mc b,.dk .mc p{color:var(--navy)}.dk .mc .dm>summary{color:var(--navy)}
.lk0 h4{font-size:17px;color:var(--navy);margin-top:16px}.lk0 .lps{margin-top:6px}.nx3 small{display:block}.nx3 .dn::before{content:"✓";background:var(--tdk);border-color:var(--tdk);color:#fff;font:800 11px/12px Manrope,sans-serif;text-align:center}.nx3 .dn:not(:last-child)::after{border-color:var(--teal)}
.mc>li:has(.dm[open]){background:#fff}
.ms .dm{display:block;padding:0}.dm>summary{width:auto;margin:0;border:0;background:none;border-radius:18px;padding:11px 14px;display:grid;grid-template-columns:54px minmax(0,1fr) auto;gap:12px;line-height:1.25}.dm>summary:hover{background:var(--wash)}
.lk0{padding:4px 18px 18px;font-size:16px;line-height:1.45;color:var(--ink)}.mk{position:relative;height:14px;border-radius:9px;background:var(--line);margin-top:10px}.mk u{display:block;height:100%;border-radius:9px;background:var(--teal)}.mk i{position:absolute;top:-4px;height:22px;border-left:3px solid var(--navy)}.mt{position:relative;height:24px;font-size:13px;font-weight:700;color:var(--soft)}.mt span{position:absolute;top:5px;white-space:nowrap;transform:translateX(-85%)}.mt span+span{transform:translateX(-12%)}.lk0>p:not(.mt){margin-top:8px}.ga{display:flex;flex-wrap:wrap;gap:10px 20px;align-items:center}.lk0 .ga{margin-top:14px!important}.ga a:not(.btn){font-weight:700;color:var(--tdk)}
@media(max-width:1180px){.hg{grid-template-columns:minmax(0,1fr) 300px}}
@media(max-width:800px){.hg{grid-template-columns:minmax(0,1fr);gap:0}.hg .tx1{padding:4px 0 12px}.scn{max-width:330px;margin-left:auto}.gc{margin-top:-30px}.rn .w{gap:16px;padding-block:14px 12px}.rn .pct{font-size:0}.rn .pct b{font-size:28px}.seg{height:34px}.seg :is(.s0,.s1) path{stroke-width:15px}.pin{width:32px;height:32px;margin-top:-16px;border-width:3px;font-size:13px}.pin svg{width:15px;height:15px}.rn a>b,.rn small{display:none!important}}
#l0{margin-top:0;background:var(--tdk)}
#l0 .road{top:-130px;height:calc(100% + 130px)}.bd{scroll-margin-top:10px}#l0{scroll-margin-top:80px}@media(min-width:801px) and (max-width:1099px){#l0{scroll-margin-top:120px}.rn li b{font-size:14px!important;letter-spacing:-.02em}}.fin0 .r1{stroke:var(--tdk)}
.lp{margin-top:16px;max-width:420px}.lp p{display:flex;gap:12px;align-items:center;font-size:17px;color:var(--navy)}.lp .bar{margin-top:10px;background:#0b1b3222}.dk .lp p{color:#fff}.dk .lp .bar{background:#2c4562}.if{margin-top:10px;font-weight:600}
summary{list-style:none;display:flex;gap:10px;align-items:center;margin-top:12px;border:2px solid var(--navy);background:#fff;color:var(--navy);border-radius:99px;padding:9px 20px}summary::-webkit-details-marker{display:none}summary::after{content:"";width:8px;height:8px;border:solid;border-width:0 2.5px 2.5px 0;transform:translateY(-2px) rotate(45deg)}details[open]>summary::after{transform:translateY(2px) rotate(225deg)}.dk summary{color:var(--navy)}summary:hover{background:var(--mint)}
.nx3{margin:4px 0 0;position:relative}.nx3 li{position:relative;padding:7px 0 9px 44px;line-height:1.3}.nx3 li::before{content:"";position:absolute;left:8px;top:11px;width:18px;height:18px;border-radius:50%;border:3px solid #9fb0be;background:#fff;z-index:1}.nx3 li:not(:last-child)::after{content:"";position:absolute;left:15.500px;top:26px;bottom:-12px;border-left:3px dashed var(--line)}.nx3 b{font-size:16px;font-weight:600}.nx3 .on b{font-weight:800}.nx3 .on::before{background:var(--gold);border-color:var(--navy)}
.vp{border-radius:24px;overflow:hidden;background:var(--navy);position:relative}.vp img,.vp iframe{display:block;width:100%;height:auto;aspect-ratio:16/9;border:0}.vb{display:block;text-decoration:none;color:#fff;border-radius:0 0 24px 24px}.vb::before{content:"";position:absolute;inset:0}.vb span{display:flex;gap:12px;align-items:center;padding:12px 18px;border-top:1px solid #24405f;font-weight:700;font-size:17px}.vb small{margin-left:auto;font-size:15px;font-weight:600;color:#c9d7e2}.vb svg{width:36px;height:36px;border-radius:50%;background:var(--gold);transition:transform .2s}.vb:hover svg{transform:scale(1.1)}.vp :focus-visible{outline:4px solid var(--gold);outline-offset:-6px}.pc .ve{margin-top:16px}
.wl{margin-top:20px;display:grid;gap:10px;font-weight:600;color:var(--navy)}.wl li{display:flex;gap:10px;align-items:center}.wl svg{width:22px;height:22px;color:var(--tdk);flex:none}@media(max-width:900px){#l0 .tx{order:1}#l0 .pc{order:2;margin-top:24px}}
@media(min-width:901px){.bd .w{align-items:start}.pc,.ms0{position:sticky;top:150px}.ms0{margin-top:120px;top:260px}}
@media(max-width:600px){.bd .w{padding-left:72px;padding-right:14px}.lps svg{width:32px;height:32px}.hg .btn,.cur .btn{width:100%}}
'''
bands=''.join(band(k) for k in range(6))
PIN=lambda b:R.sub(r'(<span class="ms0 g?" )(aria-hidden="true">)(\d)</span>',r'\1data-n="\3" \2</span>',b)
bands=PIN(bands)
# the winding progress road: stop heights, then the bends between one stop and the next (x in %, y in px)
RY=[14,26,10,31,20,34,9,24]
RB=[[(38,30),(66,16)],[(45,37)],[(36,30),(66,15)],[(48,7)],[(30,34),(62,10)],[(36,14),(66,28)],[(46,35)]]
def bend(i,w):
    q=[(0,RY[i])]+RB[i]+[(100,RY[i+1])];d=f'M0 {RY[i]}'+''.join(f'C{(a+c)/2} {b} {(a+c)/2} {e} {c} {e}' for (a,b),(c,e) in zip(q,q[1:]))+'h1'
    s=lambda c:f'<svg class="{c}" viewBox="0 0 100 44" preserveAspectRatio="none" aria-hidden="true"><path d="{d}"/></svg>'
    return f'<span class="seg">{s("s0")}<u style="--w:{w}">{s("s1")}</u>{s("s2")}</span>'
stops=''.join(f'<li class="{"fin1" if k==0 else "now1" if k==1 else ""}"><a href="#l{k+1}" aria-label="{a}, {d} of {n} topics, {ST[k].lower()}">{bend(k+1,f"{d/n*100:.0f}%")[:-7]}<span class="pin" style="top:{RY[k+1]/.44:.0f}%">{CK if k==0 else k+1}</span></span><b>{a}</b><small>{d} of {n}</small></a></li>' for k,((a,_,_),(d,n)) in enumerate(zip(LV,CNT)))
stops=f'<li class="fin1"><a href="#l0" aria-label="Welcome video, watched">{bend(0,"100%")[:-7]}<span class="pin" style="top:{RY[0]/.44:.0f}%">{CK}</span></span><b>Welcome</b><small>Watched</small></a></li>'+stops
# the welcome video on the user's own YouTube channel; the cover is its thumbnail, and nothing loads from YouTube until it is played
YT='KXWVNfcklgc'
PLAY='<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M22 14l28 18-28 18z" fill="#0B1B32"/></svg>'
vp=f'''<div class="vp"><img src="data:image/jpeg;base64,{base64.b64encode(open("shots/welcome.jpg","rb").read()).decode()}" alt=""><a class="vb" href="https://www.youtube.com/watch?v={YT}" target="_blank" rel="noopener" aria-label="Play the welcome video, 5 minutes"><span>{PLAY}Play the video<small>5 min</small></span></a></div>'''
# the stop before Home, shown as watched; the script opens it up for a new learner
wband=f'<section class="bd fin0" id="l0" style="--b:#fff">{curve("#fff")}<div class="in"><svg class="road" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M50 0V20C50 40 62 36 62 52S50 74 50 86V100" class="r1"/><path d="M50 0V20C50 40 62 36 62 52S50 74 50 86V100" class="r2"/></svg><div class="w"><div class="tx"><h2>Welcome</h2><h3>Before you start</h3><p class="lead">See what we’re trying to do and how this road works.</p><div class="lp"><p><span class="tg fin">Watched</span><b>5 minute video</b></p></div><ul class="wl"><li>{CK}What this place is for</li><li>{CK}How you learn, experiment and grow</li><li>{CK}What you’ll learn along the way</li></ul></div><span class="ms0" aria-hidden="true">{CK}</span><div class="pc">{vp}<p class="ve" hidden><button class="btn s" id="wd">Mark as watched</button></p></div></div></div></section>'
bands=wband+bands
path=f'''<header class="nv top"><div class="w">{appnav('Learn')}<div class="hg"><section class="tx1" aria-label="Your next step"><p class="kick">Your next step: Market, module 3 of 8</p><h1>Understand the power <em>of compounding</em></h1><p class="ab">Topic 4 of 6: <b>{NEXT[0]}</b>. Two more after this, then the test.</p>{lamps(3,6)}<div class="ac"><a class="btn s" href="{GO}">Continue</a><a href="#l2">See it on the road</a><a href="16-course.html">Watch as a course</a></div></section><div class="scn" aria-hidden="true">{scn(1)}</div></div></div>{curve(K,'gc')}</header>
<nav class="rn" aria-label="Places on the road"><div class="w"><p class="pct"><b>17%</b>66 of 397 topics</p><ol>{stops}</ol></div></nav>
<main>{bands}<section class="nv tr"><div class="w"><h2>Side paths for your life</h2><p class="lead">Take these any time, next to the main road.</p><ul>{"".join(f"<li>{t}</li>" for t in TR)}</ul></div></section></main>
{FOOT('Progress shown is sample data.')}'''
path=path.replace('<main>',f'<template id="nb"><div>{PIN(band(0,1)+band(1,1))}</div><div>{scn(0)}</div><div>{diya(1)}{diya(0)}</div></template><main>',1)
page(F3,'Learning path',path_css,path,'''// a new learner: the welcome video comes first (w=1 once watched), then Home, with their own progress (m lessons done, d=2 when the first module is passed)
const P=new URLSearchParams(location.hash.slice(1)),NEW=P.has('s'),q=s=>document.querySelector(s);
if(NEW){const [B,S,Y]=q('#nb').content.children,won=P.get('d')=='2',m=won?6:Math.min(6,Math.max(0,parseInt(P.get('m'))||0)),st=new URLSearchParams();for(const k of ['n','s','l'])if(P.has(k))st.set(k,P.get(k));
let seen=m||P.get('w')=='1';if(seen&&!m)st.set('w',1);q('#l2').remove();q('#l1').replaceWith(...B.children);q('.scn').replaceChildren(...S.children);
const c=q('#l1 .cur'),lamp=e=>{e.replaceChildren(...[0,1,2,3,4,5].map(i=>Y.children[i<m?0:1].cloneNode(true)));e.setAttribute('aria-label',m+' of 6 topics done')};
document.querySelectorAll('.hg .lps,#l1 .cur .lps').forEach(lamp);
[...c.querySelectorAll('.nx3 li')].forEach((l,i)=>{l.className=i<m||won?'dn':i==m?'on':'';if(i<6){l.querySelector('small')?.remove();if(i==m)l.querySelector('b').insertAdjacentHTML('afterend','<small>Next</small>')}});
const step=won?['Learn to save your','first ₹1,000','You passed “Where does your salary go?”. This one is next.','Open module','03-module-detail.html']:['Where does your','salary go?',m==6?'All 6 topics done. The module test is next, about 6 minutes.':m?`Topic ${m+1} of 6: `:'Topic 1 of 6: ',m==6?'Take the test':m?'Continue':'Start',m==6?'14-module-test.html':m==5?'13-budget-builder.html':m?'12-module-salary.html':'10-first-lesson.html'];
const draw=()=>{if(m)st.set('m',m);const to=step[4]+(won?'':'#'+st);q('.kick').textContent=`Your next step: Home, module ${won?3:2} of 8`;q('.hg h1').innerHTML=`${step[0]} <em>${step[1]}</em>`;q('.hg .ab').textContent=step[2];
if(m<6){const b=document.createElement('b');b.textContent=c.querySelectorAll('.nx3 b')[m].textContent;q('.hg .ab').append(b,/[?.]$/.test(b.textContent)?'':'.',m?'':' About 5 minutes.')}
q('.hg .btn').textContent=step[3];q('.hg .btn').href=to;const [,see1,crs]=q('.hg .ac').children;see1.textContent='See it on the road';see1.href='#l1';crs.href='16-course.html#'+st;
const tg=q('#l1 .tg'),mk=q('#l1 .ms0');tg.textContent=seen?'You’re here':'Up next';tg.classList.toggle('here',!!seen);mk.classList.toggle('g',!!seen);q('.hg .lps').hidden=!seen;const g=c.querySelector('.go1');if(won){c.className='ok';g.remove();c.querySelector('.dm').open=false;const x=c.nextElementSibling;x.querySelector('summary small').textContent='Up next'}else{g.textContent=step[3];g.href=to}
c.querySelector('summary small').textContent=won?'Passed':seen?`You’re here, ${m} of 6`:'First lesson, 0 of 6';c.querySelector('.sr').style.setProperty('--p',m/6*100+'%');
q('#l1 .lp b').textContent=m+' of 51 topics';q('#l1 .lp u').style.width=m/51*100+'%';
q('.pct').lastChild.textContent=m+' of 397 topics';q('.pct b').textContent=Math.round(m/397*100)+'%';
const [w0,...rl]=document.querySelectorAll('.rn li'); w0.className=seen?'fin1':'now1';w0.querySelector('u').style.setProperty('--w',seen?'100%':'0%');w0.querySelector('small').textContent=seen?'Watched':'5 min';w0.querySelector('a').setAttribute('aria-label',seen?'Welcome video, watched':'Welcome video, you’re here');
rl.forEach((l,i)=>{l.className=i||!seen?'':'now1';if(i<2){l.querySelector('small').textContent=(i?0:m)+' of '+[51,55][i];l.querySelector('u').style.setProperty('--w',(i?0:m/51*100)+'%');l.querySelector('.pin').textContent=i+1;l.querySelector('a').setAttribute('aria-label',i?'Market, 0 of 55 topics, not started':`Home, ${m} of 51 topics${seen?', you’re here':''}`)}});
if(!seen){q('.kick').textContent='Your first step: a 5 minute video';q('.hg h1').innerHTML='Welcome to <em>your road</em>';q('.hg .ab').textContent='See what we’re trying to do, then start with Home.';q('.hg .btn').textContent='Watch the welcome';q('.hg .btn').href='#l0';see1.textContent='Skip to lesson 1';see1.href=to}};
const pin0=q('.rn .pin'),ck=[...pin0.childNodes],wel=on=>{const w=q('#l0'),t=q('#l0 .tg'),k=q('#l0 .ms0'),v=()=>q('.vb svg').cloneNode(true);w.classList.toggle('fin0',on);t.textContent=on?'Watched':'You’re here';t.className='tg '+(on?'fin':'here');k.classList.toggle('g',!on);k.replaceChildren(on?ck[0].cloneNode(true):v());pin0.replaceChildren(...on?ck:[v()])};if(!seen){wel(false);q('.ve').hidden=false}c.querySelector('.om').href+='#'+st;draw();
if(!seen)q('#wd').onclick=()=>{seen=1;st.set('w',1);document.documentElement.dataset.w=1;history.replaceState(null,'','#'+st);wel(true);draw();q('#wd').parentNode.innerHTML='<a class="btn s">Start with Home</a>';q('.ve a').href=q('.hg .btn').href;q('.ve a').focus({preventScroll:true})};
// keep their progress in the address when they jump along the road
document.querySelectorAll('.rn a,.hg .ac a').forEach(x=>x.addEventListener('click',e=>{const h=x.getAttribute('href');if(h[0]!='#')return;e.preventDefault();q(h).scrollIntoView();if(h=='#l0'&&x.matches('.btn'))q('.vb').focus({preventScroll:true})}))}
if(P.has('go'))document.getElementById(P.get('go'))?.scrollIntoView();
// play inside the page. YouTube refuses pages opened as files, so there the link opens YouTube instead
q('.vb').addEventListener('click',e=>{if(!/^http/.test(location.protocol))return;e.preventDefault();const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+new URL(q('.vb').href).searchParams.get('v')+'?autoplay=1&rel=0';f.title='Welcome to Personal Finance Gurukul';f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.referrerPolicy='strict-origin-when-cross-origin';q('.vp').replaceChildren(f);f.focus()});
// mark the place on screen in the road bar
const L=[...document.querySelectorAll('.rn a')],see=()=>{let c=0;L.forEach((a,i)=>{if(document.querySelector(a.hash).getBoundingClientRect().top<innerHeight*.45)c=i});L.forEach((a,i)=>i==c?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))};addEventListener('scroll',see,{passive:true});see();''')
print('built')
