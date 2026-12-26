# The money house: tank = emergency money, umbrella = insurance, sacks = loans, leak = card dues, garden = investments, kites = goals
from art import *
drop=lambda x,y,s=1,c=M:at(x,y,s,p('M0 -12C7 -2 9 3 9 7a9 9 0 01-18 0C-9 3 -7 -2 0 -12z',c))
def sack(x,y,s=1):return at(x,y,s,p('M-13 -52C-40 -40 -46 0 -30 0H30C46 0 40 -40 13 -52z',G)+p('M4 -52h9C40 -40 46 0 30 0H8C22 -14 20 -40 4 -52z',F)+p('M-16 -66q16 8 32 0l-5 16h-22z',G)+ln('M-13 -52H13',N,5)+f'<text x="0" y="-15" text-anchor="middle" font-size="19" font-weight="800" fill="{N}">EMI</text>')
def kite(x,y,s=1,a=M,b=T):return at(x,y,s,p('M0 -34L-25 0L0 36z',a)+p('M0 -34L25 0L0 36z',b)+ln('M0 -34V36M-25 0H25',P,2.5)+ln('M0 36q10 10 0 20t0 20',G,4)+p('M-9 52l9 5 9 -5v10l-9 -5 -9 5z',G))
def tank(x,cls='',lv=.6):
    # x is the middle; ground at 0, 235 tall
    y=lambda a:f'transform:scaleY({a})'
    return at(x,0,1,ln('M-36 0L-30 -128M36 0L30 -128M-34 -40L31 -92M34 -40L-31 -92',F,6)+re(-52,-138,104,12,G,3)+re(-44,-226,88,88,D,12,f'stroke="{L}" stroke-width="4"')
      +f'<g class="{cls}" style="transform-origin:0 -142px;transition:transform .5s;{y(lv)}">'+re(-40,-222,80,80,M,8)+re(0,-222,40,80,T,8)+'</g>'+re(-26,-238,52,12,G,4)+''.join(ln(f'M-42 {v}h12',P,3) for v in(-162,-182,-202)))
UL='M0 -110C-104 -110 -174 -60 -174 0C-149 -20 -109 -20 -87 0C-62 -20 -24 -20 0 0z';UR='M0 -110C104 -110 174 -60 174 0C149 -20 109 -20 87 0C62 -20 24 -20 0 0z'
def brolly(x,y,s=1,l='',r=''):return at(x,y,s,ln('M0 -124V40',G,7)+''.join(p(u,'none','stroke="#8fa3b3" stroke-width="4" stroke-dasharray="9 9"') for u in(UL,UR))+p(UL,M,f'class="{l}"')+p(UR,T,f'class="{r}"'))
base=home().replace(tree(40,170),'',1).replace(bush(360,.9),'',1)
def mhouse(tk=.6):
    """640x470 drawing with every part in its own class, so HJS can show or hide it."""
    o=p('M6 448C6 424 180 418 320 418S634 424 634 448Q634 468 570 468H70Q6 468 6 448z',K)
    o+=''.join(f'<g class="hk{i}">'+ln(f'M{x} {y+30}Q{x+20} {y+190} 60 430',L,2,'opacity=".6"')+kite(x,y,.8,a,b)+'</g>' for i,(x,y,a,b) in enumerate([(52,190,G,F),(118,96,M,T),(34,64,P,L),(596,60,G,F)]))
    o+=ln('M640 168H566V192',L,9)+'<g class="hin">'+ln('M640 168H566V192',M,5)+'</g>'
    o+=brolly(324,172,1,'hul','hur')+at(120,430,1,base)
    o+=ln('M536 330H444',L,9)+'<g class="hlk">'+drop(490,352)+drop(490,384,.8)+f'<ellipse cx="490" cy="436" rx="40" ry="8" fill="{M}"/></g>'
    o+=at(0,430,1,tank(566,'htk',tk))
    o+=f'<ellipse cx="130" cy="432" rx="30" ry="7" fill="{F}"/>'+''.join(f'<g class="hp{i}">{at(0,430,1,tree(130,h))}</g>' for i,h in enumerate((50,100,165)))
    o+=''.join(f'<g class="hs{i}">{sack(x,y,.86)}</g>' for i,(x,y) in enumerate([(352,446),(424,448),(388,404)]))
    o+=''.join(f'<g class="hf{i}">'+''.join(f'<ellipse cx="{206+i*28+d}" cy="447" rx="4.500" ry="8.500" fill="{c}" stroke="{N}" stroke-width="1.500"/>' for d in(0,11))+'</g>' for i,c in enumerate([G,M,P,G,M]))
    return o+'<g class="hrn">'+''.join(ln(f'M{(i*83)%640} {(i*57)%400}l-7 24','#9fc3dc',3.5) for i in range(46))+'</g>'
HCSS='.hrn{display:none}.wet .hrn{display:block;animation:rn .7s linear infinite}@keyframes rn{from{transform:translate(12px,-40px)}to{transform:translate(0,0)}}\n'
# h: tank 0-1, health/life/leak/income true or false, sacks 0-3, garden 0-3, kites 0-4, feet 0-5
HJS='''const house=(r,h)=>{const q=(c,on)=>{const e=r.querySelector('.'+c);if(e)e.style.display=on?'':'none'};if('tank' in h)r.querySelector('.htk').style.transform=`scaleY(${Math.max(0,Math.min(1,h.tank))})`;
q('hul',h.health);q('hur',h.life);q('hlk',h.leak);q('hin',h.income);for(let i=0;i<3;i++){q('hs'+i,i<h.sacks);q('hp'+i,i==h.garden-1)}for(let i=0;i<4;i++)q('hk'+i,i<h.kites);for(let i=0;i<5;i++)q('hf'+i,i<h.feet)};
'''
