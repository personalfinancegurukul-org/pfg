(()=>{const o=[],$=i=>document.getElementById(i),sub=()=>$('fm').requestSubmit(),un=()=>document.querySelector('.pr0 .un').textContent+' / '+document.querySelector('.pr0 .me').textContent;
$('fn').value='';$('em').value='x';sub();o.push('empty: '+$('fne').textContent+' '+$('eme').textContent);
$('fn').value='Riya';$('sn').value='Shah';$('em').value='riya@example.com';$('ini').click();sub();o.push('saved: '+un()+' | '+$('sv').textContent);return o.join('\n')})()
