# A small "i" that opens a short explanation next to it. For meanings and "where do I find this", never for words people need to answer.
def tip(i,q,t):return f'<button type="button" class="tpb" popovertarget="tp-{i}" aria-label="{q}">i</button><span class="tpp" id="tp-{i}" popover><b>{q}</b>{t}</span>'
TCSS='''
.fl:has(+.tpb){display:inline!important}
.tpb{display:inline-grid;place-items:center;width:26px;height:26px;margin-left:8px;border:0;border-radius:50%;background:var(--wash);color:#066b65;font:800 16px/1 Georgia,serif;font-style:italic;position:relative;vertical-align:2px;letter-spacing:0;padding:0}.tpb::before{content:"";position:absolute;inset:-9px}.tpb:hover{background:var(--mint)}
.tpp{position:fixed;inset:auto;margin:0;width:min(310px,calc(100vw - 32px));border:0;border-radius:18px;background:var(--navy);color:#fff;padding:14px 18px 16px;font:500 16px/1.45 Manrope,sans-serif;letter-spacing:0;box-shadow:0 0 0 2px rgba(255,255,255,.25),0 18px 40px -12px rgba(11,27,50,.6)}.tpp b{display:block;color:var(--mint);font-weight:800;margin-bottom:3px}
'''
# below the button if there is room, otherwise above; closes when the page scrolls
TJS='''document.querySelectorAll('.tpp').forEach(p=>p.addEventListener('toggle',e=>{if(e.newState!='open')return;const b=document.querySelector(`[popovertarget="${p.id}"]`).getBoundingClientRect(),h=p.offsetHeight,w=p.offsetWidth;p.style.left=Math.max(16,Math.min(innerWidth-w-16,b.left+b.width/2-w/2))+'px';p.style.top=(b.bottom+10+h<innerHeight-8?b.bottom+10:Math.max(8,b.top-h-10))+'px'}));addEventListener('scroll',()=>document.querySelector('.tpp:popover-open')?.hidePopover(),{passive:true});
'''
