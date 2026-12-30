# Module 01.1, "The ₹300 that shook the street": the whole film without the coin intro and ending. The words: videos/m01-1-economy-and-you/02-script/script-v2.md
# Run: python3 -B m01_1_street.py OUT.mp4, or python3 -B m01_1_street.py FOLDER 12 30 for pictures at those seconds, or "all" for one every 2 seconds.
# m01_1_street.json says where each line sits in the recordings; m01_1_street.js draws the scenes, new for every frame.
import base64
from m01_1 import *
from house import tank,kite
LINES=json.load(open('m01_1_street.json'));assert [l['n'] for l in LINES]==list(range(1,96))
# the sums on screen
emi=lambda P0,r,n:P0*r/1200/(1-(1+r/1200)**-n)
E0,E1=emi(3e6,8,240),emi(3e6,8.5,240);MON=-math.log(1-3e6*.085/12/E0)/math.log(1+.085/12)
assert round(E0)==25093 and round(E1)==26035 and 930<E1-E0<950 and round(MON)==266 and 4.15e5<E0*MON-E1*240<4.25e5
assert 120000-60000-58000==2000 and 2000-940-300==760 and 45000-36000-300==8700 and 20000/119240*30<5.5 and 20000+10*10760==127600 and 5000*1.06==5300 and round(30000/1.06,-2)==28300
# quiet before a line, in seconds; the rest get .3
GAP={1:5.7,2:.45,3:.5,4:4.55,5:.55,6:1.2,7:1.15,8:1.05,9:1.0,11:.35,13:.5,14:.6,15:.5,16:.5,17:1.15,18:.6,19:.5,20:.3,21:.75,22:.7,23:.35,24:.35,25:1.0,26:.7,27:.35,28:1.1,29:.5,30:.35,31:.35,33:.45,34:.45,35:.5,36:.8,37:.6,39:1.1,40:.7,43:.35,44:2.0,45:.7,46:1.5,47:.55,48:.7,49:.6,51:.55,53:.75,54:.35,56:.6,58:.6,59:.9,60:.5,61:.6,62:.6,63:1.0,64:.9,65:.6,67:.7,68:1.0,69:.6,70:.4,72:.6,73:.6,74:.9,75:.55,76:.6,77:.35,78:.5,79:.6,80:.8,81:.35,82:.9,83:.6,84:5.4,85:.45,86:1.1,87:.8,88:.2,89:2.0,90:.8,91:.9,92:2.2,93:.6,94:.9,95:.55}
t=0;AT={}
for l in LINES:t=round(t+GAP.get(l['n'],.3),3);AT[l['n']]=t;t+=l['d']
END={l['n']:round(AT[l['n']]+l['d'],3) for l in LINES};STOP=math.ceil((t+1.1)*FPS)/FPS
CUT=round((AT[4]-.8)*FPS)/FPS # the coin intro goes in here
SPK=dict(t='Thomas',f='Farida',g='Gurpreet',a='Arnav',m='Meera',n='')
FIXW=[('How much is it to...','How much is it to…'),("'",'’')]
NUM=[('Three hundred rupees','₹300'),('five-hundred-rupee','₹500'),('four percent, between two and six','4%, between 2 and 6'),('six percent','6%'),('eight percent to eight and a half','8% to 8.5%'),('about nine hundred and forty rupees','about ₹940'),('about twenty-six','about 26'),('about four lakh twenty thousand','about ₹4,20,000'),('Nine hundred and forty','₹940'),('five thousand a year','₹5,000 a year'),('five lakh','₹5 lakh'),('One lakh twenty thousand','₹1,20,000'),('EMIs take sixty.','EMIs take ₹60,000.'),('The rest of life, fifty-eight.','The rest of life, ₹58,000.'),('about forty-five thousand','about ₹45,000'),('Thirty-six goes out','₹36,000 goes out'),('Eight thousand seven hundred','₹8,700'),('my seven hundred and sixty','my ₹760'),('Seven hundred and sixty','₹760'),('forty percent','40%'),('Ours is fifty','Ours is 50%'),('Ten thousand a month','₹10,000 a month'),('Half a percent','Half a percent')]
def cap(x):
    for a,b in NUM+FIXW:x=x.replace(a,b)
    return x
CAP=[]
for l in LINES:
    for i,(x,o) in enumerate(l['c']):CAP.append([SPK[l['w']],cap(x),round(max(0,AT[l['n']]+o-.05),2),round(AT[l['n']]+(l['c'][i+1][1]-.06 if i+1<len(l['c']) else l['d']+.25),2)])
for a,b in zip(CAP,CAP[1:]):a[3]=min(a[3],b[2]-.02)
RAW={}
def voice(l,rate):
    k=(l['file'],rate)
    if k not in RAW:
        RAW[k]=pcm(l['file'],rate);v=sorted(abs(x) for x in RAW[k] if abs(x)>200);m=5200/(sum(v)/len(v)) # every speaker equally loud
        RAW[k]=array.array('h',(max(-32000,min(32000,int(x*m))) for x in RAW[k]))
    o=array.array('h');n=rate//125
    for a,b in l['use']:
        s=RAW[k][int(a*rate):int(b*rate)]
        for i in range(min(n,len(s)//2)):s[i]=s[i]*i//n;s[-1-i]=s[-1-i]*i//n
        o+=s
    return o
def loud(l):
    a=voice(l,8000);r=[(sum(x*x for x in a[i:i+320])/320)**.5 for i in range(0,len(a),320)];top=sorted(r)[int(len(r)*.93)] or 1
    return [round(min(1,max(0,x/top-.08)),2) for x in r]+[0,0]
# ---- drawings that stay the same; the script calls them with u('name')
plain=lambda g:R.sub(r'<text.*?</text>','',g)
RD='#D9684A'
DEF=dict(home=home(),market=market(),bank=bank(),family=family(),tree=tree(0,150),sack=plain(sack(0,0)),kite=kite(0,-60),
 cn=ci(0,0,40,F)+ci(-3,0,37,G)+tx(-3,16,44,'₹',N),
 bulb=ln('M0 -200V-34',N,5)+re(-16,-44,32,26,STEEL,5)+ci(0,10,36,'#F1C766')+ln('M-10 14l10 -14 10 14',F,5),
 milk=p('M-34 -96L-20 -124H20L34 -96V0H-34z',P)+p('M0 -124H20L34 -96V0H0z',L)+re(-34,-70,68,34,'#CFE3EA')+tx(0,-44,22,'MILK',K),
 tbox=re(-80,-84,160,84,T,12)+p('M0 -84h68a12 12 0 0112 12v60a12 12 0 01-12 12H0z',K)+re(-80,-62,160,8,N)+re(-46,-70,20,24,G,4)+re(26,-70,20,24,G,4),
 tlid=re(-86,-100,172,28,M,10)+re(0,-100,86,28,'#56C49E',10)+ln('M-26 -100v-20q0 -8 8 -8h36q8 0 8 8v20',G,9),
 truck=re(-150,-150,190,116,CR,10)+p('M-55 -150h85a10 10 0 0110 10v106h-95z','#F8E3B0')+tx(-56,-78,40,'DAL',K)+p('M48 -120h50l42 44v42H48z',T)+p('M60 -108h32l28 30H60z',CR)+re(-156,-40,300,16,N,6)+ci(-96,-22,26,N)+ci(-96,-22,10,G)+ci(88,-22,26,N)+ci(88,-22,10,G),
 pump=re(-46,-170,92,170,RD,12)+p('M0 -170h34a12 12 0 0112 12V-12a12 12 0 01-12 12H0z','#b9523a')+re(-30,-152,60,46,CR,6)+tx(0,-120,30,'₹',N)+ln('M46 -120q34 6 30 60t-34 34',N,8),
 crop=''.join(ln(f'M{x} 0q{d} -40 {d*2} -72',F,6)+ln(f'M{x+d} -38l{-d*2} -14',F,5) for x,d in((-200,8),(-130,-8),(-60,7),(10,-7),(80,8),(150,-8))),
 cone=p('M-30 -60L0 10L30 -60z',G)+p('M0 -60H30L0 10z',F)+ln('M-20 -48L8 -10M20 -48L-8 -10','#8a6320',3)+ci(-16,-70,22,RD)+ci(17,-70,22,CR)+ci(0,-94,22,M),
 card30=re(-250,-190,500,190,P,24)+p('M-250 -166a24 24 0 0124 -24h452a24 24 0 0124 24v30h-500z',K)+tx(0,-147,28,'SALARY, A MONTH',P),
 cupb=re(-190,-430,380,430,F,14)+re(-168,-408,336,386,'#5c4215',8)+re(-168,-220,336,12,G)+p('M-190 -430L-290 -396V26L-190 0z',G)+p('M190 -430L290 -396V26L190 0z','#8a6320')+ci(-270,-190,8,CR)+ci(270,-190,8,CR),
 rbi=re(-330,-24,660,24,L,4)+re(-300,-46,600,24,P,4)+re(-280,-250,560,206,W)+re(0,-250,280,206,L)+''.join(re(x,-246,44,202,P,4)+re(x+24,-246,20,202,'#C3D2DE',4) for x in(-262,-180,-98,54,136,218))+re(-46,-190,92,146,N,8)+re(-310,-290,620,44,P,6)+re(0,-290,310,44,L,6)+p('M-120 -290a120 104 0 01240 0z',G)+p('M0 -394a120 104 0 01120 104H0z',F)+ln('M0 -394v-46',N,6)+p('M2 -440h64l-14 18 14 18H2z',T),
 bed=re(-190,-110,24,130,F,8)+re(166,-60,24,80,F,8)+re(-180,-40,360,44,G,10)+re(-160,-84,110,48,P,20)+p('M-60 -76q120 -30 230 0v44H-60z',M)+p('M60 -84q60 -4 110 8v44H60z','#56C49E'),
 vault=ci(0,0,250,'#5b7083')+ci(0,0,222,STEEL)+ci(0,0,190,'#CFE3EA')+''.join(f'<g transform="rotate({k*45})">{ci(0,-206,9,N)}</g>' for k in range(8)),
 hat=p('M-34 0a34 30 0 0168 0z',G)+p('M0 -30a34 30 0 0134 30H0z',F)+re(-44,-4,88,9,G,4)+re(-5,-33,10,30,CR,4),
 lpad=re(-46,-30,92,74,G,12)+p('M0 -30h34a12 12 0 0112 12v50a12 12 0 01-12 12H0z',F)+ln('M-26 -30v-22a26 26 0 0152 0v22',STEEL,12)+ci(0,2,10,N)+re(-4,4,8,22,N,3),
 cart=ln('M-104 -132h28l22 88h96',N,9)+p('M-72 -116H76L56 -52H-54z',T)+p('M10 -116H76L56 -52H10z',K)+ci(-34,-18,15,N)+ci(38,-18,15,N)+ci(-34,-18,5,G)+ci(38,-18,5,G)+ci(-34,-128,20,RD)+ci(6,-134,24,M)+ci(46,-126,18,G),
 paint=re(-44,-84,88,84,STEEL,8)+re(0,-84,44,84,'#74899b',8)+p('M-50 -92h100v18q-14 34 -26 0t-26 10 -24 -8 -24 0z',M)+ln('M-44 -80q44 -70 88 0',N,5),
 van=re(-190,-190,300,150,M,18)+p('M-40 -190H92a18 18 0 0118 18v132H-40z','#56C49E')+p('M110 -166h38q30 0 44 70v56H110z',T)+p('M122 -152h22q20 0 30 54h-52z',CR)+re(-168,-168,112,96,N,8)+re(-196,-46,392,16,N,6)+ci(-104,-26,32,N)+ci(-104,-26,12,G)+ci(118,-26,32,N)+ci(118,-26,12,G),
 wire=f'<circle r="52" fill="none" stroke="{RD}" stroke-width="22"/><circle r="52" fill="none" stroke="#b9523a" stroke-width="6"/>'+ln('M52 0q34 20 20 56',RD,10),
 bike=ci(-100,-46,46,N)+ci(-100,-46,30,'#CFE3EA')+ci(104,-46,46,N)+ci(104,-46,30,'#CFE3EA')+ln('M-100 -46L-30 -92L50 -88L104 -46',STEEL,12)+p('M-44 -128q44 -22 98 6l-8 40h-70z',T)+p('M10 -134q24 2 44 12l-8 40H10z',K)+re(-110,-130,86,18,N,9)+ln('M104 -46L70 -160h-26',N,10)+ci(82,-128,15,G)+re(-34,-84,56,40,F,8),
 horn=p('M0 0L90 -34V34z',G)+p('M0 0L90 0V34z',F)+re(-16,-6,22,12,N,4)+ln('M100 -30l24 -14M104 0h30M100 30l24 14',RD,7),
 brella=p('M-150 0C-146 -96 -70 -130 0 -130C70 -130 146 -96 150 0q-24 -22 -50 0q-26 -22 -50 0q-26 -22 -50 0q-26 -22 -50 0q-26 -22 -50 0z',M)+p('M0 -130C70 -130 146 -96 150 0q-24 -22 -50 0C96 -70 50 -118 0 -130z',T)+ln('M0 -130v-18',G,8)+ln('M0 0V150q0 24 -22 24t-22 -20',G,9),
 dome=p('M-150 0C-146 -96 -70 -130 0 -130C70 -130 146 -96 150 0q-24 -22 -50 0q-26 -22 -50 0q-26 -22 -50 0q-26 -22 -50 0q-26 -22 -50 0z',M)+p('M0 -130C70 -130 146 -96 150 0q-24 -22 -50 0C96 -70 50 -118 0 -130z',T)+ln('M0 -130v-18',G,8),
 baby=p('M-46 -30q0 -46 46 -46t46 46q6 62 -46 76q-52 -14 -46 -76z',CR)+p('M0 -76q46 0 46 46q6 62 -46 76z','#F8E3B0')+ci(0,-34,27,'#B57A4F')+ln('M-15 -36q5 5 10 0M5 -36q5 5 10 0',N,3.5)+ln('M-7 -22q7 7 14 0',N,3.5)+p('M-16 -56q16 -16 32 0z','#3a2a22'),
 hosp=re(-70,-190,140,190,P,12)+re(-70,-190,140,40,RD,12)+tx(0,-163,22,'HOSPITAL',P)+re(-9,-128,18,54,RD,4)+re(-27,-110,54,18,RD,4)+''.join(re(-46,-56+k*18,92-30*(k%2),8,L,4) for k in range(3)),
 sbag=ln('M-34 -120q0 -44 34 -44t34 44',N,9)+p('M-68 -120H68L80 0H-80z',RD)+p('M8 -120H68L80 0H16z','#b9523a')+ci(0,-58,28,CR)+tx(0,-44,38,'%',RD),
 dish=ci(0,0,86,P)+ci(0,0,70,L)+ci(0,0,50,G)+ci(-14,-10,9,CR)+ci(16,6,8,F)+ci(4,-20,6,'#56C49E'),
 bowl=p('M-60 -30h120q0 50 -60 50t-60 -50z',T)+p('M0 -30h60q0 50 -60 50z',K)+f'<ellipse cx="0" cy="-30" rx="60" ry="14" fill="{G}"/>',
 lens=ln('M30 30L84 84',G,16)+ln('M42 42L84 84',F,16)+f'<circle r="42" fill="#E7FAF1" fill-opacity=".3" stroke="{P}" stroke-width="9"/>',
 shoe=p('M-124 -900H-20V-100H-124z',T)+p('M-72 -900H-20V-100H-72z',K)+p('M-120 -110h96q8 20 40 26q64 12 64 44v24H-120z',G)+p('M-40 -110h16q8 20 40 26q64 12 64 44v24H-40z',F)+re(-126,-18,214,20,CR,8),
 school=re(-90,-90,180,90,CR)+re(0,-90,90,90,'#F8E3B0')+p('M-106 -90L0 -140L106 -90z',RD)+re(-18,-52,36,52,K,4)+''.join(re(x,-66,30,28,'#9fd8ea',3) for x in(-72,42)),
 clockf=ci(0,0,62,N)+ci(0,0,52,P)+''.join(f'<g transform="rotate({k*30})">{re(-2,-48,4,9,N)}</g>' for k in range(12)),
 vane=''.join(ci(x,y,3+i%3,P,'opacity=".8"') for i,(x,y) in enumerate(((i*211%1560+20,30+i*97%420) for i in range(34)))))
pic=base64.b64encode(open('m01_1_phone.png','rb').read()).decode()
DEF['scr']=f'<clipPath id="pcl"><rect x="-150" y="-300" width="300" height="600" rx="30"/></clipPath>'+re(-166,-316,332,632,N,44)+f'<image x="-150" y="-300" width="300" height="600" preserveAspectRatio="xMidYMin slice" clip-path="url(#pcl)" href="data:image/png;base64,{pic}"/>'
cast=''.join(who(k,free if n=='arnav' else FIG[n]) for k,n in(('t','thomas'),('f','farida'),('g','gurpreet'),('m','meera'),('a','arnav')))
body=f'<div class="stg">{svg("0 0 1600 900","<defs>"+"".join(f"<g id=\"d-{k}\">{v}</g>" for k,v in DEF.items())+"</defs>"+re(-300,-300,2200,1500,"#F8E3B0",0,"id=\"o0\"")+ci(0,0,0,G,"id=\"o1\"")+f"<g id=\"cam\"><g id=\"lb\"></g><g id=\"ch\">{cast}</g><g id=\"lf\"></g></g><g id=\"ui\"></g>")}<p class="cp" id="cp"></p></div>'
css='''*{animation:none!important;transition:none!important}.stg .hd,.stg .bw0,.stg .bw1{transform-box:view-box;transform-origin:0 0}.stg text{font-variant-numeric:tabular-nums}
.cp{position:absolute;left:50%;bottom:34px;transform:translateX(-50%);margin:0;padding:12px 32px 14px;background:rgba(11,27,50,.93);color:#fff;font:600 38px/1.28 Manrope,sans-serif;letter-spacing:-.01em;border-radius:30px;white-space:nowrap}.cp b{color:#75DDB8;font-weight:800}.cp:empty{display:none}'''
assert all(l[1] and len(l[1])<=84 for l in CAP),[l for l in CAP if len(l[1])>84]
js='const AT=__AT__,EN=__EN__,QS=__QS__,WHO=__WHO__,V=__V__,CAP=__CAP__,STOP=__STOP__,CUT=__CUT__,FPS=__FPS__;'+own+open('m01_1_street.js').read()
for a,b in dict(AT=AT,EN=END,QS={l['n']:[round(AT[l['n']]+o,3) for _,o in l['c']] for l in LINES},WHO={l['n']:l['w'] for l in LINES},V={l['n']:loud(l) for l in LINES},CAP=CAP,STOP=STOP,CUT=CUT,FPS=FPS).items():js=js.replace(f'__{a}__',json.dumps(b,ensure_ascii=False))
# also used by m01_2_boxes.py. sounds: a function, called only for the full film
def make(title,css,body,js,STOP,CUT,CAP,AT,sounds):
    print('film',STOP,'s; intro goes in at',CUT);to=os.path.abspath(sys.argv[1]);PORT=9800+os.getpid()%200*10
    if to.endswith('.mp4'):
        render(to,title,css,body,js,int(round(STOP*FPS)),sounds(),port=PORT);open(to[:-4]+'.json','w').write(json.dumps(dict(CUT=CUT,STOP=STOP,CAP=CAP),ensure_ascii=False))
    else:
        with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
            a=sys.argv[2:];todo=[2*k+.9 for k in range(int(STOP/2))] if a==['all'] else [AT[int(x[1:].split('+')[0])]+float((x.split('+')+['0'])[1]) if x[0]=='L' else float(x) for x in a] # L40+1.5: 1.5 seconds into line 40
            os.makedirs(to,exist_ok=True);mark=logo(tmp);page(os.path.relpath(tmp+'/film.html',OUT),'x',FILM_CSS+css,body,FILM_JS+js);jobs=[]
            j=open('film.mjs').read();assert "await run(`for(let f=0" in j
            open(tmp+'/s.mjs','w').write(j[:j.index("await run(`for(let f=0")]+"await run('frame(0)');for(const f of from.split(',').map(Number)){await run(`frame(${f})`);fs.writeFileSync(`${out}/${String(f).padStart(5,'0')}.jpg`,Buffer.from((await send('Page.captureScreenshot',{format:'jpeg',quality:90})).data,'base64'))}\nprocess.exit();")
            fr=[int(round(x*FPS)) for x in todo]
            for k in range(6):
                if fr[k::6]:jobs.append(subprocess.Popen(['node',tmp+'/s.mjs',tmp+'/film.html',tmp,str(PORT+k),','.join(map(str,fr[k::6])),'0']))
            assert not any([j.wait() for j in jobs])
            for f in sorted(set(fr)):subprocess.run(['ffmpeg','-v','error','-y','-i',f'{tmp}/{f:05}.jpg','-i',mark,'-filter_complex','overlay','-frames:v','1',f'{to}/{f/FPS:06.2f}.jpg'],check=True)
def street_sounds():
    from m01_1_street_sound import sounds
    return sounds()
if __name__=="__main__":
    sys.modules["m01_1_street"]=sys.modules["__main__"]
    make('The 300 that shook the street',css,body,js,STOP,CUT,CAP,AT,street_sounds)
