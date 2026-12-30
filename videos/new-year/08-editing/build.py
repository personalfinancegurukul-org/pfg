# The New Year video, short version: hook + content + year plan + journey, Friday check and welcome + intro + part-#4. Older orders: build-v1.py, build-v2.py. Notes: edit-notes.md beside this file.
# Run: python3 build.py [OUT.mp4]   (default ../final/youtube.mp4; an existing file is never overwritten)
import ast,os,re,subprocess,sys,tempfile
HERE=os.path.dirname(os.path.abspath(__file__));ROOT=os.path.abspath(HERE+'/../../..')
B=ROOT+'/docs/Lessons/Basic';NY=B+'/Other/PFG_New_Year_Video/new-year-video.mp4';P4=HERE+'/part-4-logo-right.mp4';INTRO=B+'/video/youtube-intro-coin.mp4'
OUT=os.path.abspath(sys.argv[1]) if len(sys.argv)>1 else ROOT+'/videos/new-year/final/youtube.mp4';assert not os.path.exists(OUT),OUT+' exists: give a new name'
MARK=HERE+'/watermark-right.png' # part-4-logo-right.mp4 is part-#4 made again by what_you_get.py with the logo top right and the words moved out of its way; the user's part-#4.mp4 is unchanged
if not os.path.exists(MARK): # drawn by logo() of what_you_get.py; that file only lives in this worktree, and importing it would rebuild pages, so its text is read instead
    src=ROOT+'/.claude/worktrees/how-we-help-script/docs/design/source';code=open(src+'/what_you_get.py').read()
    fn=next(n for n in ast.parse(code).body if getattr(n,'name','')=='logo');ns={'os':os,'subprocess':subprocess}
    ns['REV']=next(x for x in re.findall(r'<svg.*?</svg>',open(src+'/logo.html').read(),re.S) if 'mark, reversed"' in x)
    ns['WM']=ast.literal_eval(re.search(r"^WM=('.*')$",open(src+'/pages.py').read(),re.M)[1])
    exec(ast.get_source_segment(code,fn),ns);os.chdir(src)
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as t:open(MARK,'wb').write(open(ns['logo'](t,'box'),'rb').read())
SR=1600 # sound samples in one picture frame (48000/30)
J=ROOT+'/videos/new-year/07-motion-graphics/journey.mp4' # the journey, the Friday check and the welcome, made by journey.py in the worktree new-year-video
SIGN,SG=HERE+'/start-again-sign.mp4',2352 # 40 frames from here on, drawn again by newyear_full.py with "Start again!" 150 px further left, so it doesn't touch the logo
SMALL,SM=HERE+'/start-small-words.mp4',640 # the same for "Start small.", 110 frames, 192 px further left
frames=lambda f:int(subprocess.run(['ffprobe','-v','error','-count_frames','-select_streams','v','-show_entries','stream=nb_read_frames','-of','csv=p=0',f],capture_output=True,text=True,check=True).stdout.strip().strip(','))
Z,HOLD,YA,YZ,IN,P4N,CIRC=1065,24,1612,2468,243,2307,12 # frames of the old film: 0 to Z-1 hook and content, YA to YZ-1 the year plan and the slip
JN=frames(J);S1=Z+HOLD;S2=S1+YZ-YA;S3=S2+JN;FRONT=S3+IN;TOTAL=FRONT+P4N;at=lambda f:f'adelay={f*SR}S:all=1'
q='(1-P)';r=f'(2000*{q}*{q}*(3-2*{q}))';still=f'trim=end_frame=1,setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop={CIRC-1},format=yuv444p,settb=1/30'
circle=lambda a,b,n,out:f"[{a}][{b}]xfade=transition=custom:duration={CIRC/30}:offset={(n-CIRC)/30}:expr='A+(B-A)*clip({r}-hypot(X-960,Y-540),0,1)',settb=1/30[{out}];" # the next scene's first picture grows over the last 12 frames
G=f'''[0:v]split=3[n0][n1][n2];[n0]trim=end_frame={Z},setpts=PTS-STARTPTS[n4];[6:v]setpts=PTS-STARTPTS+{SM}/30/TB[sm];[n4][sm]overlay=eof_action=pass:enable='between(n,{SM},{SM+109})',format=yuv420p[c0];
[n1]trim=start_frame={Z-22}:end_frame={Z-1},reverse,setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop=3[c1];
[c0][c1]concat=n=2:v=1,format=yuv444p,settb=1/30[story];
[n2]trim=start_frame={YA}:end_frame={YZ},setpts=PTS-STARTPTS[n3];[5:v]setpts=PTS-STARTPTS+{SG-YA}/30/TB[sg];[n3][sg]overlay=eof_action=pass:enable='between(n,{SG-YA},{SG-YA+39})',format=yuv444p,settb=1/30,split[y0][y1];[y1]{still}[yf];{circle('story','yf',S1,'g0')}
[4:v]format=yuv444p,settb=1/30,split[j0][j1];[j1]{still}[jf];{circle('y0','jf',YZ-YA,'g1')}
[1:v]format=yuv444p,settb=1/30[int];[2:v]split=3[p0][p1][p2];[p2]{still}[pf];{circle('int','pf',IN,'g2')}
[g0][g1][j0][g2]concat=n=4:v=1,fps=30[f0];[3:v]format=rgba,fade=in:st=2.6:d=0.4:alpha=1[wm];[f0][wm]overlay=0:0:shortest=1,format=yuv420p,setsar=1[front];
[p1]trim=start_frame=24:end_frame=25,setpts=PTS-STARTPTS,crop=460:80:1416:54,tpad=stop_mode=clone:stop=23[own];[p0][own]overlay=1416:54:eof_action=pass:enable='lt(n,24)',format=yuv420p,setsar=1[end];
[front][end]concat=n=2:v=1[v];
[0:a]asplit=2[a0][a1];[a0]atrim=end_sample={(Z+12)*SR},afade=t=out:st={Z/30}:d=0.4[x0];
[a1]atrim=start_sample={(YA-10)*SR}:end_sample={YZ*SR},asetpts=PTS-STARTPTS,afade=t=in:d=0.1,afade=t=out:st={(YZ-YA+10)/30-.15}:d=0.15,{at(S1-10)}[x1];
[4:a]atrim=end_sample={JN*SR},afade=t=in:d=0.005,afade=t=out:st={JN/30-.05}:d=0.05,{at(S2)}[x2];
[1:a]atrim=end_sample={IN*SR},afade=t=in:d=0.005,afade=t=out:st={IN/30-.02}:d=0.02,{at(S3)}[x3];
[2:a]atrim=end_sample={P4N*SR},afade=t=in:d=0.005,{at(FRONT)}[x4];
[x0][x1][x2][x3][x4]amix=inputs=5:duration=longest:normalize=0,apad,atrim=end_sample={TOTAL*SR}[a]'''
cmd=['ffmpeg','-v','error','-n','-i',NY,'-i',INTRO,'-i',P4,'-loop','1','-framerate','30','-i',MARK,'-i',J,'-i',SIGN,'-i',SMALL,'-filter_complex',G.replace('\n',''),'-map','[v]','-map','[a]','-frames:v',str(TOTAL),
 '-c:v','libx264','-preset','slow','-crf','16','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv','-c:a','aac','-b:a','256k','-ar','48000','-movflags','+faststart',OUT]
subprocess.run(cmd,check=True,stdin=subprocess.DEVNULL)
n=frames(OUT);assert n==TOTAL,(n,TOTAL)
print(OUT,n,'frames,',n/30,'s. Starts: hold',Z/30,'year',S1/30,'journey',S2/30,'intro',S3/30,'part-#4',FRONT/30)
