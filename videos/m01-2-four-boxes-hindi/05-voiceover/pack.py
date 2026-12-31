# best takes -> voice/box-hi-X.mp3 (one file for each speaker) and m01_2_boxes_hi.json (where each line and sentence starts)
import json,re,array,subprocess,unicodedata,os
from lines import L
S0='/Volumes/e/personal-finance-gurukul-master/.claude/worktrees/m01-1-economy-script/docs/design/source/';B=json.load(open('best.json'));R=24000
s=open('../split2.py').read();exec(s[s.index('def fit('):s.index('for w,ks in R.items()')])
wt=lambda x:sum(unicodedata.category(c)[0]!='M' and c.isalnum() for c in x)+2
def runs(a):
    n=R//100;e=[(sum(v*v for v in a[i:i+n])/n)**.5 for i in range(0,len(a)-n+1,n)];th=sorted(e)[int(len(e)*.95)]*.04;S=[]
    for i,v in enumerate(e):
        if v>=th:
            if S and i/100-S[-1][1]<.09:S[-1][1]=(i+1)/100
            else:S.append([i/100,(i+1)/100])
    return [x for x in S if x[1]-x[0]>.05]
F={};out=[]
for n,w,x,_ in L:
    if not isinstance(n,int):continue
    a=array.array('h',subprocess.run(['ffmpeg','-nostdin','-v','error','-i',B[str(n)],'-f','s16le','-ac','1','-ar',str(R),'-'],capture_output=True,check=True).stdout)
    q=[y.strip() for y in re.findall(r'[^।.!?]+[।.!?]+',x)];r=runs(a);h=fit(r,q,3) if len(q)>1 else [r]
    v=sorted(abs(k) for k in a if abs(k)>200);g=5200/(sum(v)/len(v));p0=F.setdefault(w,array.array('h'));base=len(p0)/R;use=[]
    for i,(b,c) in enumerate(r): # long quiet places are cut short, and noise at the ends goes
        if use and b-use[-1][1]<.5:use[-1][1]=c
        else:use.append([b,c])
    use=[[max(0,b-(.05 if i==0 else .16)),min(len(a)/R,c+(.12 if i==len(use)-1 else .16))] for i,(b,c) in enumerate(use)]
    def at(t):
        s=0
        for b,c in use:
            if t<=c:return round(s+max(0,t-b),2)
            s+=c-b
        return round(s,2)
    c=[[y,at(z[0][0])] for y,z in zip(q,h)] if h else [[y,round(sum(map(wt,q[:i]))/sum(map(wt,q))*(use[-1][1]-use[0][0]),2)] for i,y in enumerate(q)]
    if n==35:c[1][1],c[2][1]=1.86,2.96 # no pause to find; heard by the transcriber
    d=round(sum(z-y for y,z in use),2);out.append(dict(n=n,w=w,file='box-hi-'+w,use=[[round(base+y,3),round(base+z,3)] for y,z in use],c=c,d=d))
    p0.extend(int(max(-30000,min(30000,k*g))) for k in a);p0.extend(array.array('h',bytes(2*int(.3*R))))
    print(n,w,d,round(wt(x)/d,1),'' if h else 'GUESSED',[(y[:9],z) for y,z in c])
for w,a in F.items():subprocess.run(['ffmpeg','-v','error','-y','-f','s16le','-ar',str(R),'-ac','1','-i','-','-b:a','160k',S0+f'voice/box-hi-{w}.mp3'],input=a.tobytes(),check=True)
json.dump(out,open(S0+'m01_2_boxes_hi.json','w'),ensure_ascii=False);print(round(sum(o['d'] for o in out),1),'s of speech')
