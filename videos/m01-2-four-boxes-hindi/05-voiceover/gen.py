# python gen.py TAKE [LINE ...]: records lines into rNN-TAKE.wav
import sys,os,torch,torchaudio as ta
from chatterbox.mtl_tts import ChatterboxMultilingualTTS as C
from lines import L
take=sys.argv[1];only=set(sys.argv[2:]);X=[l for l in L if not only or str(l[0]) in only]
m=C.from_local('/Volumes/e/AI-Video/chatterbox/model','mps',t3_model='v3')
V=dict(a='Arnav',m='Meera',f='Farida',g='Gurpreet',t='Thomas',n='Narrator')
for v in V:
    for n,w,x,e in X:
        o=f'r{n}-{take}.wav'
        if w!=v or os.path.exists(o):continue
        if getattr(m,'who',0)!=v:m.prepare_conditionals(f'/Volumes/e/personal-finance-gurukul-master/docs/voice/{V[v]}.mp3',e);m.who=v
        torch.manual_seed(int(n if isinstance(n,int) else sum(map(ord,n)))*100+int(take));s=m.generate(x,'hi',exaggeration=e,cfg_weight=.5,temperature=.7);ta.save(o,s,m.sr);print('@',n,round(s.shape[1]/m.sr,2),flush=True)
        torch.mps.empty_cache()
print('@ all done',flush=True)
