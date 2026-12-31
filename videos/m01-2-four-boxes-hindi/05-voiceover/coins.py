# Hindi intro and ending: puts the Hindi recordings and words into coin_intro.py and coin_end.py (branch worktree-catch-the-coin). Run: python3 coins.py COIN_SOURCE_FOLDER
import json,re,array,subprocess,sys,unicodedata
from lines import L
C=sys.argv[1]+'/';B=json.load(open('best.json'));R=24000;s=open('pack.py').read();exec(s[s.index('wt=lambda'):s.index('F={};out=[]')]);X={str(n):x for n,_,x,_ in L}
def put(n,to,room,lead=0): # trims, speeds up only if it doesn't fit (never above 1.2), saves as voice/to.mp3; gives back when each word starts
    raw=lambda *f:array.array('h',subprocess.run(['ffmpeg','-nostdin','-v','error','-i',B[n],*f,'-f','s16le','-ac','1','-ar',str(R),'-'],capture_output=True,check=True).stdout)
    r=runs(raw());a,b=max(0,r[0][0]-.03),r[-1][1]+.08;q=max(1,(b-a)/room);assert q<1.2,(n,q);f=['-af',f'atrim={a}:{b},asetpts=PTS-STARTPTS,atempo={q:.3f}'+(f',adelay={int(lead*1000)}' if lead else '')]
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',B[n],*f,'-ar','44100','-ac','1','-b:a','160k',C+f'voice/{to}.mp3'],check=True)
    r=[[(y-a)/q+lead,(z-a)/q+lead] for y,z in r];w=X[n].split();tot=sum(z-y for y,z in r);all_=sum(map(wt,w));o=[];k=0
    for v in w:
        g=k/all_*tot
        for y,z in r:
            if g<=z-y+1e-6:break
            g-=z-y
        o.append(round(y+g,2));k+=wt(v)
    print(to,round((b-a)/q,2),'speed',round(q,2),list(zip(w,o)));return o,(b-a)/q+lead
put('in-money','in-money',1.2);[put('in-catch-'+k,'in-catch-'+k,.72,.06) for k in 'amfgt'];s1,_=put('in-stop1','in-stop1',1.3);s2,_=put('in-stop2','in-stop2',1.5)
lk,_=put('out-like','out-like',5.9);qu,_=put('out-question','out-question',5.2);re_,_=put('out-remember','out-remember',7.8);put('out-this','out-this',3.0);se,_=put('out-secure','out-secure',3.3)
def patch(f,P):
    s=open(C+f).read()
    for a,b in P:assert s.count(a)>=1,(f,a);s=s.replace(a,b)
    open(C+f,'w').write(s)
FONT='<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Mukta:wght@500;600;700;800&display=block">'
CSS="css+='.say{letter-spacing:0!important}*,.stg text{font-family:Manrope,Mukta,sans-serif!important}'\nbody=body.replace('<div class=\"stg\">','"+FONT+"<div class=\"stg\">',1)\n"
patch('coin_intro.py',[("(LN,('Stop',.02),('*chasing.',.4)),(LN+1.42,('Start',.02),('*understanding.',.34))",f"(LN,('भागना',.02),('*छोड़ो।',{s1[1]})),(LN+1.42,('समझना',.02),('*शुरू करो।',{s2[1]}))"),("<span>Catch it!</span>","<span>पकड़ो!</span>"),
 ("cut('in-money',(.12,.74),(1.02,1.7))","cut('in-money',(0,1.24))"),("(('a',.06,0),('m',.06,.03),('f',.06,.015),('g',.13,.02),('t',.06,.045))","(('a',.06,0),('m',.06,.03),('f',.06,.015),('g',.06,.02),('t',.06,.045))"),
 ("(LN,cut('in-stop',(.32,1.5),(1.9,3.6)))","(LN,cut('in-stop1',(0,1.36))),(LN+1.42,cut('in-stop2',(0,1.52)))"),("own=js[js.index('const cl=')",CSS+"own=js[js.index('const cl=')")])
w=lambda o,b,i:round(b+o[i],2)
# words of each spoken line: X['out-...'].split()
W1,W2,W3,W5=(X[k].split() for k in('out-like','out-question','out-remember','out-secure'));a1,a2,a3,a5=1.95,8.15,13.9,28.1;I=lambda W,x:next(i for i,v in enumerate(W) if v.startswith(x))
say=f"""SAY=[(170,(('वीडियो',{w(lk,a1,I(W1,'वीडियो'))}),('*काम',{w(lk,a1,I(W1,'काम'))}),('*आया?',{w(lk,a1,I(W1,'आया'))})),{w(lk,a1,I(W1,'लाइक'))-.15:.2f}),(170,(('कोई',{w(qu,a2,0)}),('*सवाल?',{w(qu,a2,1)})),{w(qu,a2,I(W2,'किसी'))-.2:.2f}),(170,(('कोई',{w(qu,a2,I(W2,'किसी'))}),('*विषय?',{w(qu,a2,I(W2,'विषय'))})),{w(qu,a2,I(W2,'नीचे'))-.2:.2f}),(120,(('नीचे',{w(qu,a2,I(W2,'नीचे'))}),('*कमेंट',{w(qu,a2,I(W2,'कमेंट'))}),('में',{w(qu,a2,I(W2,'में'))}),('लिखिए',{w(qu,a2,I(W2,'लिखिए'))})),13.3),
 (100,(('*सीखने',{w(re_,a3,I(W3,'सीखने'))}),('से',{w(re_,a3,I(W3,'सीखने')+1)}),('शुरू',{w(re_,a3,I(W3,'शुरू'))})),{w(re_,a3,I(W3,'आज़माने'))-.18:.2f}),(100,(('*आज़माने',{w(re_,a3,I(W3,'आज़माने'))}),('से',{w(re_,a3,I(W3,'आज़माने')+1)}),('आगे',{w(re_,a3,I(W3,'बढ़ता'))})),{w(re_,a3,I(W3,'सही'))-.18:.2f}),(100,(('*सही',{w(re_,a3,I(W3,'सही'))}),('*फ़ैसलों',{w(re_,a3,I(W3,'फ़ैसलों'))}),('से',{w(re_,a3,I(W3,'फ़ैसलों')+1)}),('सफल',{w(re_,a3,I(W3,'सफल'))})),22.6),
 (112,(('Learn.',25.25),('Experiment.',26.14),('*Grow.',27.24)),27.95),(100,(('आज',{w(se,a5,0)}),('सीखो,',{w(se,a5,1)}),('*कल',{w(se,a5,2)}),('*सुरक्षित',{w(se,a5,3)}),('*करो!',{w(se,a5,4)})),31.4),(100,(('याद',{w(re_,a3,0)}),('रखिए,',{w(re_,a3,1)}),('पैसों',{w(re_,a3,2)}),('का',{w(re_,a3,3)}),('*सफ़र',{w(re_,a3,4)})),{w(re_,a3,I(W3,'सीखने'))-.18:.2f})]"""
s=open(C+'coin_end.py').read();k=s.index("    SAY=[(170,(('Found'");e=s.index("    CHEER=[(JOY,3.5)");s=s[:k]+'    '+say+'\n'+s[e:]
open(C+'coin_end.py','w').write(s)
patch('coin_end.py',[("BADGE=[4.59,5.15,6.03]",f"BADGE=[{w(lk,a1,I(W1,'लाइक'))},{w(lk,a1,I(W1,'शेयर'))},{w(lk,a1,I(W1,'सब्सक्राइब'))}]"),("DROP=11.83;TOPIC=10.75",f"DROP={w(qu,a2,I(W2,'नीचे'))};TOPIC={w(qu,a2,I(W2,'विषय'))}"),
 ("'Watch next'","'आगे देखिए'"),('"Watch next"','"आगे देखिए"'),("M1190 226a160 160 0 010 320a160 160 0 010 -320z','Subscribe'","M1190 226a160 160 0 010 320a160 160 0 010 -320z','सब्सक्राइब'"),('else "Subscribe"','else "सब्सक्राइब"'),("(like,'Like'),(share,'Share')","(like,'लाइक'),(share,'शेयर')"),("(bell,'Subscribe')","(bell,'सब्सक्राइब')"),
 ("('Budget?',118),('Tax?',68),('EMI?',68)","('बजट?',88),('टैक्स?',88),('EMI?',68)"),("'For learning only. Not investment advice.','The voices are made with AI.'","'सिर्फ़ सीखने के लिए। निवेश की सलाह नहीं।','आवाज़ें AI से बनी हैं।'"),("if n=='out-secure':a[:int(.68*RATE)]","if 0:a[:int(.68*RATE)]"),("own=js[js.index('const cl=')",CSS+"own=js[js.index('const cl=')")])
json.dump(dict(intro=[[.02,1.25,'अर्णव: मेरे पैसे!'],[1.35,2.2,'पकड़ो!'],[2.65,4.05,'भागना छोड़ो।'],[4.08,5.6,'समझना शुरू करो।'],[5.65,7.7,'Personal Finance Gurukul']],
 end=[[1.95,w(lk,a1,I(W1,'लाइक'))-.05,'अगर ये वीडियो आपके काम आया,'],[w(lk,a1,I(W1,'लाइक')),8.0,'तो इसे लाइक, शेयर और सब्सक्राइब ज़रूर करें।'],[8.15,w(qu,a2,I(W2,'नीचे'))-.05,'कोई सवाल है, या किसी विषय पर वीडियो चाहिए?'],[w(qu,a2,I(W2,'नीचे')),13.6,'नीचे कमेंट में लिखिए।'],[13.9,w(re_,a3,I(W3,'आज़माने'))-.05,'याद रखिए, पैसों का सफ़र सीखने से शुरू होता है,'],[w(re_,a3,I(W3,'आज़माने')),w(re_,a3,I(W3,'और'))-.05,'आज़माने से बढ़ता है,'],[w(re_,a3,I(W3,'और')),21.9,'और सही फ़ैसलों से सफल होता है।'],[21.95,24.9,'ये है पर्सनल फ़ाइनेंस गुरुकुल।'],[25.25,28.0,'Learn. Experiment. Grow.'],[28.1,31.4,'आज सीखो, कल सुरक्षित करो!']]),open('intro-end-lines.json','w'),ensure_ascii=False)
