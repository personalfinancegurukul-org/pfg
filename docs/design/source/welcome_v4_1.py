# The whole Welcome video v4-1: PFG_Welcome_Video_v4.mp4 (parts 1 to 3) and part-#4.mp4, joined by a growing circle, with the watermark from the start.
# Run: python3 welcome_v4_1.py LESSONS_FOLDER
import os,subprocess,sys,tempfile
D=os.path.abspath(sys.argv[1])+'/00 Welcome/v4/';A,B,TO=D+'PFG_Welcome_Video_v4.mp4',D+'part-#4.mp4',D+'PFG_Welcome_Video_v4-1.mp4'
frames=lambda f:int(subprocess.run(['ffprobe','-v','error','-select_streams','v','-show_entries','stream=nb_frames','-of','csv=p=0',f],capture_output=True,text=True,check=True).stdout)
n,m=frames(A),frames(B);T,d=n/30,.5;STOP=(n+m)/30;q='(1-P)';r=f'(2000*{q}*{q}*(3-2*{q}))'
logo=tempfile.mkdtemp()+'/logo.png';subprocess.run([sys.executable,'-B','friends_end.py',sys.argv[1],logo],check=True) # the watermark's own picture
fc=f"""[0:v]tpad=stop_mode=clone:stop_duration={d},format=yuv444p,settb=1/30[a];[1:v]setpts=PTS-STARTPTS,format=yuv444p,settb=1/30[b];
[a][b]xfade=transition=custom:duration={d}:offset={T}:expr='A+(B-A)*clip({r}-hypot(X-960,Y-540),0,1)'[v0];
[2:v]format=rgba,fade=in:st=0.3:d=0.4:alpha=1,fade=out:st={T+.75}:d=0.2:alpha=1[w];[v0][w]overlay=0:0:shortest=1,format=yuv420p[v];
[0:a]apad=whole_dur={STOP}[x];[1:a]adelay={round(T*1000)}:all=1[y];[x][y]amix=inputs=2:duration=longest:normalize=0,atrim=end={STOP}[s]""".replace('\n','') # part 4 has its own watermark from 0.7 s
subprocess.run(['ffmpeg','-v','error','-y','-i',A,'-i',B,'-loop','1','-framerate','30','-i',logo,'-filter_complex',fc,'-map','[v]','-map','[s]','-frames:v',str(n+m),'-c:v','libx264','-preset','medium','-crf','17','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-b:a','192k','-ar','48000','-movflags','+faststart',TO],check=True)
print(TO,f'join at {T:.2f} s, {STOP:.1f} s long')
