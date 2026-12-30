# The New Year video, short version: hook + content + intro + part-#4 (build-v1.py has the intro after the hook), from finished films only. Notes: edit-notes.md beside this file.
# Run: python3 build.py [OUT.mp4]   (default ../final/youtube.mp4; an existing file is never overwritten)
import ast,os,re,subprocess,sys,tempfile
HERE=os.path.dirname(os.path.abspath(__file__));ROOT=os.path.abspath(HERE+'/../../..')
B=ROOT+'/docs/Lessons/Basic';NY=B+'/Other/PFG_New_Year_Video/new-year-video.mp4';P4=B+'/Other/PFG_New_Year_Video/part-#4.mp4';INTRO=B+'/video/youtube-intro-coin.mp4'
OUT=os.path.abspath(sys.argv[1]) if len(sys.argv)>1 else ROOT+'/videos/new-year/final/youtube.mp4';assert not os.path.exists(OUT),OUT+' exists: give a new name'
MARK=HERE+'/watermark.png'
if not os.path.exists(MARK): # drawn by logo() of what_you_get.py; that file only lives in this worktree, and importing it would rebuild pages, so its text is read instead
    src=ROOT+'/.claude/worktrees/how-we-help-script/docs/design/source';code=open(src+'/what_you_get.py').read()
    fn=next(n for n in ast.parse(code).body if getattr(n,'name','')=='logo');ns={'os':os,'subprocess':subprocess}
    ns['REV']=next(x for x in re.findall(r'<svg.*?</svg>',open(src+'/logo.html').read(),re.S) if 'mark, reversed"' in x)
    ns['WM']=ast.literal_eval(re.search(r"^WM=('.*')$",open(src+'/pages.py').read(),re.M)[1])
    exec(ast.get_source_segment(code,fn),ns);os.chdir(src)
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as t:open(MARK,'wb').write(open(ns['logo'](t,'box'),'rb').read())
SR=1600 # sound samples in one picture frame (48000/30)
Z,HOLD,IN,P4N,CIRC=1065,12,243,2307,12 # frames; hook and content are frames 0 to Z-1 of the old film, uncut
FRONT=Z+HOLD+IN;TOTAL=FRONT+P4N;at=lambda f:f'adelay={f*SR}S:all=1'
q='(1-P)';r=f'(2000*{q}*{q}*(3-2*{q}))'
G=f'''[0:v]split[n0][n1];[n0]trim=end_frame={Z},setpts=PTS-STARTPTS[c0];
[n1]trim=start_frame={Z-10}:end_frame={Z-1},reverse,setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop=3[c1];
[c0][c1]concat=n=2:v=1,format=yuv444p,settb=1/30[story];[1:v]format=yuv444p,settb=1/30[int];
[2:v]split=3[p0][p1][p2];[p2]trim=end_frame=1,setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop={CIRC-1},format=yuv444p,settb=1/30[first];
[int][first]xfade=transition=custom:duration={CIRC/30}:offset={(IN-CIRC)/30}:expr='A+(B-A)*clip({r}-hypot(X-960,Y-540),0,1)',settb=1/30[ic];
[story][ic]concat=n=2:v=1,fps=30[f0];[3:v]format=rgba,fade=in:st=2.6:d=0.4:alpha=1[wm];[f0][wm]overlay=0:0:shortest=1,format=yuv420p,setsar=1[front];
[p1]trim=start_frame=24:end_frame=25,setpts=PTS-STARTPTS,crop=336:64:8:34,tpad=stop_mode=clone:stop=23[own];[p0][own]overlay=8:34:eof_action=pass:enable='lt(n,24)',format=yuv420p,setsar=1[end];
[front][end]concat=n=2:v=1[v];
[0:a]atrim=end_sample={(Z+HOLD)*SR},afade=t=out:st={Z/30}:d={HOLD/30}[x0];
[1:a]atrim=end_sample={IN*SR},afade=t=in:d=0.005,afade=t=out:st={IN/30-.02}:d=0.02,{at(Z+HOLD)}[x1];
[2:a]atrim=end_sample={P4N*SR},afade=t=in:d=0.005,{at(FRONT)}[x2];
[x0][x1][x2]amix=inputs=3:duration=longest:normalize=0,apad,atrim=end_sample={TOTAL*SR}[a]'''
cmd=['ffmpeg','-v','error','-n','-i',NY,'-i',INTRO,'-i',P4,'-loop','1','-framerate','30','-i',MARK,'-filter_complex',G.replace('\n',''),'-map','[v]','-map','[a]','-frames:v',str(TOTAL),
 '-c:v','libx264','-preset','slow','-crf','16','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv','-c:a','aac','-b:a','256k','-ar','48000','-movflags','+faststart',OUT]
subprocess.run(cmd,check=True,stdin=subprocess.DEVNULL)
n=int(subprocess.run(['ffprobe','-v','error','-count_frames','-select_streams','v','-show_entries','stream=nb_read_frames','-of','csv=p=0',OUT],capture_output=True,text=True,check=True).stdout.strip().strip(','));assert n==TOTAL,(n,TOTAL)
print(OUT,n,'frames,',n/30,'s. Starts: hold',Z/30,'intro',(Z+HOLD)/30,'part-#4',FRONT/30)
