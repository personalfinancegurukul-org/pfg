(()=>{const q=s=>document.querySelector(s),t=s=>q(s)?.textContent.trim(),go=s=>{const a=q(s);a.addEventListener('click',e=>e.preventDefault(),{once:true});a.click();return a.getAttribute('href')};
const o=[t('h1')+' | '+[...document.querySelectorAll('.st3 span')].map(e=>e.textContent).join(', '),'first: '+t('main h2'),'name: '+t('.pr0 .un')+', says Arnav or Used: '+/Arnav|Used \d/.test(q('main').innerText)];
if(q('#q5'))o.push('button: '+t('#q5')+' '+go('#q5'),'test: '+t('#q9 span')+', '+t('#q8'),'style: '+[...document.querySelectorAll('.sty')].map(e=>e.querySelector('p').textContent),'pots '+document.querySelectorAll('.q7').length);
if(q('#tl .btn'))o.push('tool: '+go('#tl .btn'));
o.push('menu: '+[...document.querySelectorAll('.sd nav a')].map((a,i)=>go(`.sd nav a:nth-child(${i+1})`)).join('  '));return o.join('\n')})()
