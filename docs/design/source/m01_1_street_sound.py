# The sound of m01_1_street.py: voices, an effect for nearly every movement, and music that goes quiet under the voices.
from m01_1_street import *
def sounds():
    A=AT;E=END;Q=lambda n,i:A[n]+LINES[n-1]['c'][i][1];fx=[];f=lambda t,*a:[fx.append((max(0,t),x)) for x in a]
    up=lambda t,n,a=523.3,b=110,gap=.13,v=.09:[f(t+i*gap,ding(a+b*i,v,.35)) for i in range(n)]
    sq=synth(.16,lambda t:.09*math.sin(6.2832*(700*t+2600*t*t))*min(1,t/.01,(.16-t)/.04));sqd=synth(.16,lambda t:.09*math.sin(6.2832*(1200*t-2200*t*t))*min(1,t/.01,(.16-t)/.04))
    tick=synth(.05,lambda t:.16*math.exp(-90*t)*math.sin(6.2832*1900*t));tap=synth(.05,lambda t:.2*math.exp(-80*t)*math.sin(6.2832*620*t));low=soft(thud,.65);clunk=soft(thud,.85)
    horn=lambda a,b,d=.32,v=.1:synth(d,lambda t:v*min(1,t/.02,(d-t)/.05)*(math.sin(6.2832*(a+(b-a)*t/d*.5)*t)+math.sin(6.2832*1.26*(a+(b-a)*t/d*.5)*t)))
    paper=noise(.7,.4,.2,.35);engine=synth(1.2,lambda t:.09*min(1,t/.2,(1.2-t)/.3)*math.sin(6.2832*70*t+2*math.sin(6.2832*17*t)));screech=synth(.5,lambda t:.07*min(1,t/.03,(.5-t)/.2)*(math.sin(6.2832*(1500*t-600*t*t))+math.sin(6.2832*(1910*t-700*t*t))))
    water=synth(1.3,lambda t:.10*min(1,t/.1,(1.3-t)/.3)*math.sin(6.2832*(300*t+110*t*t)+5*math.sin(6.2832*11*t)));drum=synth(1.0,lambda t:.4*math.exp(-3*t)*math.sin(6.2832*62*t));wind=noise(1.2,.3,.02,.06);wh=soft(whoosh,.8)
    run=lambda t,n,gap=.115:[f(t+i*gap,tap) for i in range(n)]
    dom=lambda t,n,gap:[f(t+i*gap,tick,soft(tap,.5+.5*(i%3==0))) for i in range(n)]
    coins=lambda t,n,gap=.1:[f(t+i*gap,ding(1300+70*(i%5),.04,.16)) for i in range(n)]
    # 1 the dominoes
    [f(.5+i*.06,tick) for i in range(9)];f(1.05,pop);f(1.25,swish);f(1.6,low);dom(1.62,40,.086);h=1.62+10*.086;f(h+.08,clunk);f(1.62+19*.086+.28,thud);f(1.62+27*.086+.18,clunk,tick);h=1.62+36*.086;f(h+.42,ding(1174.7,.18),ding(1568,.1));f(h+.62,tick)
    f(A[1]-.45,swish);f(E[2]+.05,boing);f(A[3]-.25,whoosh);[f(Q(3,1)+i*.17,pop,sqd) for i in range(3)];f(Q(3,2)+.15,ding(1318.5,.13));f(Q(3,3)-.05,low,pop)
    T=A[4]-4.05;f(T,whoosh);[f(T+.25+i*.05,tick,ding(392+i*22,.04,.2)) for i in range(22)];f(T+.35,pop);f(T+.82,pop);f(T+1.17,thud,ding(784,.14));dom(CUT-.55,12,.045)
    # 2 the note
    f(A[4]-.6,pop);f(A[4]+.95,boing);f(A[5]-.5,swish);run(E[5]+.15,7);f(A[6]-.6,swish);f(A[6]+.35,soft(buzz,.5));f(Q(6,1)-.15,ding(1568,.12));run(Q(6,1)+.35,7);r3=E[7]+.05;run(r3,7);f(r3+.8,pop);f(A[8]-.1,sq);f(Q(8,1)+.35,boing)
    f(A[9]-.05,swish);[f(A[9]+x,pop,ding(y,.09,.4)) for x,y in((.75,659.3),(1.5,784),(2.2,987.8))];f(Q(9,1)+1,pop,ding(1318.5,.14));f(A[10]+1.2,ding(1174.7,.09))
    f(A[11]-.5,swish);f(A[11]+1.3,pop,paper);f(A[11]+2.25,pop);f(A[12]-.1,swish);up(A[12]+.1,6,523.3,90,.22,.07);f(Q(12,0)+2.55,pop,boing);f(Q(12,1),ding(1568,.13));run(A[13]-.35,8);f(A[13]+.62,sqd);f(A[13]+.9,synth(1.2,lambda t:.08*min(1,t/.1,(1.2-t)/.3)*math.sin(6.2832*(330*t-90*t*t))))
    f(A[14]-.35,swish);f(A[14]+.15,clunk);[f(A[14]+.5+i*.28,tick,low) for i in range(4)];f(A[15]-.35,wh);[f(A[15]+.35+i*.5,tick,soft(thud,.5)) for i in range(4)];f(Q(15,0)+2.9,drum);f(A[16]-.35,swish);[f(A[16]+.2+i*.45,sq) for i in range(4)];f(Q(16,1)+1.05,boing);up(Q(16,1)+1.15,4,784,130,.09)
    # 3 prices
    f(A[17]-.55,paper);f(A[17]-.2,paper);[f(Q(17,i),tick,ding(784,.07,.25)) for i in range(3)];f(Q(17,3),low,pop);f(A[18]-.4,swish);[f(A[18]+.1+i*.26,shake) for i in range(8)];f(E[18]+.1,boing)
    f(A[19]-.3,swish);run(Q(19,1)-.2,14,.12);f(Q(19,1)+.35,pop);f(Q(19,1)+1.4,engine);f(Q(19,1)+2,pop,horn(330,330,.2,.07));f(A[20]-.25,swish);[f(A[20]+i*.2,shake) for i in range(8)];f(A[20]+.9,pop)
    f(A[21]-.4,swish);[f(A[21]+.2+i*.17,tick,ding(520+i*45,.05,.2)) for i in range(12)];f(Q(21,0)+4.2,thud,pop);f(A[22]-.45,swish,pop);h=A[23]+.9;[f(h+i*.33,tick,sq) for i in range(6)];f(A[24]+.1,thud);f(A[24]+.7,pop)
    f(A[25]-.6,synth(.9,lambda t:.06*min(1,t/.1,(.9-t)/.2)*math.sin(6.2832*(190*t+40*math.sin(6.2832*3*t)*t))),swish);[f(A[25]+.5+i*.45,sqd) for i in range(4)];f(Q(25,1)-.1,pop)
    f(A[26]-.45,swish);[f(A[26]+i*.3,tick) for i in range(12)];f(Q(26,1)+.9,ding(1174.7,.13),pop);f(A[27]-.5,swish);[f(A[27]+1.1+i*.06,tick) for i in range(7)];f(A[27]+1.3,thud);f(A[27]+1.6,drum)
    # 4 RBI
    f(A[28]-.6,wh);f(A[28]-.25,thud);f(A[28]+.1,pop);f(A[28]+.25,pop);f(Q(28,1),clunk,ding(659.3,.13));f(Q(28,2),pop);f(Q(28,2)+.16,pop);f(A[29]-.35,swish);f(A[29]+.4,pop);[f(Q(29,1)+i*.4,ding(z,.06,.6)) for i,z in enumerate((784,659.3,784,659.3,523.3))]
    w=Q(30,1);f(A[30]-.2,swish);[f(w-.35+i*.07,ding(2100,.05,.1)) for i in range(12)];[f(w-.1+i*.17,pop,sq) for i in range(4)];f(A[31]-.25,swish);run(A[31]-.2,18,.14);f(A[31]+.6,pop);f(A[31]+1.4,ding(1318.5,.13));[f(Q(31,1)+.2+i*.1,soft(thud,.35),tick) for i in range(16)];f(Q(31,1)+.9,pop);f(Q(31,1)+1.8,ding(1174.7,.12))
    f(A[32]-.25,swish);coins(A[32],10,.14);f(Q(32,1),swish);f(Q(32,1)+.25,pop,ding(987.8,.12));f(A[33]-.3,swish,pop);f(Q(33,0)+.35,pop);f(Q(33,0)+.8,boing);f(A[34]-.35,swish);f(A[34]+.7,sq);f(A[34]+2.35,ding(1318.5,.11));f(Q(34,1)+.9,ding(1568,.11));f(Q(34,1)+.95,pop,ding(784,.13))
    f(A[35]-.35,swish);[f(A[35]+2.1+i*.06,tick) for i in range(8)];f(A[35]+2.45,low,pop);f(Q(35,1)-.1,swish);pr=Q(35,1)+1.35;f(pr-.4,wh);f(pr,thud,screech);[f(pr+.1+i*.08,tick) for i in range(8)];f(pr+.8,ding(392,.13))
    f(A[36]-.45,swish,engine);f(A[36]+1.5,soft(screech,.6));f(Q(36,1),low);f(A[37]-.2,swish);f(A[37]+.5,synth(.9,lambda t:.07*min(1,t/.2,(.9-t)/.3)*math.sin(6.2832*(300*t-110*t*t))));f(A[38]-.2,swish);f(A[38]+.35,clunk,engine);f(Q(38,1)-.1,pop,ding(1174.7,.12));f(A[39]-.6,swish,buzz);f(A[39]+.1,buzz);dom(E[39]-.75,6,.1)
    # 5 four doors
    f(A[40]-.5,swish);f(A[40]+.75,pop);h=A[40]+1.7;f(h,pop,low,sqd);f(A[41]-.4,swish);up(A[41]-.3,4,392,90,.1);f(A[41]+1.05,pop,ding(987.8,.1));f(A[42]-.2,synth(1.4,lambda t:.07*min(1,t/.1,(1.4-t)/.3)*math.sin(6.2832*(1300*t-260*t*t))));f(A[42]+1.8,pop);f(A[43],pop);[f(A[43]+.4+i*.5,tick) for i in range(6)]
    f(A[44]-.7,swish);run(A[44]+.35,17,.14);h=A[45]+2.7;f(h-.12,swish);f(h,thud,noise(.3,.5,.12,.02));f(h+.3,pop);run(A[46],12,.12);f(A[47]-.15,swish);run(A[47]+1,14,.13);f(Q(47,1),ding(1318.5,.13),pop)
    f(A[48]-.45,swish);[f(A[48]+2.15+i*.05,tick) for i in range(12)];f(A[48]+2.7,low);f(Q(48,0)+1.6,pop);f(A[49]-.4,swish);f(Q(49,1)+.2,paper);f(A[50],pop,low);f(Q(50,1)-.1,pop);[f(Q(50,1)+.4+i*.12,shake) for i in range(5)]
    f(A[51]-.35,swish);f(A[51]+1.3,swish);f(A[51]+2.2,clunk);f(A[52]-.35,wh,engine);[f(A[52]+.2+i*.4,soft(tap,1.4)) for i in range(4)];f(Q(52,0)+1.55,pop,ding(1174.7,.13));f(Q(52,1),pop)
    f(A[53]-.55,swish);f(A[53]-.05,horn(523,523,.22),horn(659,659,.22));f(A[53]+.3,horn(659,659,.5),pop);f(A[54]+.2,swish);f(Q(54,0)+1.2,clunk,tick);f(A[55]-.2,pop);f(Q(55,1)+1.1,ding(1568,.14),pop)
    f(A[56]-.4,swish,rain);f(A[56]+2.2,rain);f(A[56]+.5,pop);f(Q(56,1)+1,pop,ding(784,.1));f(A[57]-.1,swish,rain);[f(A[57]+.1+i*.35,pop) or f(A[57]+.55+i*.35,ding(784+i*130,.08,.3)) for i in range(3)];f(A[58]-.35,swish);f(A[58]+1.0,whoosh);f(A[58]+1.25,ding(987.8,.12))
    # 6 two jars
    f(A[59]-.55,swish);f(A[59]+.5,ding(1760,.1,.4),low);f(A[59]+.85,ding(1975,.1,.4),low);f(A[59]+1.1,pop);coins(A[60]+.4,14,.09);f(Q(60,1)+.3,swish);run(Q(60,1)+.4,7,.1);f(Q(60,2)+.5,wh);run(Q(60,2)+.5,9,.1);f(Q(60,2)+1.45,low);coins(A[61]+.7,12,.09);run(Q(61,1)+.3,8,.1);f(Q(61,1)+1.2,ding(1174.7,.11))
    d=A[62]+1.1;dom(d,12,.05);f(d+.7,low);f(d+.85,swish);[f(d+1+i*.07,ding(1200-60*i,.05,.15)) for i in range(9)];f(A[64]-.05,ding(1318.5,.1));f(A[65]-.05,boing);f(A[66]-.2,swish);f(Q(66,1)+.1,low);f(Q(66,1)+.35,pop);f(A[67]-.5,wh);f(A[67]+.9,ding(659.3,.1));f(Q(67,1),pop);f(Q(67,2),ding(1318.5,.14),pop)
    # 7 four checks
    f(A[68]-.55,swish);[f(Q(68,1)+.1+i*.3,low,ding(523.3+i*110,.1,.4)) for i in range(4)];f(Q(68,1)+1.4,pop);f(A[69]-.4,swish);f(A[69],pop);f(Q(69,0)+.55,swish,ding(784,.1));f(Q(69,1)+.2,pop);f(A[70]-.3,swish);f(Q(70,0)+1.4,swish,ding(987.8,.12));f(A[71]+.25,synth(.6,lambda t:.09*min(1,t/.05,(.6-t)/.05)*math.sin(6.2832*(300*t+400*t*t))));f(A[71]+.8,low);f(A[71]+1.2,pop);f(Q(71,1),boing)
    f(A[72]-.4,swish,pop);f(A[72]+.6,water);f(A[72]+1.5,water);f(Q(72,1)+1.1,ding(1174.7,.14),pop);f(A[73]-.45,swish);f(A[73]-.35,clunk);f(A[73]-.12,clunk);f(A[73]+.55,pop);f(E[73]+.15,ding(880,.09,.3));f(A[74]+.35,ding(784,.14));f(A[74]+.75,ding(1174.7,.14));f(Q(74,1),pop)
    f(A[75]-.4,swish,rain);f(A[75]+2.1,rain);f(Q(75,0),pop);f(Q(75,1),wh);f(Q(75,1)+.35,pop,ding(784,.1));f(Q(75,2),wh);f(Q(75,2)+.45,pop,ding(987.8,.1));f(A[76]-.45,wind,swish);f(A[76],pop);f(Q(76,1),pop);f(Q(76,1)+.6,wind);f(A[77]-.25,swish);run(A[77]-.2,15,.13);coins(A[77],6,.2);f(A[78]-.1,boing);f(Q(78,0),low);f(Q(78,1),pop);f(Q(78,2)-.1,wh,sqd);f(Q(78,2)+1.2,wind,ding(987.8,.1))
    f(A[79]-.4,swish,pop);f(Q(79,1)+.1,paper);f(Q(79,1)+1.2,ding(1318.5,.13))
    # 8 ten months
    f(A[80]-.55,swish);f(Q(81,1)+.3,paper);f(Q(81,1)+.8,paper);f(A[82]-.25,swish);[f(Q(82,i)-.2,pop,sq) for i in range(3)];[f(Q(82,i)+1.2,sqd,pop) for i in range(3)];f(A[83]-.4,swish);coins(Q(83,0)+.3,7,.11);f(Q(83,0)+1.2,pop,ding(1174.7,.11));f(Q(83,1)+1.3,pop);f(Q(83,2)+.35,water);coins(Q(83,2)+.4,9,.08)
    b=E[83]+.55;[f(b+i*.42,tick,pop,ding(523.3*2**(k/12),.13,.4)) for i,k in enumerate((0,2,4,5,7,9,11,12,14,16))];f(b+6*.42,swish);f(b+5*.42,soft(rain,.8));f(A[84]-.3,clunk);f(A[84]-.05,clunk);f(A[84]+.3,ding(1568,.14),pop);f(Q(84,0)+1.5,tap,boing);f(A[85],pop);f(A[85]+.5,shake);f(Q(85,1),ding(1174.7,.13),pop)
    # 9 again
    f(A[87]-.45,sqd);f(A[87]-.12,low);T=[Q(87,0)+.1,Q(87,1)+.1,Q(87,2)+.1,A[88]+1.0,A[88]+1.75,A[88]+2.9];[f(h,tick,low if i<3 else clunk,pop) for i,h in enumerate(T)];hs=E[88]+.55;f(hs,thud,noise(.4,.6,.14,.02));[f(hs+.15+i*.13,ding(1500+(i%2)*90,.05/(1+i*.15),.12)) for i in range(9)];f(A[89]-.1,ding(1760,.12),pop)
    f(A[90]-.55,wh);f(Q(90,1)+.35,ding(1318.5,.13));f(A[91]-.5,swish);f(Q(91,1)+.8,pop);[f(E[91]+.2+i*.4,tick) for i in range(5)];c=A[92]-.15;[f(c+.25+i*.16,low,ding(523.3+i*90,.08,.3)) for i in range(5)];f(c+1.75,swish);f(c+2.2,ding(1174.7,.13));f(A[93]-.45,swish);f(A[93],pop);f(A[93]+.8,pop);f(Q(93,1),ding(1568,.13),pop);f(A[94]-.5,swish);f(E[94]-.15,sqd);f(A[95]-.12,tick,boing)
    # music: loud in the hook, quiet under voices, gone at the shocks
    TALK=[(A[l['n']]-.08,END[l['n']]) for l in LINES];QUIET=[(1.62+37*.086,A[3]-.3),(Q(15,0)+2.9,Q(16,1)+1.05),(A[24]+.05,A[24]+1.35),(A[45]+2.68,A[46]+.1),(d+1.6,A[65]),(A[73]-.4,A[74]),(A[86]-.7,A[87]-.1),(hs-.05,A[90]-.5),(E[91],A[92])]
    bed=array.array('h',bytes(2*int(STOP*RATE)));level=0;base=0;h=RATE//100
    for k in range(int(STOP*100)):
        t=k/100;e=[y for x,y in QUIET if x<=t<y]
        if e:level=0;base=min(e);continue
        want=(.6 if t<A[1] else .5 if CUT-3.3<t<CUT else .17 if any(x<=t<y for x,y in TALK) else .36)*min(1,max(0,(STOP-t)/.8));new=want if level==0 else level+(want-level)*.09
        for n in range(k*h,min((k+1)*h,len(bed))):bed[n]=int(mus[(n-int(base*RATE))%len(mus)]*(level+(new-level)*(n-k*h)/h))
        level=new
    print(len(fx),'sound effects')
    return [(0,bed)]+[(int(A[l['n']]*RATE),voice(l,RATE)) for l in LINES]+[(int(x*RATE),a) for x,a in fx]
