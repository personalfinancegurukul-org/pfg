(()=>{const o=[],$=i=>document.getElementById(i),set=(i,v)=>{$(i).value=v;$(i).oninput&&$(i).oninput()},sub=()=>$('fm').requestSubmit(),er=()=>['o','cd','n','r'].map(i=>$(i+'e').textContent).filter(Boolean).join(' ');
sub();o.push('empty: '+er());set('o','old password 1');set('n','arnav');sub();o.push('short: '+er());set('n','arnav likes mangoes');sub();o.push('name: '+er());set('n','old password 1');sub();o.push('same: '+er());
set('n','kite mango river tin');set('r','kite');sub();o.push('mismatch: '+er()+' ticks '+document.querySelectorAll('.rl .y').length);
$('fg').click();set('r','kite mango river tin');sub();o.push('no code: '+er());$('fg').click();sub();o.push('done: '+$('bx').textContent.slice(0,60));return o.join('\n')})()
