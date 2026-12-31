# Module 1, video 2, "The four money boxes": the whole film without the coin intro and ending. The words: videos/m01-2-four-boxes/02-script/script-v2.md
# Run: python3 -B m01_2_boxes.py OUT.mp4, or FOLDER 12 30 / FOLDER L28+1.5 / FOLDER all for pictures (see m01_1_street.py, which has the shared drawings and helpers). Add --hi for the Hindi film.
from m01_1_street import *
HI='--hi' in sys.argv # the Hindi film: words, voices and names from m01_2_boxes_hi.py, everything else the same
if HI:sys.argv.remove('--hi');import m01_2_boxes_hi as hi
LINES=json.load(open('m01_2_boxes_hi.json' if HI else 'm01_2_boxes.json'));assert [l['n'] for l in LINES]==list(range(1,46))
# the sums on screen, in thousands of rupees a month and in lakh
SP=[25,10,12,8,25];OWN,OWE=[2,3,5,40],[30,5]
assert sum(SP)==80 and 100-sum(SP)==20 and sum(OWN)==50 and sum(OWE)==35 and sum(OWN)-sum(OWE)==15 and 40-30==10 and 3+4+10-1==16 and 50-35==15
assert 24500<emi(3e6,8,240)<25500 and 9500<emi(5e5,9,60)<10500
GAP={1:4.0,2:.9,3:.5,4:4.7,5:.5,6:.65,7:.45,8:.55,9:.75,10:1.0,11:.5,12:.4,13:.4,14:.7,15:.95,16:2.0,17:1.1,18:.55,19:.4,20:.7,21:.6,22:.45,23:1.0,24:1.0,25:.5,26:.55,27:.7,28:.5,29:1.1,30:1.1,31:.8,32:.55,33:.4,34:.75,35:1.6,36:1.7,37:2.4,38:.85,39:1.0,40:.6,41:1.0,42:1.0,43:2.0,44:.45,45:.5}
t=0;AT={}
for l in LINES:t=round(t+GAP[l['n']],3);AT[l['n']]=t;t+=l['d']
END={l['n']:round(AT[l['n']]+l['d'],3) for l in LINES};STOP=math.ceil((t+1.5)*FPS)/FPS;CUT=round((AT[4]-.8)*FPS)/FPS
NUM=[('one lakh','₹1 lakh'),('One lakh','₹1 lakh'),('earns fifty thousand','earns ₹50,000'),('twenty-five thousand','₹25,000'),('Car EMI, ten','Car EMI, ₹10,000'),('Food, twelve','Food, ₹12,000'),('Travel, eight','Travel, ₹8,000'),('Shopping and fun, twenty-five','Shopping and fun, ₹25,000'),('Eighty thousand','₹80,000'),('Twenty thousand','₹20,000'),('Your part is ten','Your part is ₹10 lakh'),('He owes one.','He owes ₹1 lakh.'),('That\'s sixteen','That\'s ₹16 lakh'),
 ('thirty-five lakh','₹35 lakh'),('Two lakh','₹2 lakh'),('Three lakh','₹3 lakh'),('Five lakh','₹5 lakh'),('five lakh','₹5 lakh'),('Forty lakh','₹40 lakh'),('thirty lakh','₹30 lakh'),('Thirty lakh','₹30 lakh'),('Fifteen lakh','₹15 lakh'),('seventeen lakh','₹17 lakh'),('Fifty lakh','₹50 lakh'),('fifty lakh','₹50 lakh'),("'",'’')]
def cap(x):
    for a,b in NUM:x=x.replace(a,b)
    return x
if HI:SPK=hi.SPK;cap=hi.cap
CAP=[]
for l in LINES:
    for i,(x,o) in enumerate(l['c']):CAP.append([SPK[l['w']],cap(x),round(max(0,AT[l['n']]+o-.05),2),round(AT[l['n']]+(l['c'][i+1][1]-.06 if i+1<len(l['c']) else l['d']+.25),2)])
for a,b in zip(CAP,CAP[1:]):a[3]=min(a[3],b[2]-.02)
assert all(l[1] and len(l[1])<=84 and '-₹' not in l[1] for l in CAP)
NEW=dict(
 trophy=re(-40,-22,80,22,N,6)+re(-24,-44,48,26,F,4)+re(-8,-70,16,32,G)+p('M-46 -156H46q0 84 -46 90q-46 -6 -46 -90z',G)+p('M0 -156H46q0 84 -46 90z',F)+ln('M-46 -142q-34 -2 -28 28t36 28M46 -142q34 -2 28 28t-36 28',G,9)+re(-52,-164,104,14,'#F1C766',7),
 car=p('M-190 -40q0 -44 40 -50l44 -8 40 -46q8 -10 22 -10h84q14 0 24 10l40 44 60 12q30 8 30 48z',RD)+p('M10 -154h30q14 0 24 10l40 44 60 12q30 8 30 48H10z','#b9523a')+p('M-90 -98l32 -36q4 -5 12 -5h38v41zM8 -139h30q8 0 14 6l32 35H8z','#CFE3EA')+re(-196,-46,392,14,N,7)+ci(-106,-32,34,N)+ci(-106,-32,14,STEEL)+ci(112,-32,34,N)+ci(112,-32,14,STEEL)+ci(182,-72,8,'#F1C766'),
 chairb=re(-130,-270,260,270,K,40)+re(0,-270,130,270,'#066A63',40),
 chairf=re(-120,-120,240,96,T,20)+re(-160,-170,64,170,K,28)+re(96,-170,64,170,'#066A63',28)+re(-70,-134,60,146,W,24)+re(10,-134,60,146,L,24)+re(-84,-6,74,28,F,10)+re(10,-6,74,28,F,10)+re(-140,-14,24,30,F,4)+re(116,-14,24,30,F,4),
 bangle=f'<circle r="58" fill="none" stroke="{G}" stroke-width="26"/><path d="M0 -58a58 58 0 010 116" fill="none" stroke="{F}" stroke-width="26"/>'+''.join(f'<g transform="rotate({k*45})">{ci(0,-58,6,CR)}</g>' for k in range(8)),
 pencil=p('M0 0L16 -34H-16z',CR)+p('M0 0l6 -13H-6z',N)+re(-16,-190,32,156,G)+re(0,-190,16,156,F)+re(-16,-208,32,22,RD,6))
body=body.replace('<defs>','<defs>'+''.join(f'<g id="d-{k}">{v}</g>' for k,v in NEW.items()),1)
src=open('m01_1_street.js').read()
js='const AT=__AT__,EN=__EN__,QS=__QS__,WHO=__WHO__,V=__V__,CAP=__CAP__,STOP=__STOP__,CUT=__CUT__,FPS=__FPS__;'+own+src[:src.index('// ==== 1. the dominoes')]+(hi.words if HI else str)(open('m01_2_boxes.js').read())+src[src.index('const WX_=[800'):]
for a,b in dict(AT=AT,EN=END,QS={l['n']:[round(AT[l['n']]+o,3) for _,o in l['c']] for l in LINES},WHO={l['n']:l['w'] for l in LINES},V={l['n']:loud(l) for l in LINES},CAP=CAP,STOP=STOP,CUT=CUT,FPS=FPS).items():js=js.replace(f'__{a}__',json.dumps(b,ensure_ascii=False))
if HI:css+=hi.CSS;body=hi.body(body);js=hi.fonts(js)
if __name__=="__main__":
    def sounds():
        sys.modules["m01_2_boxes"]=sys.modules["__main__"]
        import m01_2_boxes_sound as s
        return s.sounds()
    make('पैसों के चार डिब्बे' if HI else 'The four money boxes',css,body,js,STOP,CUT,CAP,AT,sounds)
