# 19: the money health check. Ten steps, asked by the five friends, then a report. Nothing is sent or saved.
from course import *
RISE,CARD=6,3.5 # assumed yearly price rise and monthly card interest, in %
WHOS=dict(arnav=('Arnav',aarav,CR),meera=('Meera',meera,M),farida=('Farida',farida,G),gurpreet=('Gurpreet',gurpreet,'#C9D7E0'),thomas=('Thomas',thomas,'#BFEEDD'))
mug=lambda k:av5(WHOS[k][1],WHOS[k][2],-350 if k=='gurpreet' else -336)
money=lambda i,t,h='':f'<label class="fl">{t}<span class="rs0"><i>₹</i><input id="{i}" data-m inputmode="numeric" autocomplete="off" placeholder="0"></span>'+(f'<small>{h}</small>' if h else '')+'</label>'
grid=lambda *x:'<div class="g2">'+''.join(x)+'</div>'
opts=lambda l:''.join(f'<option>{x}</option>' for x in l)
SEX='<option value="">Skip this</option>'+opts(['Woman','Man','Other'])
STEPS=[
('arnav','First, a little about you','Hi, I’m Arnav. My salary used to vanish by the 20th. That’s how I ended up doing this check.',
 '<label class="fl">What should we call you?<input id="nm" maxlength="24" autocomplete="off"><small>A nickname is fine.</small></label>'+grid('<label class="fl">Your age<input id="ag" inputmode="numeric" maxlength="3" autocomplete="off"></label>',f'<label class="fl">Gender (if you like)<select id="gn">{SEX}</select></label>'),'This is your money house.'),
('meera','Who depends on your money?','At my place, one income feeds the whole table. Count everyone who eats from yours.',
 '<div id="deps"></div><button type="button" class="ad" data-add="deps" data-t="tdep">Add a person</button><p class="hn">Nobody? Just carry on.</p>','One pair of slippers at the door for each person.'),
('gurpreet','What comes in each month?','My pay changes every month. If yours does too, use a slow month, not your best one.',
 grid(money('i0','Salary, in hand'),money('i1','Business or freelance'),money('i2','Rent you receive'),money('i3','Interest and dividends'),money('i4','Pension or anything else'))+'<p class="hn">No income right now? Put 0.</p>','Your income runs into the water tank.'),
('arnav','What goes out each month?','I knew my rent. I had no idea about the rest. A good guess is enough.',
 grid(money('e0','Rent'),money('e1','Food and groceries'),money('e2','Electricity, phone, internet'),money('e3','School fees'),money('e4','Travel'),money('e5','Everything else'))+'<p class="hn" id="dx"></p><p class="hn">Leave out EMIs, card bills and investing. They come next.</p>','What’s left after this is what you can save.'),
('farida','Do you have any loans?','I have one for my shop. Some months are slow, but the EMI always comes.',
 '<div id="lns"></div><button type="button" class="ad" data-add="lns" data-t="tln">Add a loan</button><p class="hn">No loans? Just carry on.</p>','Each sack is part of your income that goes to EMIs.'),
('arnav','How do you pay your credit card?','I paid only the “minimum due” and felt fine. The bill didn’t get any smaller.',
 '<fieldset class="rd0"><legend class="vh">Your credit card</legend>'+''.join(f'<label><input type="radio" name="cc" value="{v}"{" checked" if v=="no" else ""}><span>{t}</span></label>' for v,t in(('no','I don’t have one'),('full','I pay the full bill every month'),('part','I pay part of it, or just the minimum')))+'</fieldset><div id="ccx" hidden>'+grid(money('cd','Total due on your cards now'),money('cl','Total limit on your cards'))+'</div>','Card dues you don’t clear are a leaking pipe.'),
('meera','What insurance do you have?','I knew we had a policy somewhere. I’d never read what it covers.',
 grid(money('h0','Your own health cover','The most it pays in a year'),money('h1','Health cover from work','It usually ends with the job'),money('lf','Life cover','What your family would get'))+'<p class="hn">None, or not sure? Leave it empty and check your papers later.</p>','Half the umbrella is health cover. The other half is life cover.'),
('farida','What have you invested so far?','For years, all my money sat in one place: my shop. I hadn’t noticed.',
 grid(money('v0','FD and RD'),money('v1','PF, PPF and NPS'),money('v2','Mutual funds and shares'),money('v3','Gold and silver'),money('v4','Land or a second home'),money('vm','You add each month'))+'<p class="hn">Not the home you live in, or your emergency money.</p>','Investments are your garden. They need time.'),
('gurpreet','If trouble came tomorrow…','I keep mine in a jar with a tight lid. It’s only for real trouble, not for Diwali.',
 money('em','How much could you use within two days?','Savings account, cash at home, or an FD you can break. Don’t count money you’ve already listed.'),'This is the water in your tank. Six months fills it.'),
('thomas','What are you saving for?','I said “one day” for twenty years. Then I gave it a price and a date.',
 '<div id="gls"></div><button type="button" class="ad" data-add="gls" data-t="tgl">Add a goal</button><p class="hn">Nothing yet? That’s fine. Finish and see your report.</p>','Every goal is a kite over your house.')]
cap=lambda t,b:f'<div class="rw0"><div class="rh"><b>{t}</b><button type="button" class="rm" aria-label="Remove this one">Remove</button></div>{b}</div>'
sm=lambda c,t,a='':f'<label class="fl">{t}<input data-f="{c}" autocomplete="off" {a}></label>'
mm=lambda c,t:f'<label class="fl">{t}<span class="rs0"><i>₹</i><input data-f="{c}" data-m inputmode="numeric" autocomplete="off" placeholder="0"></span></label>'
TPL='<template id="tdep">'+cap('Person',grid(sm('n','Name','maxlength="24"'),sm('a','Age','inputmode="numeric" maxlength="3"'),f'<label class="fl">Gender (if you like)<select data-f="g">{SEX}</select></label>',mm('x','Monthly cost')))+'</template>'
TPL+='<template id="tln">'+cap('Loan',f'<label class="fl">Type<select data-f="t">{opts(["Home","Vehicle","Education","Personal","Business","Gold","Phone or gadget","Family or friend","Other"])}</select></label>'+grid(mm('l','Still to pay'),mm('e','EMI each month')))+'</template>'
TPL+='<template id="tgl">'+cap('Goal',sm('n','What is it?','maxlength="40"')+grid(mm('c','What it costs today'),sm('y','Years from now','inputmode="numeric" maxlength="2"')))+'</template>'
# each friend on a leaf, feet and shadow well inside it
FACES=''.join(f'<template id="w-{k}">{svg("-120 -350 240 358",PET(bg)+at(0,-30,.78,fn()))}</template>' for k,(n,fn,bg) in WHOS.items())
TPL+=FACES
steps10=''.join(f'<section class="sp0" data-c="{c}" hidden><h2 tabindex="-1">{t}</h2><div class="sy">{mug(k)}<p><b>{WHOS[k][0]}</b>{s}</p></div>{b}</section>' for k,t,s,b,c in STEPS)
hc_css=su_css+HCSS+'''
.su.hk{grid-template-columns:minmax(0,1fr) minmax(0,600px);align-items:start}.hk aside{position:sticky;top:20px;text-align:center}.mh{display:block;width:100%;height:auto}.hk aside p{font-weight:700;font-size:20px;line-height:1.35;color:#fff;margin:18px auto 0;max-width:26ch;letter-spacing:-.02em}
.cd h2{font-size:clamp(27px,2.8vw,38px)}.pr0{display:flex;justify-content:space-between;gap:14px;font-weight:600;font-size:16px;color:var(--soft)}.pr0 button{border:0;background:none;padding:0;font-weight:700;color:var(--tdk);text-decoration:underline;min-height:28px}.cd .bar{margin:10px 0 24px}.cd .bar u{transition:width .3s}
.sy{display:flex;gap:14px;align-items:flex-end;margin-top:18px}.sy svg{width:72px;height:72px;border-radius:50%;flex:none}.sy p{background:var(--wash);border-radius:22px 22px 22px 6px;padding:12px 18px;line-height:1.4;font-weight:600;color:var(--navy)}.sy b{display:block;font-size:15px;color:var(--tdk)}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:0 18px;align-items:start}.fl small{display:block;font-weight:500;font-size:15px;line-height:1.35;color:var(--soft);margin-top:6px}.fl select{display:block;width:100%;margin-top:7px;font:600 18px Manrope,sans-serif;border:2px solid #8fa3b3;border-radius:16px;padding:14px 40px 14px 18px;color:var(--navy);-webkit-appearance:none;appearance:none;background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23087F78' stroke-width='3'%3E%3Cpath d='M5 9l7 7 7-7'/%3E%3C/svg%3E") no-repeat right 14px center/20px}
.rs0{position:relative;display:block}.rs0 i{position:absolute;left:18px;bottom:15px;font-style:normal;font-weight:700;color:var(--soft)}.fl .rs0 input{padding-left:38px;font-variant-numeric:tabular-nums}.fl input::placeholder{color:#8fa3b3}
.hn{font-size:16px;color:var(--soft);margin-top:14px}.hn:empty{display:none}.ad{margin-top:20px;min-height:50px;border:2px dashed var(--tdk);border-radius:16px;background:#fff;color:var(--tdk);font-weight:700;width:100%}.ad:hover{background:var(--wash)}
.rw0{border-bottom:2px solid var(--line);padding:18px 0 22px}.rh{display:flex;justify-content:space-between;align-items:center}.rh b{color:var(--navy);font-weight:800;font-size:20px}.rm{border:0;background:none;color:var(--soft);font-weight:600;text-decoration:underline;font-size:16px;min-height:44px}.rw0 .fl{margin-top:10px}
.rd0{border:0;margin:20px 0 0;padding:0}.rd0 label{display:flex;gap:14px;align-items:center;border:2px solid #b9cad6;border-radius:18px;padding:12px 18px;min-height:56px;margin-top:10px;font-weight:600;color:var(--navy);cursor:pointer;line-height:1.35}.rd0 label:has(:checked){border-color:var(--tdk);background:var(--wash)}.rd0 input{width:22px;height:22px;accent-color:var(--tdk);flex:none;margin:0}
.nb0{display:flex;gap:12px;margin-top:26px}.cd .nb0 .btn{margin:0;flex:1}.nb0 .bk0{border:0;background:var(--paper);color:var(--navy);border-radius:99px;padding:0 26px;font-weight:700;min-height:58px}
.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}[hidden]{display:none!important}.er:empty{display:none}.er{margin-top:14px}
#rp{background:#fff}.rt{display:grid;grid-template-columns:1.05fr 1fr;gap:clamp(24px,4vw,64px);align-items:center;padding-top:20px}.rt h1{font-size:clamp(36px,4.4vw,62px);outline:0;overflow-wrap:anywhere}
.fx0{padding-block:clamp(40px,5vw,70px)}.pb{display:grid;grid-template-columns:220px minmax(0,1fr);gap:clamp(24px,5vw,72px);align-items:start;padding-block:clamp(30px,4vw,54px);border-bottom:2px solid var(--line)}.pb:last-child{border:0}.pb>svg{width:100%;height:auto}.pb h3{font-size:clamp(27px,3vw,42px);letter-spacing:-.045em;line-height:1.1;overflow-wrap:anywhere}.pb .y{margin-top:12px;font-size:19px;color:var(--soft);max-width:62ch}
.pb blockquote{margin:20px 0 0;background:var(--wash);border-radius:22px 22px 22px 6px;padding:14px 22px;font-weight:600;color:var(--navy);width:fit-content;max-width:56ch;line-height:1.42}.pb blockquote b{display:block;font-size:15px;color:var(--tdk)}
.hw{margin-top:24px}.hw dt{font-weight:800;color:var(--navy);letter-spacing:-.02em;font-size:19px}.hw dd{margin:2px 0 14px;max-width:60ch}.hw a{font-weight:700}.hw small{font-size:15px;color:#7a5510;font-weight:600}
.hw>div{display:grid;grid-template-columns:130px minmax(0,1fr);gap:4px 18px}.hw dd{margin-top:1px}
.lt0{margin-top:20px}.lt0 li{display:flex;gap:14px;align-items:flex-start;padding:13px 0;font-size:19px;line-height:1.4;color:var(--navy);font-weight:600}.lt0 svg{color:var(--tdk);flex:none;width:28px;height:28px}
.ru li{padding:8px 0;border-bottom:1px solid var(--line)}.ru{margin-top:10px;max-width:70ch}
@media(max-width:960px){.su.hk{grid-template-columns:minmax(0,1fr);gap:14px}.hk aside{position:static}.hk aside .mh{height:190px}.hk aside p{margin-top:8px;font-size:17px}.rt{grid-template-columns:minmax(0,1fr)}.pb{grid-template-columns:120px minmax(0,1fr)}}
@media(max-width:640px){.g2{grid-template-columns:minmax(0,1fr)}.pb{grid-template-columns:92px minmax(0,1fr);gap:0 14px;align-items:end}.pb>div{display:contents}.pb>div>*{grid-column:1/-1;order:1}.pb>svg{order:2;width:92px;margin-top:20px}.pb>div>blockquote{grid-column:2;order:3;width:auto;margin-top:20px;padding:12px 16px}.pb>div>.hw{order:4}.hw>div{grid-template-columns:minmax(0,1fr);gap:0}.sy svg{width:58px;height:58px}}
#rp .lk0{border:0;background:none;font-weight:700;color:var(--tdk);text-decoration:underline;min-height:44px}#rp .nv .lk0{color:var(--mint)}
.cv+section[style*=wash] blockquote{background:#fff}#rp .top .cv{margin-top:10px}
@media print{nav,.cv,.np,footer .logo{display:none!important}.nv,body{background:#fff!important}.nv h1,.nv em,.nv .lead{color:#000!important}.pb{break-inside:avoid}}
'''
NAV=f'<nav aria-label="Main"><a class="logo" href="{F1}" aria-label="Personal Finance Gurukul home">{REV}{WT}</a></nav>'
hc=f'''<div id="qz"><header class="nv"><div class="w">{NAV}</div></header>
<main class="nv"><div class="w su hk"><aside>{svg('0 0 640 470',mhouse(0),'mh')}<p id="cp"></p></aside>
<div class="cd"><h1 class="vh">Money health check</h1><div class="pr0"><span id="pn"></span><button type="button" id="smp">See a sample report</button></div><div class="bar"><u id="pb"></u></div>
<form id="fm" novalidate>{steps10}<p class="er" id="er" role="alert"></p><div class="nb0"><button type="button" class="bk0" id="bk">Back</button><button class="btn" id="nx"></button></div></form>
<p class="dn">Your answers stay in this browser and are gone when you close or reload the page. We never ask for account numbers, PAN, PIN or OTP.</p></div></div></main></div>
<div id="rp" hidden></div>{FOOT("The five friends are made up. This check uses simple rules of thumb.")}{TPL}'''
js=HJS+LAST+f"const RISE={RISE},CARD={CARD},CK={json.dumps(CK)},CV={json.dumps(curve('#fff'))},CW={json.dumps(curve(W))},CN={json.dumps(curve(N))},NAV={json.dumps(NAV)},MH={json.dumps(svg('0 0 640 470',mhouse(0),'mh wet','Your money house on a rainy day'))},L10='{L10}',B13='{B13}',S6='{S6}',F3='{F3}',S7='{S7}';"+open('health.js').read()
page(HC,'Money health check',hc_css,hc,js)
import video # the video template and the welcome video
