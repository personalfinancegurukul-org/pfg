# The YouTube thumbnail for Lesson 1, "How money works". Run: python3 thumb_money.py OUT.png (1280x720). coin_end.py v2 shows it in the "Watch next" box.
import shutil,sys
from welcome import *
hero=who('t',free);eye=coin
art=re(0,0,1280,720,N)+p('M560 720C700 560 960 470 1280 440V720z',K)+'<path d="M548 720C690 552 956 458 1280 428" fill="none" stroke="'+G+'" stroke-width="6"/>'
art+=at(1058,585,.62,bank())+hero+f'<g transform="translate(700 590) scale(1.05)">{eye}</g>'
art+=re(72,72,176,54,G,27)+tx(160,110,30,'Lesson 1',N,w=700)+tx(72,268,104,'How money',P,'start')+tx(72,384,104,'works',M,'start')
art+=tx(72,470,36,'Banks, interest and the economy',"#DCE5EB",'start',600)+at(72,610,1,'<g transform="scale(1)">'+f'{REV.replace("<svg","<svg x=\"0\" y=\"-30\" width=\"60\" height=\"60\"",1)}</g>')+tx(146,612,30,f'<tspan fill="{M}">Personal</tspan><tspan fill="{G}">Finance</tspan><tspan fill="{T}">Gurukul</tspan>',P,'start')
body=f'<div class="stg" style="width:1280px;height:720px">{svg("0 0 1280 720",art,"","")}</div>'
own=js[js.index('const cl='):js.index('// ---- scene 1')]+js[js.index('const K={'):js.index('const F=(id')]
own+='''function frame(){put('f-t',930,800,1.55,-3);armTo('t',1,-92,-232,20);armTo('t',0,60,-150,20);face('t',{c:1,o:.55,look:-1,brow:1.2,eye:1.12,tilt:-6});$('lg').setAttribute('d','M-20 52L-26 82h12M16 52L22 82h12')}'''
with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
    page(os.path.relpath(tmp+'/t.html',OUT),'Thumbnail',FILM_CSS+css,body,FILM_JS+own)
    subprocess.run(['node','film.mjs',tmp+'/t.html',tmp,'9700','0','1','1280','720'],check=True)
    subprocess.run(['ffmpeg','-v','error','-y','-i',tmp+'/00000.jpg',sys.argv[1]],check=True)
