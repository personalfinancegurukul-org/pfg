# New drawings of the SIP vs lump sum video: the real steel tiffin carrier the toy track and coach, and the hook. The carrier, the toy track and Gurpreet's hug were approved on 29 December 2026.
# Everything is an SVG function on a 1600x900 picture, as in welcome.py. Moving parts are groups with a class (tin, lid, clip, handle, peek, coach, engine, lamps, board, cloud).
# Gurpreet's dance and the lids are moved by MOVE_JS: gPose() and lids(). The hook's stills use them too.
# Run: python3 drawings.py [NAME ...]   saves the sample PNGs beside this file (needs Chrome, node and ffmpeg)
import base64,math,os,re as R,subprocess,sys,tempfile
sys.dont_write_bytecode=True
HERE=os.path.dirname(os.path.abspath(__file__));ROOT=os.path.abspath(HERE+'/../../..');SRC=ROOT+'/docs/design/source';sys.path.insert(0,SRC)
from art import * # not pages.py or film.py: importing those writes the website pages again
from gurpreet import gurpreet
S1,S2,S3,S4='#C9D6DF','#A3B5C2','#7F95A5','#5E7386' # steel, light to dark
SAND,SKIN='#F8E3B0','#B57A4F'
def tx(x,y,s,t,f=N,a='middle',w=800):return f'<text x="{x}" y="{y}" font-size="{s}" font-weight="{w}" text-anchor="{a}" fill="{f}">{t}</text>' # same as film.py
def gr(c,b,t=''):return f'<g class="{c}" {t}>{b}</g>'
def half(x,y,w,h,a,b,r=0):return re(x,y,w,h,a,r)+p(f'M{x+w/2} {y}h{w/2-r}a{r} {r} 0 01{r} {r}v{h-2*r}a{r} {r} 0 01{-r} {r}h{r-w/2}z',b) # a light half and a dark half
def rupees(n): # Indian commas
    s=str(n);return '₹'+(R.sub(r'(?<=\d)(?=(\d\d)+$)',',',s[:-3])+','+s[-3:] if len(s)>3 else s)

# ---- 1. the real carrier: steel, no ₹. Bottom middle at 0,0; shut it is 344 tall and 244 wide
def eyes(y,r=13,dy=0,gap=24):return ''.join(ci(s*gap,y,r,P) for s in(-1,1))+gr('pup',''.join(ci(s*gap,y+dy,r*.5,N) for s in(-1,1)))
def laddoo(r=40,look=None):
    o=ci(0,0,r,G)+p(f'M0 {-r}a{r} {r} 0 010 {2*r}z',F)+''.join(ci(round(x*r),round(y*r),r*.09,c) for x,y,c in((-.6,-.1,CR),(-.3,-.6,F),(.1,-.75,CR),(.5,-.45,G),(.65,.1,CR),(-.1,.1,F),(-.45,.45,CR),(.3,.5,G)))
    return o+(eyes(-r*.42,r*.27,look,r*.42) if look is not None else '')
FOOD=(p('M-86 6C-80 -34 -40 -46 0 -46S80 -34 86 6z',P)+p('M0 -46C40 -46 80 -34 86 6H20C30 -14 20 -34 0 -46z',L)+''.join(ln(f'M{x} {y}l7 -4',S2,3) for x,y in((-50,-16),(-24,-32),(-8,-12),(24,-28),(48,-14))),
 '',
 ''.join(ci(x,y,q,c) for x,y,q,c in((-62,-8,24,M),(-26,-22,26,T),(16,-24,27,M),(54,-12,26,K),(-44,2,20,K),(0,0,22,T),(38,2,20,T)))+''.join(re(x,y,22,12,c,5,f'transform="rotate({t} {x} {y})"') for x,y,t,c in((-54,-22,-24,'#D9684A'),(-8,-14,18,G),(34,-26,-14,'#D9684A'),(56,-8,20,G)))+''.join(ci(x,y,6,CR) for x,y in((-28,-34),(18,-38),(-66,-6))),
 at(0,-28,1,laddoo(42)))
# dal is a liquid: we look a little from above onto its flat surface, inside the steel rim. It lies over the tin's front edge
DAL='<ellipse cx="0" cy="0" rx="100" ry="25" fill="'+S3+'"/>'+p('M-90 0a90 19 0 01180 0a90 19 0 01-180 0z',G)+p('M0 -19a90 19 0 010 38z',F)+ln('M-62 3q24 12 54 7M-30 -10q26 -6 50 -1',CR,3)+ln('M14 5q16 -11 36 -4','#D9684A',7)+p('M-40 -3q12 -12 28 -5q-9 12 -28 5z',K)+''.join(ci(x,y,3,N) for x,y in((-58,-5),(2,10),(8,-9),(62,2),(-14,3)))
STEAM=''.join(ln(f'M{x} 0q-14 -18 0 -36t0 -36',S2,7) for x in(-34,0,34))
def carrier(gap=(0,0,0,0),show='',shake=0,live=0):
    """gap: how far each lid is lifted, bottom tin first. show: '' shut, 'peek' the laddoo looks out of the top tin, 'eyes' frightened eyes in every gap, 'food' lunch.
    live=1: shut, with all the parts that lids() in MOVE_JS needs to open it."""
    W,TH,LH=200,62,16;y=0;body=''
    for i,g in enumerate(gap):
        s=(-1)**i*shake;top=y-TH;o=''
        if g and show!='food':o+=re(-W/2+10,top-g-4,W-20,g+12,N)
        if show=='eyes' and g:o+=gr('peek',eyes(top-g*.42,g*.27,g*.1)+ln(f'M-42 {top-g*.72}L-20 {top-g*.92}M42 {top-g*.72}L20 {top-g*.92}',P,4))
        if live:o+=re(-W/2+10,top-4,W-20,12,N,0,'class="dark"')+gr('peek',eyes(-19,13,4.6)+ln('M-42 -33L-20 -42M42 -33L20 -42',P,4),'style="display:none"')
        if show=='food':o+=gr('food',at(0,top,1,FOOD[i]))
        if show=='peek' and i==3:o+=gr('peek',at(0,top+8,1,laddoo(40,3)))
        tin=re(-W/2-17,top+20,W+34,18,S4,5)+half(-W/2,top,W,TH,S1,S2,12)+re(-W/2,top,W,9,S3,4)+re(-W/2+16,top+18,9,TH-30,P,4)
        lid=half(-W/2-5,top-g-LH,W+10,LH,L,S2,7)+re(-W/2-5,top-g-4,W+10,5,S3,2)
        body+=gr(f'lv lv{i}',o+gr(f'tin tin{i}',tin)+(gr('food',at(0,top+5,1,DAL)) if show=='food' and i==1 else '')+gr(f'lid lid{i}',lid),f'transform="translate({s*5} 0) rotate({s*1.6} 0 {top})"');y=top-g-LH
    x=W/2+12;up=any(gap) and show!='peek'
    bars=ln(f'M{-x} -10V{y-8}M{x} -10V{y-8}',S4,11)+re(-x-6,-10,2*x+12,12,S4,5)
    # the top bar and handle ride on the top lid
    han=at(0,y,1,ln(f'M{-x} -8H{x}',S4,11)+ln('M-52 -8C-52 -56 52 -56 52 -8',S3,11)+ln('M-22 -44Q0 -46 22 -44',D,17))
    clip=''.join(gr('clip',half(-10,-26,20,52,S3,S4,7),f'transform="translate({s*(x+(12 if up else 2))} {-150 if not up else y/2}) rotate({s*(24 if up else 0)})"') for s in(-1,1))
    return gr('bars',bars)+gr('handle',han)+body+clip+(gr('steam',at(0,y-66,1,STEAM)) if show=='food' else '')

# ---- Gurpreet hugging the real carrier: the approved drawing, with only the arms moved and the toolbox put down
ga,gb=gurpreet().split(arm('M-38 -190Q-72 -182 -74 -224',CR,SKIN,-74,-234,21,'M-38 -190Q-56 -186 -64 -196'))
TOOLBOX=gb[gb.index(ln('M44 -82V-104H78V-82',F,6)):]
def hug(item=None):
    item=carrier() if item is None else item
    return ga+at(0,-76,.31,item)+gr('armr',arm('M40 -188Q86 -118 14 -92','#EBD9AC',SKIN,6,-91,21,'M40 -188Q58 -164 58 -140'))+gr('arml',arm('M-40 -188Q-88 -146 -16 -128',CR,SKIN,-6,-127,21,'M-40 -188Q-60 -172 -61 -158')+ln('M-28 -136l3 15',L,5))

fa=farida().replace(arm('M37 -190Q74 -188 74 -230',K,'#A56D47',75,-243)+ln('M70 -240L84 -270',G,6),'') # Farida without the raised arm, for the small round picture

# ---- 2. the toy track
HIS,HERS=(G,F,CR,N),(T,K,M,P)
OTHERS=((M,T,P,N),(P,L,G,N),('#9CC4C6','#7FAFB1',P,N))
def toytin(c=HERS,k=1,knob=1):
    """One toy tin, 84 wide. k: its value ÷ the ₹3,000 put in; only the height changes, so heights are honest."""
    h=56*k;a,b,l,ink=c
    return gr('tin',half(-42,-h,84,h,a,b,13)+tx(0,-h/2+15,42,'₹',ink)+gr('lid',(ci(0,-h-13,8,b) if knob else '')+half(-45,-h-11,90,13,l,l if l!=CR else '#EBD9AC',6)))
def toycarrier(c=HIS,k=1):
    st=56*k+11;H=4*st
    return gr('handle',ln(f'M-22 {-H-2}C-22 {-H-36} 22 {-H-36} 22 {-H-2}',K,9))+''.join(at(0,-i*st,1,toytin(c,k,0)) for i in range(4))+gr('clip',ln(f'M20 {-H-3}H55V3H20',K,13)+half(43,-H/2-24,26,48,T,K,8))
def engine():
    return re(-62,-44,124,24,N,8)+half(-6,-82,70,48,T,K,16)+re(30,-108,18,30,F,4)+re(24,-114,30,12,G,5)+re(-60,-118,62,88,K,10)+re(-68,-126,78,14,G,6)+re(-48,-102,36,32,CR,6)+re(-62,-40,126,8,G)+gr('lamps',''.join(ci(x,-64,13,P)+gr('pupil',ci(x+3,-63,6,N)) for x in(30,58)))+''.join(ci(x,-16,16,N)+ci(x,-16,6,G) for x in(-38,0,38))
def coach(inside='',w=230):
    return gr('load',at(0,-58,1,inside))+gr('box',half(-w/2,-58,w,38,D,N,10)+re(-w/2-5,-62,w+10,11,M,5)+ln(f'M{w/2} -32h26',N,7)+''.join(ci(x,-16,16,N)+ci(x,-16,6,G) for x in(-w/2+34,w/2-34)))
def calpage(n):return re(-31,-34,62,68,P,10)+p('M-21 -34H21a10 10 0 0110 10V-14H-31V-24a10 10 0 0110 -10z',K)+tx(0,24,40,n)
def station(n):return gr(f'station st{n}',re(-84,-16,168,30,F,6)+re(-84,-20,168,10,G,5)+re(-70,-150,9,134,N,3)+re(61,-150,9,134,N,3)+p('M-88 -144L-70 -178H0V-144z',M)+p('M0 -178H70L88 -144H0z',T)+gr('page',at(0,-206,1,calpage(n))))
def board(price,h=190):return gr('board',re(-6,0,12,h,F,4)+half(-92,-120,184,132,D,N,18)+tx(0,-80,28,'Price',M,w=600)+gr('price',re(-74,-66,148,62,P,10)+tx(0,-16,54,price)))
def cloud():return gr('cloud',ci(-96,-2,52,'#CFE3EA')+ci(-30,-44,74,'#CFE3EA')+ci(56,-26,66,'#CFE3EA')+ci(118,6,46,'#CFE3EA')+re(-148,-6,312,56,'#CFE3EA',28)+p('M56 -92a66 66 0 0158 34a46 46 0 0150 64v16a28 28 0 01-28 28H20C70 20 84 -40 56 -92z','#A9C7D3'))
class Track:
    """The track's height is the price. prices: one for each station; x: where the stations are; y0: height on screen of ₹0's line; px: pixels for ₹1."""
    def __init__(s,prices,x,y0,px,left=0,right=1600):s.P,s.X,s.y0,s.px,s.l,s.r=prices,x,y0,px,left,right
    def price(s,x):
        if x<=s.X[0]:return s.P[0]
        for a,b,u,v in zip(s.X,s.X[1:],s.P,s.P[1:]):
            if x<=b:return u+(v-u)*(1-math.cos(math.pi*(x-a)/(b-a)))/2
        return s.P[-1]
    def y(s,x):return round(s.y0-s.price(x)*s.px,1)
    def on(s,x,g,sc=1,cls=''):return f'<g class="{cls}" transform="translate({x} {s.y(x)}) rotate({math.degrees(math.atan2(s.y(x+40)-s.y(x-40),80)):.1f}) scale({sc})">{g}</g>' # sits on the rails, tilted with them
    def line(s,dy=0):return 'L'.join(f'{x} {s.y(x)+dy:.1f}' for x in range(s.l,s.r+1,10))
    def hills(s,foot):return p(f'M{s.line()}V{foot}H{s.l}z',M)+p(f'M{s.line(74)}V{foot}H{s.l}z',T)
    def rails(s):return gr('rails',ln('M'+s.line(8),P,20)+''.join(s.on(x,re(-4,0,8,17,S3,2)) for x in range(s.l+20,s.r,34))+ln('M'+s.line(2),N,5))
def notebook(): # Farida's: navy cover, gold edge, lying open; the hills stand up from its pages
    return p('M96 668H1504L1580 830Q1582 842 1566 842H34Q18 842 20 830z',N)+p('M112 672H1488L1550 818H50z',G)+p('M118 664H800V806H56z',P)+p('M800 664H1482L1544 806H800z',CR)+ln('M800 664V806',S2,5)+''.join(ln(f'M{118-d*.44+30:.0f} {664+d}H770M830 {664+d}H{1482+d*.44-30:.0f}',L,4) for d in(66,96,126))+at(1330,772,1,f'<g transform="rotate(-8)">{re(-90,-8,150,16,G,3)}{re(-90,0,150,8,F,2)}{p("M60 -8L88 0L60 8z","#EBD9AC")}{p("M78 -3L88 0L78 3z",N)}{re(-104,-8,16,16,"#D9684A",4)}</g>')

# ---- the four sample pictures
def bigbg(c):return re(0,0,1600,900,c)
def pic1():
    o=bigbg(CR)+p('M0 712C300 690 620 726 900 708S1400 694 1600 712V900H0z',M)+p('M0 800C300 776 700 812 1000 796S1450 786 1600 800V900H0z',T)
    for x,a in((220,{}),(600,dict(gap=(0,0,0,36),show='peek')),(990,dict(gap=(46,)*4,show='eyes',shake=1)),(1380,dict(gap=(58,58,58,66),show='food'))):o+=f'<ellipse cx="{x}" cy="722" rx="140" ry="13" fill="{N}" opacity=".16"/>'+at(x,722,.92,carrier(**a))
    return o+''.join(tx(x,772,30,t,w=600) for x,t in((220,'Shut'),(600,'A laddoo looks out'),(990,'The hook: fright'),(1380,'Lunch!')))
def pic2():
    o=bigbg(SAND)+p('M0 660C300 610 560 640 860 650S1360 610 1600 640V900H0z',M)+at(150,680,1,tree(0,190))+at(330,670,1,tree(0,140))
    o+=re(1120,250,18,480,N,5)+re(1470,250,18,480,N,5)+p('M1050 250L1090 190H1304V250z',K)+p('M1304 190H1518L1558 250H1304z',D)
    o+=ln('M1230 250v26M1378 250v26',N,5)+re(1190,274,228,56,N,14)+tx(1304,313,32,'Platform 1',P,w=600)
    o+=re(1150,610,310,18,G,6)+re(1150,560,310,16,G,6)+re(1150,582,310,16,F,6)+re(1180,626,14,104,N,4)+re(1416,626,14,104,N,4)
    o+=re(0,728,1600,60,P)+re(0,728,1600,12,G)+re(0,752,1600,148,K)
    return o+at(640,732,1.12,hug())+at(500,732,1.12,at(-61,38,1,TOOLBOX))+at(930,732,1.12,farida())
def pic3():
    t=Track((10,8,12,10),(195,410,1010,1270),860,32,120,1480);assert round(t.price(680))==10 # what the board says
    o=bigbg(W)+notebook()+at(895,190,1,board('₹10',330))+t.hills(716)
    o+=''.join(at(x,t.y(x),.92,station(i+1)) for i,x in enumerate(t.X))+''.join(at(x,t.y(x)-17,.95,toytin()) for x in t.X[2:])
    o+=t.rails()+t.on(680,coach(at(-52,0,.9,toycarrier())+at(56,0,.95,toytin())))
    return o+t.on(850,engine())+at(1425,520,.85,cloud())+tx(1030,150,24,'Made-up prices. Not a forecast.',N,'start',600)
def face_disc(who,x,y,s,c):return f'<clipPath id="fd{x}"><circle cx="{x}" cy="{y}" r="{s}"/></clipPath>'+ci(x,y,s,c)+f'<g clip-path="url(#fd{x})">{at(x,y+268*s/80,s/80,who)}</g>'
def pic4():
    px,pr=12000//4,(10,10,12,12);his=12000*pr[3]//pr[0];hers=sum(px*pr[3]//q for q in pr);assert (his,hers)==(14400,13200) # the sums of the script
    t=Track(pr,(150,430,740,1040),1100,44);o=bigbg(SAND)+t.hills(900)+''.join(at(x,t.y(x),.9,station(i+1)) for i,x in enumerate(t.X))+t.rails()
    o+=''.join(at(x,t.y(x)+72,1,re(-58,-32,116,60,N,16)+tx(0,14,42,rupees(q),P,w=700)) for x,q in zip(t.X,pr))
    load=at(-72,0,.6,toycarrier(k=1.2))+''.join(at(16+i%2*62,-(i//2)*47,.6,toytin(k=pr[3]/q,knob=i>1)) for i,q in enumerate(pr))
    o+=t.on(1280,coach(load,250))+t.on(1475,engine())
    for x,n,w,v,c in((330,'Gurpreet',ga,his,CR),(931,'Farida',fa,hers,W)):o+=face_disc(w,x,200,66,c)+tx(x+90,165,34,n,K,'start',700)+tx(x+88,247,83,rupees(v),N,'start')
    return o+tx(264,318,24,'Made-up prices. Not a forecast.',N,'start',600)

# ---- 3. the toy coach with walls, windows and two doors. Middle of the wheels' foot at 0,0; 900 wide, 470 tall
def closedcoach(load='',sign='Mutual fund',open=1):
    """load: drawn on the floor (its foot is y=0), behind the wall. The doors are groups doorL and doorR; each slides 126 towards the middle to open."""
    def wall(q,c):
        z=lambda a,b,y,h:f'M{q*a} {y}H{q*b}V{y+h}H{q*a}z' # a hole
        return p(f'M0 -410H{q*430}q{q*20} 0 {q*20} 20V-50H0z'+z(262,400,-382,316)+z(10,136,-370,150),c,'fill-rule="evenodd"')
    door=lambda q,n:gr(f'door {n}',half(-69,-158,138,316,T if q<0 else K,K if q<0 else '#066B65',8)+re(-38,-128,76,96,CR,10)+re(q*46-5,10,10,54,G,5),f'transform="translate({q*(331-126*open)} -224)"')
    o=re(-440,-404,880,350,SAND)+re(-440,-72,880,20,F)+gr('load',at(0,-70,1,load))+wall(-1,D)+wall(1,N)
    o+=''.join(f'<rect x="{x}" y="-370" width="126" height="150" rx="6" fill="none" stroke="{M}" stroke-width="9"/>' for x in(-136,10))+door(-1,'doorL')+door(1,'doorR')
    o+=re(-462,-64,924,18,G,6)+p('M-470 -406Q-462 -462 -400 -462H0V-406z',M)+p('M0 -462H400Q462 -462 470 -406H0z',T)
    if sign:o+=gr('sign',ln('M-90 -206v24M90 -206v24',G,5)+re(-128,-188,256,62,P,12)+tx(0,-146,36,sign,K,w=700))
    return gr('coach',o+''.join(ci(x,-32,32,N)+ci(x,-32,12,G) for x in(-340,-200,200,340)))
def many(cs,n):return ''.join(at(0,-i*67,1,toytin(OTHERS[(cs+i)%3],1,i==n-1)) for i in range(n)) # a loose stack of other people's tins
def pic5():
    t=Track((10,10),(0,1600),1140,40);y=t.y(0);x=610
    o=bigbg(W)+t.hills(900)+t.rails()+at(x+450+165,y,2.3,engine())
    o+=at(x,y,1,closedcoach(at(-76,0,1,many(0,4))+at(76,0,1,many(1,4))))
    o+=gr('hiscarrier',f'<g transform="translate({x-362} {y-62}) rotate(-5) scale(.95)">{toycarrier()}</g>')+gr('hertin',f'<g transform="translate({x+356} {y-104}) rotate(9) scale(.95)">{toytin()}</g>')
    return o+tx(800,205,82,f'Two ways, <tspan fill="{K}">one train</tspan>')
# inside: what moves outside the windows is in the groups land; the floor and all tins in seats
def insidecoach(price,his,hers,labels=1):
    """his: value of Gurpreet's carrier ÷ ₹12,000. hers: value of each tin ÷ ₹3,000."""
    def win(i,x,face,y):return f'<clipPath id="iw{i}"><rect x="{x}" y="165" width="370" height="330" rx="34"/></clipPath><g clip-path="url(#iw{i})">'+gr('land',re(x-200,100,800,500,T)+p(f'M{x-200} 420q200 -120 400 -40t400 0V600H{x-200}z',M)+p(f'M{x-200} 480q200 -60 400 -20t400 0V600H{x-200}z',K))+f'<g id="f-{face[0]}"><g transform="translate({x+185} {y}) scale(2.3)">{face[1]}</g></g></g><rect x="{x}" y="165" width="370" height="330" rx="34" fill="none" stroke="{K}" stroke-width="16"/>'
    o=bigbg('#BFEEDD')+re(0,660,1600,240,T)+re(0,640,1600,20,K)+win(0,300,('ing',ALIVE_G),955)+win(1,930,('inf',ALIVE_F),955)
    o+=re(696,250,208,390,K,16)+p('M800 250h88a16 16 0 0116 16V640H800z','#066B65')+re(730,290,140,150,W,12)+re(872,470,10,60,G,5)+at(800,170,1,re(-92,-92,184,120,N,18)+tx(0,-56,26,'Price',M,w=600)+gr('price',re(-74,-44,148,58,P,10)+tx(0,3,50,price)))
    for x,w in((50,560),(990,560)):o+=re(x,626,w,30,M,12)+half(x+12,656,w-24,90,D,N,8)+re(x+30,746,16,34,N,4)+re(x+w-46,746,16,34,N,4)
    o+=gr('seats',at(160,626,1,toycarrier(k=his))+''.join(at(1080+i*127,626,1,toytin(k=k)) for i,k in enumerate(hers)))
    lab=lambda x,v,w:re(x-w/2,678,w,46,P,14)+tx(x,711,28,rupees(round(v)),N,w=700)
    return o+(lab(160,12000*his,130)+''.join(lab(1080+i*127,3000*k,112) for i,k in enumerate(hers)) if labels else '')
def pic6():
    pr=(10,8,8,10);hers=[pr[3]/q for q in pr];assert sum(3000*k for k in hers)==13500
    return insidecoach('₹10',pr[3]/pr[0],hers)+tx(1540,130,24,'Made-up prices. Not a forecast.',N,'end',600)

# ---- 4. the hook: Gurpreet with arms and legs that move, the real train's open wagon, the hill and the drop
_f=open(SRC+'/film.py').read();exec(_f[_f.index('SMILE='):_f.index('WORRY=')]) # alive(): marks the mouth, eyes and head for face() of welcome.py
brows=lambda g:R.sub(r'(<path d="M(-18|8) -74q7 -5 14 0"[^>]*/>)',lambda m:f'<g class="bw{0 if m[2]=="-18" else 1}">{m[1]}</g>',g) # as in welcome.py
ALIVE_G,ALIVE_F=brows(alive(ga,-206)),brows(alive(fa,-204))
LEGS=grnd()+shoes(F,F)+p('M-33 -124h66l2 114h-29l-6 -78 -6 78h-29z',D)+p('M0 -124h33l2 114h-29l-6 -78z',N)
def dancer(id,item=None):
    """Gurpreet for gPose(id,...) and face(id,...): his approved body, with both arms, both legs and the carrier free to move. Place him with put('f-'+id,x,y,scale)."""
    assert ALIVE_G.startswith(LEGS);item=carrier(live=1) if item is None else item
    leg=lambda c,col,sh:gr(c,f'<path fill="none" stroke="{col}" stroke-width="29" stroke-linejoin="round"/>'+gr('ft',sh))
    ar=lambda c,sl:gr(c,ci(0,0,11,SKIN)+f'<path fill="none" stroke="{SKIN}" stroke-width="17" stroke-linecap="round"/><path fill="none" stroke="{sl}" stroke-width="24" stroke-linecap="round"/>'+('' if c=='aR' else f'<path fill="none" stroke="{L}" stroke-width="5" stroke-linecap="round"/>'))
    o=leg('lL',D,at(20,12,1,p('M-34 -12h27v12h-38c-1 -8 4 -11 11 -12z',F)))+leg('lR',N,at(-21,12,1,p('M8 -12h26c8 1 12 4 11 12H8z',F)))
    return f'<g id="f-{id}">'+o+gr('bd',half(-33,-126,66,22,D,N,4)+ALIVE_G[len(LEGS):]+gr('car',item)+ar('aR','#EBD9AC')+ar('aL',CR))+'</g>'
MOVE_JS=r"""
// Gurpreet. body: [right, down, turn]. aL, aR: a hand's place [x, y, elbow bend], measured from his body. fL, fR: an ankle's place [x, y, turn of the shoe, knee bend].
// car: the carrier's foot [x, y, turn, size]. Left out = standing, arms down. All numbers are in his own size (feet at 0, 330 tall).
function gPose(id,{body=[0,0,0],aL=[-60,-112],aR=[60,-112],fL=[-20,-12],fR=[21,-12],car=[0,-76,0,.31]}={}){
 const f=document.getElementById('f-'+id),q=c=>f.querySelector('.'+c),A=(e,k,v)=>e.setAttribute(k,v),[bx,by,br]=body;
 A(q('bd'),'transform',`translate(${bx} ${by}) rotate(${br} 0 -122)`);A(q('car'),'transform',`translate(${car[0]} ${car[1]}) rotate(${car[2]||0}) scale(${car[3]||.31})`);
 for(const [c,L,[x,y,bend=26]] of [['aL',1,aL],['aR',0,aR]]){const g=q(c).children,sx=L?-39:40,sy=-189,s=L?1:-1,dx=x-sx,dy=y-sy,l=Math.hypot(dx,dy)||1,ex=(sx+x)/2-s*bend*Math.abs(dy)/l-s*8,ey=(sy+y)/2+bend*Math.abs(dx)/l;
  A(g[0],'cx',x);A(g[0],'cy',y);A(g[1],'d',`M${sx} ${sy}Q${ex} ${ey} ${x} ${y}`);A(g[2],'d',`M${sx} ${sy}Q${(sx+ex)/2} ${(sy+ey)/2} ${(sx+2*ex+x)/4} ${(sy+2*ey+y)/4}`);
  if(g[3]){const ux=x-ex,uy=y-ey,u=Math.hypot(ux,uy)||1,X=x-ux/u*18,Y=y-uy/u*18;A(g[3],'d',`M${X-uy/u*7} ${Y+ux/u*7}L${X+uy/u*7} ${Y-ux/u*7}`)}}
 const r=br*Math.PI/180;for(const [c,s,[x,y,turn=0,knee=0]] of [['lL',-1,fL],['lR',1,fR]]){const g=q(c).children,hx=bx+18*s*Math.cos(r),hy=by-122+18*s*Math.sin(r),dx=x-hx,dy=y-hy,l=Math.hypot(dx,dy)||1,kx=(hx+x)/2+s*knee*Math.abs(dy)/l,ky=(hy+y)/2-knee*Math.abs(dx)/l;
  A(g[0],'d',`M${hx} ${hy}L${kx} ${ky}L${x} ${y}`);A(g[1],'transform',`translate(${x} ${y}) rotate(${turn})`)}}
// The real carrier, from carrier(live=1). gap: how far each lid is up, bottom tin first (46 = fright). shake: 0 to 1. look: the eyes, [right, down]. clip: 0 shut, 1 open
function lids(el,gap,{shake=0,look=[0,0],clip=gap.some(g=>g>0)?1:0}={}){let up=0;const A=(e,k,v)=>e.setAttribute(k,v);
 gap.forEach((g,i)=>{const v=el.querySelector('.lv'+i),top=-62-78*i,s=i%2?-1:1,d=v.querySelector('.dark'),e=v.querySelector('.peek');A(v,'transform',`translate(${s*5*shake} ${-up}) rotate(${s*1.6*shake} 0 ${top})`);
  A(v.querySelector('.lid'),'transform',`translate(0 ${-g})`);A(d,'y',top-g-4);A(d,'height',g+12);e.style.display=g>8?'':'none';A(e,'transform',`translate(0 ${top}) scale(1 ${Math.min(1,g/46)})`);A(e.querySelector('.pup'),'transform',`translate(${look[0]*5} ${look[1]*2})`);up+=g});
 const y=-312-up;A(el.querySelector('.bars path'),'d',`M-112 -10V${y-8}M112 -10V${y-8}`);A(el.querySelector('.handle'),'transform',`translate(0 ${-up})`);
 [...el.querySelectorAll('.clip')].forEach((c,n)=>{const s=n?1:-1;A(c,'transform',`translate(${s*(114+10*clip)} ${-150+(y/2+150)*clip}) rotate(${s*24*clip})`)})}
"""
# the real train: its approved nose, cut out of pages.py, and a new open wagon in the same colours. Foot of the wheels at 0; same size as the people
_g=open(SRC+'/pages.py').read();_i=_g.index("p('M40 -290Q40 -318");NOSE=eval(_g[_i:_g.index('+\n busts()',_i)])
def wheels(xs):return ''.join(gr('wheel',ci(0,0,27,D)+ci(0,0,27,'none','stroke="#4d6b85" stroke-width="6"')+ci(0,0,8,G)+ln('M0 -19v7M0 12v7',S3,4),f'transform="translate({x} -30)"') for x in xs)
def nose():return f'<svg x="0" y="-376" width="312" height="376" viewBox="1120 -340 312 376">{NOSE}</svg>'+wheels((90,190)) # 300 wide, from 0 to the right
DECK=-131 # the wagon's floor, where he stands
def wagon():return re(212,-84,36,14,N,5)+half(-215,-131,430,88,T,K,12)+re(-215,-122,430,14,G)+re(-222,-196,18,100,F,6)+re(204,-196,18,100,F,6)+re(-226,-204,26,14,G,6)+re(200,-204,26,14,G,6)+wheels((-150,-70,70,150))
# One long ride for shots 1 to 4. Height is price here too: ₹10 at the platform, ₹12 at the top, and ₹8 halfway down the drop, where everything stops
RIDE=Track((10,10,12,12,4,4),(0,1500,2700,2850,5550,7000),2690,190,-400,7000)
XSTOP=4200;assert round(RIDE.price(XSTOP),6)==8 and [1200*round(RIDE.price(x)) for x in(600,2750,XSTOP)]==[12000,14400,9600]
def ridescene(sky):
    a='#2c4562';o=re(-3000,-3000,12000,9000,sky)
    o+=''.join(at(x,RIDE.y(x)+26,1.1,tree(0,h)) for x,h in((1750,150),(2010,110),(2420,170),(2960,130),(5050,150),(5300,120)))+RIDE.hills(4200)
    return o+gr('rails',ln('M'+RIDE.line(),a,7)+''.join(RIDE.on(x,re(-3,-2,7,18,a,2)) for x in range(-380,7000,46)))
def slope(x):return math.degrees(math.atan2(RIDE.y(x+40)-RIDE.y(x-40),80))
NOSEX=1.12*(244+150) # from the wagon's middle to the nose's middle
def hooktrain(x,id,own=0):
    """The open wagon with the dancer, behind the nose. x: the wagon's middle. own: how far he leans back towards upright, 0 to 1."""
    return RIDE.on(x+NOSEX,at(-150,0,1,nose()),1.12,'ridenose')+RIDE.on(x,wagon()+f'<g class="lean" transform="translate(0 {DECK}) rotate({-own*slope(x):.1f})">{dancer(id)}</g>',1.12,'ridewagon')
cam=lambda x,y,z,b,r=0:f'<g class="cam" transform="translate(800 450) rotate({r}) scale({z}) translate({-x} {-y})">{b}</g>' # x, y: the place in the ride that is in the middle of the picture
hero=lambda x,y,v,c,a='start':gr('num',tx(x,y,133,rupees(v),c,a))
note=lambda x,y,c,a='start':tx(x,y,24,'Made-up prices. Not a forecast.',c,a,600)
SKY='#CFE3EA'
def hook1():
    o=ridescene(SAND)+RIDE.on(820+NOSEX,at(-150,0,1,nose()),1.12)+RIDE.on(820,wagon(),1.12)
    o+=re(-400,728,2400,60,P)+re(-400,728,2400,12,G)+re(-400,752,2400,1300,K)+re(142,430,16,300,N,5)+re(56,410,188,56,N,14)+tx(150,449,32,'Platform 1',P,w=600)
    return cam(800,450,1,o+dancer('h1'))+hero(620,290,12000,N)
def hook2():return cam(2100,390,.86,ridescene(W)+hooktrain(2100,'h2',.6))+hero(80,310,14400,N)+note(84,360,N)
def hook3():return cam(4460,985,.86,ridescene(SKY)+hooktrain(XSTOP,'h3',.55))+hero(960,290,9600,N)+note(964,340,N)
def hook4():return cam(4400,850,2.2,ridescene(SKY)+hooktrain(XSTOP,'h4',.55))+note(1130,180,N)
MOVE_JS+="""
// The whole hook train on the hilly track. scene: the element around hooktrain(). x: the wagon's middle. own: how far he leans back towards upright, 0 to 1
const RX=__X__,RP=__P__,ridePrice=x=>{if(x<=RX[0])return RP[0];for(let i=1;i<RX.length;i++)if(x<=RX[i])return RP[i-1]+(RP[i]-RP[i-1])*(1-Math.cos(Math.PI*(x-RX[i-1])/(RX[i]-RX[i-1])))/2;return RP[RP.length-1]},rideY=x=>__Y0__-ridePrice(x)*__PX__,rideTurn=x=>Math.atan2(rideY(x+40)-rideY(x-40),80)*180/Math.PI;
function ride(scene,x,own=.6){const T=(c,v)=>scene.querySelector(c).setAttribute('transform',v),on=x=>`translate(${x} ${rideY(x).toFixed(1)}) rotate(${rideTurn(x).toFixed(1)}) scale(1.12)`;T('.ridewagon',on(x));T('.ridenose',on(x+__NX__));T('.lean',`translate(0 __DECK__) rotate(${(-own*rideTurn(x)).toFixed(1)})`)}
""".replace('__X__',str(list(RIDE.X))).replace('__P__',str(list(RIDE.P))).replace('__Y0__',str(RIDE.y0)).replace('__PX__',str(RIDE.px)).replace('__NX__',str(NOSEX)).replace('__DECK__',str(DECK))
# the poses of the four stills: how to call gPose, lids and face
POSE={'hook-1':"put('f-h1',420,732,1.12);gPose('h1',{body:[0,12,0],car:[4,-84,3],aL:[-8,-128],aR:[8,-90],fL:[-24,-12,0,12],fR:[25,-12,0,12]});face('h1',{o:.5,c:1.2,brow:.8,bl:.95,tilt:9,hy:3})",
'hook-2':"ride($('f-h2').closest('.cam'),2100,.6);gPose('h2',{body:[9,-4,7],car:[4,-352,-7],aL:[-36,-346,10],aR:[42,-352,10],fL:[-66,-34,34,14],fR:[14,-12,0,8]});face('h2',{o:.9,c:1.2,brow:1,bl:.95,tilt:-7})",
'hook-3':"ride($('f-h3').closest('.cam'),4200,.55);gPose('h3',{body:[-4,-4,-8],car:[4,-74,-5],aL:[-30,-74,30],aR:[38,-78,30],fL:[-14,-12,0,2],fR:[50,-66,-16,34]});face('h3',{o:.85,c:-.6,brow:1.2,eye:1.55,wor:.7,look:.5})",
'hook-4':"gPose('h4',{body:[-4,-4,-8],car:[0,-66,3],aL:[-32,-66,44],aR:[44,-68,52],fL:[-14,-12,0,2],fR:[50,-66,-16,34]});face('h4',{o:.2,c:-.5,brow:1.2,eye:1.5,wor:.7,look:1});lids(document.querySelector('#f-h4 .car'),[46,46,46,46],{shake:1,look:[1,0]})",
'toy-coach-inside':"face('ing',{o:.6,c:1,brow:.8,look:.6,tilt:4});face('inf',{o:.2,c:1,brow:.4,look:-.6,tilt:-4})"}
PICS={'tiffin-carrier':pic1,'gurpreet-carrier':pic2,'toy-track':pic3,'toy-results':pic4,'toy-coach':pic5,'toy-coach-inside':pic6,'hook-1':hook1,'hook-2':hook2,'hook-3':hook3,'hook-4':hook4}
def save(names):
    font=lambda f:base64.b64encode(open(f'{ROOT}/apps/website/public/fonts/{f}.woff2','rb').read()).decode()
    REV=next(x for x in R.findall(r'<svg.*?</svg>',open(SRC+'/logo.html').read(),R.S) if 'mark, reversed"' in x)
    # the watermark, as in the guideline
    mark=f'<div class="k">{REV}<span><b class="wm"><i style="color:{M}">Personal</i><i style="color:{G}">Finance</i><i style="color:{T}">Gurukul</i></b><span class="t">Learn <b>•</b> Experiment <b>•</b> Grow</span></span></div>'
    css='*{margin:0;box-sizing:border-box}body{font-family:Manrope;font-variant-numeric:tabular-nums;width:1920px;height:1080px;overflow:hidden}i{font-style:normal}.s{display:none}.s text{letter-spacing:-.03em}.k{position:absolute;left:14px;top:40px;height:52px;padding:0 13px 0 9px;display:flex;align-items:center;gap:7px;background:#0b1b32e6;border-radius:14px;color:#fff}.k svg{height:38px;width:auto}.wm{display:block;font-weight:800;font-size:23px;line-height:1.1;letter-spacing:-.045em;white-space:nowrap}.t{display:block;font-size:14px;font-weight:600;line-height:1.2;letter-spacing:.03em}.t b{color:#D7A94B}'
    css+=''.join(f'@font-face{{font-family:Manrope;src:url(data:font/woff2;base64,{font(f)});font-weight:200 800;unicode-range:{u}}}' for f,u in(('manrope-latin','U+0000-20A8,U+2122-2300'),('manrope-latin-ext','U+20A9-20CF')))
    js='window.ready=Promise.all([document.fonts.load("800 40px Manrope","A1"),document.fonts.load("800 40px Manrope","₹")]).then(r=>{if(r.some(x=>!x.length))throw Error("Manrope did not load")});const s=document.querySelectorAll(".s");function frame(n){s.forEach((e,i)=>e.style.display=i==n?"block":"none");POSE[n]()}const $=i=>document.getElementById(i);'
    w=open(SRC+'/welcome.py').read();js+=w[w.index('const cl='):w.index("// Arnav's arm")]+w[w.index('const put='):w.index('// ---- scene 1')]+MOVE_JS+'const POSE=['+','.join('()=>{'+POSE.get(n,'')+'}' for n in names)+']'
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
        open(tmp+'/p.html','w').write(f'<!doctype html><meta charset="utf-8"><style>{css}</style>'+''.join(f'<svg class="s" viewBox="0 0 1600 900" width="1920" height="1080">{PICS[n]()}</svg>' for n in names)+mark+f'<script>{js}</script>')
        subprocess.run(['node',SRC+'/film.mjs',tmp+'/p.html',tmp,str(20000+os.getpid()%20000),'0',str(len(names))],check=True)
        for i,n in enumerate(names):subprocess.run(['ffmpeg','-v','error','-y','-i',f'{tmp}/{i:05d}.jpg',f'{HERE}/{n}.png'],check=True);print(f'{HERE}/{n}.png')
if __name__=='__main__':save(sys.argv[1:] or list(PICS))
