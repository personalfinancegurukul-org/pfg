# The intro and the end screen for every YouTube video. Builds youtube-intro.mp4 and youtube-end.mp4 in docs/Lessons (no voiceover)/Basic. Run: python3 clips.py
# On YouTube, put the video box and the Subscribe button over the two empty places (Editor, End screen).
# The voice and the music (voice/clip-*.mp3) were made in ElevenLabs.
from film import *
SHARED='''
.word{position:absolute;left:0;right:0;text-align:center;font:800 118px/1 Manrope,sans-serif;letter-spacing:-.04em}
.say{position:absolute;left:0;right:0;top:64px;text-align:center;font:800 78px/1.1 Manrope,sans-serif;letter-spacing:-.035em;color:#fff;margin:0}
.fade{position:absolute;inset:0;background:var(--navy)}
'''
# ---- intro, 6.5 seconds: the moon comes down and becomes the gold dot of the logo, then the petals open
scene=svg('0 0 1600 900',re(0,0,1600,900,N)+STAR+at(0,765,1.12,city(1440,5))+ground+re(0,812,1600,88,D)+at(0,812,1,rails)+at(210,788,.82,f'<g class="go">{tr}</g>')+at(686,36,1.9,f'<g class="mk">{mark}</g>'),'','')
css=SHARED+'''
.go{animation:go 6.5s cubic-bezier(.12,.72,.3,1) both}@keyframes go{from{transform:translateX(-1750px)}to{transform:none}}
.mk>g path{transform-origin:60px 100px;animation:pt .7s both cubic-bezier(.3,1.4,.5,1)}.mk>g path:nth-child(5){animation-delay:.7s}.mk>g path:nth-child(3),.mk>g path:nth-child(4){animation-delay:.82s}.mk>g path:nth-child(1),.mk>g path:nth-child(2){animation-delay:.94s}@keyframes pt{from{transform:scale(0)}to{transform:none}}
.mk>circle{transform-origin:60px 19px;animation:mn .9s both cubic-bezier(.5,0,.2,1)}@keyframes mn{from{transform:translate(330px,40px) scale(2.9)}to{transform:none}}
.mk>path{transform-origin:60px 109px;animation:ba .5s 1.05s both}@keyframes ba{from{transform:scaleX(0)}to{transform:none}}
.word{top:352px;animation:up .4s 1s both cubic-bezier(.2,.8,.3,1)}@keyframes up{from{opacity:0;transform:translateY(34px)}to{opacity:1;transform:none}}
.tag{position:absolute;left:0;right:0;top:500px;display:flex;justify-content:center;align-items:center;gap:26px;font:700 46px/1 Manrope,sans-serif;color:#fff}.tag *{animation:up .4s both cubic-bezier(.2,.8,.3,1)}.tag i{width:12px;height:12px;border-radius:9px;background:var(--gold)}
.fade{animation:fd .35s 6.15s both}@keyframes fd{from{opacity:0}to{opacity:1}}
'''
tag=''.join(f'<{e} style="animation-delay:{d}s">{t}</{e}>' for e,d,t in(('span',2.93,'Learn'),('i',3.4,''),('span',3.65,'Experiment'),('i',4.4,''),('span',4.65,'Grow'))) # as each word is said
say=lambda *l:[(int(t*RATE),pcm(n,RATE)) for t,n in l]
render('../../Lessons (no voiceover)/Basic/youtube-intro.mp4','Intro',css,f'<div class="stg">{scene}<div class="word">{WM}</div><div class="tag">{tag}</div><div class="fade"></div></div>','function frame(f){step()}',int(6.5*FPS),say((1.08,'clip-intro')),'voice/clip-music-intro.mp3',-26)

# ---- end screen, 20 seconds: empty places for YouTube's own video box and Subscribe button
SAY=('Thanks for watching!','Got a question? Ask in the comments','See you in the next one!')
who=''.join(at(x,1010,1.12,f'<g class="fg" id="f-{k}">{FIG[k]}</g>') for k,x in X.items())
dash=lambda d:f'<path d="{d}" fill="{D}" stroke="{M}" stroke-width="5"/>'
scene=svg('0 0 1600 900',re(0,0,1600,900,N)+STAR+p('M0 700C200 640 420 660 640 690S1200 630 1600 690V900H0z','#1b3654')+tx(465,186,34,'Watch next',M)+tx(1190,186,34,'Subscribe',M)
    +dash('M145 208h640a22 22 0 0122 22v352a22 22 0 01-22 22h-640a22 22 0 01-22 -22v-352a22 22 0 0122 -22z')+dash('M1190 226a160 160 0 010 320a160 160 0 010 -320z')+who+re(0,846,1600,54,N)+tx(800,882,26,'For learning only. Not investment advice.','#c9d7e2',w=600),'','')
css=SHARED+'''
.say{opacity:0}.say:nth-of-type(1){animation:s 7s both}.say:nth-of-type(2){animation:s 7s 6.6s both}.say:nth-of-type(3){animation:s 7.4s 13.2s both}@keyframes s{0%{opacity:0;transform:translateY(24px)}6%,94%{opacity:1;transform:none}100%{opacity:0;transform:none}}
.fade{animation:fd 20s linear both}@keyframes fd{0%,100%{opacity:1}2%,97.5%{opacity:0}}
'''
# Gurpreet waves hello, Farida points at the comments line, Meera waves goodbye; the rest of the time arms are down
js='function frame(f){const t=f/__F__;arms(t*1.6,t<4?"gurpreet":t>7&&t<11?"farida":t>14&&t<18.5?"meera":"");step()}'.replace('__F__',str(FPS))
render('../../Lessons (no voiceover)/Basic/youtube-end.mp4','End screen',css,f'<div class="stg">{scene}'+''.join(f'<p class="say">{t}</p>' for t in SAY)+'<div class="fade"></div></div>',js,20*FPS,say((.7,'clip-thanks'),(7,'clip-question'),(13.7,'clip-bye')),'voice/clip-music-end.mp3')
