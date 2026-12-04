import { chromium, webkit } from 'playwright';
const GL=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'];
const NOGL=['--disable-webgl','--disable-webgl2','--disable-gpu','--disable-software-rasterizer'];
const which=(process.argv[2]||'c3d,touchlaptop,c2d,wk').split(',');
const L=(...a)=>console.log(...a); const f2=v=>v.toFixed(2);
let fails=0; const ok=(c,msg)=>{ if(!c){ fails++; L('   FAIL', msg); } };
for(const name of which){
  const b = name==='wk' ? await webkit.launch() : await chromium.launch({executablePath:'/usr/bin/google-chrome',args:name==='c2d'?NOGL:GL});
  const ctx=await b.newContext({viewport:{width:1280,height:800}, hasTouch:false});
  if(name==='touchlaptop') await ctx.addInitScript(()=>{ Object.defineProperty(Navigator.prototype,'maxTouchPoints',{get:()=>5}); window.ontouchstart=null; });
  const p=await ctx.newPage(); const errs=[], net=[];
  p.on('pageerror',e=>errs.push('pageerror: '+e.message)); p.on('console',m=>{ if(m.type()==='error'||m.type()==='warning') errs.push(m.type()+': '+m.text()); });
  await p.route('**/*', r=>{ const u=r.request().url(); if(u.startsWith('file:')||u.startsWith('data:')) return r.continue(); net.push(u); return r.abort(); });
  await p.goto('file:///workspace/stoned/index.html'); await p.waitForTimeout(1500);
  const S=(f,a)=>p.evaluate(f,a); const W=ms=>p.waitForTimeout(ms);
  const env=await S(()=>({NO_WEBGL, maxTP:navigator.maxTouchPoints, onts:'ontouchstart' in window, fine:matchMedia('(pointer:fine)').matches, go:document.getElementById('go').textContent, touchUI:document.body.classList.contains('touch'), gfx:window.STONED_GFX&&{soft:STONED_GFX.soft,pr:STONED_GFX.pr}}));
  L(`\n== ${name}`, JSON.stringify(env));
  await p.mouse.click(640,400); await W(2000);
  const st=await S(()=>({area:STONED.G.area,frozen:STONED.G.frozen,lock:!!document.pointerLockElement,active:document.activeElement.tagName}));
  L('   after click-to-enter', JSON.stringify(st)); ok(st.area==='hall'&&!st.frozen,'entered hall'); ok(!env.touchUI,'desktop mode (no touch UI)');
  await S(()=>STONED.narrClear());
  const pos=()=>S(()=>[STONED.player.pos.x,STONED.player.pos.z,STONED.player.yaw]);
  const exp={KeyW:[0,-1,0],KeyS:[0,1,0],KeyA:[-1,0,0],KeyD:[1,0,0],ArrowUp:[0,-1,0],ArrowDown:[0,1,0],ArrowLeft:[0,0,1],ArrowRight:[0,0,-1]};
  const row=[];
  for(const k of Object.keys(exp)){
    await S(()=>{ STONED.at(0,-4); STONED.look(0,0); }); const a=await pos();
    await p.keyboard.down(k); await W(800); await p.keyboard.up(k); await W(80); const c=await pos();
    const d=[c[0]-a[0],c[1]-a[1],c[2]-a[2]]; row.push(`${k}:${d.map(f2).join('/')}`);
    exp[k].forEach((e,i)=>{ if(e) ok(Math.sign(d[i])===e && Math.abs(d[i])>(i==2?.5:.8), `${k} axis${i} delta ${f2(d[i])}`); else ok(Math.abs(d[i])<.05,`${k} drift axis${i} ${f2(d[i])}`); });
  }
  L('   keys dx/dz/dyaw (0.8 s hold):', row.join('  '));
  // uppercase (Shift held => sprint) and e.key-only fallback (code empty), and stuck-key clearing on blur
  { await S(()=>{ STONED.at(0,-4); STONED.look(0,0); }); const a=await pos(); await p.keyboard.down('Shift'); await p.keyboard.down('KeyW'); await W(800); await p.keyboard.up('KeyW'); await p.keyboard.up('Shift'); const c=await pos(); L('   Shift+W (uppercase, sprint) dz', f2(c[1]-a[1])); ok(c[1]-a[1]<-1.5,'shift+W sprint'); }
  { await S(()=>{ STONED.at(0,-4); STONED.look(0,0); }); const a=await pos();
    await S(()=>dispatchEvent(new KeyboardEvent('keydown',{key:'w',code:'',bubbles:true}))); await W(800); await S(()=>dispatchEvent(new KeyboardEvent('keyup',{key:'w',code:'',bubbles:true}))); const c=await pos();
    L('   e.key-only "w" (empty e.code) dz', f2(c[1]-a[1])); ok(c[1]-a[1]<-.8,'e.key fallback'); }
  { await S(()=>{ STONED.at(0,-4); STONED.look(0,0); }); await p.keyboard.down('KeyW'); await W(300); await S(()=>dispatchEvent(new Event('blur'))); const a=await pos(); await W(600); const c=await pos(); await p.keyboard.up('KeyW');
    L('   W held then window blur -> drift after blur', f2(c[1]-a[1])); ok(Math.abs(c[1]-a[1])<.05,'blur clears keys'); }
  { const pd=await S(()=>{ const e=new KeyboardEvent('keydown',{code:'ArrowDown',key:'ArrowDown',bubbles:true,cancelable:true}); document.body.dispatchEvent(e); dispatchEvent(new KeyboardEvent('keyup',{code:'ArrowDown',key:'ArrowDown'})); return e.defaultPrevented; }); L('   arrow keydown defaultPrevented', pd); ok(pd,'arrow preventDefault'); }
  // drag-look without pointer lock
  await S(()=>{ if(document.pointerLockElement) document.exitPointerLock(); STONED.look(0,0); }); await W(200);
  { const y0=(await pos())[2]; await p.mouse.move(700,400); await p.mouse.down(); for(let i=1;i<=10;i++) await p.mouse.move(700-i*12,400); await p.mouse.up(); await W(300); const y1=(await pos())[2];
    L('   drag-look yaw', f2(y0),'->',f2(y1)); ok(y1-y0>.3,'drag-look'); }
  // pointer-locked mousemove
  { await S(()=>{ STONED.look(0,0); }); await p.mouse.click(640,400); await W(500); const locked=await S(()=>!!document.pointerLockElement);
    const y0=(await pos())[2]; if(locked){ await S(()=>{ const c=document.querySelector('canvas'); dispatchEvent(new MouseEvent('mousemove',{movementX:-150,movementY:0,bubbles:true})); }); }
    const y1=(await pos())[2]; L('   pointer lock', locked? 'granted':'refused (drag-look used)', 'locked mousemove yaw', f2(y0),'->',f2(y1)); if(locked) ok(y1-y0>.2,'locked mousemove'); }
  await S(()=>{ if(document.pointerLockElement) document.exitPointerLock(); });
  if(name==='c3d'||name==='wk'||name==='c2d'){
    // walk from the spawn to the table using only the keyboard, aim, press E
    await S(()=>{ STONED.narrClear(); STONED.at(0,0.8); STONED.look(0,0); }); await p.keyboard.down('KeyW');
    for(let i=0;i<60 && (await pos())[1]>-2.3;i++) await W(50); await p.keyboard.up('KeyW');
    await p.keyboard.down('KeyD'); for(let i=0;i<60 && (await pos())[0]<.55;i++) await W(50); await p.keyboard.up('KeyD');
    const at=await pos(); await S(()=>STONED.lookAt(1.0,0.88,-3)); await W(400);
    const pr=await S(()=>document.getElementById('prompt').textContent); await p.keyboard.press('KeyE'); await W(600);
    const hs=await S(()=>STONED.G.hasScope); L('   walked to table at', f2(at[0]), f2(at[1]), '| prompt:', pr, '| picked up kaleidoscope:', hs); ok(hs,'pick up kaleidoscope');
  }
  if(name==='touchlaptop'){
    // a real touch on the screen switches to touch controls; the stick must then also work with a mouse
    await S(()=>{ STONED.narrClear(); const ev=new Event('touchstart',{bubbles:true}); Object.defineProperty(ev,'changedTouches',{value:[]}); dispatchEvent(ev); });
    await W(300); const ui=await S(()=>({touch:document.body.classList.contains('touch'), stick:getComputedStyle(document.getElementById('stick')).display}));
    L('   after a touch: touch UI', ui.touch, 'stick', ui.stick); ok(ui.touch && ui.stick==='block','touch UI shown after touch');
    await S(()=>{ STONED.at(0,-4); STONED.look(0,0); }); const r=await p.locator('#stick').boundingBox(); const cx=r.x+r.width/2, cy=r.y+r.height/2;
    const a=await pos(); await p.mouse.move(cx,cy); await p.mouse.down(); await p.mouse.move(cx,cy-25); await p.mouse.move(cx,cy-50); await W(1000);
    const m=await pos(); await p.mouse.up(); await W(300); const c=await pos();
    L('   mouse-drag on stick forward 1 s: dz', f2(m[1]-a[1]), '| after release drift', f2(c[1]-m[1])); ok(m[1]-a[1]<-.8,'mouse drag stick'); ok(Math.abs(c[1]-m[1])<.08,'stick release stops');
    // keyboard still walks while touch UI is up, and switches back to desktop hints
    await S(()=>{ STONED.at(0,-4); STONED.look(0,0); }); const a2=await pos(); await p.keyboard.down('KeyW'); await W(800); await p.keyboard.up('KeyW'); const c2=await pos();
    const ui2=await S(()=>({touch:document.body.classList.contains('touch'), help:getComputedStyle(document.getElementById('help')).display, txt:document.getElementById('help').innerText.slice(0,40)}));
    L('   W with touch UI up: dz', f2(c2[1]-a2[1]), '| back to desktop UI', !ui2.touch, '| help', ui2.help, JSON.stringify(ui2.txt)); ok(c2[1]-a2[1]<-.8 && !ui2.touch,'keyboard after touch');
  }
  L('   network', net.length, '| console/page errors', errs.length, errs.slice(0,5));
  ok(errs.length===0,'zero errors'); ok(net.length===0,'zero network');
  await b.close();
}
L('\nFAILS', fails);
