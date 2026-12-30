# The video template: a page that plays a video from the plain script inside it. Scripts are in videos/, the player is video.js.
# Run python3 health.py (it ends with this). A new video: add videos/NAME.txt and a line at the bottom, or use "Save" on the page itself.
from film import *
brows=lambda g:R.sub(r'(<path d="M(-18|8) -74q7 -5 14 0"[^>]*/>)',lambda m:f'<g class="bw{0 if m[2]=="-18" else 1}">{m[1]}</g>',g)
SKY=((W,M),('#F8E3B0',M),('#BFEEDD',T),('#CFE3EA',K),(CR,M),('#BFEEDD',T))
back=f'<g id="p-train">{coach}</g>'+''.join(f'<g id="p-{n}">{re(0,0,1600,900,s)}{p("M0 640C300 590 700 650 1000 620S1400 600 1600 640V900H0z",g)}<g class="bl">{at(430,655,1.62,PL[i]())}</g></g>' for i,(n,(s,g)) in enumerate(zip(('home','market','bank-street','shelter','family-house','hilltop'),SKY)))
people=''.join(f'<g id="g-{k}"><g class="fg" id="f-{k}">{FIG[k] if k=="arnav" else brows(FIG[k])}</g></g>' for k in FIG)
vjs=HJS+FILM_JS.split('// moves every CSS')[0]+open('video.js').read()
vcss='\n'.join(FILM_CSS.strip().split('\n')[1:])+HCSS+'''
.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}[hidden]{display:none!important}
.vw{max-width:1120px}.vt{padding:18px 0 14px}.vt .logo{margin-bottom:12px}.vt h1{font-size:clamp(28px,4vw,48px)}
.stage{position:relative;aspect-ratio:16/9;background:var(--cream);border-radius:24px;overflow:hidden;container-type:size;color:var(--navy);line-height:1.15}.stage.dark{background:var(--navy)}.stage>svg{position:absolute;inset:0;width:100%;height:100%}
.stage:fullscreen{border-radius:0;width:100vw;height:100vh;aspect-ratio:auto}
.stage:not(.go) *{animation-play-state:paused!important}.stage .mv{animation:ride 16s linear infinite}@keyframes ride{to{transform:translateX(-1600px)}}
.bd{position:absolute;background:#fff;border-radius:3cqw;padding:2.4cqw 3cqw;font-size:4.6cqw;font-weight:800;letter-spacing:-.035em;display:flex;flex-direction:column;justify-content:center;gap:.35em;overflow:hidden}
.side .bd{left:42%;right:3.5%;top:6%;height:64%}.top .bd{left:10%;right:10%;top:5%;height:39%}.mid .bd{left:9%;right:9%;top:7%;height:66%}
.side .bl{transform:translate(-338px,109px) scale(.833)}.bd i.no{color:#A33A22}
.it{opacity:0;transform:translateY(.4em);transition:opacity .3s,transform .3s}.it.on{opacity:1;transform:none}
.bd>div{display:flex;gap:.5em;align-items:baseline}.bd span{min-width:0}.bd i{font-style:normal;color:var(--tdk);flex:none}.b-steps i{display:grid;place-items:center;align-self:center;width:1.5em;height:1.5em;border-radius:50%;background:var(--tdk);color:#fff;font-size:.8em}
.b-big{background:var(--navy);color:#fff;font-size:6.4cqw;display:grid;align-items:center}.b-big>div{grid-area:1/1}
.b-sum>div{justify-content:space-between;font-size:.86em}.b-sum b{white-space:nowrap;font-variant-numeric:tabular-nums}.b-sum .tot{border-top:.1em solid var(--line);padding-top:.3em;font-size:1.05em;color:var(--tdk)}.b-sum .tot.low{color:#A33A22}
.b-compare>div{display:grid;grid-template-columns:1fr 1fr;gap:.6em;align-items:center;font-size:.8em;border-top:.08em solid var(--line);padding-top:.4em}.b-compare .hd0{border:0;padding:0;font-size:.95em;color:var(--tdk)}
.b-quiz .ans{background:var(--mint);border-radius:.5em;padding:.4em .6em}
.b-house{background:var(--navy);padding:1cqw}.b-house .mh{width:100%;height:100%}
.b-end{background:none;color:#fff;text-align:center;align-items:center;gap:.4em}.b-end svg{width:19cqw;height:19cqw;margin:-3cqw 0 -2.6cqw}.sad .mo{transform-box:fill-box;transform-origin:50% 50%;transform:scale(.8,-.6)}.b-end .wm{font-size:1.15em}.b-end strong{color:var(--mint);font-size:.8em}.b-end p{color:var(--navy);background:#fff;border-radius:99px;padding:.4em .9em;font-size:.85em}.b-end small{font-size:2.6cqw;font-weight:600;letter-spacing:0;color:#c3d2de}
.cp{position:absolute;left:4%;right:4%;bottom:4%;margin:0 auto;width:fit-content;max-width:92%;background:var(--navy);color:#fff;border-radius:2.4cqw;padding:1.5cqw 2.8cqw;font-size:4cqw;line-height:1.22;font-weight:700;letter-spacing:-.02em;text-align:center;text-wrap:balance}.cp b{color:var(--mint);margin-right:.45em}.cp b:empty{display:none}
.big{position:absolute;left:50%;top:50%;translate:-50% -50%;width:84px;height:84px;border-radius:50%;border:5px solid #fff;background:var(--tdk);display:grid;place-items:center;box-shadow:0 10px 30px #0b1b3255}.big svg{width:34px;height:34px;margin-left:5px}
.ctl{display:flex;flex-wrap:wrap;gap:8px 10px;align-items:center;padding:12px 0 26px}.ctl input{flex:1 0 100%;height:44px}.ctl button{min-height:48px;border:0;border-radius:99px;padding:0 18px;font-weight:700;font-size:16px;background:var(--deep);color:#fff}.ctl #pl{background:var(--tdk);min-width:92px}.ctl button:hover{background:#fff;color:var(--navy)}.ctl [aria-pressed=true]{background:var(--mint);color:var(--navy)}.ctl span{margin-left:auto;font-weight:600;font-variant-numeric:tabular-nums}
.sp{padding-block:28px 40px}.sp h2{font-size:clamp(28px,3.4vw,42px)}.sp ol{margin-top:8px}.sp ol>li{padding:22px 0 14px;border-bottom:2px solid var(--line)}.sp ol small{color:var(--tdk);font-weight:600;font-size:16px}
.ln{display:grid;grid-template-columns:48px 104px minmax(0,1fr);gap:4px 12px;width:100%;text-align:left;border:0;background:none;border-radius:14px;padding:10px 12px;margin:4px 0 0 -12px;color:var(--ink);line-height:1.45;min-height:44px}.ln:hover{background:var(--wash)}.ln.cur{background:var(--cream)}.ln i{font-style:normal;color:var(--soft);font-variant-numeric:tabular-nums}.ln b{color:var(--navy)}.nt{color:var(--soft);font-size:16px;padding:6px 0 0 60px}
.ed>summary{font-size:clamp(24px,2.6vw,32px);font-weight:800}.ed{border:0;padding-bottom:26px}summary{cursor:pointer;color:var(--navy);min-height:44px;font-weight:700}.ctl input{accent-color:var(--mint)}.ed textarea{display:block;width:100%;height:440px;border:2px solid #8fa3b3;border-radius:18px;padding:16px;font:500 16px/1.6 ui-monospace,Menlo,Consolas,monospace;color:var(--navy);resize:vertical}.ed p{padding:0;margin-top:10px}.ed #msg p{color:#A33A22;font-weight:600}.ed .btn{margin:14px 0 22px}
.how{overflow-wrap:anywhere;margin-top:12px}.how div{display:grid;grid-template-columns:minmax(0,230px) minmax(0,1fr);gap:2px 22px;padding:11px 0;border-top:1px solid var(--line)}.how dt{font:600 16px/1.5 ui-monospace,Menlo,Consolas,monospace;color:var(--tdk)}.how dd{margin:0}
.ft{padding:26px 0 40px;font-size:15px}
@media(max-width:640px){.vt .logo{display:none}.vt h1{font-size:25px}.vt{padding:12px 0 10px}.nv .vw{padding-inline:12px}.stage{border-radius:16px}.ctl{padding-bottom:14px}.ctl button{padding:0 14px;font-size:15px}.ctl #pl{min-width:76px}.ln{grid-template-columns:44px minmax(0,1fr)}.ln span{grid-column:2}.nt{padding-left:56px}.how div{grid-template-columns:minmax(0,1fr)}.big{width:64px;height:64px}.big svg{width:26px;height:26px}}
@media(prefers-reduced-motion:reduce){.stage *{animation:none!important;transition:none!important}}
'''
HOW=[('Title: …','The name of the video.'),('# 1. The hook','Starts a new scene.'),('Place: home','Where it happens: train, home, market, bank street, shelter, family house or hilltop.'),
('Who: Arnav, Meera','Who is there: Arnav, Meera, Farida, Gurpreet, Thomas. One or two is best. Keep all five for big moments.'),
('Arnav: My words','What he says. Keep it short. Use Voiceover for a voice with nobody on screen.'),('Arnav (worried): …','The same, with a worried face.'),
('Arnav: … [arnav1.mp3]','Plays your own recording for that line. Keep the sound file in the same folder as the page.'),
('Board: list','What the board looks like: big (one large line), list, steps, sum, compare, house, quiz or end.'),('- Some words','Puts words on the board. They appear at that point in the talk.'),
('- x Some words','On a list board, shows a cross instead of a tick.'),('- Rent = -14,000','On a sum board. It adds everything up for you.'),('- One side | Other side','On a compare board. The first row is the heading.'),
('- tank 3','On a house board: tank (months, up to 6), people, loan, goals and garden with a number; rain, leak, income, health cover and life cover without one.'),
('Wait: 3','Waits three seconds, for example after a question.'),('(a note)','Only you see it.')]
def video(fn,title,script,edit):
    s=open(f'videos/{script}.txt').read().strip();assert '</' not in s
    page(fn,title,vcss,f'''<script type="text/plain" id="src">
{s}
</script>
<header class="nv"><div class="w vw"><div class="vt"><div class="logo">{REV}{WT}</div><h1 id="tt"></h1></div>
<div class="stage" id="stage">{svg('0 0 1600 900',back+people)}<div class="bd" id="bd"></div><p class="cp" id="cp"><b id="cw"></b><span id="ct"></span></p><button class="big" id="big" aria-label="Play the video"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 2l17 10L5 22z" fill="#fff"/></svg></button></div>
<div class="ctl"><input type="range" id="sk" min="0" step="0.1" value="0" aria-label="Place in the video"><button id="pl">Play</button><button id="bk">Back</button><button id="nx">Next scene</button><button id="sd" aria-pressed="false">Sound off</button><button id="fs">Full screen</button><span id="tm"></span></div></div></header>
<main class="w vw sp">
<details class="ed"{" open" if edit else ""}><summary>Change the script</summary>
<p>Type here and the video above changes. Then save it as a new page. This page stays as it is.</p>
<p><label class="vh" for="sc">The script</label><textarea id="sc" spellcheck="false"></textarea></p>
<div id="msg" role="alert"></div><p id="ok" role="status"></p><button class="btn" id="sv">Save as a new video page</button>
<details><summary>How to write a script</summary><dl class="how">{"".join(f"<div><dt>{a}</dt><dd>{b}</dd></div>" for a,b in HOW)}</dl></details></details>
<h2>The script</h2><p class="lead">Tap a line to jump to it.</p><ol id="ls"></ol>
<p class="ft">“Sound” uses the computer’s own voice, only to check the timing, unless a line has a recording. The five friends are made up. For learning only. Not investment advice.</p></main>
<template id="hs">{svg('0 0 640 470',mhouse(0),'mh')}</template><template id="lg">{REV}{WM}<strong>Learn. Experiment. Grow.</strong></template>''',vjs)
video('17-video-template.html','Video template','template',True)
video('17-video-welcome.html','Welcome video','welcome',False)
video('17-video-who-we-are.html','Who we are','who-we-are',False)
video('17-video-seven-steps.html','Fix the leak first','seven-steps',False)
