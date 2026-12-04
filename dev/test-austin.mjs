import { chromium, webkit, devices } from 'playwright';
const GL=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'];
const NOGL=['--disable-webgl','--disable-webgl2','--disable-gpu','--disable-software-rasterizer'];
let fails=0; const ok=(c,m)=>{ console.log('   ', c?'ok  ':'FAIL', m); if(!c) fails++; };
for(const name of (process.argv[2]||'c3d,c2d,iphone').split(',')){
  const mobile=name==='iphone';
  const b= mobile? await webkit.launch() : await chromium.launch({executablePath:'/usr/bin/google-chrome',args:name==='c2d'?NOGL:GL});
  const ctx= await b.newContext(mobile? {...devices['iPhone 13 landscape']} : {viewport:{width:1280,height:800}});
  const p=await ctx.newPage(); const errs=[], net=[];
  p.on('pageerror',e=>errs.push('pageerror: '+e.message)); p.on('console',m=>{ if(m.type()==='error'||m.type()==='warning') errs.push(m.text()); });
  await p.route('**/*', r=>{ const u=r.request().url(); if(u.startsWith('file:')||u.startsWith('data:')) return r.continue(); net.push(u); return r.abort(); });
  await p.goto('file:///workspace/stoned/index.html'); await p.waitForTimeout(1500);
  const S=(f,a)=>p.evaluate(f,a); const W=ms=>p.waitForTimeout(ms);
  console.log(`\n== ${name}`);
  if(mobile) await p.locator('#title').tap(); else await p.mouse.click(640,400); await W(2000);
  await S(()=>{ window.__toasts=[]; new MutationObserver(()=>{ const t=document.getElementById('toast').innerText; if(t && window.__toasts[window.__toasts.length-1]!==t) window.__toasts.push(t); }).observe(document.getElementById('toast'),{childList:true,subtree:true,characterData:true}); });
  const toasts=()=>S(()=>window.__toasts.join(' || ')); const clearT=()=>S(()=>window.__toasts=[]);
  const cue=()=>S(()=>{ const c=document.getElementById('cue'); return getComputedStyle(c).opacity>.1 ? c.textContent : ''; });
  const btn=async k=>{ if(mobile) await p.locator(`#touch button[data-k=${k}]`).tap(); else await p.keyboard.press({kal:'KeyK',tel:'KeyT'}[k]); await W(300); };
  await S(()=>{ STONED.narrClear(); STONED.takeScope(); STONED.narrClear(); STONED.G.done={jordan:'memorial',altar:'whole',house:'clean',stones:'refuse'}; STONED.G.loop=4; STONED.applyLoop(4); STONED.at(0,-8); STONED.look(0,0); });
  for(let i=0;i<30 && !(await cue());i++) await W(150); await W(900); const c1=await cue(); console.log('    cue after 4/4:', c1); ok(/4 \/ 4 · TURN KALEIDOSCOPE.*FOUR BECOME ONE/.test(c1),'HUD cue: turn kaleidoscope to FOUR BECOME ONE');
  // lock FOUR BECOME ONE
  await btn('kal'); await S(()=>{ STONED.G.turn=0.001; }); await clearT();
  for(let i=0;i<40 && !(await S(()=>STONED.G.merged));i++) await W(150); await W(500);
  const m=await S(()=>({merged:STONED.G.merged, kh:document.querySelector('#kh .n').textContent}));
  const t1=await toasts(); console.log('    lock:', JSON.stringify(m), '| toast:', t1);
  ok(m.merged,'G.merged true after lock'); ok(/fold into one stone\. Lower the kaleidoscope, (draw out the telescope \(T\)|tap SCOPE), and look high in the corner of the hallway bend for the glowing stone/.test(t1),'clear telescope/cornerstone toast');
  ok(mobile ? /tap SCOPE/.test(t1) : /telescope \(T\)/.test(t1), 'control name matches input');
  await btn('kal'); await W(800);
  const c2=await cue(); console.log('    cue after merge:', c2); ok(mobile? c2==='TAP SCOPE · LOOK HIGH IN THE CORNER' : c2==='USE TELESCOPE (T) · LOOK HIGH IN THE CORNER','HUD cue: telescope / look high in the corner');
  const glow=await S(()=>({light:+STONED.hall.headGlow.intensity.toFixed(2), emis:+STONED.hall.head.material.emissiveIntensity.toFixed(2), halo:STONED.hall.headHalo.visible}));
  console.log('    head glow:', JSON.stringify(glow)); ok(glow.light>1 && glow.emis>.2 && glow.halo,'hall.head gleams');
  // re-raise the kaleidoscope on FOUR BECOME ONE: reminder
  await clearT(); await btn('kal'); await S(()=>{ STONED.G.turn=0.001; }); for(let i=0;i<30 && !/Already one stone/.test(await toasts());i++) await W(150);
  const t2=await toasts(); console.log('    re-raise toast:', t2.slice(0,90)); ok(/Already one stone/.test(t2),'already-locked reminder'); await btn('kal');
  // Austin: walk through the door (12 times)
  for(let n=0;n<3;n++){ await clearT(); const l0=await S(()=>STONED.G.loop); await S(()=>{ STONED.narrClear(); STONED.at(-11.0,-19.5); STONED.look(Math.PI/2,0); });
    if(mobile){ await S(()=>STONED.at(-11.3,-19.5)); } else { await p.keyboard.down('KeyW'); }
    for(let i=0;i<60 && (await S(()=>STONED.G.loop))===l0;i++) await W(100); if(!mobile) await p.keyboard.up('KeyW');
    for(let i=0;i<50 && !/door only brings you back/.test(await toasts());i++) await W(100);
    const st=await S(()=>({loop:STONED.G.loop, merged:STONED.G.merged, area:STONED.G.area, glow:STONED.hall.headHalo.visible})); const t3=await toasts();
    console.log(`    door pass ${n+1}:`, JSON.stringify(st), '| toast:', t3.slice(0,120));
    ok(st.loop===l0+1 && st.merged && st.area==='hall' && st.glow,'merged survives the door');
    ok(mobile? /Tap SCOPE and look high in the corner of the hallway bend/.test(t3) : /Draw out the telescope \(T\) and look high in the corner of the hallway bend/.test(t3),'door-loop cornerstone hint'); }
  // telescope on the head stone at x1.5
  await S(()=>{ STONED.narrClear(); STONED.at(0,-16.5); STONED.lookAt(1.22,2.82,-20.72); }); await clearT(); await btn('tel');
  await S(()=>{ STONED.G.zoom=1.5; STONED.lookAt(1.22,2.82,-20.72); }); for(let i=0;i<20 && !/Zoom in closer/.test(await toasts());i++) await W(100);
  const t4=await toasts(); console.log('    zoom 1.5 toast:', t4); ok(mobile? /Zoom in closer \(hold ▸\)/.test(t4) : /Zoom in closer \(scroll or E\)/.test(t4),'zoom-in hint at x1.5');
  await p.screenshot({path:`/workspace/stoned/test-shots-v3/austin-${name}-scope15.png`});
  await S(()=>{ STONED.G.zoom=3.0; }); const tz=Date.now(); let shot=false;
  for(let i=0;i<60 && !(await S(()=>STONED.G.ended));i++){ if(!shot && Date.now()-tz>1200){ shot=true; await p.screenshot({path:`/workspace/stoned/test-shots-v3/austin-${name}-scope30.png`}); } await W(100); }
  const t5=await toasts(); const ended=await S(()=>STONED.G.ended); console.log('    zoom 3.0:', 'ended', ended, 'after', ((Date.now()-tz)/1000).toFixed(1)+'s', '| toast:', t5.slice(0,90));
  ok(/Uncut\. Hold it in the glass/.test(t5),'"Uncut. Hold it in the glass…" shown'); ok(ended,'beginEnding fired (G.ended true)');
  await W(6000); console.log('    after ending: area', await S(()=>STONED.G.area));
  console.log('    network', net.length, '| errors', errs.length, errs.slice(0,4)); ok(errs.length===0,'zero console/page errors'); ok(net.length===0,'zero network');
  await b.close();
}
console.log('\nFAILS', fails);
