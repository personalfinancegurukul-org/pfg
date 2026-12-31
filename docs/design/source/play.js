const NM={you:'You',partner:'Partner',child:'Child',parent:'Parent',other:'Other'},k=n=>n>=1e7?'₹'+ +(n/1e7).toFixed(1)+'Cr':n>=1e5?'₹'+ +(n/1e5).toFixed(1)+'L':n>=1e3?'₹'+ +(n/1e3).toFixed(0)+'k':'₹'+Math.round(n),th=n=>n+(n%10==1&&n!=11?'st':n%10==2&&n!=12?'nd':n%10==3&&n!=13?'rd':'th'),all=s=>[...document.querySelectorAll(s)],part=s=>$('pl').content.querySelector(s).innerHTML,clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
// ---- amounts: slide for a rough one, or type the exact one into the big number. V holds them
const SC={},V={},ST={},DO={};
const near=(i,v)=>ST[i].reduce((b,x,n)=>Math.abs(x-v)<Math.abs(ST[i][b]-v)?n:b,0);
// the box is as wide as its number
const wide=i=>{const e=$(i);let m=e.nextElementSibling;if(!m){m=document.createElement('i');m.className='mz';m.ariaHidden='true';e.after(m)}m.textContent=e.value||'0';if(m.offsetWidth)e.style.width=m.offsetWidth+4+'px'};
const put=(i,v,typing)=>{V[i]=v;const e=$(i),r=$(i+'-r');if(!typing&&document.activeElement!=e)e.value=v.toLocaleString('en-IN');wide(i);if(r){r.value=near(i,v);r.style.setProperty('--v',near(i,v)/(ST[i].length-1)*100+'%');r.setAttribute('aria-valuetext',inr(v))}DO[i]&&DO[i]()};
const amount=(i,steps,v,f)=>{ST[i]=steps;const r=$(i+'-r');if(r){r.max=steps.length-1;r.oninput=()=>{mark(i);put(i,steps[r.value])}}$(i).oninput=e=>{mark(i);const n=Math.min(num(e.target.value),999999999);e.target.value=e.target.value===''?'':n.toLocaleString('en-IN');put(i,n,1)};$(i).onblur=()=>setTimeout(()=>put(i,V[i]));$(i).onfocus=()=>{if(!V[i])$(i).select()};$(i).onkeydown=e=>{if(e.key=='Enter')$(i).blur()};put(i,v);DO[i]=f};
// SET remembers what the person has touched, for the pictures that start at an example
const SET=new Set(),mark=i=>{SET.add(i);hush()},hush=()=>{all('.nt').forEach(e=>e.textContent='');all('.ask').forEach(e=>e.classList.remove('ask'))};
const press=(g,on)=>all(`[data-${g}]`).forEach(b=>{const x=on(b.dataset[g]);b.matches('.rad input')?b.checked=x:b.setAttribute('aria-pressed',x)});
// ---- a stack of plates for each kind of person
const ORDER=['you','partner','child','parent','other'],many=x=>plates.filter(p=>p==x).length;let plates=['you'],cov=[{}];
const table=fresh=>{const l=ORDER.filter(many),gap=Math.min(94,376/l.length),z=Math.min(1,gap/90);$('tb').innerHTML=l.map((p,i)=>{const n=many(p);return `<g class="pt" transform="translate(${195+(i-(l.length-1)/2)*gap} -46) scale(${z})">${[...Array(Math.min(n,5))].map((_,q,z)=>`<g ${p==fresh&&q==z.length-1?'':'style="animation:none"'}><g transform="translate(0 ${-q*10})">${part(`[data-k=${q==z.length-1?p:'base'}]`)}</g></g>`).join('')}<text y="40" text-anchor="middle">${NM[p]}${n>1?' ×'+n:''}</text></g>`}).join('');
 const n=plates.length-1;$('fb').textContent=n==15?'15 people, the most we can show.':n?`You support ${n} ${n==1?'person':'people'}.`:'Just you, so far.';ORDER.slice(1).forEach(x=>{const c=many(x);$('n-'+x).textContent=c;document.querySelector(`[data-less=${x}]`).disabled=!c;document.querySelector(`[data-add=${x}]`).disabled=plates.length>=16})};
all('[data-add]').forEach(b=>b.onclick=()=>{const x=b.dataset.add,at=plates.filter(p=>ORDER.indexOf(p)<=ORDER.indexOf(x)).length;plates.splice(at,0,x);cov.splice(at,0,{});table(x)});
all('[data-less]').forEach(b=>b.onclick=()=>{const at=plates.lastIndexOf(b.dataset.less);if(at>0){plates.splice(at,1);cov.splice(at,1);table()}});
// ---- age: the candles are the number
let yrs=30;const old=()=>yrs>=60,cake=()=>{yrs=clamp(V.yo,18,80);$('ca').textContent=yrs;$('ab').textContent=yrs==80?'years old, or more':'years old';$('yo-r').setAttribute('aria-valuetext',yrs+' years old');$('am').textContent=old()?'We’ll look more at savings and health cover.':`60 is ${pl(60-yrs,'year')} away.`;say('age',!SET.has('yo')&&`Yes, I’m ${yrs}`)};
amount('yo',[...Array(63)].map((_,i)=>i+18),30,cake);$('yo').onblur=()=>setTimeout(()=>put('yo',yrs));
// ---- the month: the sky, the walk and the battery all follow the day
const SKY=[[0,[191,238,221]],[.45,[255,243,214]],[.7,[245,196,120]],[.84,[231,150,112]],[.95,[96,80,134]],[1,[47,63,107]]],mix=t=>{const i=Math.max(1,SKY.findIndex(s=>s[0]>=t)),[a,p]=SKY[i-1],[b,q]=SKY[i],f=(t-a)/(b-a);return p.map((v,j)=>Math.round(v+(q[j]-v)*f))},lum=c=>c.map(v=>(v/=255)<=.03928?v/12.92:((v+.055)/1.055)**2.4).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);
let still;
// what we take from the day is a month's spending. typing the real amount moves the day to match
const KEEP={31:.1,32:.2,33:.35};let typed=false;
const cost=()=>{if(typed)return V.te;const d=+$('dy').value;return Math.round((d>30?V.ti*(1-KEEP[d]):V.ti*30/d)/500)*500},dayOf=c=>{const s=1-c/V.ti;return c>=V.ti?clamp(Math.round(30*V.ti/c),5,30):s<.03?30:s<.15?31:s<.27?32:33};
const month=()=>{if(typed)$('dy').value=dayOf(V.te);else put('te',cost());const IN=V.ti,rest=IN-cost(),d=+$('dy').value,t=Math.min(1,(d-5)/26),left=d>30;$('dy').style.setProperty('--v',(d-5)/28*100+'%');$('dy').setAttribute('aria-valuetext',left?`About ${k(rest)} is left`:`The ${th(d)}`);
 // money that lasts all month ends on a bright morning, not at night
 const sky=mix(left?0:t*.99);$('mon').style.background=`rgb(${sky})`;$('mon').classList.toggle('dk',lum(sky)<.19);$('cd').textContent=left?'Some left':d;$('cd').setAttribute('font-size',left?21:50);$('cd').setAttribute('letter-spacing',left?-1:-3);
 const a=Math.PI*(1-t*.98);$('sun').setAttribute('transform',left?'translate(330 -282)':`translate(${195+190*Math.cos(a)} ${-40-240*Math.sin(a)})`);$('moon').setAttribute('transform','translate(330 -285)');$('moon').style.opacity=left||t<.88?0:1;$('sun').style.opacity=!left&&t>=.88?0:1;
 $('wk').style.transform=`translateX(${66+t*258}px)`;$('bat').setAttribute('width',left?24:Math.max(3,(1-t)*36));$('bat').style.fill=left||t<.35?'#0B9B91':'#A33A22';$('mt').textContent=typed?'This is the amount you typed. Move the slider to go back to our guess.':left?`We took what comes in, ${inr(IN)}, and left out about ${inr(rest)} that you keep.`:`${inr(IN)} gone in ${d} days is about ${inr(IN/d)} a day. For 30 days, that’s about ${inr(IN*30/d)}.`;
 $('mb').textContent=left?`About ${k(rest)} is left.`:d==30?'It just lasts the month.':`Gone by the ${th(d)}.`;$('ms').textContent=rest>0&&left?`That’s ₹${Math.round(rest/IN*100)} kept from every ₹100.`:rest<0?`That’s ${k(-rest)} more than comes in.`:'Nothing is left over.';
 say('mon',!SET.has('dy')&&`Yes, by the ${th(d)}`);$('mon').classList.add('mv');clearTimeout(still);still=setTimeout(()=>$('mon').classList.remove('mv'),260)};
$('dy').oninput=()=>{typed=false;mark('dy');month()};
amount('te',[0],0);{const f=$('te').oninput;$('te').oninput=e=>{f(e);typed=V.te>0;mark('dy');if(typed)month()};$('te').onblur=()=>{if(!V.te)typed=false;month();put('te',cost())}}
// ---- the savings tree: slide left and leaves fall. tapping a leaf works too
const aim=()=>plates.length>1||steady=='n'||!V.ti?6:3;let mo=12;
const water=()=>{const w=aim(),t=mo==0?'Not even a month':mo==12?'A year or more':`About ${pl(mo,'month')}`,new_=!SET.has('mo');$('mo').value=mo;$('mo').style.setProperty('--v',mo/12*100+'%');$('mo').setAttribute('aria-valuetext',t);$('wb').textContent=t+(new_?'?':'.');
 const worth=mo&&mo<12&&V.ti?`That’s about ${k(mo*cost())}. `:'';$('wm').textContent=new_?'Slide until the tree looks like your savings.':!mo?`Many people start here. The gold outlines are your aim: ${w} months.`:mo<w?`${worth}Fill the gold outlines to reach your aim of ${w}.`:`${worth}You’ve reached your aim of ${w} months.`;
 all('.lf').forEach((e,i)=>e.classList.toggle('up',i<mo));all('.slt').forEach((e,i)=>e.classList.toggle('aim',i<w));say('wat',new_&&'Yes, a year or more')},months=n=>{mark('mo');mo=clamp(n,0,12);water()};
$('ws').onclick=e=>{const n=+e.target.dataset.lf;if(n)months(n==mo?n-1:n)};
$('mo').oninput=()=>months(+$('mo').value);
// ---- income: turn the wheel. 25 degrees is one step
const PAY=[0,5000,10000,15000,20000,25000,30000,40000,50000,60000,75000,100000,125000,150000,200000,300000,500000];let turn=null,steady='';
const flow=()=>{const n=near('ti',V.ti);if(turn===null)$('wh').querySelector('.t').style.transform=`rotate(${n*25}deg)`;$('jet').setAttribute('stroke-width',n?4+n*1.7:0);$('lvl').style.transform=`translateY(${V.ti?82-n*5:104}px)`;$('wh').setAttribute('aria-valuemin',0);$('wh').setAttribute('aria-valuemax',5e5);$('wh').setAttribute('aria-valuenow',V.ti);$('wh').setAttribute('aria-valuetext',inr(V.ti)+' a month');say('inc',!V.ti&&'I have no income now')};
amount('ti',PAY,0,flow);
const ang=e=>{const r=$('wh').getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)*180/Math.PI};
$('wh').onpointerdown=e=>{$('wh').setPointerCapture(e.pointerId);turn={a:ang(e),d:near('ti',V.ti)*25}};
$('wh').onpointermove=e=>{if(!turn)return;const a=ang(e);let s=a-turn.a;if(s>180)s-=360;if(s<-180)s+=360;turn.a=a;turn.d=clamp(turn.d+s,0,(PAY.length-1)*25);$('wh').querySelector('.t').style.transform=`rotate(${turn.d}deg)`;const v=PAY[Math.round(turn.d/25)];if(v!=PAY[near('ti',V.ti)]){mark('ti');put('ti',v)}};
$('wh').onpointerup=$('wh').onpointercancel=()=>{turn=null;flow()};
const ARROW={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1};
$('wh').onkeydown=e=>{const s=ARROW[e.key];if(s){e.preventDefault();mark('ti');put('ti',PAY[clamp(near('ti',V.ti)+s,0,PAY.length-1)])}};
all('[data-st]').forEach(b=>b.onclick=()=>{steady=b.dataset.st;press('st',v=>v==steady)});
// ---- loans and investments: a stack of bricks, each with its own slider and amount. 0 means none
// tapping a name lights it up at once, and it stays lit at ₹0 until the person takes it off. Next then asks for the amount
const wall=(g,m,steps,draw)=>all(`[id^="b-${g}-"]`).forEach(b=>{const x=b.id.slice(3+g.length),i=g+'-'+x,n=b.querySelector('.bn'),r=$(i+'-r'),e=$(i),show=()=>{const on=m.has(x);b.classList.toggle('on',on);n.setAttribute('aria-pressed',on)},pick=()=>{hush();if(!m.has(x)){m.set(x,0);show();draw(x)}},off=()=>{m.delete(x);show();draw(0)};
 amount(i,steps,0,()=>{const v=V[i],add=v&&!m.has(x);if(v||m.has(x))m.set(x,v);show();draw(add?x:0)});
 n.onclick=()=>{if(m.has(x)){hush();put(i,0);off()}else pick()};b.querySelector('label').onclick=pick;
 const s=r.oninput,t=e.oninput;r.oninput=()=>{s();if(!V[i])off()};e.oninput=z=>{t(z);if(!V[i]&&e.value!=='')off()}}),tot=m=>sum([...m.values()]);
// loans are crates on a cart. it tips as EMIs take a bigger share of pay
const owe=new Map(),emi=()=>sum([...owe].filter(([x])=>x!='card').map(([,v])=>v));
const load=fresh=>{const l=[...owe.keys()];$('cr').innerHTML=l.map((x,i)=>`<g transform="translate(${l.length==1?140:92+i%2*96} ${-72-(i>>1)*44})"><g class="${x==fresh?'cb':''}">${part(`[data-cr=${x}]`)}</g></g>`).join('');
 const e=emi(),s=V.ti?e/V.ti*100:e?100:0;$('ct').style.transform=`rotate(${clamp(s/5,0,11)*-1}deg)`;
 $('cs').textContent=!e&&!owe.get('card')?'What you pay each month (EMI)':!e?'Card dues grow the fastest of all':!V.ti?`EMIs: ${k(e)} a month`:s>100?`EMIs: ${k(e)}, more than you earn`:`EMIs: ${k(e)}, ₹${Math.round(s)} of every ₹100 earned`;say('car',!l.length&&'I have no loans')};
// the button says what an empty answer means
const say=(x,t)=>{$(x).querySelector('[data-nav="1"]').textContent=t||(x=='gol'?'Check my answers':'Next')};
wall('ln',owe,[0,500,1000,2000,3000,5000,8000,10000,15000,20000,25000,30000,40000,50000,75000,100000,150000,200000,300000,500000],load);
// ---- health cover: pick an umbrella, tap the plates it covers
const HELD={job:0,own:0,gov:0};let held='job';
const dry=()=>cov.filter(c=>c.job||c.own||c.gov).length,uses=x=>cov.some(c=>c[x]);
// a stack for each kind of person, with an umbrella once someone in it is covered. the buttons below do the choosing
const heaps=fresh=>{const l=ORDER.filter(many),box=$('it').ownerSVGElement.parentNode,a=Math.min(box.clientWidth/390,box.clientHeight/195)||1,gap=Math.min(box.clientWidth/a/l.length-4,Math.max(92,66/a)),z=Math.min(1,gap/92);$('it').innerHTML='<path d="M-4000 -128H5000V90H-4000z" fill="#D7A94B"/><path d="M-4000 -128H5000v9H-4000z" fill="#E9C67A"/>'+l.map((p,i)=>{const at=plates.indexOf(p),m=many(p),own=cov.slice(at,at+m),h=Math.min(m,5);return `<g class="pt" data-h="${p}" transform="translate(${195+(i-(l.length-1)/2)*gap} -30)"><rect x="${-gap/2}" y="-100" width="${gap}" height="160" fill="transparent"/><g style="animation:none" transform="scale(${z})">${[...Array(h)].map((_,q)=>`<g transform="translate(0 ${-q*7})">${part(`[data-k=${q==h-1?p:'base'}]`)}</g>`).join('')}${['job','own','gov'].filter(z=>own.some(c=>c[z])).map((z,q)=>`<g transform="translate(0 ${-q*17-(h-1)*7})"><g class="${fresh==p+z?'uo':''}">${part(`[data-um0=${z}]`)}</g></g>`).join('')}</g><text y="${33+5*clamp(1/a-1,0,1)}" text-anchor="middle">${NM[p]}${m>1?' ×'+m:''}</text></g>`}).join('')};
const storm=fresh=>{const n=plates.length,c=dry(),l=ORDER.filter(many),full=cov.every(c=>c[held]);$('wo').innerHTML=l.map(p=>{const at=plates.indexOf(p),m=many(p),c=cov.slice(at,at+m).filter(c=>c[held]).length;return `<button type="button" data-w="${p}" aria-pressed="${c>0}">${NM[p]}${m>1?`<small>${c} of ${m}</small>`:''}</button>`}).join('');
 const some=l.some(p=>many(p)>1&&cov.some((c,i)=>plates[i]==p&&c[held]));$('ib').textContent=some?'Not all of them? Tap again':'Tap who it covers';$('wo').classList.toggle('w4',l.length==4);$('ia0').hidden=n<2;$('ia0').textContent=full?'Clear all':'Cover all';$('im').hidden=held!='gov';$('ia').hidden=held=='gov'||!uses(held);press('um',v=>v==held);all('[data-um]').forEach(b=>b.classList.toggle('used',uses(b.dataset.um)));say('ins',!c&&'No one has it');heaps(fresh)};
amount('hc',[0,100000,200000,300000,500000,750000,1000000,1500000,2500000,5000000,10000000],0,()=>{if(held!='gov')HELD[held]=V.hc});
all('[data-um]').forEach(b=>b.onclick=()=>{held=b.dataset.um;if(held!='gov')put('hc',HELD[held]);storm()});
// first tap covers all of that kind, each tap after that takes one away
const cover=h=>{hush();const a=plates.indexOf(h),l=cov.slice(a,a+many(h)),c=l.filter(x=>x[held]).length;if(!uses(held)&&held!='gov'){HELD[held]=0;put('hc',0)}l.forEach((x,i)=>x[held]=c?i<c-1:true);storm(c?0:h+held);$('wo').querySelector(`[data-w=${h}]`).focus({preventScroll:true})};
$('wo').onclick=e=>{const b=e.target.closest('[data-w]');if(b)cover(b.dataset.w)};$('it').onclick=e=>{const g=e.target.closest('.pt');if(g)cover(g.dataset.h)};
$('ia0').onclick=()=>{hush();const on=!cov.every(c=>c[held]);if(!uses(held)&&held!='gov'){HELD[held]=0;put('hc',0)}cov.forEach(c=>c[held]=on);storm()};
// ---- life cover: one lit window is one year of pay. 'none' and 'not sure' are answers of their own
let got='';const lcv=()=>got=='yes'?V.lc:0,life=new Set(),lights=()=>{const c=lcv(),y=V.ti?c/(V.ti*12):0,n=c?V.ti?clamp(Math.round(y),1,10):5:0;all('.wn').forEach(w=>w.classList.toggle('on',+w.dataset.w<n));$('la').hidden=got!='yes';press('lh',v=>v==got);
 $('lm').textContent=!got?'':got=='no'?'That’s fine to say. We’ll show you if you need it.':got=='un'?'Many people aren’t. We’ll show you where to look.':!c?'Slide or type the amount.':!V.ti?'This would go to your family.':y<1?`Less than a year of your pay.`:y>10.5?'More than ten years of your pay.':`About ${pl(Math.round(y),'year')} of your pay.`;press('lx',v=>life.has(v));document.querySelector('[data-lx=job]').disabled=got!='yes'};
amount('lc',[0,100000,200000,500000,1000000,2500000,5000000,7500000,10000000,15000000,20000000,30000000,50000000],0,lights);
all('[data-lh]').forEach(b=>b.onclick=()=>{hush();got=b.dataset.lh;if(got!='yes'){life.delete('job');put('lc',0)}lights();wide('lc')});
all('[data-lx]').forEach(b=>b.onclick=()=>{const x=b.dataset.lx;life.has(x)?life.delete(x):life.add(x);lights()});
// ---- investments: plant pots, then water them
const grown=new Map();
const row=(g,fresh)=>{const l=[...grown],n=Math.max(1,l.length),s=Math.min(.9,2.7/n),gap=Math.min(88,262/n);$(g).innerHTML=l.map(([x,v],i)=>`<g transform="translate(${248+(i-(l.length-1)/2)*gap} ${i%2?-14:-22}) scale(${s})"><g class="${x==fresh?'gp':''}">${part(`[data-p=${x}${v>=1e6?3:v>=2e5?2:v?1:0}]`)}</g></g>`).join('')};
const garden=fresh=>{row('g1',fresh);const n=grown.size;$('vs').textContent=!tot(grown)?'What each is worth today':`${k(tot(grown))} in all, ${n==1?'in one place':`in ${n} places`}`;say('inv',!n&&'I have none yet');stage('inv')};
wall('iv',grown,[0,1000,5000,10000,25000,50000,100000,200000,300000,500000,1000000,2000000,3000000,5000000,10000000,20000000],garden);
let nom='';const water2=()=>{row('g2');const n=near('vm',V.vm);$('cn').setAttribute('transform',`translate(300 -240) rotate(${V.vm?-24:4})`);$('dp').innerHTML=V.vm?[...Array(Math.min(12,2+n))].map((_,i)=>`<g transform="rotate(24) translate(${-86-(i%4)*13} ${4+(i>>2)*26+(i%2)*12})">${part('[data-dr]')}</g>`).join(''):'';press('no',v=>v==nom);say('wtr',!V.vm&&'Nothing each month')};
amount('vm',[0,500,1000,2000,3000,5000,7500,10000,15000,20000,30000,50000,100000],0,water2);
all('[data-no]').forEach(b=>b.onclick=()=>{nom=b.dataset.no;water2()});
// ---- goals: drag one higher to give it more years
const GN={home:'A home',kid:'Studies',wed:'A wedding',trip:'A trip',veh:'Vehicle',own:''},GC={home:8,kid:10,wed:4,trip:1,veh:2,own:3};let fly=[],sel=-1;
const KY=y=>-128-(y-1)/19*165,yr=n=>pl(n,'year'),gname=g=>g.k=='own'?g.n||'My goal':GN[g.k];
const wind=()=>{const X=[[],[240],[185,310],[155,245,335],[140,205,270,335],[132,188,244,300,350],[126,174,222,270,318,362]][fly.length];$('st').innerHTML=fly.map((g,i)=>`<path d="M87 -157Q${(87+X[i])/2+10} ${Math.max(-157,KY(g.y)+36)+22} ${X[i]} ${KY(g.y)+36}" fill="none" stroke="#fff" stroke-width="2.500"/>`).join('');
 $('kt').innerHTML=fly.map((g,i)=>`<g data-i="${i}" class="${i==sel?'is':''}" transform="translate(${X[i]} ${KY(g.y)})"><circle r="48" fill="transparent"/><circle class="sl" r="45" fill="#fff" opacity=".5"/>${part(`[data-kt=${g.k}]`)}${fly.length<4||i==sel?`<text y="${40+15*(SC.gol||1)}">${esc(gname(g))}</text>`:''}</g>`).join('');
 const g=fly[sel];$('ge').hidden=!g;if(g){const own=g.k=='own';$('gn').hidden=own;$('gw').hidden=!own;$('gn').textContent=GN[g.k];if(document.activeElement!=$('gw'))$('gw').value=g.n;$('gy').textContent='in '+yr(g.y)}
 $('gc-l').textContent='What it costs today';say('gol',!fly.length&&'No goals yet');all('[data-gk]').forEach(b=>{const f=fly.find(f=>f.k==b.dataset.gk),on=!!f;b.setAttribute('aria-pressed',on);b.classList.toggle('cur',on&&f==g);b.querySelector('small').textContent=on?f.c?k(f.c):'Set price':''})};
amount('gc',[0,10000,25000,50000,100000,200000,300000,500000,1000000,1500000,2500000,5000000,7500000,10000000,20000000],0,()=>{if(fly[sel]){fly[sel].c=V.gc;wind()}});
const drop=i=>{sel=-1;fly.splice(i,1);choose(fly.length-1)};
const choose=i=>{sel=i;if(fly[i])put('gc',fly[i].c);wind()};
// a tap adds a goal, or opens one already added. a tap on the open one takes it off
all('[data-gk]').forEach(b=>b.onclick=()=>{const x=b.dataset.gk,i=fly.findIndex(f=>f.k==x);hush();if(i>=0)i==sel?drop(i):choose(i);else{fly.push({k:x,n:'',c:0,y:GC[x]});choose(fly.length-1)}});
document.querySelector('[data-rm=gk]').onclick=()=>drop(sel);
all('[data-yr]').forEach(b=>b.onclick=()=>{fly[sel].y=clamp(fly[sel].y+ +b.dataset.yr,1,20);wind()});
$('gw').oninput=()=>{fly[sel].n=$('gw').value.trim();wind()};
let drag=null;const sv=$('kt').ownerSVGElement;
sv.style.touchAction='none';sv.onpointerdown=e=>{const t=e.target.closest('#kt g[data-i]');if(!t)return;choose(+t.dataset.i);drag={y:e.clientY,n:fly[sel].y,s:sv.getScreenCTM().a};sv.setPointerCapture(e.pointerId)};
sv.onpointermove=e=>{if(drag){fly[sel].y=clamp(Math.round(drag.n+(drag.y-e.clientY)/drag.s/165*19),1,20);wind()}};sv.onpointerup=sv.onpointercancel=()=>drag=null;
// ---- the answers, in the shape assess() in health.js wants
const facts=()=>{const e=emi(),out=V.ti?Math.max(cost(),e):e,any=x=>uses(x)?HELD[x]:0,dep=plates.length>1;return {inc:steady=='n'?[0,V.ti]:[V.ti],exp:[out-e],deps:plates.slice(1).map(()=>({n:'',x:0})),loans:e?[{e,l:0}]:[],cc:owe.has('card')?'part':'no',due:owe.get('card')||0,lim:0,em:mo*out,own:any('own'),work:any('job'),life:dep?lcv():0,age:yrs,inv:[...grown.values()],vm:grown.size?V.vm:0,goals:fly.map(g=>({n:gname(g),c:g.c,y:g.y}))}};
const result=()=>{const d=facts(),r=assess(d),dep=plates.length>1,f=x=>r.c.find(c=>c.k==x),set=(x,s,t,y='')=>f(x)&&Object.assign(f(x),{s,t,y}),drop=x=>r.c=r.c.filter(c=>c.k!=x),want=aim();
 if(!V.ti)drop('month');
 const has=mo==12?'a year or more':mo?pl(mo,'month'):'',hint=`${want} months is a good aim for you${dep?', because others depend on you':steady=='n'?', because your pay changes':''}.`;
 mo>=want?set('emergency',2,`Your emergency money would last ${has}.`):set('emergency',mo?1:0,mo?`Your emergency money lasts about ${has}.`:'You have nothing set aside for sudden trouble.',hint+(d.em&&V.ti?` That’s about ${lk(want*cost())}.`:''));
 const n=plates.length,c=dry(),gov=uses('gov')&&!d.own&&!d.work;
 if(c&&c<n)set('health',0,n-c==1?'One person at your table has no health cover.':`${n-c} people at your table have no health cover.`,'A hospital bill there would come out of your savings.'+(!d.own&&d.work?' The cover you do have usually ends with the job.':''));
 else if(gov)set('health',1,'You rely on a government scheme for hospital bills.','It can be a real help. Check who is on the card, how much it pays, and which hospitals near you accept it.');
 if(yrs>=45&&f('health').s<2&&!gov)f('health').y+=' Your own policy usually costs more, and is harder to get, as you get older.';
 if(!dep)drop('life');else if(!V.ti)drop('life');else if(f('life').s==2&&life.has('job')&&lcv())set('life',1,'All your life cover comes from your job.','It usually ends when the job does. That can leave your family with nothing just when you change jobs or stop working.');
 if(dep&&V.ti&&old()&&!lcv())set('life',2,'After 60, savings and health cover usually matter more than new life insurance.');
 if(dep&&V.ti&&!old()&&got=='un')set('life',1,'You’re not sure how much life insurance you have.',`Look for “sum assured” on the policy, or ask HR about cover from your job. A simple starting point is ${pl(Math.min(10,60-yrs),'year')} of income, or ${lk(V.ti*12*Math.min(10,60-yrs))}.`);
 if(owe.has('per')&&f('loans').s==2)set('loans',1,'You have a personal or app loan to clear first.','These often charge much more than home or education loans. Check the rate on yours.');
 if(!V.ti&&!d.goals.length)drop('goals');
 if(f('invest').s==2&&grown.size==1)set('invest',1,'All your investments are in one place.','If that one thing does badly, or is hard to sell when you need money, all of it is affected.');
 if(dep&&V.ti)r.c.push(life.has('acc')?{k:'work',s:2,t:'You have cover if an accident stops you from working.'}:{k:'work',s:1,t:'An accident could stop your income.',y:'Health insurance pays the hospital. It doesn’t pay your rent or EMIs while you can’t work.'});
 if(grown.size&&nom)r.c.push(nom=='all'?{k:'nominee',s:2,t:'Your accounts and policies have nominees.'}:{k:'nominee',s:1,t:nom=='some'?'Some of your accounts have no nominee.':'Your family may struggle to reach your money.',y:'Without a nominee, your family may need court papers and a lot of time. You can usually add one in the bank or policy app.'});
 if(!r.c.some(x=>x.s==0)&&f('invest').s==1&&grown.size!=1&&!old())f('invest').y='Prices keep rising, so money that sits still buys less each year. ₹10 of every ₹100 is a good first aim.';
 r.c.sort((a,b)=>a.s-b.s);r.house={...r.house,tank:mo/6,health:c>0,life:dep&&lcv()>0||old(),leak:owe.has('card'),sacks:emi()?r.emi>40||!V.ti?3:r.emi>30?2:1:0,feet:n};return r};
// the page itself is in report.js
const RULES=['Your amounts can be guesses, so read every result as “about”.','We take the day your money runs out, compare it with a 30-day month, and get your monthly costs. EMIs are part of those costs.','Loans and investments left at ₹0 count as none.','Emergency fund: 6 months of costs if others depend on you, your pay changes or you have no income. Otherwise 3.','EMIs: comfortable up to ₹30 of every ₹100, risky above ₹40.',`Card interest: we assumed ${CARD}% a month.`,'Health cover: everyone who depends on you should have some. We used ₹5 lakh as a starting point.','Life cover: up to 10 years of income, counting only the years until you’re 60.',`Goals: today’s price, shared over the months left. We assumed savings grow only as fast as prices, ${RISE}% a year.`,'Investing: aim for ₹10 of every ₹100. From age 60 we only check that you have some.'],KEYS=['fam','inc','exp','em','ins','inv','goal'];
let sample=false;const learnt=()=>{const r=result();$('rp').innerHTML=sheet(r.c,{sample,rules:RULES,icon:k=>document.querySelector(`.ovr [data-jump="${KEYS.indexOf(k)}"] svg`).outerHTML});const h=$('rp').querySelector('.mh');house(h,r.house);h.classList.toggle('wet',r.c.some(x=>x.s==0));$('pt').onclick=()=>print();$('ed').onclick=()=>sample?location.href=location.pathname:go('all');$('end').scrollTop=0};
// the house on the start page and the list grows with each answered part
const grow0=()=>{const h=result().house,s=x=>seen.has(x);return{...h,tank:s('wat')?h.tank:0,health:s('ins')&&h.health,life:s('lif')&&h.life,leak:s('car')&&h.leak,sacks:s('car')?h.sacks:0,income:s('inc')&&h.income,garden:s('inv')?h.garden:0,kites:s('gol')?h.kites:0,feet:s('fam')?h.feet:0}};
// a made-up person, the same one as on the other two checks
$('smp').onclick=()=>{sample=true;plates=['you','child','parent'];cov=[{job:true},{job:true},{}];HELD.job=300000;put('yo',31);put('ti',55000);steady='y';typed=true;put('te',54700);put('ln-veh',2700);put('ln-per',5000);put('ln-card',22000);mo=1;got='no';put('iv-pf',100000);put('iv-gold',50000);put('vm',1000);nom='some';fly=[{k:'kid',n:'',c:1000000,y:12},{k:'trip',n:'',c:60000,y:1}];go('end')};
// ---- moving between scenes. some are skipped when they can't apply
const SHOW={mon:()=>V.ti>0,lif:()=>plates.length>1,wtr:()=>grown.size>0},IN2={age:cake,inc:flow,mon:month,car:load,wat:water,ins:storm,lif:lights,inv:garden,wtr:water2,gol:wind,end:learnt},PARTS=[['fam','age'],['inc'],['mon','car'],['wat'],['ins','lif'],['inv','wtr'],['gol']],shown=p=>PARTS[p].filter(x=>!SHOW[x]||SHOW[x]()),seen=new Set(),ready=p=>shown(p).every(x=>seen.has(x)),first=()=>PARTS.findIndex((_,p)=>!ready(p)),flowing=()=>PARTS.flatMap((_,p)=>shown(p));
// what each part says back on the list, in the person's own numbers
const SAYS=[()=>`${yrs==80?'80 or older':yrs+' years old'}. `+(plates.length>1?Object.entries(plates.slice(1).reduce((o,p)=>(o[p]=(o[p]||0)+1,o),{})).map(([p,n])=>n>1?`${n} ${{partner:'partners',child:'children',parent:'parents',other:'others'}[p]}`:{partner:'Partner',child:'1 child',parent:'1 parent',other:'1 other'}[p]).join(', '):'Just me'),
 ()=>`${k(V.ti)} a month${steady=='n'?', and it changes':steady=='y'?', the same every month':''}`,
 ()=>[V.ti&&`Spend ${k(cost())}`,emi()&&`EMIs ${k(emi())}`,owe.has('card')&&`card dues ${k(owe.get('card'))}`,!owe.size&&'no loans'].filter(Boolean).join(', ').replace(/^./,c=>c.toUpperCase()),
 ()=>mo==12?'A year or more':mo?`About ${pl(mo,'month')}`:'Less than a month',
 ()=>`Health: ${dry()} of ${plates.length} covered`+(plates.length>1?`. Life: ${got=='yes'?k(V.lc):got=='un'?'not sure':'none'}`:''),
 ()=>grown.size?`${k(tot(grown))} in all. ${V.vm?`Adds ${k(V.vm)} a month`:'Nothing added each month'}`:'None yet',
 ()=>fly.length>3?`${fly.length} goals, the first in ${yr(Math.min(...fly.map(g=>g.y)))}`:fly.length?fly.map(g=>`${gname(g)} in ${yr(g.y)}`).join(', '):'None yet'];
const list=()=>{const f=first(),full=f<0,any=seen.size>0;$('all').classList.toggle('new',!any);house($('all').querySelector('.hs'),grow0());$('ac').textContent=full?'Your money house is built.':any?'Your money house so far.':'This is your money house. Let’s build it.';$('ah').textContent=full?'Check your answers':'My Finance Check';$('at').textContent=full?'Something wrong? Tap a part to change it.':any?`${PARTS.filter((_,p)=>ready(p)).length} of 7 parts done.`:'See what to fix first, why it matters and how to start. 5 minutes. Good guesses are fine.';$('ag').textContent=full?'Show my result':any?`Continue: ${NAMES[f]}`:'Start';
 all('.ovr button').forEach((b,p)=>{const s=b.querySelector('small'),ok=ready(p);b.classList.toggle('ok',ok);b.disabled=!ok&&p!=f;s.textContent=ok?SAYS[p]():s.dataset.ask;b.querySelector('em').textContent=ok?'Change':''})};
const NAMES=all('.ovr b').map(e=>e.textContent);
// words inside a drawing keep their size when the drawing gets smaller
const fit=()=>{const s=document.querySelector('.pg:not([hidden]) .sc>svg');if(s){/*mix*/if(s.closest('#age')){const b=s.parentNode,w=clamp(345*b.clientWidth/b.clientHeight,285,390);s.setAttribute('viewBox',`${195-w/2} -300 ${w} 330`)}/*xim*/const v=clamp(1/s.getScreenCTM().a,.75,1.8);SC[s.closest('.pg').id]=v;s.style.setProperty('--k',v)}};{const o=new ResizeObserver(()=>{fit();if(!$('gol').hidden)wind();if(!$('ins').hidden)heaps()});all('.sc').forEach(e=>o.observe(e))}
const stage=x=>{const p=PARTS.findIndex(l=>l.includes(x)),l=shown(p);$(x).querySelector('.whr i').textContent=l.length>1?`, ${l.indexOf(x)+1} of ${l.length}`:''};
const go=x=>{hush();shut();const was=document.querySelector('.pg:not([hidden])')?.id;if(STOP[was]&&STOP[was]())seen.delete(was); // an amount is missing, so that part is open again
 all('.pg').forEach(s=>s.hidden=s.id!=x);if(x=='all')list();else if(x!='end'){const p=PARTS.findIndex(l=>l.includes(x)),f=first();stage(x);$(x).querySelectorAll('.stg button').forEach((b,i)=>{b.classList.toggle('ok',ready(i));b.disabled=!ready(i)&&i!=f&&i!=p;b.setAttribute('aria-label',NAMES[i]+(ready(i)?', done':''))})}
 fit();all(`#${x} .am input,#${x} .bk label input`).forEach(e=>wide(e.id));IN2[x]&&IN2[x]();fit();$('end').scrollTop=0;$(x).querySelector('h1').focus({preventScroll:true})};
// chosen, but no amount yet: what to ask, and which amount it is about
const bare=(g,m)=>{const x=[...m.keys()].find(x=>!m.get(x));return x&&[g+'-'+x,$(`b-${g}-${x}`).querySelector('.bn').textContent]};
const STOP={car:()=>{const x=bare('ln',owe);return x&&[(x[0]=='ln-card'?'How much do you owe on your cards?':`What is the EMI for “${x[1]}”?`)+' Or tap its name to remove it.',x[0]]},
 inv:()=>{const x=bare('iv',grown);return x&&[`What is “${x[1]}” worth today? Or tap its name to remove it.`,x[0]]},
 lif:()=>!got?['Choose Yes, None or Not sure.']:got=='yes'&&!V.lc&&['How much would your family get? If you don’t know, choose Not sure.','lc'],
 gol:()=>{const i=fly.findIndex(g=>!g.c);return i>=0&&[`What would “${gname(fly[i])}” cost today? A rough guess is fine.`,'gc',()=>choose(i)]},
 ins:()=>{const x=['job','own'].find(x=>uses(x)&&!HELD[x]);return x&&[`How much does ${x=='job'?'your job’s insurance':'the insurance you bought'} pay in a year? A rough guess is fine.`,'hc',()=>{held=x;put('hc',0);storm()}]}};
const ask=(x,[t,i,open])=>{open&&open();hush();$(x).querySelector('.nt').textContent=t;if(i){($(i).closest('.bk')||$(i).closest('label')||$(i)).classList.add('ask');$(i+'-r').focus({preventScroll:true})}};
all('[data-nav]').forEach(b=>b.onclick=()=>{const x=b.closest('.pg').id,l=['all',...flowing()],n=+b.dataset.nav;if(x=='end')return go('all');if(n>0){const z=STOP[x]&&STOP[x]();if(z)return ask(x,z);seen.add(x);
 // a finished part leads to the first one still open, or to the full list
 if(x==shown(PARTS.findIndex(p=>p.includes(x))).at(-1)){const f=first();return go(f<0?'all':shown(f).find(y=>!seen.has(y)))}}go(l[l.indexOf(x)+n]||'all')});
all('[data-jump]').forEach(b=>b.onclick=()=>{go(shown(+b.dataset.jump)[0])});
all('[data-all]').forEach(b=>b.onclick=()=>go('all'));
// the video. YouTube refuses pages opened as files, so there the link opens YouTube instead
const shut=()=>{$('all').classList.remove('playing');$('vf').replaceChildren()};
$('vo').onclick=e=>{if(!/^http/.test(location.protocol)||e.metaKey||e.ctrlKey)return;e.preventDefault();const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+$('vo').pathname.split('/').at(-1)+'?autoplay=1&playsinline=1&rel=0';f.title='How to use My Finance Check';f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';$('vf').replaceChildren(f);$('all').classList.add('playing');$('vx').focus()};
$('vx').onclick=()=>{shut();$('vo').focus()};$('vs').onclick=()=>$('ag').click();addEventListener('keydown',e=>{if(e.key=='Escape'&&$('vf').firstChild)$('vx').click()});
$('ag').onclick=()=>{const f=first();if(f<0)return go('end');go(shown(f).find(x=>!seen.has(x)))};
table();month();list();if(location.hash=='#sample')$('smp').onclick();document.fonts?.ready.then(()=>{all('.pg:not([hidden]) .am input').forEach(e=>wide(e.id))});
