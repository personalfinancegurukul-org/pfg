// The page before anything moves, so "Save" can write a clean copy with a new script inside.
const SRC='<!doctype html>\n'+document.documentElement.outerHTML+'\n';
const NAMES={arnav:'Arnav',meera:'Meera',farida:'Farida',gurpreet:'Gurpreet',thomas:'Thomas',voiceover:'Voiceover'};
const PLACES=['train','home','market','bank street','shelter','family house','hilltop'],BOARDS=['big','list','steps','sum','compare','house','quiz','end'];
const PARTS={people:['feet',5],loan:['sacks',3],garden:['garden',3],goals:['kites',4],tank:['tank',6],income:['income'],leak:['leak'],'health cover':['health'],'life cover':['life'],rain:['rain']};
const E=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
const rs=n=>(n<0?'−':'')+'₹'+Math.abs(n).toLocaleString('en-IN'),mmss=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const part=s=>{const m=s.toLowerCase().match(/^(.*?)\s*([\d.]+)?(?: months?)?$/);return m&&PARTS[m[1]]?[PARTS[m[1]],m[2]]:null};

/** Reads the script. Every line that can't be understood is listed in bad, so nothing goes missing quietly. */
function read(text){
 const scenes=[],bad=[];let title='Untitled video',s,t=0;
 const scene=n=>{s={name:n,place:'',who:[],board:'',items:[],lines:[],start:t};scenes.push(s)},close=()=>{if(!s)return;const last=s.items.at(-1);t+=last&&last.at>=t-.01?2:.7;t=Math.max(t,s.start+3);s.end=t};
 text.split(/\r?\n/).forEach((raw,i)=>{
  const l=raw.trim(),no=m=>bad.push(`Line ${i+1}: ${m}`);let m;
  if(!l||/^\(.*\)$/.test(l))return;
  if(m=l.match(/^title:\s*(.+)/i)){title=m[1];return}
  if(m=l.match(/^#\s*(.+)/)){close();scene(m[1]);return}
  if(!s){no('start a scene first, for example “# 1. The hook”.');return}
  if(m=l.match(/^-\s+(.+)/)){
   if(!s.board)no('this scene needs a Board before its “-” lines.');
   else if(s.board=='sum'&&!/=\s*[-−]?₹?\s*[\d,]+(\.\d+)?$/.test(m[1]))no('write it as “Name = 5,000” or “Name = -5,000”.');
   else if(s.board=='compare'&&!m[1].includes('|'))no('put a | between the two sides.');
   else if(s.board=='house'&&!part(m[1]))no('the house has: '+Object.keys(PARTS).join(', ')+'.');
   else s.items.push({text:m[1],at:t});
   return}
  if(!(m=l.match(/^([^:(]+?)\s*(?:\((\w+)\))?\s*:\s*(.+)$/))){no('start with a friend’s name and a colon, or with “-”, “#” or “(note)”.');return}
  const k=m[1].toLowerCase(),v=m[3].trim();
  if(k=='place'){if(PLACES.includes(v.toLowerCase()))s.place=v.toLowerCase();else no('places are: '+PLACES.join(', ')+'.')}
  else if(k=='board'){if(BOARDS.includes(v.toLowerCase()))s.board=v.toLowerCase();else no('boards are: '+BOARDS.join(', ')+'.')}
  else if(k=='who'){for(const n of v.toLowerCase().split(/\s*,\s*/))if(NAMES[n]&&n!='voiceover'){if(!s.who.includes(n))s.who.push(n)}else no(`there is no friend called “${n}”.`)}
  else if(k=='wait'){if(+v>0)t+=Math.min(+v,30);else no('write the seconds, for example “Wait: 3”.')}
  else if(NAMES[k]){
   if(k!='voiceover'&&!s.who.includes(k))s.who.push(k);
   const f=v.match(/\[([^\]]+\.(?:mp3|m4a|wav))\]\s*$/i),say=f?v.slice(0,f.index).trim():v,d=Math.max(1.6,.7+say.split(/\s+/).length*.36);
   if(say.length>110)no('this is long to read on a phone. Split it into two lines.');
   s.lines.push({who:k,sad:m[2]=='worried',text:say,file:f&&f[1],start:t,end:t+d});t+=d+.25}
  else no(`“${m[1]}” isn’t a friend. Use ${Object.values(NAMES).join(', ')}.`)});
 close();if(!scenes.length)bad.push('Add a scene, for example “# 1. The hook”.');
 return {title,scenes,bad,end:t}}

let V,t=0,now=-1,on=false,sound=false,held=null,last=0;
const stage=$('stage'),board=$('bd'),bar=$('sk');

function drawScene(i){
 const s=V.scenes[i];now=i;
 for(const p of PLACES)$('p-'+p.replace(' ','-')).style.display=p==s.place?'':'none';
 const n=s.who.length,end=s.board=='end',wide=n>2;
 stage.className='stage '+(end?'dark ':'')+(s.board?'':'nob ')+(n&&!end?wide?'top ':'side ':'mid ');
 for(const k in NAMES)if(k!='voiceover'){const j=s.who.indexOf(k),g=$('g-'+k),z=s.board?wide?1.05:1.6:n>3?1.5:1.7;g.style.display=j<0||end?'none':'';
  const x=s.board&&!wide?n==1?330:190+j*290:1600*(j+.5)/n;g.setAttribute('transform',`translate(${x} ${wide&&s.board?765:830}) scale(${z})`)}
 board.innerHTML='';board.className='bd b-'+s.board;board.style.fontSize='';board.hidden=!s.board;
 if(!s.board)return;
 const add=(e,item)=>{item.el=e;e.classList.add('it');board.append(e)};
 if(s.board=='house'){const h=$('hs').content.firstElementChild.cloneNode(true);board.append(h);s.items.forEach(x=>x.el=null)}
 else if(end){const l=$('lg').content.cloneNode(true);board.append(l);s.items.forEach(x=>add(E('p','',x.text),x));board.append(E('small','','For learning only. Not investment advice.'))}
 else if(s.board=='compare')s.items.forEach((x,j)=>{const r=E('div',j?'':'hd0');x.text.split('|').slice(0,2).forEach(c=>r.append(E('span','',c.trim())));add(r,x)});
 else if(s.board=='sum'){s.items.forEach(x=>{const [a,b]=x.text.split(/\s*=\s*(?=[^=]*$)/);x.sum=+b.replace(/−/g,'-').replace(/[₹,\s]/g,'');const r=E('div');r.append(E('span','',a),E('b','',rs(x.sum)));add(r,x)});
  const r=E('div','tot');r.append(E('span','','Left'),E('b'));board.append(r)}
 else s.items.forEach((x,j)=>{const r=E('div',s.board=='quiz'?j?'ans':'ask':'');if(s.board=='steps')r.append(E('i','',j+1));const no=s.board=='list'&&/^x\s+/i.test(x.text);if(s.board=='list')r.append(E('i',no?'no':'',no?'✕':'✓'));r.append(E('span','',no?x.text.replace(/^x\s+/i,''):x.text));add(r,x)});
 // long boards get smaller letters until they fit
 const w=stage.clientWidth;for(let f=4.6;f>2&&board.scrollHeight>board.clientHeight+1;f-=.2)board.style.fontSize=f*w/100+'px'}

function draw(){
 let i=V.scenes.findIndex(s=>t<s.end);if(i<0)i=V.scenes.length-1;if(i!=now)drawScene(i);
 const s=V.scenes[i],line=s.lines.find(l=>t>=l.start&&t<l.end);let sum=0;
 const shown=s.items.filter(x=>t>=x.at);
 s.items.forEach(x=>{if(x.el)x.el.classList.toggle('on',s.board=='big'?x==shown.at(-1):t>=x.at)});
 if(s.board=='sum'){shown.forEach(x=>sum+=x.sum);const r=board.querySelector('.tot');r.firstChild.textContent=sum<0?'Short by':'Left';r.lastChild.textContent=rs(Math.abs(sum));r.classList.toggle('low',sum<0)}
 if(s.board=='house'){const h={tank:0,health:false,life:false,leak:false,income:false,sacks:0,garden:0,kites:0,feet:0,rain:false};
  for(const x of shown){const [[k,max],n]=part(x.text);h[k]=max?Math.min(max,n==null?1:+n):true}h.tank/=6;house(board,h);board.querySelector('.mh').classList.toggle('wet',h.rain)}
 $('cw').textContent=line&&line.who!='voiceover'?NAMES[line.who]:'';$('ct').textContent=line?line.text:'';// no need to show the same words twice
 $('cp').hidden=!line||line.who=='voiceover'&&(s.board=='big'&&shown.at(-1)?.text==line.text||s.board=='end'&&line.text=='Learn. Experiment. Grow.');
 const talk=line&&on?line.who:'';
 for(const k in NAMES)if(k!='voiceover'){mouth(k,talk==k?Math.max(0,4+3.5*Math.sin(t*17)+2*Math.sin(t*29)):null);$('g-'+k).classList.toggle('sad',!!line&&line.sad&&line.who==k)}
 arms(t,line?line.who:'');
 bar.value=t;bar.setAttribute('aria-valuetext',`${mmss(t)} of ${mmss(V.end)}, ${s.name}`);$('tm').textContent=mmss(t)+' / '+mmss(V.end);
 document.querySelectorAll('#ls [data-a]').forEach(b=>b.classList.toggle('cur',+b.dataset.a==(line?line.start:-1)));
 return line}

// ---- sound: a recorded file if the line has one, otherwise the computer's own voice
function hush(){if(held){held.stop();held=null}}
function speak(l){hush();const h=held={line:l,done:false,by:performance.now()+(l.end-l.start)*3000+2000};const done=()=>{h.done=true};
 if(l.file){const a=new Audio(l.file);h.stop=()=>a.pause();a.onended=done;a.onerror=()=>{done();$('msg').textContent=`The sound file “${l.file}” could not be played.`};a.play().catch(done);return}
 h.stop=()=>window.speechSynthesis&&speechSynthesis.cancel();if(!window.speechSynthesis)return done();
 const u=new SpeechSynthesisUtterance(l.text),v=speechSynthesis.getVoices();u.lang='en-IN';u.voice=v.find(x=>/en.IN/.test(x.lang))||v.find(x=>/^en/.test(x.lang))||null;
 u.pitch={arnav:1.1,meera:1.35,farida:1.2,gurpreet:.8,thomas:.65}[l.who]||1;u.onend=u.onerror=done;speechSynthesis.speak(u)}

function tick(ms){
 if(!on)return;const dt=Math.min(.1,(ms-last)/1000);last=ms;
 const l=held&&held.line,late=held&&performance.now()>held.by;
 // the picture waits for the voice to finish its line
 if(sound&&l&&t+dt>=l.end&&!held.done&&!late)t=l.end-.02;else if(sound&&l&&held.done&&t<l.end){t=l.end;held=null}else t+=dt;
 if(t>=V.end){t=V.end-.01;draw();play(false);return}
 const cur=draw();if(sound&&cur&&(!held||held.line!=cur)&&t<cur.start+.3)speak(cur);
 requestAnimationFrame(tick)}
function play(go){on=go;stage.classList.toggle('go',on);$('pl').textContent=on?'Pause':'Play';$('big').hidden=on;hush();
 if(on){if(t>=V.end-.05)t=0;const l=draw();if(sound&&l)t=l.start;last=performance.now();requestAnimationFrame(tick)}else draw()}
function seek(to){t=Math.max(0,Math.min(V.end-.01,to));hush();if(sound&&on){const l=V.scenes.flatMap(s=>s.lines).find(l=>t>=l.start&&t<l.end);if(l)t=l.start}draw()}

function load(text){
 V=read(text);now=-1;const ok=V.scenes.length;$('msg').innerHTML='';V.bad.forEach(b=>$('msg').append(E('p','',b)));
 $('ok').textContent=V.bad.length?'':`${V.scenes.length} scenes, about ${mmss(V.end)}.`;
 if(!ok)V.scenes=[{name:'',place:'',who:[],board:'',items:[],lines:[],start:0,end:3}],V.end=3;
 document.title='PFG | '+V.title;$('tt').textContent=V.title;bar.max=V.end;t=Math.min(t,V.end-.01);
 const ls=$('ls');ls.innerHTML='';
 if(ok)for(const s of V.scenes){const li=E('li'),h=E('h3','',s.name);li.append(h);
  if(s.place||s.board)li.append(E('small','',[s.place&&'Place: '+s.place,s.board&&'Board: '+s.board].filter(Boolean).join(', ')));
  for(const x of [...s.items.map(x=>({...x,o:x.at})),...s.lines.map(x=>({...x,o:x.start+.001}))].sort((a,b)=>a.o-b.o)){
   if(x.who){const b=E('button','ln');b.type='button';b.dataset.a=x.start;b.append(E('i','',mmss(x.start)),E('b','',NAMES[x.who]),E('span','',x.text));b.onclick=()=>{seek(x.start);stage.scrollIntoView({block:'nearest'})};li.append(b)}
   else li.append(E('p','nt','On the board: '+x.text))}
  ls.append(li)}
 draw()}

$('pl').onclick=$('big').onclick=()=>play(!on);
$('nx').onclick=()=>seek((V.scenes[now+1]||V.scenes[now]).start);$('bk').onclick=()=>seek(t-V.scenes[now].start>1.5||!now?V.scenes[now].start:V.scenes[now-1].start);
bar.oninput=()=>seek(+bar.value);
$('sd').onclick=()=>{sound=!sound;$('sd').setAttribute('aria-pressed',sound);$('sd').textContent=sound?'Sound on':'Sound off';hush();if(on){const l=draw();if(sound&&l)t=l.start}};
$('fs').onclick=()=>document.fullscreenElement?document.exitFullscreen():stage.requestFullscreen?.();if(!document.fullscreenEnabled)$('fs').hidden=true;
new ResizeObserver(()=>{if(V){now=-1;draw()}}).observe(stage);
const box=$('sc');box.value=$('src').textContent.trim()+'\n';let wait;
box.oninput=()=>{clearTimeout(wait);wait=setTimeout(()=>load(box.value),350)};
$('sv').onclick=()=>{load(box.value);const slug=V.title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'new',txt=box.value.replace(/<\//g,'< /');
 const h=SRC.replace(/(<script type="text\/plain" id="src">)[\s\S]*?(<\/script>)/,(m,a,b)=>a+'\n'+txt+b).replace(/<title>[^<]*/,()=>'<title>PFG | '+V.title.replace(/&/g,'&amp;').replace(/</g,'&lt;'));
 const a=E('a');a.href=URL.createObjectURL(new Blob([h],{type:'text/html'}));a.download=`video-${slug}.html`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);$('ok').textContent=`Saved as video-${slug}.html in your downloads.`};
load(box.value);
