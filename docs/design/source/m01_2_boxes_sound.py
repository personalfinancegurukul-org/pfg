# The sound of m01_2_boxes.py: voices, an effect for nearly every movement, and music that goes quiet under the voices.
from m01_2_boxes import *
def sounds():
    A=AT;E=END;Q=lambda n,i:A[n]+LINES[n-1]['c'][i][1];fx=[];f=lambda t,*a:[fx.append((max(0,t),x)) for x in a]
    up=lambda t,n,a=523.3,b=110,gap=.13,v=.09:[f(t+i*gap,ding(a+b*i,v,.35)) for i in range(n)]
    sq=synth(.16,lambda t:.09*math.sin(6.2832*(700*t+2600*t*t))*min(1,t/.01,(.16-t)/.04));sqd=synth(.16,lambda t:.09*math.sin(6.2832*(1200*t-2200*t*t))*min(1,t/.01,(.16-t)/.04))
    tick=synth(.05,lambda t:.16*math.exp(-90*t)*math.sin(6.2832*1900*t));tap=synth(.05,lambda t:.2*math.exp(-80*t)*math.sin(6.2832*620*t));low=soft(thud,.65);clunk=soft(thud,.85);wh=soft(whoosh,.8);paper=noise(.7,.4,.2,.35)
    engine=synth(1.2,lambda t:.09*min(1,t/.2,(1.2-t)/.3)*math.sin(6.2832*70*t+2*math.sin(6.2832*17*t)));horn=synth(.22,lambda t:.1*min(1,t/.02,(.22-t)/.05)*(math.sin(6.2832*523*t)+math.sin(6.2832*659*t)))
    sigh=synth(1.0,lambda t:.08*min(1,t/.1,(1.0-t)/.3)*math.sin(6.2832*(330*t-90*t*t)));water=synth(1.3,lambda t:.10*min(1,t/.1,(1.3-t)/.3)*math.sin(6.2832*(300*t+110*t*t)+5*math.sin(6.2832*11*t)))
    run=lambda t,n,gap=.115:[f(t+i*gap,tap) for i in range(n)]
    coins=lambda t,n,gap=.1:[f(t+i*gap,ding(1300+70*(i%5),.04,.16)) for i in range(n)]
    box=lambda t:f(t,thud,noise(.25,.5,.1,.02));lid=lambda t:f(t,sq,pop)
    yay=lambda t:up(t,5,784,130,.09)
    # 1 who is better off
    f(.15,sq);f(.5,low);f(.55,sq);f(.95,low);[f(.95+i*.08,tick) for i in range(9)];f(1.75,ding(1174.7,.12));f(2.15,wh);f(2.7,pop,ding(1318.5,.15),ding(1568,.1));up(2.95,3,784,130,.09)
    f(Q(1,0)+.3,swish,engine);f(Q(1,0)+.9,swish);f(Q(1,0)+1.45,low);f(Q(1,1)+.5,swish,engine);f(Q(1,2)-.05,pop);[f(A[2]+i*.35,boing) for i in range(2)];f(Q(2,1),ding(1568,.12));f(A[3]-.35,swish);f(Q(3,1),pop)
    T0=A[4]-4.2;f(T0,whoosh);[box(T0+.35+i*.3) for i in range(4)];[f(T0+1.55+i*.3,pop,ding(784+i*260,.1)) for i in range(2)];[lid(CUT-.75+i*.07) for i in range(4)]
    # 2 income
    box(A[4]+.05);f(A[4]+.35,pop);lid(Q(4,1));f(Q(4,2),ding(987.8,.12));f(Q(5,1)-.1,buzz);coins(Q(5,1),16,.09);f(Q(5,1)+.1,pop);yay(Q(5,1)+.6)
    f(A[6]-.45,swish);f(A[6]+.55,pop);coins(A[6]+.5,6,.13);f(A[7]-.3,swish);f(A[7]+.5,clunk);coins(A[7]+.6,6,.16);f(A[7]+.6,pop);f(A[8]-.4,swish);f(A[8]+.15,pop);f(A[8]+.75,pop);run(A[8],22,.14);f(Q(8,1)+1,boing)
    f(A[9]-.5,swish);coins(A[9]-.2,22,.12);f(Q(9,1),clunk);run(Q(9,1)+.3,22,.12);f(Q(9,1)+.3,pop)
    # 3 expenses
    f(A[10]-.65,wh);box(A[10]-.3);f(Q(10,0),ding(987.8,.12));lid(Q(10,1)-.2);[f(Q(10,1)+.2+i*.18,sq) for i in range(9)];run(Q(10,1)+.6,24,.11);f(Q(10,2),pop)
    f(A[11]-.4,swish);[f(Q(11,i),paper,ding(659.3+i*90,.09,.3)) for i in range(4)];f(A[12]-.05,pop,sqd);[f(A[12]+d+.15,low) for d in(0,.12,.24,.4,.52)];f(A[13]+.1,boing);f(A[14],clunk,ding(523.3,.12));f(Q(14,1),pop,ding(1174.7,.12))
    f(A[15]-.6,wh);run(A[15]-.4,34,.12);f(A[15]+.1,pop);f(A[15]+1.1,pop);f(A[15]+2.2,ding(784,.12),pop);[f(E[15]+.15+i*.33,tick,soft(tap,1.2)) for i in range(5)];f(A[16]-.25,swish);f(A[16],sigh);run(A[16]+.3,20,.12);f(Q(16,1)+.3,pop)
    # 4 assets
    f(A[17]-.65,wh);box(A[17]-.3);f(Q(17,0),ding(987.8,.12));lid(Q(17,1)-.2);yay(Q(17,1));f(Q(17,2)+.2,pop);f(A[18]-.4,swish)
    [[coins(Q(18,i)+.02,n*2,.45/(n*2)),f(Q(18,i)+.45,pop)] for i,n in enumerate((2,3,5))];h=Q(19,1)-.1;f(h-.35,swish);f(h,thud,noise(.35,.6,.14,.02));f(h+.15,ding(1318.5,.14),pop)
    f(A[20]-.4,swish);f(A[20],pop,ding(1760,.12));f(A[20]+.3,ding(2093,.06));f(Q(20,1),pop);f(Q(20,1)+.4,ding(1174.7,.1));f(A[21]-.3,swish);f(A[21]+.6,thud,ding(1318.5,.14));f(A[22],boing);yay(A[22]);yay(A[22]+.7);f(A[22]+.1,shake)
    f(A[23]-.6,soft(whoosh,.6));box(A[23]+.75)
    # 5 liabilities
    f(A[24]-.45,swish);f(Q(24,0),ding(392,.14));lid(Q(24,1)-.2);f(Q(24,1)+.2,low);f(Q(24,2)+.1,pop);f(A[25]-.35,swish)
    [f(x,thud,sqd) for x in(A[25]+.5,Q(25,1)+.4)];[f(x,clunk,sqd) for x in(A[26]+.1,Q(26,1)+.3)];f(A[27]-.45,swish);f(A[27]+.1,shake,boing);f(A[28]-.4,swish);f(Q(28,0)+.2,pop);[f(Q(28,1)+.35+i*.28,clunk,ding(523.3-i*80,.1)) for i in range(3)];f(Q(28,2)+.3,pop,ding(1174.7,.13));f(A[29]-.7,wh);f(E[29]+.1,boing)
    # 6 net worth
    f(A[30]-.6,wh);v=Q(30,1);f(v,thud);f(v+1.15,clunk);f(Q(30,2),pop,ding(1174.7,.13));f(A[31]-.4,swish);f(A[31]+.2,thud);f(A[31]+1.25,thud);f(Q(31,1),pop,ding(987.8,.14),ding(1318.5,.09));f(A[32]-.35,swish);f(A[32],boing);f(Q(33,1),ding(784,.1))
    f(A[34]-.45,swish);f(A[34]+.1,pop);f(Q(34,1)+.4,pop);coins(Q(34,1),20,.12);[f(Q(34,1)+.9+i*.24,tick,ding(659.3+i*70,.05,.2)) for i in range(7)];f(A[35]-.5,swish);f(A[35]+.6,thud);f(Q(35,1)+.6,tap,sqd);f(Q(35,2),pop,ding(1174.7,.14),ding(1568,.1))
    f(A[36]-1.35,wh);[f(A[36]-1.1+i*.09,tick) for i in range(7)];f(A[36]-.45,clunk);j=E[36]+1.0;f(j,sq,swish);f(j+.6,pop,ding(1568,.15));yay(j+.65);f(A[37]+.1,pop);f(Q(37,1)+.1,pop)
    f(A[38]-.5,swish);f(A[38]+.2,pop);f(Q(38,1)-.1,swish);f(Q(38,1)+.2,water);f(Q(38,2)-.1,pop);f(Q(38,2)+.45,ding(1318.5,.14))
    # 7 again, and your turn
    f(A[39]-.55,wh);[box(Q(39,i)) for i in range(4)];[f(Q(39,i)+.15,ding(659.3+i*130,.1)) for i in range(4)];coins(A[39]+.2,10,.16);run(Q(39,1)+.5,16,.12);f(A[40]-.35,swish);f(A[40]+.25,tick);f(A[40]+1.0,pop,ding(1568,.14))
    f(A[41]-.5,swish);f(A[41]+.1,pop);f(Q(41,1),pop,ding(987.8,.1));n=Q(41,2);[f(n+i*.28,soft(paper,.8),tick) for i in range(4)];f(n+1.2,ding(1318.5,.13));f(A[42]-.55,swish);f(Q(42,1),pop);f(Q(42,2)-.1,clunk,pop);f(Q(42,2)+1,clunk,pop);[f(E[42]+.15+i*.4,tick) for i in range(3)]
    f(A[43]-1.6,swish);[f(A[43]-1.2+i*.95,engine) for i in range(6)];f(A[43]-.25,horn);f(A[43]-.02+.0,tick);f(A[44]-.6,sq);f(A[44]-.33,low);f(A[45]-.1,boing);f(E[45]+.1,wh,horn);yay(E[45]+.3)
    # music: loud in the hook, quiet under voices, gone at the shocks
    TALK=[(A[l['n']]-.08,END[l['n']]) for l in LINES];QUIET=[(E[15]+.05,A[16]),(A[23]-.6,A[24]-.45),(E[36]-.05,E[36]+1.0)]
    bed=array.array('h',bytes(2*int(STOP*RATE)));level=0;base=0;h=RATE//100
    for k in range(int(STOP*100)):
        t=k/100;e=[y for x,y in QUIET if x<=t<y]
        if e:level=0;base=min(e);continue
        want=(.6 if t<A[1] else .5 if CUT-3.3<t<CUT else .17 if any(x<=t<y for x,y in TALK) else .36)*min(1,max(0,(STOP-t)/.8));new=want if level==0 else level+(want-level)*.09
        for n in range(k*h,min((k+1)*h,len(bed))):bed[n]=int(mus[(n-int(base*RATE))%len(mus)]*(level+(new-level)*(n-k*h)/h))
        level=new
    print(len(fx),'sound effects')
    return [(0,bed)]+[(int(A[l['n']]*RATE),voice(l,RATE)) for l in LINES]+[(int(x*RATE),a) for x,a in fx]
