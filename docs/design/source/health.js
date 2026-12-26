const $=i=>document.getElementById(i),inr=n=>'₹'+Math.round(n).toLocaleString('en-IN'),lk=n=>n>=1e7?'₹'+ +(n/1e7).toFixed(2)+' crore':n>=1e5?'₹'+ +(n/1e5).toFixed(1)+' lakh':inr(n),num=v=>+String(v).replace(/\D/g,'').slice(0,11)||0,esc=s=>s.replace(/[&<>"]/g,c=>`&#${c.charCodeAt()};`),sum=a=>a.reduce((x,y)=>x+y,0),pl=(n,w)=>n+' '+w+(n==1?'':'s');
// ---- the sums. d in, a list of checks out: s is 0 fix first, 1 needs care, 2 going well
function assess(d){
 const inc=sum(d.inc),kids=sum(d.deps.map(x=>x.x)),emi=sum(d.loans.map(x=>x.e)),owed=sum(d.loans.map(x=>x.l)),out=sum(d.exp)+kids+emi,left=inc-out,dep=d.deps.length>0,c=[],add=(k,s,t,y)=>c.push({k,s,t,y});
 const names=d.deps.map(x=>x.n).filter(Boolean),who=names.length?names.length==1&&d.deps.length==1?names[0]:names.length==2&&d.deps.length==2?names.join(' and '):'Your family':'Your family',one=who!='Your family'&&names.length==1;
 const p=x=>inc?Math.round(x/inc*100):0;
 // the month
 if(left<0)add('month',0,`You spend ${inr(-left)} more than you earn each month.`,'The gap has to come from savings or a new loan, so it gets harder every month.');
 else if(left<inc*.2||!inc)add('month',1,left?`Only ${inr(left)} is left at the end of the month.`:'Nothing is left at the end of the month.',`${inr(inc)} comes in and ${inr(out)} goes out. One repair or one wedding can use up the rest. A good aim is to keep ₹20 of every ₹100.`);
 else add('month',2,`You keep ${inr(left)} a month after your costs.`);
 // card
 if(d.cc=='part'&&d.due)add('card',0,`You owe ${inr(d.due)} on your card, and it’s growing.`,`At ${CARD}% a month, a common card rate, about ${inr(d.due*CARD/100)} is added every month. Your own rate is printed on the bill.`);
 else if(d.cc=='part')add('card',1,'You don’t clear your card bill every month.','Whatever you leave unpaid is charged at one of the highest rates there is.');
 else if(d.cc=='full'&&d.lim&&d.due>d.lim*.3)add('card',1,`You’re using ${Math.round(d.due/d.lim*100)}% of your card limit.`,'You pay in full, which is great. But using a lot of the limit can pull your credit score down. A good aim is under 30%.');
 else add('card',2,d.cc=='no'?'No card dues to worry about.':'You clear your card bill every month.');
 // emergency money
 const steady=d.inc[0]>=inc/2&&inc>0,want=dep||!steady?6:3,mon=out?d.em/out:d.em?99:0;
 const why=`${d.em?`You have ${inr(d.em)} for sudden trouble, enough for ${lasts(mon)}. `:''}Your home needs ${inr(out)} a month. A good aim for you is ${want} months, or ${lk(out*want)}, because ${dep?'others depend on you':steady?'you have a steady salary and no one depends on you':'your income can change'}.`;
 if(mon<want)add('emergency',mon<1?0:1,!d.em?'You have nothing set aside for sudden trouble.':mon<1?'Your water tank is nearly empty.':'Your water tank isn’t full yet.',why);
 else add('emergency',2,`Your emergency money would last ${lasts(mon)}.`);
 // health
 const hc=d.own+d.work;
 if(!hc)add('health',0,'One hospital bill would come straight out of your savings.',`You haven’t listed any health cover${dep?', for you or your family':''}. A big bill is one of the quickest ways to fall into debt.`);
 else if(!d.own)add('health',1,'Your health cover ends when your job does.',`All ${lk(d.work)} of it comes from work. If you change jobs, lose one or retire, you may have none for a while.`);
 else if(hc<5e5)add('health',1,`Your health cover stops at ${lk(hc)}.`,'A long hospital stay in a big city can cost more. We use ₹5 lakh as a simple starting point.');
 else add('health',2,`You have ${lk(hc)} of health cover, and ${d.work?'part of it is':'it’s'} your own.`);
 // life: up to 10 years of income until 60, or the loans if they are bigger
 const yrs=dep?Math.min(10,Math.max(0,60-d.age)):0,need=Math.max(yrs*12*inc,owed);
 if(d.life<need)add('life',d.life||!dep?1:0,dep?`${who} ${one||who=='Your family'?'depends':'depend'} on your income. `+(d.life?'It’s only partly protected.':'It isn’t protected yet.'):'If something happened to you, your loans would still be there.',yrs*12*inc>owed?`A simple starting point is ${pl(yrs,'year')} of income, or ${lk(need)}. You have ${d.life?lk(d.life):'none so far'}.`:`You still owe ${lk(owed)}. You have ${d.life?lk(d.life)+' of':'no'} life cover.`);
 else add('life',2,need?`Your life cover of ${lk(d.life)} looks enough for now.`:'You don’t seem to need life cover right now.');
 // loans
 const e=p(emi);
 if(emi&&(!inc||e>30))add('loans',!inc||e>40?0:1,inc?`₹${e} of every ₹100 you earn goes to EMIs.`:`You pay ${inr(emi)} in EMIs with no income right now.`,'EMIs don’t wait for a good month. Up to ₹30 of every ₹100 is comfortable. Above ₹40, one slow month can make you miss a payment.');
 else add('loans',2,emi?`Your EMIs take ₹${e} of every ₹100. That’s comfortable.`:owed?'Your loans have no EMI. Agree on a date to pay them back.':'You have no loans to carry.');
 // goals, in today's money: assumes savings grow as fast as prices rise
 const g=d.goals.filter(x=>x.c),gm=sum(g.map(x=>Math.ceil(x.c/(Math.max(1,x.y)*12))));
 if(!g.length)add('goals',1,'You haven’t put a price on a goal yet.','Without a price and a date, saving is easy to put off.');
 else if(gm>Math.max(0,left))add('goals',1,`Your ${g.length==1?'goal needs':'goals need'} ${inr(gm)} a month. You have ${inr(Math.max(0,left))} left.`,`That’s before price rises. If prices go up ${RISE}% a year, you’d save ${RISE}% more each year too. You may need more time, a smaller goal, or fewer costs.`);
 else add('goals',2,`${inr(gm)} a month would cover your ${g.length==1?'goal':'goals'}, and you have room for it.`);
 // investing
 const inv=sum(d.inv),grow=d.age>=60?inv>0:inc>0&&d.vm>=inc*.1;
 if(!grow)add('invest',1,inv||d.vm?`You put away ₹${p(d.vm)} of every ₹100 for later.`:'You haven’t started growing money for later.',c.some(x=>x.s==0)?'It’s fine to start small here. Fix the points above first, because they can undo years of investing.':'Prices keep rising, so money that sits still buys less each year. ₹10 of every ₹100 is a good first aim.');
 else add('invest',2,d.age>=60?`You have ${lk(inv)} invested for later.`:`You put away ₹${p(d.vm)} of every ₹100 for later.`);
 c.sort((a,b)=>a.s-b.s); // equal ones keep the order above, most urgent first
 return {c,out,mon,want,emi:e,left,inc,house:{tank:mon/6,health:hc>0,life:d.life>0||!need,leak:d.cc=='part',income:inc>0,sacks:emi?e>40||!inc?3:e>30?2:1:owed?1:0,garden:inv?inv>=inc*12?3:inv>=inc*3?2:1:0,kites:d.goals.length,feet:d.deps.length+1}};
}
// who had the same problem, and how we help
const COMING='<small>Coming later</small>',HELP={
 month:['arnav','Mine was gone by the 20th. I only found out where when I wrote it all down.','Write down every spend for seven days. Don’t change anything yet.',['Where does your salary go?',1],['Monthly budget builder',B13]],
 card:['arnav','I stopped using the card, then paid more than the minimum each month. The bill finally moved.','Put the card away. Before the due date, pay more than the minimum, as much as you can.',['Understand debt and borrowing',1],['Debt repayment planner']],
 emergency:['gurpreet','I started with one small jar. In good months I fill it, and in slow months it carries me.','Keep this money separate from your spending. Move the first ₹500 today, or whatever you can.',['Build your emergency fund',1],['Savings challenge']],
 health:['meera','I sat down with our policy and one cup of tea. Now I know who it covers and for how much.','Find your policy, or ask HR. Who is covered, for how much, and until when?',['Understand health insurance',4],['Health insurance simulator']],
 life:['thomas','I had policies for years. I’d never asked if they would be enough for my family.','List who needs your income, and for how many years. Then check any cover you already have.',['Understand life insurance',4],['Life insurance estimator']],
 loans:['farida','I wrote all my loans on one page, with their rates. The small one was the costliest!','List each loan with its rate and EMI. Any extra money goes to the costliest one first.',['Understand debt and borrowing',1],['EMI calculator']],
 goals:['thomas','A price and a date turned my “one day” into a monthly amount.','Pick the one goal that matters most. Write down what it costs today and the year you want it.',['Set financial goals',5],['Goal planner']],
 invest:['farida','I learnt what the choices were before I put in a single rupee.','Don’t buy anything yet. First learn what the main choices are and how each can lose money.',['Understand the investment landscape',3],['SIP calculator',S6]]};
const PLACE=['','Home','the Market','Bank Street','the Shelter','the Family House'];
// ---- the form
const steps=[...document.querySelectorAll('.sp0')],hs=document.querySelector('#qz .mh');let at=0;
const rows=(id,f)=>[...$(id).children].map(r=>f(k=>r.querySelector(`[data-f=${k}]`).value.trim())),ids=(p,n)=>Array.from({length:n},(_,i)=>num($(p+i).value));
const read=()=>({name:$('nm').value.trim(),age:num($('ag').value),inc:ids('i',5),exp:ids('e',6),deps:rows('deps',v=>({n:v('n'),a:v('a'),g:v('g'),x:num(v('x'))})).filter(x=>x.n||x.a||x.x),loans:rows('lns',v=>({t:v('t'),l:num(v('l')),e:num(v('e'))})).filter(x=>x.l||x.e),cc:document.querySelector('[name=cc]:checked').value,due:num($('cd').value),lim:num($('cl').value),own:num($('h0').value),work:num($('h1').value),life:num($('lf').value),inv:ids('v',5),vm:num($('vm').value),em:num($('em').value),goals:rows('gls',v=>({n:v('n'),c:num(v('c')),y:num(v('y'))})).filter(x=>x.n||x.c)});
const paint=()=>{const d=read(),a=assess(d),h=a.house;house(hs,{...h,life:d.life>0,health:d.own+d.work>0});$('ccx').hidden=d.cc=='no';const k=sum(d.deps.map(x=>x.x));$('dx').textContent=k?`We’ve already counted ${inr(k)} for the people you added. Don’t add it again.`:''};
const need=()=>{const v=i=>$(i).value.trim(),any=(p,n)=>Array.from({length:n},(_,i)=>v(p+i)).some(Boolean),a=num(v('ag'));
 if(at==0){if(!v('ag')||a>110)return['ag','Add your age, in years.'];if(a<18)return['ag','This check is for adults aged 18 and over.']}
 if(at==2&&!any('i',5))return['i0','Add at least one amount. No income right now? Put 0 in Salary.'];
 if(at==3&&!sum(ids('e',6)))return['e1','Add at least one cost. A guess is fine.'];
 if(at==9){const y=[...$('gls').children].find(r=>num(r.querySelector('[data-f=c]').value)&&!num(r.querySelector('[data-f=y]').value));if(y)return[y.querySelector('[data-f=y]'),'Add how many years away this goal is.']}};
const show=(n,f)=>{at=n;steps.forEach((s,i)=>s.hidden=i!=n);$('pn').textContent=`Step ${n+1} of 10`;$('pb').style.width=(n+1)*10+'%';$('cp').textContent=steps[n].dataset.c;$('bk').hidden=!n;$('nx').textContent=n==9?'Show my report':'Next';$('smp').hidden=n>0;$('er').textContent='';paint();if(f){steps[n].querySelector('h2').focus({preventScroll:true});scrollTo(0,0)}};
const addRow=(id,t)=>{$(id).append($(t).content.cloneNode(true));return $(id).lastElementChild};
const fmt=e=>{const v=e.value.replace(/\D/g,'').slice(0,11);e.value=v?(+v).toLocaleString('en-IN'):''};
$('fm').addEventListener('input',e=>{const t=e.target;if(t.matches('[data-m]')&&t.selectionStart==t.value.length)fmt(t);t.removeAttribute('aria-invalid');paint()});
$('fm').addEventListener('change',e=>{if(e.target.matches('[data-m]'))fmt(e.target)});
$('fm').addEventListener('click',e=>{const a=e.target.closest('[data-add]'),r=e.target.closest('.rm');if(a)addRow(a.dataset.add,a.dataset.t).querySelector('input,select').focus();if(r){const b=r.closest('section').querySelector('.ad');r.closest('.rw0').remove();b.focus();paint()}});
$('fm').onsubmit=e=>{e.preventDefault();const b=need();if(b){const i=typeof b[0]=='string'?$(b[0]):b[0];$('er').textContent=b[1];i.setAttribute('aria-invalid',true);i.setAttribute('aria-describedby','er');return i.focus()}at<9?show(at+1,1):report()};
$('bk').onclick=()=>show(at-1,1);
// ---- the report
function report(sample){
 const d=read(),r=assess(d),bad=r.c.filter(x=>x.s==0),mid=r.c.filter(x=>x.s==1),ok=r.c.filter(x=>x.s==2),nm=esc(d.name);
 const lead=[bad.length&&`${pl(bad.length,'thing')} to fix first`,mid.length&&`${mid.length} to work on next`,ok.length&&`${ok.length} going well`].filter(Boolean).join(', ').replace(/, ([^,]*)$/,' and $1');
 const go='#'+new URLSearchParams({n:d.name,s:0,l:0,w:1}),item=x=>{const [w,say,todo,[les,pc],[tool,href]]=HELP[x.k],W=w[0].toUpperCase()+w.slice(1),h=pc==1&&les[0]=='W'?L10+go:`${F3+go}&go=l${pc}`;
  return `<li class="pb" data-k="${x.k}">${$('w-'+w).innerHTML}<div><h3>${esc(x.t)}</h3><p class="y">${esc(x.y)}</p><blockquote><b>${W}</b>${say}</blockquote><dl class="hw"><div><dt>Do today</dt><dd>${todo}</dd></div><div><dt>Learn</dt><dd><a href="${h}">${les}</a>, at ${PLACE[pc]}</dd></div><div><dt>Practise</dt><dd>${href?`<a href="${href}">${tool}</a>`:`${tool} ${COMING}`}</dd></div></dl></div></li>`};
 const t=r.mon,h1=t>0?`${nm?nm+', your':'Your'} money would last <em>${t>=99?'a long time':lasts(t)}</em> if your income stopped today.`:`${nm?nm+', if':'If'} your income stopped today, <em>you’d have nothing to fall back on.</em>`;
 $('rp').innerHTML=`<header class="nv top"><div class="w">${NAV}<div class="rt"><div><h1 tabindex="-1" id="rh">${h1}</h1><p class="lead">It’s raining on your money house. We found ${lead}.</p><div class="cta np"><a class="btn" href="#fix">${bad.length?'See what to fix first':'See my report'}</a><button class="lk0" id="ed">${sample?'Do my own check':'Change my answers'}</button></div></div>${MH}</div></div>${CV}</header><main>`
 +(bad.length?`<section class="w fx0" id="fix" style="padding-top:10px"><h2>Fix ${bad.length==1?'this':'these'} first</h2><p class="lead">${bad.length==1?'Start here.':'Start with the first one. You don’t have to do it all this week.'}</p><ol>${bad.map(item).join('')}</ol></section>`:'')
 +(mid.length?`${bad.length?CW:''}<section ${bad.length?'style="background:var(--wash)"':'id="fix"'}><div class="w fx0" style="padding-top:10px"><h2>Then work on ${mid.length==1?'this':'these'}</h2><ol>${mid.map(item).join('')}</ol></div></section>${bad.length?`<div style="background:var(--wash)">${CV}</div>`:''}`:'')
 +(ok.length?`<section class="w fx0" ${bad.length||mid.length?'':'id="fix"'} style="padding-top:10px"><h2>What’s holding up well</h2><ul class="lt0">${ok.map(x=>`<li data-k="${x.k}">${CK}<span>${esc(x.t)}</span></li>`).join('')}</ul></section>`:'')
 +`<section class="w" style="padding-bottom:60px"><details><summary>How we worked this out</summary><ul class="ru"><li>Costs are your monthly spending, plus the people who depend on you, plus EMIs.</li><li>Money left each month: aim for ₹20 of every ₹100.</li><li>Emergency money: 3 months of costs with a steady salary and no one depending on you. Otherwise 6.</li><li>EMIs: comfortable up to ₹30 of every ₹100, risky above ₹40.</li><li>Card interest: we assumed ${CARD}% a month.</li><li>Health cover: we used ₹5 lakh as a starting point.</li><li>Life cover: up to 10 years of income until you’re 60, or what you owe if that’s more. It’s only counted if someone depends on you or you have loans.</li><li>Goals: today’s cost shared over the months left. We assumed savings grow only as fast as prices, ${RISE}% a year.</li><li>Investing: aim for ₹10 of every ₹100. From age 60 we only check that you have some.</li></ul><p style="padding-top:14px">These are simple starting points. Your own needs may be different. For learning only. Not investment advice.</p></details><div class="cta np"><a class="btn" href="${S7}">Save my plan</a><button class="lk0" id="pt">Print or save as PDF</button></div><p class="hn np">Saving needs a free account. This is a design preview, so nothing is saved yet.</p></section></main>${CN}`;
 $('qz').hidden=true;$('rp').hidden=false;house($('rp').querySelector('.mh'),r.house);$('pt').onclick=()=>print();
 $('ed').onclick=()=>{if(sample)clear();$('rp').hidden=true;$('qz').hidden=false;show(0,1)};$('rh').focus({preventScroll:true});scrollTo(0,0)}
const clear=()=>{$('fm').reset();['deps','lns','gls'].forEach(i=>$(i).replaceChildren());history.replaceState(null,'',location.pathname)};
// Riya, the sample learner from the flow map
const fill=()=>{clear();const set=(o,q=k=>$(k))=>Object.entries(o).forEach(([k,v])=>{const e=q(k);e.value=v;if(e.matches('[data-m]'))fmt(e)}),row=(id,t,o)=>{const r=addRow(id,t);set(o,k=>r.querySelector(`[data-f=${k}]`))};
 set({nm:'Riya',ag:31,gn:'Woman',i0:55000,e0:14000,e1:9000,e2:3500,e3:4000,e4:3000,e5:4500,cd:22000,cl:60000,h1:300000,v1:90000,v3:60000,vm:1000,em:40000});document.querySelector('[value=part]').checked=true;
 row('deps','tdep',{n:'Amma',a:58,g:'Woman',x:4000});row('deps','tdep',{n:'Kabir',a:6,g:'Man',x:5000});row('lns','tln',{t:'Vehicle',l:45000,e:3200});row('lns','tln',{t:'Personal',l:80000,e:4500});row('gls','tgl',{n:'Kabir’s college',c:1000000,y:12});row('gls','tgl',{n:'A trip home',c:60000,y:1})};
$('smp').onclick=()=>{fill();report(1)};
show(0);if(location.hash=='#sample'){fill();report(1)}
