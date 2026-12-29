# The friends welcome video with the coin ending instead of its own, and a small logo in the top left corner.
# Words: 00 Welcome/v4/welcome-video-v1-friends-coin-ending_script.md. Run: python3 friends_end.py LESSONS_FOLDER
import subprocess,sys,tempfile
from pages import *
L=os.path.abspath(sys.argv[1]);IN=f'{L}/00 Welcome/v4/welcome-video-v1-friends.mp4';END=f'{L}/Basic/video/youtube-end-coin-v2.mp4';OUTV=f'{L}/00 Welcome/v4/welcome-video-v1-friends-coin-ending.mp4'
CUT,ENDF,FPS=7289,1002,30 # CUT: the last frame after "Absolutely!" and before the old circle opens at 243.03 s
T,D=CUT/FPS,.6;STOP=(CUT+ENDF)/FPS
tmp=tempfile.mkdtemp();logo=f'{tmp}/logo.png'
font=os.path.abspath('../../../apps/website/public/fonts/manrope-latin.woff2');assert os.path.exists(font)
open(f'{tmp}/logo.html','w').write(f'''<meta charset="utf-8"><style>@font-face{{font-family:Manrope;src:url("file://{font}");font-weight:200 800}}
*{{margin:0;box-sizing:border-box}}html,body{{background:transparent}}body{{font-family:Manrope}}
.k{{position:absolute;left:14px;top:40px;height:52px;padding:0 13px 0 9px;display:flex;align-items:center;gap:7px;background:rgba(11,27,50,.9);border-radius:14px;color:#fff}}
.k svg{{height:38px;width:auto;display:block}}.wm{{display:block;font-weight:800;font-size:23px;line-height:1.1;letter-spacing:-.045em;white-space:nowrap}}
.t{{display:block;font-size:14px;font-weight:600;line-height:1.2;letter-spacing:.03em;color:#fff}}.t b{{color:#D7A94B}}</style>
<div class="k">{REV}<span>{WM}<span class="t">Learn <b>•</b> Experiment <b>•</b> Grow</span></span></div>''')
subprocess.run(['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','--headless=new','--hide-scrollbars','--default-background-color=00000000','--window-size=420,120','--allow-file-access-from-files','--virtual-time-budget=3000',f'--user-data-dir={tmp}/c',f'--screenshot={logo}',f'file://{tmp}/logo.html'],check=True,capture_output=True)
if len(sys.argv)>2:import shutil;shutil.copy(logo,sys.argv[2]);sys.exit()
# the growing circle: P goes from 1 to 0; e starts and stops softly; the edge is one pixel soft
p='(1-P)';r=f'(1700*{p}*{p}*(3-2*{p}))';circle=f"A+(B-A)*clip({r}-hypot(X-1480,Y-290),0,1)" # no st()/ld(): the threads share them, which makes noise
fc=f'''[0:v]trim=end_frame={CUT},setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration={D},format=yuv444p,settb=1/30[a];
[1:v]setpts=PTS-STARTPTS,format=yuv444p,settb=1/30[b];[a][b]xfade=transition=custom:duration={D}:offset={T}:expr='{circle}'[v0];
[2:v]format=rgba,fade=in:st=0.3:d=0.4:alpha=1,fade=out:st={STOP-.6}:d=0.4:alpha=1[w];[v0][w]overlay=x=0:y='-18*(clip((t-127.8)/.4,0,1)-clip((t-134.2)/.4,0,1))':shortest=1:format=auto,format=yuv420p[v];
[0:a]atrim=end={T+.33},afade=out:st={T}:d=0.33:curve=qsin,apad=whole_dur={STOP}[x];[1:a]afade=in:d=0.25:curve=qsin,adelay={round(T*1000)}:all=1[y];[x][y]amix=inputs=2:duration=longest:normalize=0,atrim=end={STOP}[s]'''.replace('\n','')
# the logo slides up 18 px from 2:08 to 2:14, as a headline sits just under it there
subprocess.run(['ffmpeg','-v','error','-y','-i',IN,'-i',END,'-loop','1','-framerate','30','-i',logo,'-filter_complex',fc,'-map','[v]','-map','[s]','-frames:v',str(CUT+ENDF),'-c:v','libx264','-preset','medium','-crf','17','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-b:a','192k','-ar','48000','-movflags','+faststart',OUTV],check=True)
print(OUTV)
