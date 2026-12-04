import { chromium } from 'playwright';
const out='/workspace/stoned/test-shots-bugfix/';
const browser=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const errs=[]; const chk=(n,c,x='')=>console.log(c?'PASS':'FAIL',n,x);
const ctx=await browser.newContext({viewport:{width:900,height:520}});
const p=await ctx.newPage(); p.on('pageerror',e=>errs.push(e.message)); p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
const W=ms=>p.waitForTimeout(ms), S=(f,a)=>p.evaluate(f,a);
await p.goto('http://127.0.0.1:8777/index.html?fast',{waitUntil:'load'}); await W(2500);
await p.mouse.click(450,260); await W(1500);
await S(()=>{ STONED.G.done.stones='repent'; STONED.beginEnding(); }); 
let shot=false; await W(4800); await p.screenshot({path:out+'ending_1_stone_mason.png'}); shot=true;
for(let i=0;i<80;i++){ await W(500);
  const st=await S(()=>({end:getComputedStyle(document.getElementById('end')).display, led:getComputedStyle(document.getElementById('ledger')).display, narr:getComputedStyle(document.getElementById('narr')).opacity, t:(document.getElementById('narr').innerText||'').slice(0,60)}));
  if(st.end==='flex') break;
  if(!shot && st.narr!=='0' && /Stone Mason|cloaked/.test(st.t)){ await p.screenshot({path:out+'ending_1_stone_mason.png'}); shot=true; }
  await S(()=>{ if(STONED.G.ledgerNext) STONED.G.ledgerNext(); STONED.narrClear(); }); 
}
const e=await S(()=>({disp:getComputedStyle(document.getElementById('end')).display, html:document.getElementById('end').innerText}));
console.log(JSON.stringify(e));
chk('ending panel THE LOOP IS BROKEN shown',e.disp==='flex'&&/THE LOOP IS BROKEN/.test(e.html)&&!/HOLDS/.test(e.html));
chk('Mason scene screenshot taken',shot);
await p.screenshot({path:out+'ending_2_loop_is_broken_panel.png'});
// scrollable panels + touchmove exception
const ctx2=await browser.newContext({viewport:{width:375,height:667},hasTouch:true,isMobile:true});
const q=await ctx2.newPage(); q.on('pageerror',e=>errs.push(e.message)); q.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await q.goto('http://127.0.0.1:8777/index.html?fast',{waitUntil:'load'}); await q.waitForTimeout(2500); await q.touchscreen.tap(187,330); await q.waitForTimeout(1500);
const r=await q.evaluate(()=>{
  const cp=document.getElementById('controls-panel'), tl=document.getElementById('tools'); cp.hidden=false;
  const mk=(el)=>{ const ev=new TouchEvent('touchmove',{bubbles:true,cancelable:true,touches:[],changedTouches:[]}); el.dispatchEvent(ev); return ev.defaultPrevented; };
  const first=cp.querySelector('td')||cp;
  tl.hidden=false;
  return { panelPrevented:mk(first), toolsPrevented:mk(tl), bodyPrevented:mk(document.body), panelOverscroll:getComputedStyle(cp).overscrollBehaviorY, toolsOverscroll:getComputedStyle(tl).overscrollBehaviorY, panelScrolls:cp.scrollHeight>cp.clientHeight, ch:cp.clientHeight, sh:cp.scrollHeight };
});
console.log(JSON.stringify(r));
chk('touchmove NOT cancelled inside #controls-panel / #tools',!r.panelPrevented&&!r.toolsPrevented);
chk('touchmove still cancelled on the game surface',r.bodyPrevented);
chk('overscroll-behavior:contain on both',r.panelOverscroll==='contain'&&r.toolsOverscroll==='contain');
await q.evaluate(()=>{ document.getElementById('tools').hidden=true; });
await q.screenshot({path:out+'controls_panel_375x667.png'});
console.log('errors',JSON.stringify(errs));
await browser.close();
