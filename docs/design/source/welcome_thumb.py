# The first welcome video's lotus thumbnail in the light look, 1280x720 (thumb.py makes all the others).
# Run: python3 -B welcome_thumb.py OUT.png [--corner]   --corner: logo, name and tagline small in the top right, as on the other thumbnails
import sys
OUTPNG,CORNER=sys.argv[1],'--corner' in sys.argv;sys.argv=sys.argv[:1]
from welcome import *
mark=lambda x,y,z:next(v for v in sv if 'Golden Guru mark"' in v).replace('<svg',f'<svg x="{x}" y="{y}" width="{z}" height="{z}"',1)
span=lambda c,t:f'<tspan fill="{c}">{t}</tspan>'
row=lambda y,z,w,f,t,sp=-.045:f'<text x="72" y="{y}" font-size="{z}" font-weight="{w}" fill="{f}" style="letter-spacing:{sp}em">{t}</text>'
pic=re(0,0,1280,720,CR)+p('M760 720C880 575 1060 465 1280 440V720z',M)+ln('M748 720C870 567 1056 453 1280 428',G,6)+mark(785,190,470)
pic+=re(72,51,198,47,G,23.5)+f'<text x="171" y="82" font-size="23" font-weight="700" text-anchor="middle" fill="{N}">NEW CHANNEL</text>'
pic+=row(154,27,800,K,'START HERE',.09)+row(253,86,800,N,'Welcome to')+row(342,86,800,N,'Personal'+span(F,'Finance'))+row(431,86,800,K,'Gurukul')
if CORNER:
    dot=span(G,' • ')
    pic+='<g id="lk">'+mark(0,0,84)+tx(98,46,36,span(N,'Personal')+span(F,'Finance')+span(T,'Gurukul'),N,'start')+tx(99,77,25,f'Learn{dot}Experiment{dot}Grow',N,'start',600)+'</g>'
else:pic+=row(500,33,800,K,'Learn • Experiment • Grow',.05)
own="function frame(){const l=document.getElementById('lk');if(l){const b=l.getBBox();l.setAttribute('transform',`translate(${1208-(b.x+b.width)*.8} ${72-b.y*.8}) scale(.8)`)}}"
with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
    page(os.path.relpath(tmp+'/t.html',OUT),'Thumbnail',FILM_CSS+css,f'<div class="stg" style="width:1280px;height:720px">{svg("0 0 1280 720",pic)}</div>',FILM_JS+own)
    subprocess.run(['node','film.mjs',tmp+'/t.html',tmp,str(20000+os.getpid()%20000),'0','1','1280','720'],check=True)
    subprocess.run(['ffmpeg','-v','error','-y','-i',tmp+'/00000.jpg',OUTPNG],check=True)
