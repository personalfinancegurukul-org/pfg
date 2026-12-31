// Takes pictures of the video frames in Chrome. film.py runs it: node film.mjs PAGE OUTDIR PORT FROM TO
import fs from 'fs';import {spawn} from 'child_process';
const [,,page,out,port,from,to,width=1920,height=1080]=process.argv,wait=ms=>new Promise(r=>setTimeout(r,ms));
const chrome=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--hide-scrollbars','--user-data-dir='+out+'/chrome'+port,'--remote-debugging-port='+port,'file://'+encodeURI(page)],{stdio:'ignore'});
process.on('exit',()=>chrome.kill());
let tab;for(let k=0;k<60&&!tab;k++){await wait(300);try{tab=(await(await fetch(`http://127.0.0.1:${port}/json`)).json()).find(x=>x.type=='page'&&x.url.startsWith('file'))}catch{}}
if(!tab)throw Error('Chrome did not start');
const ws=new WebSocket(tab.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let id=0;const reply={};
ws.onmessage=e=>{const d=JSON.parse(e.data);reply[d.id]?.(d)};
const send=(method,params={})=>new Promise((ok,no)=>{reply[++id]=d=>{const x=d.error||d.result.exceptionDetails;x?no(Error(JSON.stringify(x))):ok(d.result)};ws.send(JSON.stringify({id,method,params}))});
const run=expression=>send('Runtime.evaluate',{expression,awaitPromise:true});
await send('Emulation.setDeviceMetricsOverride',{width:+width,height:+height,deviceScaleFactor:1,mobile:false});
for(let k=0;k<100;k++){try{if((await run('typeof frame')).result.value=='function')break}catch{}await wait(200)} // on a busy computer the page itself can come late
await run('new Promise(r=>document.readyState=="complete"?r():onload=r).then(()=>document.fonts.ready).then(()=>window.ready)');
await run(`for(let f=0;f<${from};f++)frame(f)`); // catch up without taking pictures
for(let f=+from;f<+to;f++){await run(`frame(${f})`);fs.writeFileSync(`${out}/${String(f).padStart(5,'0')}.jpg`,Buffer.from((await send('Page.captureScreenshot',{format:'jpeg',quality:95})).data,'base64'))}
process.exit();
