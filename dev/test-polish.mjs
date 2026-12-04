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
  await p.addInitScript(()=>{ window.__locks=0; const o=HTMLCanvasElement.prototype.requestPointerLock; if(o) HTMLCanvasElement.prototype.requestPointerLock=function(...a){ window.__locks++; return o.apply(this,a); }; });
  await p.goto('file:///workspace/stoned/index.html?fast'); await p.waitForTimeout(1500);
  const S=(f,a)=>p.evaluate(f,a); const W=ms=>p.waitForTimeout(ms);
  console.log(`\n== ${name}`);
  if(mobile) await p.locator('#title').tap(); else await p.mouse.click(640,400); await W(2000);
  await S(()=>{ STONED.narrClear(); STONED.takeScope(); STONED.narrClear(); STONED.G.readScroll=true; STONED.at(0,-8); STONED.look(0,0); }); await W(300);
  const mode=()=>S(()=>STONED.G.mode);
  // ---- Fix 1: key repeat / double-fire
  if(!mobile){
    for(const [key,want,get] of [['KeyT','scope',mode],['KeyK','kaleido',mode],['KeyR',true,()=>S(()=>STONED.G.scrollOpen)]]){
      await p.keyboard.down(key); await W(120); const first=await get(); const seen=new Set([String(first)]);
      for(let i=0;i<10;i++){ await p.keyboard.down(key); await W(25); seen.add(String(await get())); } await p.keyboard.up(key); await W(150);
      const after=await get(); console.log(`    ${key}: first ${first}, states during 10 repeats [${[...seen]}], after release ${after}`);
      ok(String(first)===String(want) && seen.size===1 && String(after)===String(want), `${key} held: opens once, 0 toggles from repeat`);
      if(key==='KeyR') await S(()=>STONED.closeScroll()); else { await p.keyboard.press(key); await W(150); ok(await mode()==='walk', `${key} second press closes`); }
    }
  } else {
    await p.locator('#touch button[data-k=tel]').tap(); await S(()=>document.querySelector('#touch button[data-k=tel]').click()); await W(300);
    const m1=await mode(); console.log('    tap SCOPE + synthetic click ->', m1); ok(m1==='scope','touch SCOPE: tap + compat click toggles once');
    await W(700); await p.locator('#touch button[data-k=tel]').tap(); await W(300); ok(await mode()==='walk','second tap closes');
    await p.locator('#touch button[data-k=kal]').tap(); await S(()=>document.querySelector('#touch button[data-k=kal]').click()); await W(300);
    const m2=await mode(); ok(m2==='kaleido','touch KALEID: tap + compat click toggles once'); await W(700); await p.locator('#touch button[data-k=kal]').tap(); await W(300);
  }
  // ---- Fix 2: put stones down
  const use=async()=>{ if(mobile) await p.locator('#touch button[data-k=use]').tap(); else await p.keyboard.press('KeyE'); await W(400); };
  const prompt=()=>S(()=>document.getElementById('prompt').textContent);
  const aimAt=async()=>{ await S(()=>{ const q=window.__s.position; STONED.at(q.x, q.z+1.3); }); await W(250); await S(()=>{ const q=window.__s.position; STONED.lookAt(q.x,q.y,q.z); }); };
  await S(()=>{ STONED.narrClear(); STONED.startVision('altar'); }); await W(1200); await S(()=>{ STONED.narrClear(); document.getElementById('fade').style.opacity=0; });
  // place one whole stone on the altar first
  await S(()=>{ window.__s=STONED.G.pick.find(o=>o.userData.interact && !o.userData.hewn && o.userData.interact.label.includes('lift')); }); await aimAt(); await W(300); await use();
  await S(()=>STONED.at(0,-1)); await W(250); await S(()=>STONED.lookAt(0,0.3,-3)); await W(300); const ap=await prompt(); await use();
  const c0=await S(()=>document.getElementById('count').textContent); console.log('    altar prompt:', ap, '|', c0); ok(c0==='WHOLE STONES 1 / 6','one whole stone on the altar');
  // the cut stone
  await S(()=>{ window.__s=STONED.G.pick.find(o=>o.userData.hewn && !o.userData.placed); }); await aimAt(); await W(300);
  const lp=await prompt(); await use(); const carrying=await S(()=>STONED.G.carry===window.__s);
  await S(()=>{ STONED.at(6,4); STONED.look(Math.PI*.75,-.2); }); await W(400); const dp=await prompt();
  const hl=mobile ? await S(()=>document.querySelector('#touch button[data-k=use]').classList.contains('hl')) : null;
  console.log('    lift prompt:', lp, '| carrying hewn:', carrying, '| away prompt:', dp, mobile?'| USE highlighted '+hl:'');
  ok(carrying,'carrying the cut stone'); ok(dp===(mobile?'USE · set stone down':'E / Q · set stone down'),'drop prompt shown'); if(mobile) ok(hl,'USE highlighted while carrying');
  if(mobile) await use(); else { await p.keyboard.press('KeyQ'); await W(400); }
  const st=await S(()=>{ const s=window.__s; let o=s, inScene=false; while(o){ if(o===STONED.camera) break; if(o.type==='Scene'){ inScene=true; break;} o=o.parent; }
    return {carry:STONED.G.carry, inScene, onCam:s.parent===STONED.camera, y:+s.position.y.toFixed(3), gy:+(STONED.G.ground(s.position.x,s.position.z)+.14).toFixed(3), placed:s.userData.placed, vis:s.visible, x:+s.position.x.toFixed(2), z:+s.position.z.toFixed(2), count:document.getElementById('count').textContent}; });
  console.log('    after', mobile?'USE':'Q', JSON.stringify(st));
  ok(st.carry===null && st.inScene && !st.onCam && Math.abs(st.y-st.gy)<.01 && st.placed===false && st.vis,'cut stone set down on the ground, unplaced, visible');
  ok(st.count==='WHOLE STONES 1 / 6','altar NOT reset');
  await aimAt(); await W(300); const rp=await prompt(); await use(); const again=await S(()=>STONED.G.carry===window.__s); console.log('    re-lift prompt:', rp, '| carrying again:', again); ok(again,'dropped stone can be lifted again');
  await S(()=>{ STONED.at(6,4); STONED.look(Math.PI*.75,-.2); }); await W(300);
  if(!mobile){ await p.keyboard.press('KeyE'); await W(400); ok(await S(()=>STONED.G.carry===null),'E away from the altar sets it down'); await aimAt(); await W(300); await use();
    await S(()=>{ STONED.at(6,4); STONED.look(Math.PI*.75,-.2); }); await W(300); await p.keyboard.press('KeyG'); await W(400); ok(await S(()=>STONED.G.carry===null),'G sets it down'); }
  else { await use(); ok(await S(()=>STONED.G.carry===null),'USE again sets it down'); }
  // Jordan
  await S(()=>{ STONED.narrClear(); STONED.startVision('jordan'); }); await W(1200); await S(()=>{ STONED.narrClear(); document.getElementById('fade').style.opacity=0; });
  await S(()=>{ window.__s=STONED.G.pick.find(o=>o.userData.interact && o.userData.interact.label.includes('take up a stone')); }); await aimAt(); await W(300);
  const jp=await prompt(); await use(); const jc=await S(()=>STONED.G.carry===window.__s);
  await S(()=>{ const s=window.__s; }); const jpos=await S(()=>[STONED.player.pos.x,STONED.player.pos.z]); await W(200); const jd=await prompt();
  if(mobile) await use(); else { await p.keyboard.press('KeyQ'); await W(400); }
  const js=await S(()=>{ const s=window.__s; return {carry:STONED.G.carry, onCam:s.parent===STONED.camera, y:+s.position.y.toFixed(3), gy:+(STONED.G.ground(s.position.x,s.position.z)+.14).toFixed(3), placed:s.userData.placed, area:STONED.G.area}; });
  console.log('    jordan: lift prompt', jp, '| carrying', jc, '| prompt while carrying:', jd, '| after drop', JSON.stringify(js));
  ok(jc && js.carry===null && !js.onCam && Math.abs(js.y-js.gy)<.01 && js.placed===false,'Jordan: carry + set down');
  await aimAt(); await W(300); await use(); ok(await S(()=>STONED.G.carry===window.__s),'Jordan: lift again');
  // ---- Fix 3: scroll of the Law focus / mouse look
  await S(()=>{ STONED.narrClear(); if(STONED.G.carry){ } STONED.enterHall(); STONED.G.readScroll=true; STONED.at(-4.5,-19.0); }); await W(300); await S(()=>STONED.lookAt(-4.5,1.0,-20.55)); await W(300);
  const lecternPrompt=await prompt(); console.log('    at lectern prompt:', lecternPrompt);
  if(!mobile){
    for(const how of ['close button','backdrop','KeyR','Escape']){
      await p.keyboard.press('KeyR'); await W(250); ok(await S(()=>STONED.G.scrollOpen),`${how}: scroll opened`);
      await p.click('#snext'); await p.click('#sprev'); const foc=await S(()=>document.activeElement.id); const L0=await S(()=>window.__locks);
      if(how==='close button') await p.click('#sclose'); else if(how==='backdrop') await p.mouse.click(15,15); else await p.keyboard.press(how);
      await W(300);
      const r=await S(()=>({open:STONED.G.scrollOpen, act:document.activeElement.tagName+(document.activeElement.id?'#'+document.activeElement.id:''), locks:window.__locks, locked:!!document.pointerLockElement}));
      const relock=r.locks>L0;
      console.log(`    close via ${how}: focus before ${foc||'-'} -> after ${r.act}, lockPointer called ${relock}, locked ${r.locked}`);
      ok(!r.open && r.act==='CANVAS', `${how}: closed, focus on the game canvas`); ok(how==='Escape' ? !relock : relock, `${how}: ${how==='Escape'?'no lock request inside Esc':'pointer lock re-requested in the gesture'}`);
      if(how==='Escape'){ // next quick click recaptures without using the lectern in front of us
        const L1=await S(()=>window.__locks); await p.mouse.click(640,400); await W(300);
        const q=await S(()=>({open:STONED.G.scrollOpen, locks:window.__locks, locked:!!document.pointerLockElement}));
        console.log('    click after Esc:', JSON.stringify(q)); ok(!q.open && q.locks>L1, 'Esc then click: recaptures mouse, no accidental use');
      }
      const a=await S(()=>[STONED.player.pos.x,STONED.player.pos.z]); await p.keyboard.down('KeyS'); await W(500); await p.keyboard.up('KeyS'); const c=await S(()=>[STONED.player.pos.x,STONED.player.pos.z]);
      const moved=Math.hypot(c[0]-a[0],c[1]-a[1]); const y0=await S(()=>STONED.player.yaw);
      if(await S(()=>!!document.pointerLockElement)) await S(()=>dispatchEvent(new MouseEvent('mousemove',{movementX:-120,movementY:0}))); else { await p.mouse.move(700,400); await p.mouse.down(); for(let i=1;i<=8;i++) await p.mouse.move(700-i*15,400); await p.mouse.up(); }
      const y1=await S(()=>STONED.player.yaw); console.log(`      walk ${moved.toFixed(2)} m, yaw ${y0.toFixed(2)} -> ${y1.toFixed(2)}`);
      ok(moved>.5 && Math.abs(y1-y0)>.2, `${how}: walking + mouse look work at once`);
      await S(()=>{ if(document.pointerLockElement) document.exitPointerLock(); STONED.at(-4.5,-19.0); }); await W(250); await S(()=>STONED.lookAt(-4.5,1.0,-20.55)); await W(250);
    }
  } else {
    await p.locator('#touch button[data-k=scr]').tap(); await W(300); await p.locator('#snext').tap(); await p.locator('#sprev').tap(); await p.locator('#sclose').tap(); await W(300);
    ok(await S(()=>!STONED.G.scrollOpen),'touch: ROLL UP closes the scroll');
    await p.locator('#touch button[data-k=scr]').tap(); await W(300); await p.locator('#touch button[data-k=scr]').tap(); await W(300); ok(await S(()=>!STONED.G.scrollOpen),'touch: SCROLL button toggles closed');
  }
  console.log('    network', net.length, '| errors', errs.length, errs.slice(0,4)); ok(errs.length===0,'zero console/page errors'); ok(net.length===0,'zero network');
  await b.close();
}
console.log('\nFAILS', fails);
