# Today’s card and six ideas for the cards on /guides, to choose from. Drafts: nothing here is on the website.
# Uses the real guides, pictures, colours and text sizes. Run: python3 build.py, then open index.html
import base64,html,json,re,subprocess
from pathlib import Path
HERE=Path(__file__).parent;ROOT=HERE.parents[2];W=ROOT/'apps/website';B=ROOT/'packages/brand/src'
js="const {GUIDES}=await import('./lib/guides.ts');const {GROUPS}=await import('./lib/group-names.ts');console.log(JSON.stringify({g:GUIDES,n:GROUPS}))"
d=json.loads(subprocess.run(['node','--input-type=module','-e',js],cwd=W,capture_output=True,text=True,check=True).stdout)
GUIDES,GROUPS=d['g'],d['n'];e=html.escape
svg=lambda s:(W/f'public/art/guide/{s}.svg').read_text()
pic=lambda s:f'<img src="data:image/svg+xml;base64,{base64.b64encode(svg(s).encode()).decode()}" alt="">'
tint=lambda s:re.search(r'fill="(#[0-9A-Fa-f]{3,6})"',svg(s)).group(1) # the soft shape behind each picture is drawn first
line=lambda s:GUIDES[s]['about'].split('. ')[0].rstrip('.')+'.'
of=lambda g:[s for s in GUIDES if GUIDES[s]['group']==g]
font=base64.b64encode((W/'public/fonts/manrope-latin.woff2').read_bytes()).decode()
names=re.search(r':root \{[\s\S]*?\n\}',(B/'brand.css').read_text()).group(0)+(B/'type.css').read_text()
BASE="@font-face{font-family:Manrope;src:url(data:font/woff2;base64,"+font+") format('woff2');font-weight:200 800}"+names+'''
*{box-sizing:border-box;min-width:0;margin:0}body{font:400 var(--body)/var(--body-line) Manrope,system-ui,sans-serif;color:var(--ink);background:#fff;padding:20px}ul{list-style:none;padding:0}
h2{font-size:var(--h2);line-height:var(--h2-line);letter-spacing:-.035em;color:var(--navy);margin:32px 0 12px}h2:first-child{margin-top:0}
h3{color:var(--navy);font-weight:700;letter-spacing:-.025em;text-wrap:balance}h3 a{color:inherit;text-decoration:none}h3 a::after{content:"";position:absolute;inset:0;border-radius:inherit}
li{position:relative}li p{color:var(--soft)}img{display:block}
.two{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
a:focus-visible{outline:0}li:has(a:focus-visible){outline:3px solid var(--gold);outline-offset:3px}
.go{flex:none;width:10px;height:10px;border:solid var(--tdk);border-width:2.5px 2.5px 0 0;transform:rotate(45deg)}
'''
h=lambda s:f'<h3><a href="#">{e(GUIDES[s]["title"])}</a></h3>'
def groups(card,gs=('start','habits','safe')):
    return ''.join(f'<h2>{e(GROUPS[g][1])}</h2><ul class="c{" one" if len(of(g))==1 else ""}">{"".join(card(s) for s in of(g))}</ul>' for g in gs)
OPT={}
# A. The picture on top, in its own colour. On a phone the picture stands on the left
OPT['a']=('A. Picture card','The picture gets its own coloured band, the title is navy, and every card in a row is the same height. On a phone the picture moves to the left.',
 'Easy to scan, colourful and still calm. Works for 1 guide or 16, and for lessons and tools later.','Still one card for each guide, so the page stays fairly long on a phone.','''
.c{display:grid;gap:12px}.c li{display:grid;grid-template-columns:104px minmax(0,1fr);border:2px solid var(--line);border-radius:20px;overflow:hidden;min-height:104px;background:#fff}
.b{display:grid;place-items:center;background:var(--t)}.b img{width:96px;height:72px}.x{padding:12px 16px;align-self:center}.c h3{font-size:var(--h5);line-height:var(--h5-line)}.c p{font-size:var(--small);line-height:var(--small-line);margin-top:4px}
.c li:hover{border-color:var(--tdk)}.c li:active{background:var(--paper)}
@media(min-width:700px){.c{grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}.c li{grid-template-columns:minmax(0,1fr);grid-template-rows:128px 1fr}.b img{width:144px;height:108px}.x{align-self:start;padding:16px 20px 20px}.c h3{font-size:var(--h4);line-height:var(--h4-line)}.c p{font-size:var(--body);line-height:var(--body-line);margin-top:8px}
.c.one{grid-template-columns:minmax(0,1fr)}.c.one li{grid-template-columns:240px minmax(0,1fr);grid-template-rows:148px}.c.one .x{align-self:center}}
''',groups(lambda s:f'<li style="--t:{tint(s)}"><div class="b">{pic(s)}</div><div class="x">{h(s)}<p class="two">{e(line(s))}</p></div></li>'))
# B. No boxes: a calm list
OPT['b']=('B. Simple list','No boxes at all: a picture, the title, one line and an arrow, with a thin line between guides.',
 'The closest to our “few boxes, a lot of space” rule, and quick to read.','Plainer. It feels like a list, so it draws people in less.','''
.c{display:grid;column-gap:36px}.c li{display:grid;grid-template-columns:72px minmax(0,1fr) 16px;gap:14px;align-items:center;min-height:88px;padding:10px 4px;border-bottom:1.5px solid var(--line);border-radius:4px}.c img{width:72px;height:54px}.c h3{font-size:var(--h5);line-height:var(--h5-line)}.c p{font-size:var(--small);line-height:var(--small-line);margin-top:2px}.c li:hover{background:var(--paper)}
@media(min-width:700px){.c{grid-template-columns:repeat(2,minmax(0,1fr))}.c.one{grid-template-columns:minmax(0,1fr)}.c li{grid-template-columns:88px minmax(0,1fr) 16px;min-height:108px}.c img{width:88px;height:66px}}
''',groups(lambda s:f'<li>{pic(s)}<div>{h(s)}<p class="two">{e(line(s))}</p></div><span class="go"></span></li>'))
# C. The question on the card, the answer under it
OPT['c']=('C. Question and answer','The question is big, and the short answer sits under it in its own mint part. The picture is small, in the corner.',
 'Says “One question each” with the card itself. People learn something before they tap.','Needs a real short answer for all 95 guides. Some lines today only describe the guide, so they must be rewritten first.','''
.c{display:grid;gap:12px}.c li{display:flex;flex-direction:column;border-radius:20px;overflow:hidden;box-shadow:inset 0 0 0 2px var(--line)}.q{display:grid;grid-template-columns:minmax(0,1fr) 72px;gap:12px;align-items:center;padding:14px 16px;flex:1}.q img{width:72px;height:54px}.c h3{font-size:var(--h4);line-height:var(--h4-line)}.c p{background:var(--wash);color:var(--ink);padding:12px 16px 14px}.c li:hover{box-shadow:inset 0 0 0 2px var(--tdk)}
@media(min-width:700px){.c{grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}.c.one{grid-template-columns:minmax(0,1fr)}.q{grid-template-columns:minmax(0,1fr) 104px;padding:18px 20px}.q img{width:104px;height:78px}.c p{padding:14px 20px 16px;min-height:78px}}
''',groups(lambda s:f'<li><div class="q">{h(s)}{pic(s)}</div><p>{e(line(s))}</p></li>'))
# D. One card for each topic
def topic(g):
    s=of(g);rows=''.join(f'<li><a href="#">{e(GUIDES[x]["title"])}</a></li>' for x in s[:3])
    return f'<section class="t" style="--t:{tint(s[0])}"><header>{pic(s[0])}<div><h3>{e(GROUPS[g][1])}</h3><p>{len(s)} guides</p></div></header><ul>{rows}</ul><a class="all" href="#">See all {len(s)}</a></section>'
OPT['d']=('D. Topic card','One card for each topic, with its first three guides and a link to the rest. Eleven cards in place of 95.',
 'The shortest page. People find their topic first, then the guide.','Each guide loses its own picture and line here. “See all” also needs a page for each topic, so it is more work.','''
.g{display:grid;gap:16px}.t{border:2px solid var(--line);border-radius:20px;overflow:hidden;display:flex;flex-direction:column}.t header{display:grid;grid-template-columns:88px minmax(0,1fr);gap:14px;align-items:center;padding:10px 16px;background:var(--t)}.t img{width:88px;height:66px}.t h3{font-size:var(--h4);line-height:var(--h4-line)}.t header p{font-size:var(--small);line-height:var(--small-line);color:var(--ink)}
.t ul{padding:4px 16px 0}.t li a{display:flex;align-items:center;min-height:48px;padding:8px 0;color:var(--navy);font-weight:600;text-decoration:none;border-bottom:1.5px solid var(--line)}.t a:hover{text-decoration:underline}.all{display:flex;align-items:center;min-height:48px;margin:0 16px 4px;color:var(--tdk);font-weight:700;margin-top:auto}a:focus-visible{outline:3px solid var(--gold)}
@media(min-width:700px){.g{grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}}
''','<h2>Pick a topic</h2><div class="g">'+''.join(topic(g) for g in GROUPS if len(of(g))>1)+'</div>')
# E and F come from the user's references of 1 January 2027: justinmind.com/ui-design/cards and a poster, “5 rules of good UI design”
OPT['e']=('E. Soft card','From your poster: a white card on a pale page, with a light shadow. Title and line on the left, a small picture in the top corner.',
 'Light and modern, very easy to read, and the words come first.','Less colour and smaller pictures, so the cards look more alike. It also needs a pale page behind it.','''
body{background:var(--paper)}.c{display:grid;gap:12px}.c li{display:grid;grid-template-columns:minmax(0,1fr) 72px;gap:4px 12px;align-content:start;background:#fff;border-radius:20px;padding:16px;box-shadow:0 2px 10px rgb(11 27 50/.08)}.c img{width:72px;height:54px;grid-area:1/2}.c h3{grid-area:1/1;align-self:center;font-size:var(--h5);line-height:var(--h5-line)}.c p{grid-column:1/-1;font-size:var(--small);line-height:var(--small-line)}.c li:hover{box-shadow:0 4px 18px rgb(11 27 50/.16)}
@media(min-width:700px){.c{grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}.c.one{grid-template-columns:minmax(0,1fr)}.c li{padding:20px;grid-template-columns:minmax(0,1fr) 80px;row-gap:10px}.c img{width:80px;height:60px;align-self:start}.c h3{font-size:20px;line-height:26px}.c p{font-size:var(--body);line-height:var(--body-line)}}
''',groups(lambda s:f'<li>{h(s)}{pic(s)}<p class="two">{e(line(s))}</p></li>'))
OPT['f']=('F. One big, then small','From the article’s news and course pages: each topic opens with one big card, the best guide to start with, and the rest are small cards. It is A’s look in two sizes.',
 'Shows where to begin, so 95 guides feel like fewer. Shorter than A on a laptop, and one family of cards for the whole site: big, small, and the same small one under “Recommended”.','Someone must choose the best first guide for each topic. Here it is simply the first in the list.','''
.c{display:grid;gap:12px}.c li{display:grid;grid-template-columns:96px minmax(0,1fr);border:2px solid var(--line);border-radius:20px;overflow:hidden;min-height:88px;background:#fff}.b{display:grid;place-items:center;background:var(--t)}.b img{width:88px;height:66px}.x{padding:10px 16px;align-self:center}.c h3{font-size:var(--h5);line-height:var(--h5-line)}.c p{display:none}
.c li:first-child{grid-template-columns:minmax(0,1fr);grid-template-rows:132px auto}.c li:first-child .b img{width:152px;height:114px}.c li:first-child .x{padding:14px 16px 16px}.c li:first-child h3{font-size:var(--h4);line-height:var(--h4-line)}.c li:first-child p{display:block;margin-top:6px}
.c li:hover{border-color:var(--tdk);box-shadow:0 4px 14px rgb(11 27 50/.1)}.c li:active{background:var(--paper)}
@media(min-width:700px){.c{grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}.c li:not(:first-child){grid-template-columns:72px minmax(0,1fr)}.c li:not(:first-child) .b img{width:68px;height:51px}.c li:not(:first-child) .x{padding:10px 8px 10px 12px}.c li:first-child{grid-row:span 3;grid-template-rows:minmax(150px,1fr) auto}.c li:first-child .b img{width:184px;height:138px}.c li:first-child .x{padding:18px 20px 20px}.c.one{grid-template-columns:minmax(0,1fr)}.c.one li:first-child{grid-row:auto;grid-template:148px/240px minmax(0,1fr)}.c.one .b img{width:160px;height:120px}}
''',groups(lambda s:f'<li style="--t:{tint(s)}"><div class="b">{pic(s)}</div><div class="x">{h(s)}<p>{e(line(s))}</p></div></li>'))
OPT['today']=('Today’s card','What is on the website now, kept here to compare. Nothing about it changes until you choose.',
 'Friendly mint, and the picture, title and line are all there.','All 95 look the same, titles are underlined like plain links, heights are uneven, and a single card leaves a hole beside it.','''
.c{display:grid;gap:12px}.c li{display:grid;grid-template-columns:84px minmax(0,1fr);column-gap:14px;align-content:start;align-items:center;background:var(--wash);border-radius:24px;padding:16px}.c li:hover{box-shadow:0 0 0 3px var(--mint)}.c img{width:84px;height:64px;object-fit:contain}.c h3{font-size:18px;letter-spacing:-.03em;line-height:1.2}.c h3 a{color:var(--tdk);text-decoration:underline}.c p{grid-column:1/-1;margin-top:10px}
@media(min-width:700px){.c{grid-template-columns:repeat(3,minmax(0,1fr));gap:22px}.c li{grid-template-columns:minmax(0,1fr);padding:22px}.c img{width:100%;height:96px;margin-bottom:8px}.c h3{font-size:21px}}
''',groups(lambda s:f'<li>{pic(s)}{h(s)}<p>{e(line(s))}</p></li>'))
OPT={k:OPT[k] for k in ('today','f','e','a','b','c','d')}
page=lambda t,css,body:f'<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{t}</title><style>{BASE}{css}</style></head><body>{body}</body></html>'
for k,(t,_,_,_,css,body) in OPT.items():(HERE/f'option-{k}.html').write_text(page(t,css,body))
RULES=[('One idea','One card, one guide: a picture, a title and, on the big one, a line. No date, no “Read more”, no second button.'),('Two sizes','Big: the best guide to start with, one for each topic. Small: all the rest, and “Recommended”.'),('Title','Navy, bold, not underlined. Two lines at most on a laptop, so up to about 40 letters.'),('Line','What people will know after reading. One sentence, two lines at most.'),('Picture','Always 4:3, always from <code>guide_icons.py</code>. The colour behind it comes from the picture.'),('Tap','The whole card opens the guide. At least 88px tall on a phone.'),('Shape','20px corners, a 2px line, 12px between cards on a phone, 16px on a laptop. All on one grid.'),('States','Mouse over: the line turns dark teal, with a light shadow. Keyboard: a gold ring. Not built yet: the usual “Coming soon” label, and no link.'),('One card alone','It takes the full width, so there is never a hole beside it.')]
fr=lambda k,w,hh:f'<div class="fr" style="aspect-ratio:{w}/{hh}"><iframe src="option-{k}.html" title="Option {k.upper()}" style="width:{w}px;height:{hh}px" data-w="{w}"></iframe></div>'
secs=''.join(f'<section><h2>{t}{" <mark>Claude’s pick</mark>" if k=="f" else ""}</h2><p>{a}</p><p><b>Good:</b> {g}<br><b>Think about:</b> {b}</p><p><a href="option-{k}.html">Open it alone</a></p><div class="sh">{fr(k,890,860)}{fr(k,390,844)}</div></section>' for k,(t,a,g,b,_,_) in OPT.items())
(HERE/'index.html').write_text(page('Cards for the money guides','''
main{max-width:1240px;margin:auto}h1{font-size:var(--h1);line-height:var(--h1-line);letter-spacing:-.04em;color:var(--navy);margin-bottom:8px}section{border-top:2px solid var(--line);margin-top:36px;padding-top:28px}main h2{margin:0 0 4px}main p{max-width:72ch;margin-bottom:10px}section a{color:var(--tdk);font-weight:700}mark{background:var(--gold);color:var(--navy);border-radius:99px;padding:3px 14px;font-size:var(--body);letter-spacing:0;vertical-align:middle;white-space:nowrap}
.sh{display:grid;grid-template-columns:minmax(0,2.35fr) minmax(0,1fr);gap:24px;align-items:start}.fr{overflow:hidden;border-radius:16px;box-shadow:0 0 0 2px var(--navy)}iframe{border:0;display:block;transform-origin:0 0}dl{display:grid;grid-template-columns:150px minmax(0,1fr);max-width:860px}dt,dd{padding:10px 0;border-bottom:1.5px solid var(--line)}dt{font-weight:700;color:var(--navy)}@media(max-width:800px){.sh{grid-template-columns:minmax(0,1fr)}dl{grid-template-columns:100px minmax(0,1fr)}}
''','<main><h1>Cards for the money guides</h1><p>Drafts only. Nothing here is on the website. They use the real guides and pictures. Today’s card comes first, then six ideas; E and F come from the two references you sent. Scroll inside each one: laptop on the left, phone on the right.</p>'+secs+'<section><h2>The standard for every card (draft, for F)</h2><p>Once you choose, these rules go in <code>docs/standards.html</code>, changed to fit your pick, so every later card looks the same.</p><dl>'+''.join(f'<dt>{a}</dt><dd>{b}</dd>' for a,b in RULES)+'</dl></section></main><script>const f=()=>document.querySelectorAll("iframe").forEach(x=>x.style.transform=`scale(${x.parentNode.clientWidth/x.dataset.w})`);f();addEventListener("resize",f)</script>'))
long=[(len(line(s)),s) for s in GUIDES];print(len(GUIDES),'guides; tints',{tint(s) for s in GUIDES},'longest title',max(len(g['title']) for g in GUIDES.values()),'longest line',max(long))
