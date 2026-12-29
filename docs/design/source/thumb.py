# Makes a thumbnail in the brand's look: 1280x720, or 1080x1920 with --reel. The /publish-kit command uses it.
# Run: python3 thumb.py OUT.png "How money" "works" --tag "Lesson 1" --sub "Banks and interest" --who arnav --mood happy --place bank --coin --reel
# The last line of words is mint. Lines that are too wide are made smaller to fit.
import argparse,html
a=argparse.ArgumentParser();a.add_argument('out');a.add_argument('words',nargs='+');a.add_argument('--tag');a.add_argument('--sub')
a.add_argument('--who',default='arnav',choices=('arnav','meera','farida','gurpreet','thomas'));a.add_argument('--mood',default='happy',choices=('happy','worried','shocked','curious'))
a.add_argument('--place',choices=('home','market','bank','shelter','family','hill'));a.add_argument('--coin',action='store_true');a.add_argument('--reel',action='store_true')
opt=a.parse_args();assert len(opt.words)<4,'three lines of words at most'
import sys;sys.argv=sys.argv[:1]
import art
from welcome import *
W0,H0=(1080,1920) if opt.reel else (1280,720)
# x: left edge. The reel keeps everything that matters between y 240 and 1680, as the Instagram grid cuts off the rest
x,ty,ws,wide,fx,fy,fs,cx,cy,cs,px,py,ps=(90,390,170,900,660,2060,3.1,225,1540,1.6,215,1330,.8) if opt.reel else (72,72,118,640,935,925,2.05,680,600,1.05,1105,570,.42)
HC=D if opt.who=='farida' else K # her sleeves are the hill's teal
esc=html.escape;s=1.5 if opt.reel else 1
pic=re(0,0,W0,H0,N)+(p('M0 1500C260 1330 700 1270 1080 1250V1920H0z',HC)+ln('M0 1488C260 1318 700 1258 1080 1238',G,8) if opt.reel else p('M560 720C700 560 960 470 1280 440V720z',HC)+ln('M548 720C690 552 956 458 1280 428',G,6))
if opt.place:pic+=at(px,py,ps,getattr(art,opt.place)())
pic+=who('t',free if opt.who=='arnav' else FIG[opt.who])
if opt.coin:pic+=at(cx,cy,cs,coin)
if opt.tag:pic+=f'<rect id="tb" x="{x}" y="{ty}" height="{54*s}" rx="{27*s}" fill="{G}"/><text id="tt" x="{x+28*s}" y="{ty+38*s}" font-size="{30*s}" font-weight="700" fill="{N}">{esc(opt.tag)}</text>'
pic+=''.join(f'<text class="w" x="{x}" font-weight="800" fill="{M if i and i==len(opt.words)-1 else P}">{esc(w)}</text>' for i,w in enumerate(opt.words))
if opt.sub:pic+=f'<text id="sb" x="{x}" font-size="{36*s*(.9 if opt.reel else 1)}" font-weight="600" fill="#DCE5EB">{esc(opt.sub)}</text>'
lt=250 if opt.reel else x # the logo's top; the reel's grid cuts off anything above 240
# logo, name and tagline always go together, in the top right corner, as far from the top and right as the words are from the left (the user, 30 December 2026). frame() moves them there
dot=f'<tspan fill="{G}"> • </tspan>'
pic+='<g id="lk">'+REV.replace('<svg','<svg x="0" y="0" width="84" height="84"',1)+tx(98,46,36,f'<tspan fill="{M}">Personal</tspan><tspan fill="{G}">Finance</tspan><tspan fill="{T}">Gurukul</tspan>',P,'start')+tx(99,77,25,f'Learn{dot}Experiment{dot}Grow',P,'start',600)+'</g>'
MOOD=dict(happy=dict(c=1,o=.55,brow=1.2,eye=1.12,tilt=-6),worried=dict(c=-.8,o=.12,wor=1,brow=.6,eye=1.12,tilt=6),shocked=dict(c=-.6,o=.75,brow=.8,eye=1.35,wor=.8),curious=dict(c=.5,o=.08,brow=1.1,eye=1.05,tilt=8))[opt.mood]
HANDS=dict(happy='armTo("t",1,-92,-232,20);armTo("t",0,60,-150,20)',worried='armTo("t",1,-44,-250,30);armTo("t",0,46,-250,30)',shocked='armTo("t",1,-46,-238,34);armTo("t",0,46,-238,34)',curious='armTo("t",1,-20,-216,34);armTo("t",0,32,-130,12)')[opt.mood] if opt.who=='arnav' else '' if opt.who=='thomas' else f'raise("t",{.95 if opt.mood in ("happy",) else .1},"{opt.who}")'
own=js[js.index('const cl='):js.index('// ---- scene 1')]+f'''function frame(){{put('f-t',{fx},{fy},{fs},-2);{HANDS};face('t',{json.dumps(dict(MOOD,look=-1))});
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
