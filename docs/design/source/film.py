# Shared by the videos (welcome.py, clips.py): the characters with moving parts, and render(), which makes an mp4
# the same way as the other channel videos: 1920x1080, 30 frames a second, 48 kHz stereo. Needs ffmpeg, node and Chrome.
import array,os,subprocess,tempfile
from pages import *
FPS,RATE=30,48000
def pcm(n,rate):return array.array('h',subprocess.run(['ffmpeg','-v','error','-i',f'voice/{n}.mp3','-ac','1','-ar',str(rate),'-f','s16le','-'],capture_output=True,check=True).stdout)
# the approved drawings, with the parts that move marked: eyes, mouth, head
SMILE='M-9 -40q11 4 22 0q-2 12 -11 12t-11 -12z';GSM='M-10 -33q12 4 24 0q-2 11 -12 11t-12 -11z'
def alive(g,neck):
    d,x,y,w=(GSM,-10,-33,24) if GSM in g else (SMILE,-9,-40,22)
    old=p(d,P);assert g.count(old)==1 and g.count('ry="4.800"')==2
    g=g.replace(old,f'<g class="mo" data-x="{x}" data-y="{y}" data-w="{w}">{p(d,"#5A1F1F")}{p(d,P)}</g>').replace('ry="4.800"','ry="4.800" class="ey"')
    o=f'<g transform="translate(0 {neck}) scale(1 1)">';i=g.index(o)+len(o);n=1
    for m in R.finditer(r'<(/?)g\b',g[i:]):
        n+=-1 if m[1] else 1
        if not n:return g[:i]+'<g class="hd">'+g[i:i+m.start()]+'</g>'+g[i+m.start():]
WORRY=[ln(f'M{x} -74q7 -5 14 0',N,3.6) for x in(-18,8)]
# Meera, Farida and Gurpreet are drawn with one arm raised. Here that arm rests, and goes up only while they talk.
# up / rest: shoulder, bend, wrist, then the sleeve's bend and end, then the hand and its turn
def limb(v,skin,sleeve,w,hand,extra):
    a,b,c,d,e,f,g,h,i,j,x,y,t=v;m=f'transform="translate({x} {y}) rotate({t})"'
    return f'<g class="ah" {m}>{hand}</g>'+ln(f'M{a} {b}Q{c} {d} {e} {f}',skin,17 if g else w)+(ln(f'M{a} {b}Q{g} {h} {i} {j}',sleeve,w+3) if g else '')+f'<g class="ah" {m}>{extra}</g>'
MS,FS,GS='#C48A5E','#A56D47','#B57A4F'
ARM=dict(
meera=(arm('M36 -188Q62 -200 62 -222',MS,MS,62,-230,17,'M36 -190Q46 -190 52 -197')+ln('M55 -214q7 3 14 0',G,5),
 (36,-188,62,-200,62,-222,46,-190,52,-197,62,-230,0),(36,-188,66,-160,54,-122,50,-176,56,-164,51,-114,197),(MS,MS,17,ci(0,0,11,MS),ln('M-7 16q7 3 14 0',G,5))),
farida=(arm('M37 -190Q74 -188 74 -230',K,FS,75,-243)+ln('M70 -240L84 -270',G,6),
 (37,-190,74,-188,74,-230,0,0,0,0,75,-243,0),(37,-190,74,-160,54,-128,0,0,0,0,46,-118,212),(K,K,25,ci(0,0,11,FS),ln('M-5 3L9 -27',G,6))),
gurpreet=(arm('M-38 -190Q-72 -182 -74 -224','#FFF3D6',GS,-74,-234,21,'M-38 -190Q-56 -186 -64 -196')+ln('M-81 -216q7 3 14 0',L,5)+at(-75,-238,1,'<g transform="rotate(-8)">'+p('M-11 -8h22v12a11 10 0 01-22 0z',GS)+ln('M-8 -8L-11 -24M-2.700 -9L-3.500 -29M2.900 -9L4 -28M8 -8L11 -22',GS,5.6)+ln('M9 2L19 -8',GS,6)+'</g>'),
 (-38,-190,-72,-182,-74,-224,-56,-186,-64,-196,-74,-234,0),(-38,-190,-62,-160,-60,-122,-50,-176,-53,-164,-60,-112,-183),
 (GS,'#FFF3D6',21,ci(0,0,11,GS),ln('M-7 18q7 3 14 0',L,5)+at(-1,-4,1,'<g transform="rotate(-8)">'+p('M-11 -8h22v12a11 10 0 01-22 0z',GS)+ln('M-8 -8L-11 -24M-2.700 -9L-3.500 -29M2.900 -9L4 -28M8 -8L11 -22',GS,5.6)+ln('M9 2L19 -8',GS,6)+'</g>'))))
def rest(k,g):
    old,up,dn,look=ARM[k];assert g.count(old)==1,k
    return g.replace(old,f'<g class="arm">{limb(dn,*look)}</g>')
X=dict(arnav=220,meera=510,farida=800,gurpreet=1090,thomas=1380)
ar=alive(aarav(0),-206)
for i,b in enumerate(WORRY):assert ar.count(b)==1;ar=ar.replace(b,f'<g class="bw{i}">{b}</g>')
FIG=dict(arnav=ar,meera=rest('meera',alive(meera(),-202)),farida=rest('farida',alive(farida(),-204)),gurpreet=rest('gurpreet',alive(gurpreet(),-206)),thomas=alive(thomas(),-206))
S0='#4A5F73'
def tx(x,y,s,t,f=N,a='middle',w=800):return f'<text x="{x}" y="{y}" font-size="{s}" font-weight="{w}" text-anchor="{a}" fill="{f}">{t}</text>'
view=''.join(at(i*1600,0,1,p('M0 470C200 380 420 400 640 450S1200 360 1600 470V640H0z',M)+p('M0 540C260 470 500 500 800 530S1300 470 1600 540V640H0z',T)+''.join(at(120+j*330,560,1.1,tree(0,130)) for j in range(5))+at(620,560,.55,home())+at(1340,560,.5,bank())) for i in (0,1))
wins=((40,500),(560,480),(1060,500))
coach=re(0,0,1600,900,'#CFE3EA')+'<clipPath id="wn">'+''.join(re(x,150,w,430,N,34) for x,w in wins)+'</clipPath><g clip-path="url(#wn)">'+re(0,0,1600,900,'#F8E3B0')+ci(1240,270,64,G)+f'<g class="mv">{view}</g></g>'
coach+=''.join(f'<rect x="{x}" y="150" width="{w}" height="430" rx="34" fill="none" stroke="{K}" stroke-width="16"/>' for x,w in wins)+re(0,640,1600,260,'#9CC4C6')+re(0,632,1600,14,K)
coach+=re(0,84,1600,14,F,4)+re(120,26,150,60,K,12)+re(300,40,110,46,G,10)+re(900,22,170,64,T,12)+re(1380,40,120,46,F,10)
coach+=''.join(f'<g class="hn" style="transform-origin:{x}px 98px">{ln(f"M{x} 98v40",N,6)}<circle cx="{x}" cy="158" r="20" fill="none" stroke="{G}" stroke-width="8"/></g>' for x in(345,650,955,1260))
cast=''.join(at(x,945,1.75,f'<g class="fg" id="f-{k}">{FIG[k]}</g>') for k,x in X.items())
seat=re(-20,838,1640,80,K)+re(-20,832,1640,12,G)
# the rails stay still while the train drives forward, to the right (its headlight is on the right)
RAIL=ln('M0 30H1440','#2c4562',6)+''.join(ln(f'M{x} 22v16','#2c4562',6) for x in range(10,1440,46));assert RAIL in TRN
out=re(0,0,1600,900,N)+STAR+ci(1330,150,56,G)+at(0,640,1.12,city(1440,5))+p('M0 640C300 600 700 660 1000 625S1500 640 1600 610V900H0z',K)+at(0,760,1.12,RAIL+f'<g class="tn">{R.sub("</?svg[^>]*>","",TRN.replace(RAIL,""))}</g>')+re(0,800,1600,100,D)
for k in ARM:out=rest(k,out)
# for the scenes with the logo: the ground, the rails, the train on its own (hands down) and the logo mark
ground=p('M0 640C300 600 700 660 1000 625S1500 640 1600 610V900H0z',K)
rails=ln('M0 0H1600','#2c4562',6)+''.join(ln(f'M{x} -8v16','#2c4562',6) for x in range(10,1600,46))
tr=R.sub('</?svg[^>]*>','',TRN.replace(RAIL,''))
for k in ARM:tr=rest(k,tr) # hands down
mark=R.sub('</?svg[^>]*>','',REV)
FILM_CSS='''
body{margin:0;background:var(--navy);overflow:hidden}.stg{position:relative;width:1920px;height:1080px;overflow:hidden}.stg>svg{display:block;width:100%;height:100%}.stg text{font-family:Manrope,sans-serif;letter-spacing:-.03em}
.ey,.hd,.fg{transform-box:fill-box;transform-origin:50% 50%}.hd{transform-origin:50% 100%;transition:transform .18s}.fg{transform-origin:50% 100%}.ey{animation:bl 4.4s infinite}#f-meera .ey{animation-delay:-1.3s}#f-farida .ey{animation-delay:-2.6s}#f-gurpreet .ey{animation-delay:-3.4s}#f-thomas .ey{animation-delay:-.6s}@keyframes bl{0%,95%,100%{transform:none}97.5%{transform:scaleY(.1)}}
.fg{animation:sw 3.2s ease-in-out infinite alternate}#f-meera,#f-gurpreet{animation-delay:-1.6s}@keyframes sw{from{transform:rotate(-.7deg)}to{transform:rotate(.7deg)}}.hn{animation:sh 1.6s ease-in-out infinite alternate}@keyframes sh{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}
.bw0,.bw1{transform-box:fill-box;transform-origin:50% 50%;transition:transform .3s}.sad .bw0{transform:rotate(-16deg)}.sad .bw1{transform:rotate(16deg)}
'''
FILM_JS='''
const $=i=>document.getElementById(i),ARM=__A__;
// the mouth keeps its smile shape and opens as the voice gets louder
const mouth=(k,v)=>{const m=document.querySelector('#f-'+k+' .mo');if(!m)return;const {x,y,w}=m.dataset,h=v==null?12:2.5+v*1.7,d=q=>`M${x} ${y}q${w/2} 4 ${w} 0q-2 ${q} ${-w/2} ${q}t${-w/2} ${-q}z`,[a,b]=m.children;a.setAttribute('d',d(h));b.setAttribute('d',d(v==null?12:Math.min(h,4.5)));document.querySelector('#f-'+k+' .hd').style.transform=v==null?'':`rotate(${(v-4)*.45}deg) translateY(${-v*.25}px)`};
// an arm goes up while its owner talks, sways a little with the words, then comes back down
const lift={};function arms(t,who){for(const k in ARM){const to=who==k?.93+.07*Math.sin(t*3.8):0,v0=lift[k]=(lift[k]||0)+(to-(lift[k]||0))*.24;
 const [u,d]=ARM[k],[a,b,c,e,f,g,h,j,l,m,x,y,q]=u.map((v,n)=>+(d[n]+(v-d[n])*v0).toFixed(2)),G=document.querySelector('#f-'+k+' .arm'),P=G.querySelectorAll(':scope>path');
 P[0].setAttribute('d',`M${a} ${b}Q${c} ${e} ${f} ${g}`);if(P[1])P[1].setAttribute('d',`M${a} ${b}Q${h} ${j} ${l} ${m}`);G.querySelectorAll('.ah').forEach(z=>z.setAttribute('transform',`translate(${x} ${y}) rotate(${q})`))}}
// moves every CSS movement by exactly one frame
const seen=new WeakSet();function step(){for(const a of document.getAnimations()){if(!seen.has(a)){seen.add(a);a.pause();a.currentTime=0;continue}const c=a.currentTime+1000/__FPS__;if(a instanceof CSSTransition&&c>=a.effect.getComputedTiming().endTime)a.finish();else a.currentTime=c}}
'''.replace('__A__',json.dumps({k:v[1:3] for k,v in ARM.items()})).replace('__FPS__',str(FPS))
# js must define frame(number). sounds: (first sample, one-channel samples), added together
# music: a file played under them in stereo; it gets quieter while somebody speaks and fades out at the end. level: its loudness (the voice is -16)
def render(to,title,css,body,js,frames,sounds,music=None,level=-17,port=9400,size=(1920,1080)):
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
        html=tmp+'/film.html';page(os.path.relpath(html,OUT),title,FILM_CSS+css,body,FILM_JS+js)
        mix=array.array('h',bytes(2*(frames*RATE//FPS)))
        for k,a in sounds:
            a=a[:len(mix)-k];mix[k:k+len(a)]=array.array('h',(max(-32768,min(32767,x+y)) for x,y in zip(a,mix[k:k+len(a)])))
        open(tmp+'/sound.raw','wb').write(mix.tobytes())
        n=min(8,frames//40);cut=[frames*k//n for k in range(n+1)]
        jobs=[subprocess.Popen(['node','film.mjs',html,tmp,str(port+k),str(cut[k]),str(cut[k+1]),*map(str,size)]) for k in range(n)]
        assert not any([j.wait() for j in jobs]),'some frames could not be drawn'
        end=frames/FPS
        duck=['-i',music,'-filter_complex',f'[1:a]pan=stereo|c0=c0|c1=c0,asplit[v][k];[2:a]loudnorm=I={level}:TP=-2:LRA=9,aresample={RATE},asetpts=N/SR/TB,apad=whole_dur={end},atrim=0:{end},afade=t=out:st={end-.7}:d=0.7[m];[m][k]sidechaincompress=threshold=.02:ratio=2.2:attack=30:release=300[d];[v][d]amix=inputs=2:normalize=0,volume=-2.5dB,alimiter=limit=.85:level=0[a]','-map','0:v','-map','[a]'] if music else []
        # keep the sound stereo: ffmpeg 9.1's aac gets stuck on one-channel sound at 192k
        subprocess.run(['ffmpeg','-v','error','-y','-framerate',str(FPS),'-i',tmp+'/%05d.jpg','-f','s16le','-ar',str(RATE),'-ac','1','-i',tmp+'/sound.raw',*duck,'-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-x264-params','colorprim=bt709:transfer=bt709:colormatrix=bt709','-crf','17','-preset','medium','-c:a','aac','-ac','2','-b:a','192k','-video_track_timescale','15360','-movflags','+faststart','-shortest',to],check=True,stdin=subprocess.DEVNULL)
    print(f'built {os.path.basename(to)}, {frames/FPS:.0f} seconds')
