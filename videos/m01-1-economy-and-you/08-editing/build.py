# Joins "The ₹300 that shook the street": hook and title, the coin intro, the film, the coin ending. The logo goes on top right, start to end.
# Run: python3 build.py FILM.mp4 INTRO.mp4 ENDING.mp4 OUT.mp4   FILM.mp4 and FILM.json come from docs/design/source/m01_1_street.py, INTRO is docs/Lessons/Basic/video/youtube-intro-coin.mp4,
# ENDING comes from coin_end.py v2 THUMB.png. Subtitles go beside OUT. An existing file is never overwritten.
import json,os,re,subprocess,sys
HERE=os.path.dirname(os.path.abspath(__file__))
FILM,INTRO,END,OUT=map(os.path.abspath,sys.argv[1:5]);SRT=OUT[:-4]+'.srt';assert not os.path.exists(OUT),OUT+' exists: give a new name'
MARK=HERE+'/watermark-right.png'
info=json.load(open(FILM[:-4]+'.json'));SR=1600;C=12
def frames(f):return int(subprocess.run(['ffprobe','-v','error','-count_frames','-select_streams','v','-show_entries','stream=nb_read_frames','-of','csv=p=0',f],capture_output=True,text=True,check=True).stdout.strip().strip(','))
def gain(f): # brings each part to -16 LUFS
    r=subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr;return -16-float(re.findall(r'I:\s+(-?[\d.]+) LUFS',r)[-1])
A=round(info['CUT']*30);F,I,E=frames(FILM),frames(INTRO),frames(END);B=A+C # part B starts when the first colour change of the film's next scene is over
S1=A;S2=A+I;S3=S2+F-B;TOTAL=S3+E
q='(1-P)';r=f'(2000*{q}*{q}*(3-2*{q}))';still=f'trim=end_frame=1,setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop={C-1},format=yuv444p,settb=1/30'
circle=lambda a,b,n,o:f"[{a}][{b}]xfade=transition=custom:duration={C/30}:offset={(n-C)/30}:expr='A+(B-A)*clip({r}-hypot(X-960,Y-540),0,1)',settb=1/30[{o}];"
v='format=yuv444p,fps=30,settb=1/30'
lvl=lambda g:f'volume={g:.2f}dB,alimiter=limit=0.8:level=0'
G=f'''[0:v]{v},split[f0][f1];[f0]trim=end_frame={A},setpts=PTS-STARTPTS[a];[f1]trim=start_frame={B},setpts=PTS-STARTPTS,split[b][bs];[bs]{still}[bf];
[1:v]{v},split[i][is];[is]{still}[if];[2:v]{v},split[e][es];[es]{still}[ef];
{circle('a','if',A,'g0')}{circle('i','bf',I,'g1')}{circle('b','ef',F-B,'g2')}
[g0][g1][g2][e]concat=n=4:v=1,fps=30[all];[3:v]format=rgba,fade=in:st=0.3:d=0.4:alpha=1,fade=out:st={TOTAL/30-.6}:d=0.6:alpha=1[wm];[all][wm]overlay=0:0:shortest=1,format=yuv420p,setsar=1[v];
[0:a]{lvl(gain(FILM))},asplit[x][y];[x]atrim=end_sample={A*SR},afade=t=out:st={A/30-.2}:d=0.2[a0];[y]atrim=start_sample={A*SR},asetpts=PTS-STARTPTS,afade=t=in:d=0.02,adelay={(S2-C)*SR}S:all=1[a2];
[1:a]{lvl(gain(INTRO))},atrim=end_sample={I*SR},afade=t=out:st={I/30-.3}:d=0.3,adelay={S1*SR}S:all=1[a1];[2:a]{lvl(gain(END))},afade=t=in:d=0.005,adelay={S3*SR}S:all=1[a3];
[a0][a1][a2][a3]amix=inputs=4:duration=longest:normalize=0,alimiter=limit=0.8:level=0,apad,atrim=end_sample={TOTAL*SR}[s]'''
subprocess.run(['ffmpeg','-v','error','-n','-i',FILM,'-i',INTRO,'-i',END,'-loop','1','-framerate','30','-i',MARK,'-filter_complex',G.replace('\n',''),'-map','[v]','-map','[s]','-frames:v',str(TOTAL),'-c:v','libx264','-preset','medium','-crf','17','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv','-c:a','aac','-b:a','256k','-ar','48000','-movflags','+faststart',OUT],check=True,stdin=subprocess.DEVNULL)
assert frames(OUT)==TOTAL
# subtitles for YouTube: the film's captions, moved for the intro, plus the words of the intro and the ending
at=lambda s:f'{int(s//3600):02}:{int(s//60%60):02}:{int(s%60):02},{int(s%1*1000):03}'
IN=json.load(open(HERE+'/intro-end-lines.json'))
L=[(a if a<A/30 else a+(S2-B+0)/30,b if a<A/30 else b+(S2-B)/30,(w+': ' if w else '')+x) for w,x,a,b in info['CAP']]+[(a+S1/30,b+S1/30,x) for a,b,x in IN['intro']]+[(a+S3/30,b+S3/30,x) for a,b,x in IN['end']]
L.sort();L=[(a,min(b,L[k+1][0]-.01) if k+1<len(L) else b,x) for k,(a,b,x) in enumerate(L)]
open(SRT,'w').write('\n'.join(f'{k+1}\n{at(a)} --> {at(b)}\n{x}\n' for k,(a,b,x) in enumerate(L)))
print(OUT,TOTAL,'frames',TOTAL/30,'s. intro at',S1/30,'film goes on at',S2/30,'ending at',S3/30,'offset',(S2-B)/30)
