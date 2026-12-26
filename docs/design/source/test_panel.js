(()=>{const o=[],q=s=>document.querySelector(s),v=e=>e.checkVisibility(),all=s=>[...document.querySelectorAll(s)];
document.head.insertAdjacentHTML('beforeend','<style>*{transition:none!important}</style>');localStorage.removeItem('pfg-menu');
o.push('name: '+q('.pr0 .un').textContent,'menu: '+all('.sd nav a').map(a=>a.textContent+(a.ariaCurrent?'*':'')).join(', '),'language: '+q('.lg select').value,'button: '+q('#mn').ariaLabel);
const s=()=>q('.sd').offsetWidth+'px, bar from '+q('.sdb').offsetLeft+', logo '+all('.sd .wm').filter(v).map(e=>e.textContent)+', button '+q('#mn').ariaLabel;
q('#mn').click();o.push('after the button: '+s()+', panel visible '+v(q('.sd')));if(innerWidth>1099){q('#mn').click();o.push('again: '+s())}else q('.sd').hidePopover();
q('.bl').click();o.push('notifications: '+v(q('#nt'))+', '+all('#nt b').map(b=>b.textContent).join(' / ')+', badge gone '+!v(q('#nc')));
q('.pr0').click();o.push('account: '+v(q('#ac'))+', notifications closed '+!v(q('#nt'))+', '+all('#ac a').map(a=>a.textContent+' '+a.getAttribute('href')).join(', '));localStorage.clear();return o.join('\n')})()
