// ---- seven parts. done holds the ones answered; at is the open one, -1 for the overview
const secs=[...document.querySelectorAll('.sp0')],KEY=secs.map(s=>s.dataset.k),NAME=secs.map(s=>s.dataset.n),hs=document.querySelector('#qz .mh'),done=new Set();let at=-1,early=false;
const val=i=>num($(i).value),rad=n=>document.querySelector(`[name=${n}]:checked`)?.value||'',cnt=i=>+$(i).textContent,tick=i=>$(i+'-y').checked,box=i=>tick(i)?val(i):0,sel=g=>[...document.querySelectorAll(`[data-tg="${g}"][aria-pressed=true]`)].map(b=>b.dataset.v),loan=()=>PICK.lk.length>0;
// ---- combo boxes. a choice is [kind, words shown, other words that find it]; what people type themselves gets the kind 'own'
const LIST={
 lk:[['home','Home loan'],['car','Car loan'],['car','Two-wheeler loan','bike scooter scooty'],['edu','Education loan','student study'],['per','Personal loan'],['per','Loan app','instant'],['per','Buy now, pay later','bnpl'],['gold','Gold loan'],['phone','Phone or gadget EMI','laptop tv fridge'],['biz','Business loan','shop'],['kin','From family or friends','relative']],
 ik:[['fd','FD','fixed deposit bank'],['fd','RD','recurring deposit bank'],['fd','Post office savings','nsc kvp'],['pf','EPF, the PF from your job','provident'],['pf','PPF','provident'],['pf','NPS','pension'],['mf','Mutual funds','sip'],['sh','Shares','stocks equity'],['gold','Gold','jewellery sgb'],['gold','Silver'],['land','Land','plot'],['land','Second home','flat house property'],['girl','Sukanya Samriddhi','daughter'],['pol','Savings policy, such as LIC','ulip endowment'],['chit','Chit fund','committee'],['coin','Crypto','bitcoin']],
 gk:[['home','Buy a home','house flat'],['fix','Repair or do up my home','house renovation'],['kid','Child’s education','school college children'],['study','My own studies','course degree'],['wed','A wedding','marriage'],['car','A car'],['car','A bike or scooter','two-wheeler scooty'],['trip','A trip','travel holiday vacation'],['trip','A pilgrimage','yatra hajj umrah temple'],['tech','A phone or laptop','gadget'],['biz','Start a business','shop'],['care','Care for my parents','mother father'],['old','Retirement','stop working']],
 yr:[1,2,3,5,7,10,15,20].map(y=>['y',`In ${pl(y,'year')}`])};
const PICK={lk:[],ik:[],gk:[]},MAX={lk:8,ik:10,gk:4};
const kinds=g=>[...new Set(PICK[g].map(p=>p.k=='own'?'own '+p.t:p.k))];
const show=(g)=>{const c=document.querySelector(`[data-cb=${g}]`),i=c.querySelector('input'),full=PICK[g].length>=MAX[g];i.disabled=full;c.querySelector('.fc-ca').disabled=full;i.placeholder=full?'That’s plenty for now':PICK[g].length?'Add another':'Choose or type your own';
 if(g!='gk')c.querySelector('.fc-cl').replaceChildren(...PICK[g].map(p=>{const l=document.createElement('li'),b=document.createElement('button');b.type='button';b.textContent=p.t;b.setAttribute('aria-label',`Remove ${p.t}`);b.onclick=()=>{drop(g,p.t);i.focus()};l.append(b);return l}))};
const drop=(g,t)=>{PICK[g]=PICK[g].filter(p=>p.t!=t);if(g=='gk')[...$('gls').children].find(r=>r.dataset.g==t)?.remove();show(g);clean();paint()};
const add=(g,k,t)=>{if(PICK[g].length>=MAX[g]||PICK[g].some(p=>p.t.toLowerCase()==t.toLowerCase()))return;PICK[g].push({k,t});const r=g=='gk'&&goal(k,t);show(g);return r};
let cbs=0;
const combo=c=>{const g=c.dataset.cb,one=c.classList.contains('one'),i=c.querySelector('input'),l=c.querySelector('.fc-lb'),id='cb'+cbs++;let ac=-1,all=true;i.id=id;l.id=id+'-l';i.setAttribute('aria-controls',l.id);c.querySelector('.fl').htmlFor=id;
 const close=()=>{l.hidden=true;c.classList.remove('fc-on');i.setAttribute('aria-expanded',false);i.removeAttribute('aria-activedescendant');ac=-1};
 const items=()=>{const q=i.value.trim().toLowerCase(),free=o=>one||!PICK[g].some(p=>p.t==o[1]);if(!q||one&&all)return LIST[g].filter(free);
  if(one){const n=num(q);return n>0&&n<=60?[['y',`In ${pl(n,'year')}`]]:[]}
  const hit=LIST[g].filter(o=>free(o)&&(' '+o[1]+' '+(o[2]||'')).toLowerCase().replace(/[(,]/g,' ').includes(' '+q));return LIST[g].concat(PICK[g].map(p=>['',p.t])).some(o=>o[1].toLowerCase()==q)?hit:[...hit,['own',i.value.trim(),0,1]]};
 const mark=()=>{[...l.children].forEach((e,n)=>{e.classList.toggle('fc-ac',n==ac);e.setAttribute('aria-selected',n==ac)});const e=l.children[ac];if(e){i.setAttribute('aria-activedescendant',e.id);if(e.offsetTop<l.scrollTop||e.offsetTop+e.offsetHeight>l.scrollTop+l.clientHeight)l.scrollTop=e.offsetTop-l.clientHeight/2}else i.removeAttribute('aria-activedescendant')};
 const open=()=>{const o=items();l.replaceChildren(...o.map((x,n)=>{const e=document.createElement('li');e.id=`${id}-${n}`;e.setAttribute('role','option');e.textContent=x[3]?`Add “${x[1]}”`:x[1];if(x[3])e.className='fc-nw';e.onclick=()=>take(x);return e}));if(!o.length)return close();const was=l.hidden;l.hidden=false;c.classList.add('fc-on');i.setAttribute('aria-expanded',true);ac=-1;mark();if(was&&innerWidth<=640)c.scrollIntoView({block:'start'})};
 const take=x=>{if(one)i.value=x[1];else{i.value='';const r=add(g,x[0],x[1]);if(r){close();r.querySelector('[data-f=c]').focus()}}all=true;close();clean();paint()};
 // whatever was typed and left behind is kept, matched to the list if it is there
 const keepText=()=>{const t=i.value.trim();if(!t)return;if(one){const n=num(t);i.value=n>0&&n<=60?`In ${pl(n,'year')}`:'';all=true;return paint()}const x=LIST[g].find(o=>o[1].toLowerCase()==t.toLowerCase());i.value='';add(g,x?x[0]:'own',x?x[1]:t);paint()};
 i.addEventListener('click',()=>l.hidden&&open());i.addEventListener('focus',()=>{if(one)i.select()});i.addEventListener('input',()=>{all=false;open()});i.addEventListener('blur',()=>{close();keepText()});
 l.addEventListener('mousedown',e=>e.preventDefault());c.querySelector('.fc-ca').addEventListener('mousedown',e=>{e.preventDefault();if(i.disabled)return;if(l.hidden){all=true;i.focus();open()}else close()});
 i.addEventListener('keydown',e=>{const n=l.children.length;if(e.key=='ArrowDown'||e.key=='ArrowUp'){e.preventDefault();if(l.hidden){all=true;open();ac=0}else ac=(ac+(e.key=='ArrowDown'?1:ac<0?0:-1)+n)%n;mark()}else if(e.key=='Escape')close();else if(e.key=='Enter'&&(!l.hidden&&ac>=0||i.value.trim()&&!one||one&&!l.hidden)){e.preventDefault();ac>=0?l.children[ac].click():(close(),keepText())}})};
// only parts that are answered (or open right now) count
const read=live=>{const on=k=>done.has(k)||live&&KEY[at]==k,z=[0,0,0,0,0],i=on('inc')?val('ti'):0,e=on('exp'),f=on('fam'),s=on('ins'),v=on('inv'),lo=e&&loan();
 return{name:'',age:f?val('ag'):0,inc:rad('st')!='n'?[i,0,0,0,0]:[0,i,0,0,0],exp:[e?val('te'):0],deps:f?Array.from({length:[0,1,2,3].reduce((n,x)=>n+cnt('d'+x),0)},()=>({n:'',x:0})):[],loans:lo&&(val('tw')||val('tl'))?[{l:val('tw'),e:val('tl')}]:[],cc:e&&rad('cc')||'no',due:e&&rad('cc')=='part'?val('cd'):0,lim:0,own:s?box('h0'):0,work:s?box('h1'):0,life:s?box('lf')+box('lw'):0,inv:v?[val('tv')]:z,vm:v?val('vm'):0,em:on('em')?val('ef'):0,goals:on('goal')?goals():[]}};
const goals=()=>[...$('gls').children].map(r=>({n:r.dataset.g,full:num(r.querySelector('[data-f=c]').value),c:Math.max(0,num(r.querySelector('[data-f=c]').value)-num(r.querySelector('[data-f=s]').value)),y:num(r.querySelector('[data-f=y]').value)}));
// each finding needs these parts; without them we stay quiet rather than guess
const NEED={month:['inc','exp'],card:['exp'],loans:['inc','exp'],emergency:['inc','exp','fam','em'],health:['ins'],life:['inc','exp','fam','ins'],goals:['inc','exp','goal'],invest:['inc','inv','fam'],work:['inc','fam','ins'],nominee:['inv']};
const HC=['h1','h0','hg'],KIN={me:'You',d0:'Your partner',d1:'Your children',d2:'Your parents'};
// questions page 19 doesn't ask: who is covered, by whom, what kind of loan, all in one place, nominees
const deeper=(d,c)=>{const f=k=>c.find(x=>x.k==k),set=(x,s,t,y)=>Object.assign(x,{s,t,y}),known=k=>done.has(k);let x;
 if(x=f('health')){const mine=HC.filter(tick),cov=new Set(mine.flatMap(i=>sel(i+'-w'))),out=['me',...(known('fam')?['d0','d1','d2'].filter(cnt):[])].filter(k=>!cov.has(k));
  if(mine.length&&out.length){const you=out[0]=='me',who=you&&out.length>1?'Some of your family, and you,':out.length>1?out.map((k,i)=>i?KIN[k].toLowerCase():KIN[k]).join(' and '):KIN[out[0]];
   set(x,0,out.length>2||you&&out.length>1?'Not everyone at home has health cover.':`${who} ${out[0]=='d0'&&out.length==1?'has':'have'} no health cover.`,`The cover you listed leaves out ${out.map(k=>k=='me'?'you':KIN[k].toLowerCase()).join(' and ')}. A hospital bill there would come out of your savings.${out.includes('d2')&&rad('old')=='y'?' Cover for people over 60 costs more and often makes you wait before it pays for old illnesses, so start looking early.':''}${!d.own&&d.work?' The cover you do have usually ends with the job.':''}`)}
  else if(mine.length==1&&mine[0]=='hg')set(x,1,'You rely on a government scheme for hospital bills.','It can be a real help. Check who is on the card, how much it pays, and which hospitals near you accept it.')}
 if((x=f('life'))&&x.s==2&&box('lw')&&!box('lf')&&d.deps.length)set(x,1,'All your life cover comes from your job.','It usually ends when the job does. That can leave your family with nothing just when you change jobs or stop working.');
 if((x=f('loans'))&&x.s==2&&kinds('lk').includes('per'))set(x,1,'You have a personal or app loan to clear first.','These often charge much more than home or education loans. Check the rate on yours. Any extra money is best used on the costliest loan.');
 if(x=f('invest')){const k=kinds('ik');if(k.length==1&&val('tv')&&x.s==2)set(x,1,'All your investments are in one place.','If that one thing does badly, or is hard to sell when you need money, all of it is affected. Learn what the other choices are before you add more.');
  if(x.s==1&&val('tv')&&d.age<60&&!k.includes('pf'))x.more=' None of it is in PF, PPF or NPS, the usual homes for retirement money. Check that you have a plan for when you stop working.'}
 if((x=f('goals'))&&d.goals.length&&d.goals.every(g=>!g.c))set(x,2,'You’ve already saved enough for your goals, at today’s prices.','');
 if(NEED.work.every(known)&&d.age<60&&sum(d.inc))c.push(tick('ad')?{k:'work',s:2,t:'You have cover if an accident stops you from working.'}:{k:'work',s:1,t:'An accident could stop your income.',y:`Health insurance pays the hospital. It doesn’t pay your rent or EMIs while you can’t work.${d.deps.length?' Others depend on your income, so this matters more for you.':''}`});
 if(known('inv')){const n=rad('no');c.push(n=='all'?{k:'nominee',s:2,t:'Your accounts and policies have nominees.'}:{k:'nominee',s:1,t:n=='some'?'Some of your accounts have no nominee.':'Your family may struggle to reach your money.',y:'A nominee is the person who can claim the money if something happens to you. Without one, your family may need court papers and a lot of time.'})}
 return c.sort((a,b)=>a.s-b.s)};
function result(){const d=read(),r=assess(d);r.c=deeper(d,r.c.filter(x=>NEED[x.k].every(k=>done.has(k))));if(!r.c.some(x=>x.s==0))r.c.forEach(x=>{if(x.k=='invest'&&x.s==1)x.y='Prices keep rising, so money that sits still buys less each year. ₹10 of every ₹100 is a good first aim.'});r.c.forEach(x=>{if(x.more)x.y+=x.more});return r}
const house2=(el,live)=>{const d=read(live),h=assess(d).house;house(el,{...h,life:d.life>0,health:d.own+d.work>0||(done.has('ins')||live&&KEY[at]=='ins')&&tick('hg'),feet:done.has('fam')||live&&KEY[at]=='fam'?h.feet:0})};
const SAID={inc:()=>inr(val('ti')),exp:()=>inr(val('te')+(loan()?val('tl'):0)),fam:()=>{const n=read().deps.length;return n?pl(n,'person').replace('persons','people'):'Just me'},em:()=>val('ef')?lk(val('ef')):'Nothing yet',ins:()=>{const h=HC.some(tick),l=tick('lf')||tick('lw');return h&&l?'Health and life':h?'Health only':l?'Life only':'None yet'},inv:()=>val('tv')?lk(val('tv')):'Nothing yet',goal:()=>{const n=goals().length;return n?pl(n,'goal'):'None yet'}};
const next=()=>KEY.findIndex((k,i)=>i>at&&!done.has(k))>=0?KEY.findIndex((k,i)=>i>at&&!done.has(k)):KEY.findIndex(k=>!done.has(k));
const keep=()=>{const a=assess(read());return a.left<0?`You spend about ${inr(-a.left)} more than you earn each month.`:a.left?`You keep about ${inr(a.left)} a month.`:'Nothing is left at the end of the month.'};
const sh=n=>!n?'₹0':n>=1e7?'₹'+ +(n/1e7).toFixed(1)+'Cr':n>=1e5?'₹'+ +(n/1e5).toFixed(1)+'L':'₹'+ +(n/1e3).toFixed(1)+'k';
const chip=(i,list)=>{$(i+'-c').innerHTML=list.map(([v,t])=>`<button type="button" data-set="${i}" data-v="${v}" aria-label="${[t,v&&lk(v)].filter(Boolean).join(', ')}">${t?`<small>${t}</small>`:''}${sh(v)}</button>`).join('');$(i+'-c').classList.toggle('fc-pair',!!list[1][1])};
const press=()=>document.querySelectorAll('[data-set]').forEach(b=>{const e=$(b.dataset.set);b.setAttribute('aria-pressed',e.value!==''&&num(e.value)==+b.dataset.v)});
const round=n=>Math.max(500,Math.round(n/500)*500);
// expenses are asked as a share of income, emergency money as months of costs, when we know them
const relate=()=>{const i=done.has('inc')?val('ti'):0,o=done.has('exp')?assess(read()).out:0;
 chip('te',i?[['Half my income',.5],['Most',.75],['Nearly all',.95],['More than all',1.1]].map(([t,x])=>[round(i*x),t]):[10000,15000,20000,30000,40000,50000,75000,100000].map(v=>[v,'']));
 chip('ef',o?[[0,'Nothing'],...[1,3,6].map(m=>[round(o*m),pl(m,'month')])]:[0,10000,25000,50000,100000,200000,300000,500000].map(v=>[v,'']))};
const paint=()=>{house2(hs,true);$('lnx').hidden=!loan();$('oldx').hidden=!cnt('d2');document.querySelectorAll('[data-tg$="-w"]').forEach(b=>{const v=b.dataset.v;b.hidden=v!='me'&&done.has('fam')&&!cnt(v)});$('ccx').hidden=rad('cc')!='part';document.querySelectorAll('[data-x]').forEach(c=>$(c.dataset.x).hidden=!c.checked);document.querySelectorAll('.fc-ct button').forEach(b=>b.disabled=b.dataset.d<0?!cnt(b.dataset.n):cnt(b.dataset.n)>=(b.dataset.n=='d0'?1:9));
 press();
 document.querySelectorAll('.pl').forEach(b=>{b.hidden=done.has(KEY[b.dataset.go])||b.dataset.go==at})};
const marks=()=>{document.querySelectorAll('.ti button').forEach(b=>{const k=KEY[b.dataset.go],ok=done.has(k);b.classList.toggle('ok',ok);b.querySelector('small').textContent=ok?SAID[k]():''});
 document.querySelectorAll('.rdl li').forEach((l,i)=>{const b=l.firstChild,ok=done.has(KEY[i]);l.classList.toggle('ok',ok);b.setAttribute('aria-label',NAME[i]+(ok?', done':''));i==at?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current')})};
const both=()=>done.has('inc')&&done.has('exp');
const board=f=>{at=-1;$('fm').hidden=true;$('bd').hidden=false;$('as').className='';const n=done.size,k=next();$('pn').textContent=n?`${n} of 7 parts added`:'Seven short parts, in any order';$('pb').style.width=n/7*100+'%';$('ea').hidden=!both();if(both())$('ea').textContent=keep()+(n<7?' Add more parts to see the full picture.':'');
 $('gn').textContent=k<0?'See my result':n?`Next: ${NAME[k]}`:'Start with Income';$('se').hidden=!both()||k<0;$('smp').hidden=n>0;$('cp').textContent=n==7?'Your money house is built.':n?'Tap + to add the next part.':'This is your money house. Let’s build it.';marks();paint();if(f){$('bt').focus({preventScroll:true});scrollTo(0,0)}};
const open=i=>{at=i;$('rp').hidden=true;$('qz').hidden=false;$('bd').hidden=true;$('fm').hidden=false;$('as').className='s1';relate();secs.forEach((s,n)=>s.hidden=n!=i);$('pt0').textContent=`${NAME[i]}, part ${i+1} of 7`;$('cp').textContent=secs[i].dataset.c;const rest=KEY.filter((k,n)=>n!=i&&!done.has(k)).length;$('nx').textContent=rest?'Next':'See my result';$('sk').hidden=done.has(KEY[i])||!rest;$('er').textContent='';marks();paint();secs[i].querySelector('h2').focus({preventScroll:true});scrollTo(0,0)};
// what still has to be filled in: [field, message]
const first=n=>document.querySelector(`[name=${n}]`);
const miss=()=>{const v=i=>$(i).value.trim(),k=KEY[at];
 if(k=='inc'&&!v('ti'))return['ti','Tap the closest amount, or type your own.'];
 if(k=='inc'&&!rad('st'))return[first('st'),'Is it about the same every month? Tap Yes or It changes.'];
 if(k=='exp'){if(!val('te'))return['te','Tap the closest amount, or type your own.'];if(loan()&&!val('tl')&&!val('tw'))return['tl','Add your EMI, or remove the loan. A guess is fine.'];if(!rad('cc'))return[first('cc'),'Tap how you pay your credit card.'];if(rad('cc')=='part'&&!val('cd'))return['cd','Add what you owe on your cards. A guess is fine.']}
 if(k=='fam'){if(cnt('d2')&&!rad('old'))return[first('old'),'Is any parent 60 or older? Tap Yes or No.'];const a=val('ag');if(!v('ag')||a>110)return['ag','Add your age, in years.'];if(a<18)return['ag','This check is for adults aged 18 and over.']}
 if(k=='em'&&!v('ef'))return['ef','Tap the closest amount, or type your own.'];
 if(k=='ins'){const w=HC.find(i=>tick(i)&&!sel(i+'-w').length),x=['h1','h0','lf','lw'].find(i=>tick(i)&&!val(i));if(w)return[document.querySelector(`[data-tg="${w}-w"]`),'Tap who this cover is for.'];if(x)return[x,'Add how much it pays. Your policy or HR can tell you. A guess is fine.']}
 if(k=='inv'&&!v('tv'))return['tv','Tap the closest amount, or type your own.'];if(k=='inv'&&!rad('no'))return[first('no'),'Do your accounts have a nominee? “Not sure” is a fine answer.'];
 if(k=='goal'){const r=[...$('gls').children].find(r=>!num(r.querySelector('[data-f=c]').value));if(r)return[r.querySelector('[data-f=c]'),'Add what this goal costs today. A guess is fine.'];const y=[...$('gls').children].find(r=>!num(r.querySelector('[data-f=y]').value));if(y)return[y.querySelector('[data-f=y]'),'Choose when you want this, or type a number of years.']}};
const fmt=e=>{const v=e.value.replace(/\D/g,'').slice(0,11);e.value=v?(+v).toLocaleString('en-IN'):''};
const goal=(k,t)=>{$('gls').append($('tgl').content.cloneNode(true));const r=$('gls').lastElementChild;r.dataset.g=t;r.querySelector('b').textContent=t;r.querySelector('.rm').setAttribute('aria-label','Remove '+t);if(k=='home')r.querySelector('.gq').textContent='Down payment, at today’s price';if(k=='old')r.querySelector('.gq').textContent='Total you think you’ll need';combo(r.querySelector('.fc-cb'));return r};
const clean=()=>{$('er').textContent='';$('fm').querySelectorAll('[aria-invalid]').forEach(e=>e.removeAttribute('aria-invalid'))};
$('fm').addEventListener('input',e=>{const t=e.target;if(t.matches('[data-m]')&&t.selectionStart==t.value.length)fmt(t);clean();paint()});
$('fm').addEventListener('change',e=>{if(e.target.matches('[data-m]'))fmt(e.target);paint()});
$('fm').addEventListener('click',e=>{const s=e.target.closest('[data-set]'),c=e.target.closest('.fc-ct button'),g=e.target.closest('.rw0 .rm'),m=e.target.closest('[data-tg]');if(s){$(s.dataset.set).value=(+s.dataset.v).toLocaleString('en-IN')}else if(c)$(c.dataset.n).textContent=cnt(c.dataset.n)+ +c.dataset.d;else if(g){drop('gk',g.closest('.rw0').dataset.g);document.querySelector('[data-cb=gk] input').focus()}else if(m)m.setAttribute('aria-pressed',m.getAttribute('aria-pressed')!='true');else return;clean();paint()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)open(+b.dataset.go)});
$('fm').onsubmit=e=>{e.preventDefault();const b=miss();if(b){clean();const i=typeof b[0]=='string'?$(b[0]):b[0];$('er').textContent=b[1];i.setAttribute('aria-invalid',true);i.setAttribute('aria-describedby','er');return i.focus()}
 done.add(KEY[at]);const n=next();if(n<0)return report();if(both()&&!early){early=true;return board(1)}open(n)};
$('sk').onclick=()=>{const n=KEY.findIndex((k,i)=>i>at&&!done.has(k));n<0?board(1):open(n)};$('all').onclick=()=>board(1);$('gn').onclick=()=>{const n=next();n<0?report():open(n)};$('se').onclick=()=>report();
// ---- the result. the page itself is in report.js
function report(sample){
 const r=result(),icon=k=>document.querySelector(`.ti [data-go="${KEY.indexOf(k)}"] svg`).outerHTML;
 $('rp').innerHTML=sheet(r.c,{sample,icon,gone:KEY.map((k,i)=>({k,i,n:NAME[i]})).filter(g=>!done.has(g.k)),rules:[`Your amounts can be guesses, so read every result as “about”.`,
  `Costs are your monthly spending plus EMIs.`,
  `Money left each month: aim for ₹20 of every ₹100.`,
  `Emergency fund: 3 months of costs with a steady income and no one depending on you. Otherwise 6.`,
  `EMIs: comfortable up to ₹30 of every ₹100, risky above ₹40.`,
  `Card interest: we assumed ${CARD}% a month.`,
  `Health cover: everyone who depends on you should have some. We used ₹5 lakh as a starting point. Cover from a job is counted, but usually ends with it.`,
  `Life cover: up to 10 years of income until you’re 60, or what you owe if that’s more. It’s only counted if someone depends on you or you have loans.`,
  `Loans: we ask you to look at personal and app loans first, because they often cost the most.`,
  `Accident cover: we suggest looking into it if you earn and are under 60.`,
  `Goals: today’s cost, less what you’ve saved, shared over the months left. We assumed savings grow only as fast as prices, ${RISE}% a year.`,
  `Investing: aim for ₹10 of every ₹100. From age 60 we only check that you have some. We also check that it isn’t all in one place.`]});
 at=-1;$('qz').hidden=true;$('rp').hidden=false;house2($('rp').querySelector('.mh'));$('pt').onclick=()=>print();
 $('ed').onclick=()=>{if(sample)clear();$('rp').hidden=true;$('qz').hidden=false;board(1)};$('rh').focus({preventScroll:true});scrollTo(0,0)}
const clear=()=>{$('fm').reset();$('gls').replaceChildren();Object.keys(PICK).forEach(g=>{PICK[g]=[];show(g)});document.querySelectorAll('[data-tg]').forEach(b=>b.setAttribute('aria-pressed',b.hasAttribute('data-on')));[0,1,2,3].forEach(i=>$('d'+i).textContent=0);done.clear();early=false;history.replaceState(null,'',location.pathname)};
// Riya, the same sample learner as in 19
const fill=()=>{clear();Object.entries({ti:55000,te:47000,tl:7700,tw:125000,cd:22000,ag:31,ef:40000,h1:300000,tv:150000,vm:1000}).forEach(([k,v])=>{$(k).value=v;if($(k).matches('[data-m]'))fmt($(k))});[['st','y'],['old','n'],['no','some'],['cc','part']].forEach(([n,v])=>document.querySelector(`[name=${n}][value=${v}]`).checked=true);$('h1-y').checked=true;document.querySelector('[data-tg="h1-w"][data-v=d1]').setAttribute('aria-pressed',true);[['lk','car','Two-wheeler loan'],['lk','per','Personal loan'],['ik','pf','EPF, the PF from your job'],['ik','gold','Gold']].forEach(x=>add(...x));$('d1').textContent=1;$('d2').textContent=1;
 [['kid','Child’s education',1000000,12],['trip','A trip',60000,1]].forEach(([k,g,c,y])=>{const r=add('gk',k,g),e=r.querySelector('[data-f=c]');e.value=c;fmt(e);r.querySelector('[data-f=y]').value=`In ${pl(y,'year')}`});KEY.forEach(k=>done.add(k))};
$('smp').onclick=()=>{fill();report(1)};
document.querySelectorAll('#fm .fc-cb').forEach(combo);board();if(location.hash=='#sample'){fill();report(1)}
