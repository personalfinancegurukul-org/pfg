D='/Users/jhammansharma/Documents/workspace/projects/personal-finance-gurukul/design/00-landing-home-v3-navy.html'
import re
g=open('/private/tmp/claude-501/s/850179154732/scratchpad/bg_copy.html').read()
sv=re.findall(r'<svg.*?</svg>',g,re.S)
MARK=next(x for x in sv if 'aria-label="Golden Guru mark"' in x); REV=next(x for x in sv if 'mark, reversed"' in x)
IC=[x for x in sv if 'viewBox="0 0 24 24" width="34"' in x]
assert len(IC)==5
def wm(rev=0):
    c=('#75DDB8','#D7A94B','#0B9B91') if rev else ('#0B1B32','#B8862B','#0B9B91')
    return f'<span class="wm"><span style="color:{c[0]}">Personal</span><span style="color:{c[1]}">Finance</span><span style="color:{c[2]}">Gurukul</span></span>'
SCOOT='''<g id="scoot"><circle cx="48" cy="138" r="26" fill="#0B1B32"/><circle cx="48" cy="138" r="11" fill="#DCE5EB"/><circle cx="196" cy="138" r="26" fill="#0B1B32"/><circle cx="196" cy="138" r="11" fill="#DCE5EB"/><path d="M14 128C16 92 50 78 112 82l10 32h34c8-22 10-50 13-78h18c2 34 12 56 34 74-22-6-46 0-52 26H86C84 104 44 96 14 128z" fill="#D7A94B"/><path d="M112 82l10 32h34l-3 22H86c0-16-6-28-18-34 14-14 30-18 44-20z" fill="#B8862B" opacity=".55"/><rect x="40" y="66" width="78" height="17" rx="8" fill="#0B1B32"/><path d="M178 38l-20-16" stroke="#0B1B32" stroke-width="7" stroke-linecap="round"/><circle cx="188" cy="46" r="9" fill="#fff"/><path d="M176 24l6-16" stroke="#0B1B32" stroke-width="3"/><circle cx="184" cy="6" r="6" fill="#0B9B91"/></g>'''
def jars():
    o='';cs=['#75DDB8','#fff','#087F78','#0B9B91','#122945']
    for r,y in enumerate((262,326)):
        o+=f'<rect x="350" y="{y}" width="580" height="7" fill="#B8862B"/>'
        for i in range(15):
            h=[34,28,38,30][(i+r)%4];x=362+i*38
            if 470<x+13<580:continue
            o+=f'<rect x="{x}" y="{y-h}" width="26" height="{h}" rx="5" fill="{cs[(i*2+r)%5]}"/><rect x="{x+4}" y="{y-h-6}" width="18" height="7" rx="2" fill="#0B1B32" stroke="#54708a" stroke-width="1"/>'
    return o
QR=''.join(f'<rect x="{x*5}" y="{y*5}" width="5" height="5"/>' for y,r in enumerate(['1110111','1010101','1110111','0001000','1110110','1010011','1110101']) for x,c in enumerate(r) if c=='1')
awn=''.join(f'<path d="M{318+i*46} 146h46v46a23 21 0 01-46 0z" fill="{"#fff" if i%2 else "#75DDB8"}"/>' for i in range(14))
SHOP=f'''<svg class="shop" viewBox="0 0 1240 500" preserveAspectRatio="xMidYMax slice" role="img" aria-label="A woman pays by phone at a neighbourhood kirana store"><path d="M0 330C220 210 420 250 640 200S1060 90 1240 170V500H0z" fill="#087F78"/><path d="M0 330C220 210 420 250 640 200S1060 90 1240 170" fill="none" stroke="#D7A94B" stroke-width="3"/><rect y="466" width="1240" height="34" fill="#122945"/><g fill="#fff"><circle cx="90" cy="120" r="2.500"/><circle cx="210" cy="60" r="2"/><circle cx="268" cy="170" r="2.500"/><circle cx="1010" cy="44" r="2.500"/><circle cx="1105" cy="84" r="2"/><circle cx="1190" cy="30" r="2.500"/><circle cx="150" cy="200" r="2"/></g>
<rect x="334" y="96" width="612" height="372" fill="#E7FAF1"/><rect x="350" y="146" width="580" height="322" fill="#F8E3B0"/>{jars()}
<rect x="322" y="78" width="636" height="70" rx="8" fill="#087F78"/><text x="640" y="124" text-anchor="middle" font-size="34" font-weight="800" fill="#fff" letter-spacing="-.5">Kirana Store</text>{awn}<path d="M340 212Q490 236 640 212T940 212" fill="none" stroke="#0B1B32" stroke-width="2"/><circle cx="400" cy="226" r="6" fill="#fff" stroke="#D7A94B" stroke-width="3"/><circle cx="460" cy="230" r="6" fill="#fff" stroke="#D7A94B" stroke-width="3"/><circle cx="590" cy="224" r="6" fill="#fff" stroke="#D7A94B" stroke-width="3"/><circle cx="700" cy="210" r="6" fill="#fff" stroke="#D7A94B" stroke-width="3"/><circle cx="900" cy="216" r="6" fill="#fff" stroke="#D7A94B" stroke-width="3"/>
<g><path d="M452 372c0-52 22-78 72-78s72 26 72 78z" fill="#0B9B91"/><path d="M508 292h32v14a16 14 0 01-32 0z" fill="#8C5A3A"/><ellipse cx="524" cy="256" rx="29" ry="34" fill="#A56D47"/><path d="M494 252c-4-34 14-46 32-46s36 12 30 46c-6-14-12-20-30-20s-26 6-32 20z" fill="#0B1B32"/><path d="M510 272q14-9 28 0-14 6-28 0z" fill="#0B1B32"/><path d="M524 306l-12 12 12 14 12-14z" fill="#E7FAF1"/></g>
<rect x="334" y="368" width="612" height="100" fill="#fff"/><rect x="334" y="368" width="612" height="14" fill="#DCE5EB"/><path d="M334 382h612v8H334z" fill="#0B1B32" opacity=".08"/>
<g transform="translate(640 296)"><rect width="56" height="66" rx="7" fill="#fff"/><rect y="0" width="56" height="13" rx="6" fill="#087F78"/><g transform="translate(10.500 21)" fill="#0B1B32">{QR}</g><path d="M14 66h28l6 8H8z" fill="#0B1B32"/></g>
<g transform="translate(384 330)"><rect width="70" height="40" rx="5" fill="#D7A94B"/><path d="M0 14h70" stroke="#B8862B" stroke-width="4"/><circle cx="20" cy="-6" r="12" fill="#75DDB8"/><circle cx="44" cy="-6" r="12" fill="#0B9B91"/></g>
<g transform="translate(72 55) scale(.880)"><path d="M814 440h20v26h-26zM846 440h20l4 26h-24z" fill="#0B1B32"/><path d="M804 264c12-12 56-12 68 0 10 40 22 120 28 180H782c4-60 12-140 22-180z" fill="#75DDB8"/><path d="M850 256c22 4 30 14 36 50 8 46 12 92 14 138h-30c-2-70-6-130-20-188z" fill="#0B9B91"/><path d="M782 430h118l1 14H781z" fill="#D7A94B"/><path d="M822 238h30v22a15 13 0 01-30 0z" fill="#8C5A3A"/><path d="M806 176c0-24 16-36 36-36s38 14 38 42c0 40 6 80-6 106-14-10-16-50-18-70z" fill="#0B1B32"/><ellipse cx="834" cy="208" rx="28" ry="34" fill="#A56D47"/><path d="M806 204c0-30 14-44 32-44 20 0 30 14 28 44-10-6-18-14-22-26-8 14-22 22-38 26z" fill="#0B1B32"/><circle cx="863" cy="222" r="4" fill="#D7A94B"/><path d="M812 270c-18 16-34 38-46 60l-36-10-4 15 44 18c22-16 42-40 54-60z" fill="#75DDB8" stroke="#5fc6a3" stroke-width="2"/><path d="M742 322l-24-6c-8 0-10 12-2 15l22 8z" fill="#A56D47"/><rect x="700" y="288" width="24" height="44" rx="5" transform="rotate(-14 712 310)" fill="#0B1B32"/><rect x="703" y="293" width="18" height="33" rx="2" transform="rotate(-14 712 310)" fill="#fff"/></g>
<g transform="translate(54 302)">{SCOOT}</g>
<g transform="translate(1030 330)"><path d="M10 78h86l-10 60H20z" fill="#D7A94B"/><rect x="4" y="66" width="98" height="16" rx="4" fill="#B8862B"/><path d="M53 66C10 50 4 14 8-10 38 0 54 30 53 66zM53 66C96 50 104 10 98-18 68-4 52 30 53 66zM53 66C38 30 40-14 54-44 70-14 70 32 53 66z" fill="#75DDB8"/><path d="M53 66C40 30 42-10 54-44v110z" fill="#E7FAF1" opacity=".7"/></g></svg>'''
T=[('#E7FAF1','#0B1B32','My salary is gone before the month ends.','See where it goes','''<rect x="60" y="22" width="176" height="186" rx="16" fill="#fff"/><path d="M60 38a16 16 0 0116-16h144a16 16 0 0116 16v28H60z" fill="#0B1B32"/><text x="148" y="53" text-anchor="middle" font-size="20" font-weight="700" fill="#fff">Day 22</text>'''+''.join(f'<rect x="{78+(i%6)*24}" y="{82+(i//6)*24}" width="17" height="17" rx="5" fill="{"#0B9B91" if i<21 else "#D7A94B" if i==21 else "#DCE5EB"}"/>' for i in range(30))+'''<path d="M214 128h150a14 14 0 0114 14v60a14 14 0 01-14 14H214a14 14 0 01-14-14v-60a14 14 0 0114-14z" fill="#087F78"/><path d="M200 146l150-34a12 12 0 0114 12v8H214z" fill="#122945"/><rect x="336" y="156" width="54" height="32" rx="10" fill="#D7A94B"/><circle cx="352" cy="172" r="6" fill="#0B1B32"/>'''),
('#087F78','#fff','I want to save. Where do I start?','Save your first ₹1,000','''<ellipse cx="216" cy="214" rx="130" ry="12" fill="#0B1B32" opacity=".22"/><rect x="126" y="112" width="180" height="100" rx="14" fill="#DCE5EB"/><rect x="254" y="112" width="52" height="100" rx="14" fill="#a9bccb"/><path d="M142 126v72" stroke="#fff" stroke-width="8" stroke-linecap="round"/><ellipse cx="216" cy="114" rx="90" ry="19" fill="#c6d4de"/><ellipse cx="216" cy="115" rx="76" ry="13" fill="#0B1B32"/><path d="M180 116l14-66h64l-14 66z" fill="#D7A94B"/><path d="M180 116l14-66h20l-14 66z" fill="#efcf8c"/><text x="228" y="92" font-size="25" font-weight="800" fill="#0B1B32" transform="rotate(8 228 92)" text-anchor="middle">₹</text><path d="M420 8c-60 0-108 12-146 30-20 10-34 16-32 27 3 12 22 8 34 4 40-10 90-10 144-10z" fill="#A56D47"/><path d="M340 14l12 46 12-1-12-47z" fill="#D7A94B"/><path d="M364 6h60v60h-54z" fill="#75DDB8"/><path d="M336 208c0 0 0-14 0-14h52v14a8 8 0 01-8 6h-36a8 8 0 01-8-6z" fill="#b8c8d4"/><ellipse cx="362" cy="194" rx="34" ry="9" fill="#DCE5EB"/>'''),
('#FFF9ED','#0B1B32','Can I really afford this loan?','Check a loan',f'''<path d="M10 214h400" stroke="#0B1B32" stroke-width="5" stroke-linecap="round"/><path d="M20 170C90 60 180 30 400 40" fill="none" stroke="#75DDB8" stroke-width="26" opacity=".55" stroke-linecap="round"/><g transform="translate(66 42) scale(1.040)">{SCOOT}</g><path d="M258 84l34-24" stroke="#0B1B32" stroke-width="3"/><path d="M290 44h104a10 10 0 0110 10v56a10 10 0 01-10 10H290l-20-38z" fill="#0B1B32"/><circle cx="288" cy="82" r="5" fill="#FFF9ED"/><text x="348" y="76" text-anchor="middle" font-size="16" font-weight="600" fill="#75DDB8">Every month</text><text x="348" y="104" text-anchor="middle" font-size="24" font-weight="800" fill="#fff">₹3,200</text>'''),
('#75DDB8','#0B1B32','Is this message real, or a scam?','Learn to spot it','''<ellipse cx="200" cy="222" rx="170" ry="9" fill="#0B1B32" opacity=".16"/><rect x="70" y="8" width="152" height="240" rx="24" fill="#0B1B32"/><rect x="80" y="20" width="132" height="228" rx="14" fill="#fff"/><circle cx="102" cy="44" r="10" fill="#DCE5EB"/><rect x="120" y="39" width="62" height="9" rx="4" fill="#DCE5EB"/><path d="M96 72h196a14 14 0 0114 14v62a14 14 0 01-14 14H120l-24 20z" fill="#122945"/><text x="116" y="106" font-size="20" font-weight="800" fill="#fff">You won ₹25 lakh!</text><text x="116" y="134" font-size="16" font-weight="500" fill="#C7D7E2">Pay ₹2,000 to claim</text><circle cx="306" cy="76" r="21" fill="#D7A94B"/><path d="M306 65v13M306 86v1" stroke="#0B1B32" stroke-width="5" stroke-linecap="round"/><path d="M322 162h62l-8 58h-46z" fill="#fff" opacity=".75"/><path d="M326 178h54l-6 42h-42z" fill="#B8862B"/><path d="M340 150q-8-10 0-20t0-18M362 150q-8-10 0-20t0-18" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>''')]
tiles=''.join(f'<a class="tile" style="background:{b};color:{c}" href="03-module-detail.html"><svg viewBox="0 0 420 230" aria-hidden="true">{a}</svg><h3>{t}</h3><span>{l}<i aria-hidden="true">→</i></span></a>' for b,c,t,l,a in T)
ST=[('Control it','Budget, save and handle loans'),('Understand it','Why prices rise and savings grow'),('Grow it','How shares, funds and gold work'),('Protect it','Insurance and avoiding scams'),('Plan it','Home, family, tax, retirement'),('Decide well','Weigh up any money choice')]
pc=['#75DDB8','#0B9B91','#087F78','#122945','#0B1B32','#D7A94B']
steps=''.join(f'<li><svg viewBox="0 0 120 300" aria-hidden="true"><path d="M60 298C{6-0} {298-(150+i*24)*.3:.0f} 2 {298-(150+i*24)*.66:.0f} 60 {298-(150+i*24)} 118 {298-(150+i*24)*.66:.0f} 114 {298-(150+i*24)*.3:.0f} 60 298z" fill="{pc[i]}"/><path d="M60 298C6 {298-(150+i*24)*.3:.0f} 2 {298-(150+i*24)*.66:.0f} 60 {298-(150+i*24)}z" fill="#fff" opacity=".14"/><text x="60" y="{298-(150+i*24)*.44:.0f}" text-anchor="middle" font-size="34" font-weight="800" fill="{"#0B1B32" if i in(0,5) else "#fff"}">{i+1}</text></svg><b>{a}</b><span>{b}</span></li>' for i,(a,b) in enumerate(ST))
def ico(i,c='#0B1B32'):return IC[i].replace('width="34" height="34"','width="40" height="40"').replace('stroke="#0B1B32"',f'stroke="{c}"')
html='''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>PFG | Make money make sense</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap">
<style>
:root{color-scheme:light;--navy:#0B1B32;--deep:#122945;--teal:#0B9B91;--tdk:#087F78;--mint:#75DDB8;--gold:#D7A94B;--paper:#F5F8FA;--wash:#E7FAF1;--ink:#15263A;--soft:#526579;--line:#DCE5EB}
*{box-sizing:border-box;min-width:0}html{scroll-behavior:smooth}
body{margin:0;background:#fff;color:var(--ink);font:400 18px/1.55 Manrope,system-ui,-apple-system,"Segoe UI",sans-serif;overflow-x:clip}
h1,h2,h3,p,ul,ol{margin:0;padding:0}ul,ol{list-style:none}
h1,h2,h3{color:var(--navy);text-wrap:balance}
h1{font-weight:800;font-size:clamp(46px,6.1vw,88px);line-height:1.02;letter-spacing:-.05em}
h2{font-weight:800;font-size:clamp(34px,4.3vw,60px);line-height:1.07;letter-spacing:-.045em}
h3{font-weight:700;font-size:clamp(23px,2vw,29px);line-height:1.18;letter-spacing:-.03em}
.w{max-width:1280px;margin:auto;padding-inline:max(4vw,18px)}
.lead{font-size:clamp(18px,1.5vw,21px);color:var(--soft);margin-top:18px;max-width:46ch;text-wrap:pretty}
section{padding-block:clamp(64px,8vw,120px)}
button{font:inherit;cursor:pointer}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:58px;padding:0 30px;border:0;border-radius:99px;background:var(--tdk);color:#fff;font-weight:700;font-size:18px;text-decoration:none;transition:background .2s}
.btn:hover{background:var(--navy)}.btn.s{min-height:46px;padding:0 22px;font-size:16px}
:focus-visible{outline:3px solid var(--navy);outline-offset:3px}
.wm{font-weight:800;letter-spacing:-.045em;white-space:nowrap}
.logo{display:flex;align-items:center;gap:10px;text-decoration:none;font-size:22px;margin-right:auto}.logo svg{width:44px;height:44px;flex:none}
/* hero */
.hero{position:relative;background:var(--navy);overflow:hidden;padding:16px 0 clamp(48px,6vw,88px)}
.hero>svg.sw{position:absolute;right:0;top:0;height:100%;width:62%}
.hero .w{position:relative}
nav{display:flex;align-items:center;gap:6px 28px;padding:9px 0}
nav a.o,nav .btn{white-space:nowrap}nav a.o{font-weight:600;font-size:16px;color:#fff;text-decoration:none;padding:11px 0}nav a.o:hover{color:var(--mint)}
.hg{display:grid;grid-template-columns:1fr 1.02fr;gap:clamp(30px,4vw,68px);align-items:center;padding-top:clamp(34px,5vw,72px)}
.hero h1{color:#fff}.hero h1 span{color:var(--mint)}.hero .lead{color:#dbe6ee;font-weight:500;max-width:27ch}
.cta{display:flex;flex-wrap:wrap;gap:12px 20px;align-items:center;margin-top:32px;font-size:16px;font-weight:600;color:var(--navy)}
.demo{background:#fff;border-radius:28px;padding:clamp(20px,2.4vw,34px);box-shadow:0 24px 60px #0006}
.demo .q{font-weight:600;font-size:17px;color:var(--soft)}
.demo .r{font-weight:800;font-size:clamp(25px,2.5vw,36px);letter-spacing:-.04em;line-height:1.12;color:var(--navy);margin-top:4px;min-height:2.24em;text-wrap:balance}
.cal{display:grid;grid-template-columns:repeat(10,1fr);gap:6px;margin-top:14px}
.cal i{position:relative;display:block;height:clamp(48px,5vw,66px);border-radius:10px;background:var(--paper);overflow:hidden;font-style:normal}
.cal i::before{content:"";position:absolute;inset:auto 0 0;height:calc((100% - 25px)*var(--h));background:var(--teal);transition:height .25s}
.cal i.z{background:#fff;box-shadow:inset 0 0 0 1.5px var(--line)}
.cal i.x{background:var(--navy)}
.cal b{position:absolute;left:0;right:0;top:5px;text-align:center;font-size:13px;font-weight:700;color:var(--navy);font-variant-numeric:tabular-nums}
.cal i.x b{color:#fff}
.demo label{display:flex;justify-content:space-between;gap:12px;font-weight:700;margin-top:22px;color:var(--navy)}
.demo label output{white-space:nowrap;font-variant-numeric:tabular-nums}
.demo small{display:block;font-size:14px;color:var(--soft);line-height:1.45}
input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:46px;background:none;margin:0;cursor:grab}
input[type=range]::-webkit-slider-runnable-track{height:10px;border-radius:9px;background:var(--line)}
input[type=range]::-moz-range-track{height:10px;border-radius:9px;background:var(--line)}
input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:34px;height:34px;margin-top:-12px;border-radius:50%;background:var(--tdk);border:7px solid #fff;box-shadow:0 0 0 2px var(--tdk),0 6px 14px #0b1b3240}
input[type=range]::-moz-range-thumb{width:20px;height:20px;border-radius:50%;background:var(--tdk);border:7px solid #fff;box-shadow:0 0 0 2px var(--tdk)}
.hero .cta{color:#dbe6ee}
.hero :focus-visible,.end :focus-visible,footer :focus-visible{outline-color:var(--mint)}.demo :focus-visible{outline-color:var(--navy)}
.hero .btn:hover,.end .btn:hover{background:#fff;color:var(--navy)}
.hero>svg.sm{display:none}
/* worries */
.tiles{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:clamp(30px,4vw,52px)}
.tile{border-radius:28px;padding:clamp(22px,2.6vw,38px);text-decoration:none;display:flex;flex-direction:column;overflow:hidden}
.tile svg{width:100%;height:clamp(190px,20vw,270px);margin-bottom:26px;transition:transform .35s}
.tile:hover svg{transform:translateY(-6px)}
.tile h3{color:inherit;font-size:clamp(25px,2.4vw,35px);max-width:18ch;letter-spacing:-.04em}
.tile span{font-weight:700;margin-top:16px;display:inline-flex;gap:9px}.tile i{font-style:normal;transition:transform .2s}.tile:hover i{transform:translateX(5px)}
/* shop */
.life{background:var(--navy);padding-bottom:0;overflow:hidden}
.life h2{color:#fff;max-width:15ch}.life .lead{color:#dcf5ea}
.lh{display:grid;grid-template-columns:1.3fr 1fr;gap:20px 60px;align-items:end}
.shop{display:block;width:100%;height:clamp(330px,40vw,600px);margin-top:clamp(10px,2vw,30px)}
/* how */
.how{background:var(--paper)}
.three{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:clamp(30px,4vw,52px)}
.card{background:#fff;border-radius:22px;padding:28px;box-shadow:0 10px 34px #0b1b320d;display:flex;flex-direction:column}
.card h3{margin:14px 0 8px}.card p{color:var(--soft)}
.ui{background:var(--wash);border-radius:16px;margin-top:26px;padding:20px;height:216px;display:flex;flex-direction:column;justify-content:center;gap:10px;font-size:16px;font-weight:600;color:var(--navy)}
.ui i{font-style:normal;background:#fff;border-radius:11px;padding:11px 14px;display:flex;justify-content:space-between}
.ui i.y{background:var(--tdk);color:#fff}
.bar{height:10px;border-radius:9px;background:#fff;overflow:hidden}.bar u{display:block;height:100%;background:var(--teal)}
/* steps */
.steps{display:grid;grid-template-columns:repeat(6,1fr);gap:18px;margin-top:20px}
.steps li{text-align:center}.steps svg{display:block;width:100%;max-width:150px;margin:auto;height:300px}
.steps b{display:block;font-size:21px;letter-spacing:-.03em;color:var(--navy);margin-top:16px;line-height:1.2}
.steps span{display:block;font-size:16px;line-height:1.4;color:var(--soft);margin-top:6px}
/* promise */
.vow{background:var(--wash)}
.vg{display:grid;grid-template-columns:1fr 1.1fr;gap:clamp(30px,6vw,100px);align-items:center}
.vow li{display:flex;gap:20px;align-items:center;padding:26px 0;border-bottom:1px solid #a9dfc9;color:var(--navy);font-weight:700;font-size:clamp(21px,2vw,28px);letter-spacing:-.03em;line-height:1.25}
.vow li:last-child{border:0}.vow li svg{flex:none}
/* faq */
.fg{display:grid;grid-template-columns:1fr 1.5fr;gap:clamp(20px,6vw,100px)}
details{border-bottom:1px solid var(--line)}
summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;gap:20px;font-weight:700;font-size:21px;letter-spacing:-.02em;color:var(--navy);padding:24px 0}
summary::-webkit-details-marker{display:none}summary::after{content:"";flex:none;width:12px;height:12px;border:solid var(--tdk);border-width:0 2.5px 2.5px 0;transform:rotate(45deg);margin:6px 6px 0}
details[open] summary::after{transform:rotate(225deg);margin-top:12px}
details p{padding:0 50px 26px 0;color:var(--soft)}
.end h2{color:#fff}.end .lead{color:#dbe6ee}.end svg{width:120px;height:120px;display:block;margin:0 auto 26px}.end{background:var(--navy);text-align:center;position:relative;overflow:hidden}.end .lead{margin:18px auto 30px}
footer{background:var(--navy);padding:0 0 44px;font-size:15px;color:#c3d2de}footer .w::before{content:"";flex-basis:100%;border-top:1px solid #2c4562;margin-bottom:18px}
footer .w{display:flex;flex-wrap:wrap;gap:14px 30px;align-items:center}footer a:not(.logo){color:var(--mint);font-weight:600}footer p{flex-basis:100%}
/* money check */
dialog{width:min(620px,calc(100vw - 28px));border:0;border-radius:28px;padding:clamp(22px,4vw,40px);color:var(--ink);box-shadow:0 30px 90px #0b1b3266}
dialog::backdrop{background:#0b1b32b8}
.dt{display:flex;justify-content:space-between;align-items:center;font-weight:600;color:var(--soft);font-size:16px}
.dt button{border:0;background:var(--paper);border-radius:99px;min-height:44px;padding:0 18px;font-weight:700;color:var(--navy)}
dialog .bar{background:var(--line);margin:16px 0 26px}
dialog h2{font-size:clamp(26px,3.6vw,36px);margin-bottom:22px}
.op{display:block;width:100%;text-align:left;background:#fff;border:1.5px solid #b9cad6;border-radius:16px;padding:16px 20px;min-height:58px;margin-top:10px;font-weight:600;color:var(--navy)}
.op:hover{border-color:var(--tdk);background:var(--wash)}
.res{background:var(--wash);border-radius:18px;padding:20px 22px;margin-top:12px}.res.g{background:#FFF9ED}
.res small{display:block;font-size:15px;font-weight:600;color:var(--soft)}.res b{font-size:22px;letter-spacing:-.03em;color:var(--navy)}
@media(max-width:960px){nav a.o:not(.k){display:none}.demo .r{min-height:0}.hg,.vg,.fg,.lh{grid-template-columns:minmax(0,1fr)}.three{grid-template-columns:minmax(0,1fr)}.steps{grid-template-columns:1fr 1fr 1fr;row-gap:40px}.hero>svg.sw{display:none}.hero>svg.sm{display:block;position:absolute;left:0;bottom:0;width:100%;height:50%}}
@media(max-width:640px){.tiles{grid-template-columns:minmax(0,1fr)}nav a.o{display:none}.logo{font-size:17px;gap:7px}.logo svg{width:36px;height:36px}nav .btn{display:none}nav a.o.k{display:block;white-space:nowrap}.steps text{font-size:54px}.cal{gap:4px}.cal i{border-radius:7px}.cal b{font-size:12px}
.steps{grid-template-columns:minmax(0,1fr);gap:0;margin-top:28px}.steps li{display:grid;grid-template-columns:62px 1fr;column-gap:16px;text-align:left;align-items:center;padding:12px 0;border-bottom:1px solid var(--line)}.steps svg{grid-row:span 2;height:92px}.steps b{margin:0;align-self:end}.steps span{align-self:start;margin-top:2px}}
@media(prefers-reduced-motion:reduce){*,*::before{transition:none!important;scroll-behavior:auto!important}}
</style>
</head>
<body>
<div class="hero"><svg class="sw" viewBox="0 0 800 760" preserveAspectRatio="xMaxYMid slice" aria-hidden="true"><path d="M800 0v760H180C120 520 320 240 800 0z" fill="#122945"/><path d="M800 250v510H430C400 590 520 400 800 250z" fill="#087F78"/><path d="M180 760C120 520 320 240 800 0" fill="none" stroke="#D7A94B" stroke-width="4"/></svg><svg class="sm" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 74C30 66 72 44 100 4V100H0z" fill="#122945"/><path d="M34 100C50 74 78 56 100 40V100z" fill="#087F78"/><path d="M0 74C30 66 72 44 100 4" fill="none" stroke="#D7A94B" stroke-width="3" vector-effect="non-scaling-stroke"/></svg>
<div class="w"><nav aria-label="Main"><a class="logo" href="#top" aria-label="Personal Finance Gurukul home">@MARK@WM</a><a class="o" href="#how">How it works</a><a class="o" href="#steps">What you’ll learn</a><a class="o k" href="01-dashboard.html">Log in</a><button class="btn s" data-check>Money Style Quiz</button></nav>
<main class="hg" id="top"><div><h1>Make money <span>make sense.</span></h1><p class="lead">Short lessons and safe practice, in simple words.</p><div class="cta"><button class="btn" data-check>Take the Money Style Quiz</button><span>2 minutes. No sign-up.</span></div></div>
<div class="demo"><p class="q">Salary ₹30,000. Rent and bills take ₹14,000.</p><p class="r" id="say" aria-live="polite"></p><div class="cal" id="cal" aria-hidden="true"></div><label for="sp"><span>Your daily spending</span><output id="ov" for="sp"></output></label><input id="sp" type="range" min="300" max="1200" step="50" value="800"><small>Each box is a day. The teal shows how much money is left. Example figures.</small></div></main></div></div>

<section><div class="w"><h2>Sound familiar?</h2><p class="lead">Pick the one that feels like you.</p><div class="tiles">@TILES</div></div></section>

<section class="life"><div class="w lh"><h2>Lessons for the life you actually live.</h2><p class="lead">Rent day. UPI payments. School fees. A new scooter. We start with moments you already know.</p></div>@SHOP</section>

<section class="how" id="how"><div class="w"><h2>Learn. Experiment. Grow.</h2><p class="lead">Every topic follows the same three moves.</p><div class="three">
<div class="card">@I0<h3>Learn one idea</h3><p>Watch a short video with an everyday example.</p><div class="ui"><span>Why does my salary disappear?</span><div class="bar"><u style="width:62%"></u></div><span style="color:var(--soft);font-weight:500">Lesson 1 of 6</span></div></div>
<div class="card">@I1<h3>Experiment safely</h3><p>Make choices with pretend money. See what happens.</p><div class="ui"><span>₹5,000 left this month. What first?</span><i>New headphones</i><i class="y">Emergency savings <span aria-hidden="true">✓</span></i></div></div>
<div class="card">@I2<h3>Grow step by step</h3><p>See what you know now, and what to try next.</p><div class="ui"><span>Budgeting</span><div class="bar"><u style="width:90%"></u></div><span>Saving</span><div class="bar"><u style="width:65%"></u></div><span>Loans</span><div class="bar"><u style="width:30%"></u></div></div></div>
</div></div></section>

<section id="steps"><div class="w"><h2>Six steps, from first budget to big decisions.</h2><p class="lead">Start at one. Go at your own pace.</p><ol class="steps">@STEPS</ol></div></section>

<section class="vow"><div class="w vg"><h2>We teach.<br>We don’t sell.</h2><ul><li>@V3No bank details, ever</li><li>@V0No tips on what to buy</li><li>@V4Every new word explained</li></ul></div></section>

<section><div class="w fg"><h2>Good questions.</h2><div>
<details open><summary>I’m starting from zero. Is that okay?</summary><p>Yes. Step one begins with where your money goes each month.</p></details>
<details><summary>Do I need to use real money?</summary><p>No. You can finish every step with pretend money.</p></details>
<details><summary>Who is it for?</summary><p>Adults aged 18 and over in India, whatever you earn.</p></details>
<details><summary>What is the Money Style Quiz?</summary><p>Six quick questions. You see what you’re good at and which lesson to start with. We don’t ask what you earn.</p></details></div></div></section>

<section class="end"><div class="w">@REV<h2>Find your starting point.</h2><p class="lead">Six questions. Two minutes. One clear next step.</p><button class="btn" data-check>Take the Money Style Quiz</button></div></section>

<footer><div class="w"><a class="logo" href="#top" aria-label="Personal Finance Gurukul home">@MARK@WM</a><a href="#how">How it works</a><a href="#steps">What you’ll learn</a><a href="01-dashboard.html">Log in</a><p>For learning only. Not investment advice. For adults aged 18 and over. Figures on this page are examples.</p></div></footer>

<dialog id="dlg" aria-labelledby="dq"><div class="dt"><span id="dn"></span><button id="dx">Close</button></div><div class="bar"><u id="db"></u></div><div id="dc"></div></dialog>
<script>
{
const $=i=>document.getElementById(i),rs=n=>'₹'+n.toLocaleString('en-IN'),P=16000;
function draw(){
 const d=+$('sp').value,full=Math.floor(P/d),left=P-d*30;
 $('ov').textContent=rs(d)+' a day';
 $('say').textContent=left>=0?`You reach day 30 with ${rs(left)} left.`:`Your money runs out after day ${full}.`;
 $('cal').innerHTML=Array.from({length:30},(_,i)=>{const b=(P-d*i)/P*100;return i<full?`<i style="--h:${Math.max(.07,b/100)}"><b>${i+1}</b></i>`:i==full?`<i class="x" style="--h:0"><b>${i+1}</b></i>`:`<i class="z" style="--h:0"><b>${i+1}</b></i>`}).join('');
}
$('sp').oninput=draw;draw();
// topic, question, answers best to weakest, first lesson
const Q=[['Everyday spending','Do you know where your money went last month?',['Yes, roughly all of it','Some of it','Not really'],'Where does your salary go?'],
['Saving','When do you usually save?',['As soon as I get paid','If something is left','I haven’t started yet'],'Learn to save your first ₹1,000'],
['Emergencies','If your income stopped, how long could you manage?',['Six months or more','A month or two','Less than a month'],'Build your emergency fund'],
['Loans','Two loans have the same monthly payment. One runs two years longer. Which costs more in total?',['The longer one','They cost the same','I’m not sure'],'Understand debt and borrowing'],
['Rising prices','Prices rise 6% a year and your savings grow 3%. What happens?',['My savings buy less','My savings buy more','I’m not sure'],'Understand the value of money'],
['Scams','A message says you won a prize. Pay a small fee to claim it. You…',['Ignore and report it','Call them to check','Pay, it’s a small amount'],'Protect against fraud and financial scams']];
let n,a;
const show=()=>{
 $('db').style.width=n/6*100+'%';
 if(n<6){$('dn').textContent=`Question ${n+1} of 6`;
  const q=Q[n],o=q[2].map((t,i)=>[t,i]);if(n%2)o.reverse();
  $('dc').innerHTML=`<h2 id="dq" tabindex="-1">${q[1]}</h2>`+o.map(([t,i])=>`<button class="op" data-v="${i}">${t}</button>`).join('');
 }else{$('dn').textContent='Your result';
  const best=Math.min(...a),worst=Math.max(...a),s=Q[a.indexOf(best)],w=Q[a.indexOf(worst)],good=worst==0,low=best==2;
  $('dc').innerHTML=`<h2 id="dq" tabindex="-1">${good?'You have a strong base.':low?'You’re in the right place.':`You’re doing well with ${s[0].toLowerCase()}.`}</h2>`+
  `<div class="res g"><small>${low?'Good news':'Your strength'}</small><b>${good?'All six areas':low?'Everyone starts somewhere':s[0]}</b></div><div class="res"><small>Start with this lesson</small><b>${good?'Understand the investment landscape':w[3]}</b></div><div class="cta" style="margin-top:24px"><a class="btn" href="03-module-detail.html">Start this lesson</a><a href="01-dashboard.html" style="color:var(--tdk)">Save my result</a></div><p style="font-size:15px;color:var(--soft);margin-top:18px">A quick guide, not a score of you or your finances. For learning only.</p>`;
 }$('dq').focus();
};
document.querySelectorAll('[data-check]').forEach(b=>b.onclick=()=>{n=0;a=[];$('dlg').showModal();show()});
$('dx').onclick=()=>$('dlg').close();
$('dc').onclick=e=>{const b=e.target.closest('[data-v]');if(b){a.push(+b.dataset.v);n++;show()}};
}
</script>
</body>
</html>
'''
for k,v in [('@MARK@WM',REV+wm(1)),('@REV',REV),('@TILES',tiles),('@SHOP',SHOP),('@STEPS',steps),('@I0',ico(0,'#087F78')),('@I1',ico(1,'#087F78')),('@I2',ico(2,'#087F78')),('@V3',ico(3,'#087F78')),('@V0','<svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="#087F78" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.500" r="1.200"/><path d="M20 3L4 21"/></svg>'),('@V4','<svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="#087F78" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14"/></svg>')]:html=html.replace(k,v)
html=html.replace(' id="scoot"','')
open(D,'w').write(html)
