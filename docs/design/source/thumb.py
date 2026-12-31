# Makes a thumbnail in the brand's look: 1280x720, or 1080x1920 with --reel. The /publish-kit command uses it.
# Run: python3 thumb.py OUT.png "How money" "works" --tag "Lesson 1" --sub "Banks and interest" --who arnav --mood happy --place bank --coin --reel
# Cream, with the last line of words in teal; --navy gives the older dark look, with mint. Lines that are too wide are made smaller to fit.
import argparse,html
a=argparse.ArgumentParser();a.add_argument('out');a.add_argument('words',nargs='+');a.add_argument('--tag');a.add_argument('--sub')
a.add_argument('--who',default='arnav',choices=('arnav','meera','farida','gurpreet','thomas'));a.add_argument('--mood',default='happy',choices=('happy','worried','shocked','curious'))
a.add_argument('--place',choices=('home','market','bank','shelter','family','hill'));a.add_argument('--coin',action='store_true');a.add_argument('--reel',action='store_true')
a.add_argument('--sack',help='a word on the heavy sack Arnav holds up');a.add_argument('--day',help='a January page with this day');a.add_argument('--glass',action='store_true',help='Meera looks through her magnifying glass');a.add_argument('--board',help='words on a blackboard; Arnav puts a hand up');a.add_argument('--navy',action='store_true',help='the older dark look; cream is the standard since 30 December 2026')
a.add_argument('--rival',nargs=2,metavar=('LEFT','RIGHT'),help='Gurpreet stands on the right with a trophy; the two texts go on the friends')
a.add_argument('--dominoes',action='store_true',help='three dominoes, prices, banks and EMI, fall towards the friend')
opt=a.parse_args();assert not opt.dominoes or not (opt.reel or opt.coin or opt.rival or opt.sack or opt.board or opt.glass),'the dominoes are for a plain wide thumbnail'
assert not opt.rival or opt.who!='gurpreet' and not (opt.reel or opt.coin or opt.sack or opt.board or opt.glass),'the rival is for a plain wide thumbnail'
assert len(opt.words)<4,'three lines of words at most';assert not opt.sack or opt.who=='arnav' and not opt.reel,'the sack is for Arnav on a wide thumbnail'
assert not opt.glass or opt.who=='meera' and not opt.reel,'the magnifying glass is for Meera on a wide thumbnail'
assert not opt.board or opt.who=='arnav' and not opt.reel and not opt.sack,'the board is for Arnav on a wide thumbnail'
import sys;sys.argv=sys.argv[:1]
import art
from welcome import *
from house import sack
W0,H0=(1080,1920) if opt.reel else (1280,720)
# x: left edge. The reel keeps everything that matters between y 240 and 1680, as the Instagram grid cuts off the rest
x,ty,ws,wide,fx,fy,fs,cx,cy,cs,px,py,ps=(90,390,170,900,660,2060,3.1,225,1540,1.6,215,1330,.8) if opt.reel else (72,72,118,640,935,925,2.05,680,600,1.05,1105,570,.42)
HC=D if opt.who=='farida' else K # her sleeves are the hill's teal
BG,W1,W2,W3=(CR,N,K,D) if (not opt.navy) else (N,P,M,'#DCE5EB') # background, words, last line, small line
if opt.sack:fx,fy,fs=1010,960,1.75
if opt.dominoes:fx,fy,fs,ws,wide=1075,985,2.1,128,700
if opt.rival:fx,fy,fs,ws,wide=690,985,2,150,540
esc=html.escape;s=1.5 if opt.reel else 1
pic=re(0,0,W0,H0,BG)+(p('M0 1500C260 1330 700 1270 1080 1250V1920H0z',HC)+ln('M0 1488C260 1318 700 1258 1080 1238',G,8) if opt.reel else p('M560 720C700 560 960 470 1280 440V720z',HC)+ln('M548 720C690 552 956 458 1280 428',G,6))
if opt.place:pic+=at(px,py,ps,getattr(art,opt.place)())
pic+=who('t',free if opt.who=='arnav' else FIG[opt.who])
if opt.dominoes:
    RD='#D9684A'
    tag=p('M-44 -96L0 -140L44 -96V-20a10 10 0 01-10 10H-34a-10 10 0 01-10 -10z',RD)+ci(0,-108,9,CR)+tx(0,-30,56,'₹',P)
    bank=p('M-62 -92L0 -138L62 -92z',F)+''.join(re(q,-84,18,56,F) for q in(-50,-9,32))+re(-62,-26,124,16,F)
    house=p('M-66 -76L0 -138L66 -76z',K)+re(-48,-78,96,68,P)+re(-14,-50,28,40,K)
    for q,(X,A,w,g,c,f) in enumerate(((265,24,'PRICES',tag,N,P),(510,17,'BANKS',bank,G,N),(752,10,'EMI',house,RD,P))):pic+=at(X,712,1.1,f'<g transform="rotate({A})">{re(-172,-262,172,262,c,20)}{at(-86,-84,1,re(-72,-152,144,150,CR,14)+at(0,2,.95,g))}{tx(-86,-26,42,w,f)}</g>')
if opt.rival:
    from m01_2_boxes import NEW
    pill=lambda x,t,c,f:re(x-140,580,280,84,c,42)+tx(x,641,58,esc(t),f)
    pic+=who('r',FIG['gurpreet'])+at(872,452,1.08,NEW['trophy'])+pill(fx,opt.rival[0],N,P)+pill(1085,opt.rival[1],G,N)
if opt.sack:pic+=at(fx-20,fy-336*fs,2.5,sack(0,0).replace('EMI',esc(opt.sack)))
if opt.glass:pic+=at(fx+22*fs,fy-273*fs,fs*1.05,lens('mg',f'{ln("M-12 -15q12 -9 24 0",N,5)}<ellipse cx="-2" cy="3" rx="11" ry="14" fill="{N}"/>{ci(2,-3,4,P)}'))
if opt.board:pic+=re(x,432,500,216,F,16)+re(x,432,500,208,G,16)+re(x+14,446,472,180,K,8)+tx(x+250,562,84,esc(opt.board),G)+re(x+350,626,70,9,P,4) # the board from the welcome video
if opt.day:pic+=at(585,470,.9,f'<g transform="rotate(-6)">{re(6,8,210,210,D,24)}{re(0,0,210,210,P,24)}{re(0,0,210,62,"#D9684A",24)}{re(0,36,210,26,"#D9684A")}{tx(105,45,36,"JAN",P)}{tx(105,172,118,esc(opt.day),N)}</g>') # the page from the New Year video
if opt.coin:pic+=at(cx,cy,cs,coin)
if opt.tag:pic+=f'<rect id="tb" x="{x}" y="{ty}" height="{54*s}" rx="{27*s}" fill="{G}"/><text id="tt" x="{x+28*s}" y="{ty+38*s}" font-size="{30*s}" font-weight="700" fill="{N}">{esc(opt.tag)}</text>'
pic+=''.join(f'<text class="w" x="{x}" font-weight="800" fill="{W2 if i and i==len(opt.words)-1 else W1}">{esc(w)}</text>' for i,w in enumerate(opt.words))
if opt.sub:pic+=f'<text id="sb" x="{x}" font-size="{36*s*(.9 if opt.reel else 1)}" font-weight="600" fill="{W3}">{esc(opt.sub)}</text>'
lt=250 if opt.reel else x # the logo's top; the reel's grid cuts off anything above 240
# logo, name and tagline always go together, in the top right corner, as far from the top and right as the words are from the left (the user, 30 December 2026). frame() moves them there
dot=f'<tspan fill="{G}"> • </tspan>'
pic+='<g id="lk">'+(next(v for v in sv if 'Golden Guru mark"' in v) if (not opt.navy) else REV).replace('<svg','<svg x="0" y="0" width="84" height="84"',1)+tx(98,46,36,f'<tspan fill="{N if (not opt.navy) else M}">Personal</tspan><tspan fill="{F if (not opt.navy) else G}">Finance</tspan><tspan fill="{T}">Gurukul</tspan>',P,'start')+tx(99,77,25,f'Learn{dot}Experiment{dot}Grow',W1,'start',600)+'</g>'
MOOD=dict(happy=dict(c=1,o=.55,brow=1.2,eye=1.12,tilt=-6),worried=dict(c=-.8,o=.12,wor=1,brow=.6,eye=1.12,tilt=6),shocked=dict(c=-.6,o=.75,brow=.8,eye=1.35,wor=.8),curious=dict(c=.5,o=.08,brow=1.1,eye=1.05,tilt=8))[opt.mood]
HANDS=dict(happy='armTo("t",1,-92,-232,20);armTo("t",0,60,-150,20)',worried='armTo("t",1,-44,-250,30);armTo("t",0,46,-250,30)',shocked='armTo("t",1,-46,-238,34);armTo("t",0,46,-238,34)',curious='armTo("t",1,-20,-216,34);armTo("t",0,32,-130,12)')[opt.mood] if opt.who=='arnav' else '' if opt.who=='thomas' else f'raise("t",{.95 if opt.mood in ("happy",) else .1},"{opt.who}")'
if opt.sack:HANDS='armTo("t",1,-56,-338,22);armTo("t",0,56,-338,22)'
if opt.board:HANDS='armTo("t",1,-74,-318,20);armTo("t",0,32,-130,12)'
if opt.glass:HANDS='raise("t",1,"meera")'
if opt.dominoes and opt.who!='arnav':HANDS=f'raise("t",.9,"{opt.who}")'
if opt.rival:HANDS+=''';put('f-r',1085,985,2,2);raise('r',.95,'gurpreet');face('r',{c:1,o:.5,brow:1.2,eye:1.1,tilt:-4,look:-1})'''
if any('ऀ'<=c<='ॿ' for c in ' '.join(opt.words)):from m01_2_boxes_hi import FACE;css+=FACE+'.stg text{font-family:Manrope,Mukta,sans-serif!important;letter-spacing:-.01em!important}' # Hindi words
own=js[js.index('const cl='):js.index('// ---- scene 1')]+f'''function frame(){{put('f-t',{fx},{fy},{fs},-2);{HANDS};face('t',{json.dumps(dict(MOOD,look=1 if opt.rival else -1))});
const w=[...document.querySelectorAll('.w')],fit=(e,z,m)=>{{e.setAttribute('font-size',z);const b=e.getComputedTextLength();if(b>m){{z*=m/b;e.setAttribute('font-size',z)}}return z}};
const z=Math.min(...w.map(e=>fit(e,{ws},{wide})));let y={ty+(64*s if opt.tag else 0)}+z;w.forEach(e=>{{e.setAttribute('font-size',z);e.setAttribute('y',y);y+=z*1.08}});
const sb=$('sb');if(sb){{fit(sb,+sb.getAttribute('font-size'),{wide});sb.setAttribute('y',y-z*.35+{8*s})}}
const lk=$('lk'),b=lk.getBBox(),k={.8*s};lk.setAttribute('transform',`translate(${{{W0-x}-(b.x+b.width)*k}} ${{{lt}-b.y*k}}) scale(${{k}})`);
const tt=$('tt');if(tt)$('tb').setAttribute('width',tt.getComputedTextLength()+{56*s});if($('lg'))$('lg').setAttribute('d','M-20 52L-26 82h12M16 52L22 82h12')}}'''
with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
    page(os.path.relpath(tmp+'/t.html',OUT),'Thumbnail',FILM_CSS+css,f'<div class="stg" style="width:{W0}px;height:{H0}px">{svg(f"0 0 {W0} {H0}",pic,"","")}</div>',FILM_JS+own)
    subprocess.run(['node','film.mjs',tmp+'/t.html',tmp,str(20000+os.getpid()%20000),'0','1',str(W0),str(H0)],check=True)
    subprocess.run(['ffmpeg','-v','error','-y','-i',tmp+'/00000.jpg',opt.out],check=True)
print(opt.out)
