const $$=i=>document.getElementById(i),t=i=>$$(i).textContent,c=i=>$$(i).click(),s=()=>[t('mt'),t('vt'),t('count'),t('mark'),t('test')].join(' | ');
let o=['start: '+s()];c('mark');o.push('marked: '+s());c('mark');
const say=x=>[...$$('ans').querySelectorAll('button')].find(b=>b.textContent==x).click(),last=()=>$$('log').lastElementChild.textContent;
c('cgo');say('Farida');say('Farida puts in more');o.push('coach, wrong turn: '+last());say('Give me a hint');o.push('coach, hint: '+last());say('The same');say('Growth on the money');say('Arnav’s');o.push('coach, own words: '+last());
const ty=x=>{$$('tx').value=x;$$('ty').requestSubmit()};ty('which fund should I buy?');o.push('asks for a tip: '+last());ty('my otp is 482913');o.push('shares a secret: '+last()+' | leaked: '+t('log').includes('482913'));ty('<i>more time</i>');o.push('tags rendered in chat: '+$$('log').querySelectorAll('i').length);say('Yes, close to it');o.push('coach, end: '+last());o.push('chat window: '+$$('log').closest('.win').offsetHeight+' high, messages '+$$('log').scrollHeight+' in '+$$('log').clientHeight+', at newest: '+($$('log').scrollTop+$$('log').clientHeight>=$$('log').scrollHeight-2));c('qk');c('w0');c('re');ty('I think farida');o.push('typed answer: '+last());ty('hmm not sure');o.push('typed, no match: '+last());c('w1');o.push('board: '+t('kt')+' '+t('board'));c('kn');o.push('next list: '+t('kt')+' '+t('board'));
c('t1');o.push('assignment shown: '+!$$('p1').hidden+', video hidden: '+$$('p0').hidden);
[0,1,0].forEach((v,i)=>document.querySelector(`[name=q${i}][value="${v}"]`).click());$$('qf').requestSubmit();
o.push('answers: '+[...document.querySelectorAll('output')].map(x=>x.textContent).join(' / '));
c('t2');$$('msg').value='<i>hello</i>';$$('cf').requestSubmit();o.push('comment: '+t('list')+' | tags rendered: '+$$('list').querySelectorAll('i').length);
$$('msg').value='my otp is 482913';$$('cf').requestSubmit();o.push('secret in comment: '+t('ce')+' | posted: '+t('list').includes('482913'));
$$('list').children[1].querySelector('.lk').click();{const f=$$('list').querySelector('.rf');f.querySelector('input').value='<i>me too</i>';f.requestSubmit()}$$('list').children[1].querySelector('.hp').click();o.push('reply and helpful: '+$$('list').children[1].textContent);
document.querySelector('[name=kind][value=Feedback]').click();$$('msg').value='Slower please';$$('cf').requestSubmit();$$('fl').children[1].click();o.push('filters: '+t('fl')+' | questions shown: '+$$('list').children.length);
document.querySelector('[data-v="51"]').click();o.push('other: '+s()+' | on video tab: '+!$$('p0').hidden+' | '+t('quiz')+' | empty comments note: '+!$$('em').hidden);
c('join');o.push('board hidden: '+$$('lbx').hidden);o.join('\n')
