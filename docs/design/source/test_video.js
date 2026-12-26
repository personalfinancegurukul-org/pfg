(()=>{const o=[],ok=(n,v,x)=>o.push((v?'ok    ':'WRONG ')+n+(v?'':': '+JSON.stringify(x))),$=i=>document.getElementById(i),bad=t=>read(t).bad.join(' ');
const own=read($('sc').value);ok('this script has no problems',!own.bad.length,own.bad);
// every scene, at its end, fits on the board
let full=0;for(const s of own.scenes){seek(s.end-.05);const b=$('bd');if(!b.hidden&&b.scrollHeight>b.clientHeight+1)full++}ok('every board fits',!full,full);
ok('unknown place',bad('# a\nPlace: moon').includes('Line 2: places are'));ok('unknown board',bad('# a\nBoard: tv').includes('boards are'));ok('unknown friend',bad('# a\nRohan: hi').includes('isn’t a friend'));ok('no scene yet',bad('Arnav: hi').includes('start a scene'));
ok('sum without a number',bad('# a\nBoard: sum\n- Rent').includes('Line 3'));ok('house part',bad('# a\nBoard: house\n- roof').includes('the house has'));ok('empty',bad('').includes('Add a scene'));
const r=read('Title: T\n# a\nBoard: list\n(note)\nArnav (worried): One two three [x.mp3]\nWait: 3\n- late'),l=r.scenes[0].lines[0];ok('line, mood and file',l.sad&&l.file=='x.mp3'&&l.text=='One two three',l);ok('board waits its turn',r.scenes[0].items[0].at>=l.end+3,r.scenes[0]);
load('Title: T\n# a\nBoard: sum\n- Salary = ₹1,00,000\n- Rent = -1,20,000.50\nArnav: x');seek(1);ok('sum',document.querySelector('.tot').textContent=='Short by₹20,000.5',document.querySelector('.tot').textContent);
return o.join('\n')})()
