import re,subprocess,sys,glob,os,difflib,unicodedata,json
from concurrent.futures import ThreadPoolExecutor
from lines import L
D={'1':'एक','2':'दो','3':'तीन','5':'पाँच','8':'आठ','10':'दस','12':'बारह','15':'पंद्रह','16':'सोलह','17':'सत्रह','20':'बीस','25':'पच्चीस','30':'तीस','35':'पैंतीस','40':'चालीस','50':'पचास','80':'अस्सी','4':'चार','100000':'एकलाख','50000':'पचासहज़ार','25000':'पच्चीसहज़ार','80000':'अस्सीहज़ार','20000':'बीसहज़ार'}
def nm(s):
    s=re.sub(r'(\d),(?=\d)',r'\1',s);s=re.sub(r'\d+',lambda m:D.get(m[0],m[0]),s);s=s.replace('EMI','ईएमआई').replace('़','').replace('ँ','ं').replace('ये','यह').replace('यानि','यानी')
    s=unicodedata.normalize('NFD',s).replace('़','');return ''.join(c for c in s if c.isalnum() or unicodedata.category(c)[0]=='M')
C=json.load(open('heard.json')) if os.path.exists('heard.json') else {}
def h(f):
    if f in C:return
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',f,'-af','apad=pad_dur=1','-ar','16000','-ac','1','w-'+f],check=True)
    C[f]=subprocess.run(['whisper-cli','-m','ggml-turbo.bin','-l','hi','-f','w-'+f,'-np','-nt'],capture_output=True,text=True).stdout.replace('\n',' ').strip()
with ThreadPoolExecutor(2) as e:list(e.map(h,sorted(glob.glob('r*-*.wav'))))
json.dump(C,open('heard.json','w'),ensure_ascii=False)
best={}
for n,w,x,_ in L:
    for f in sorted(glob.glob(f'r{n}-*.wav')):
        d=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
        s=difflib.SequenceMatcher(None,nm(x),nm(C[f]),False).ratio();rate=len(nm(x))/d
        if n not in best or s>best[n][0]+.02:best[n]=(s,f,rate,C[f],w,x)
json.dump({str(k):v[1] for k,v in best.items()},open('best.json','w'))
for n,(s,f,r,t,w,x) in best.items():
    if s<.93 or not 6.5<r<17 or '-v' in sys.argv:print(n,w,round(s,2),round(r,1),f,'|',x,'|',t)
print(len(best),'of',len(L))
