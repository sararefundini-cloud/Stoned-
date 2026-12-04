import { chromium } from 'playwright-core';
const out='/workspace/stoned/test-shots-v3/'; const pv='/workspace/stoned/screenshots-preview/';
const browser = await chromium.launch({ executablePath:'/usr/bin/google-chrome', args:['--disable-webgl','--disable-webgl2','--disable-gpu','--disable-software-rasterizer'] });
const page = await browser.newPage({ viewport:{width:1024,height:576} });
const errs=[]; page.on('console', m=>{ if(m.type()==='error'||m.type()==='warning') errs.push(m.type()+': '+m.text()); }); page.on('pageerror', e=>{ errs.push('pageerror: '+e.message); console.log('PAGEERROR', e.message, (e.stack||'').slice(0,500)); });
await page.goto('file:///workspace/stoned/index.html?fast', {waitUntil:'load'}); await page.waitForTimeout(2000);
const probe=await page.evaluate(()=>{ const c=document.createElement('canvas'); const c2=document.createElement('canvas'); return {webgl:c.getContext('webgl'), webgl2:c2.getContext('webgl2'), NO_WEBGL:window.NO_WEBGL, go:document.getElementById('go').textContent, note:document.getElementById('nojs').textContent, noteShown:getComputedStyle(document.getElementById('nojs')).display}; });
console.log('probe', JSON.stringify(probe)); if(probe.webgl!==null||probe.webgl2!==null||probe.NO_WEBGL!==true) { console.log('ASSERT FAIL: WebGL present'); process.exitCode=1; }
await page.screenshot({path:pv+'v3-nowebgl-title.png'});
await page.evaluate(()=>{ window.__seen=[]; const n=document.getElementById('narr'); new MutationObserver(()=>{ const t=n.innerText; if(t && window.__seen[window.__seen.length-1]!==t) window.__seen.push(t); }).observe(n,{subtree:true,childList:true,characterData:true}); });
const S=(fn,a)=>page.evaluate(fn,a); const W=ms=>page.waitForTimeout(ms);
await page.mouse.click(500,300); await W(1500); await S(()=>STONED.narrClear());
await S(()=>{ if(document.exitPointerLock) document.exitPointerLock(); }); await W(300); const yawA=await S(()=>STONED.player.yaw); await page.mouse.move(600,300); await page.mouse.down(); for(let i=1;i<=8;i++){ await page.mouse.move(600-i*15,300+i*2); await W(30); } await page.mouse.up(); await W(300);
console.log('drag-to-look yaw', yawA.toFixed(2), '->', (await S(()=>STONED.player.yaw)).toFixed(2), 'pointerLock', await S(()=>!!document.pointerLockElement));
await page.keyboard.down('ArrowLeft'); await W(500); await page.keyboard.up('ArrowLeft'); console.log('arrow turn yaw', (await S(()=>STONED.player.yaw)).toFixed(2));
const fps=await S(()=>new Promise(r=>{let n=0;const t0=performance.now();const f=()=>{n++; if(performance.now()-t0<2000) requestAnimationFrame(f); else r(n/2);}; requestAnimationFrame(f);})); console.log('fps',fps);
await S(()=>{ STONED.at(.45,-2.35); }); await W(400); await S(()=>STONED.lookAt(1.0,.86,-3.0)); await W(900); await S(()=>STONED.narrClear()); await W(600); await page.screenshot({path:pv+'v3-nowebgl-hallway.png'});
const pr0=await S(()=>document.getElementById('prompt').textContent); await page.keyboard.press('KeyE'); await W(500); console.log('table prompt', pr0, 'hasScope', await S(()=>STONED.G.hasScope));
if(!(await S(()=>STONED.G.hasScope))) await S(()=>STONED.takeScope()); await W(300);
await S(()=>{ STONED.narrClear(); STONED.at(0,-6); STONED.look(0,0); }); await page.keyboard.press('KeyK'); await S(()=>{ STONED.G.turn=Math.PI*.25+.05; }); await W(2500); await S(()=>STONED.narrClear()); await W(400);
await page.screenshot({path:pv+'v3-nowebgl-kaleidoscope.png'}); console.log('kaleido attuned', await S(()=>STONED.G.attuned)); await page.keyboard.press('KeyK'); await W(400);
await page.keyboard.press('KeyT'); await S(()=>{ STONED.G.zoom=4; }); await W(800); console.log('telescope mode', await S(()=>STONED.G.mode)); await page.keyboard.press('KeyT'); await W(300);
await S(()=>{ STONED.at(0,.8); });
// helper: approach + aim + press E
async function useAt(x,y,z,standOff=1.2){ await S(([x,y,z,o])=>{ const p=STONED.player.pos; const dx=x-p.x, dz=z-p.z; const L=Math.hypot(dx,dz)||1; if(L>o){ p.x=x-dx/L*o; p.z=z-dz/L*o; } }, [x,y,z,standOff]); await W(450); await S(([x,y,z])=>STONED.lookAt(x,y,z),[x,y,z]); await W(500); const pr=await S(()=>document.getElementById('prompt').textContent); await page.keyboard.press('KeyE'); await W(250); return pr; }
async function enterVia(turn){ await S(()=>{STONED.narrClear(); STONED.at(0,-10); STONED.look(0,0);}); await page.keyboard.press('KeyK'); await S(t=>{STONED.G.turn=t;},turn);
  for(let i=0;i<40 && !(await S(()=>STONED.G.attuned));i++) await W(250);
  const at=await S(()=>STONED.G.attuned); await page.keyboard.press('KeyK'); await S(()=>STONED.at(-11.6,-19.5)); for(let i=0;i<30 && await S(()=>STONED.G.area)==='hall';i++) await W(250); await W(500); return at; }
async function waitArea(a){ for(let i=0;i<120 && await S(()=>STONED.G.area)!==a;i++) await W(250); }
// JORDAN
console.log('attuned', await enterVia(Math.PI*.25), 'area', await S(()=>STONED.G.area));
await S(()=>STONED.narrClear());
for(let i=0;i<12;i++){ const p=await S(i=>{ const s=STONED.G.pick[i]; const v=s.getWorldPosition(new s.position.constructor()); return [v.x,v.y,v.z]; },i);
  let pr=await useAt(...p,1.0); let ok=await S(()=>!!STONED.G.carry); if(!ok){ await S(p=>STONED.at(p[0]-1,p[2]),p); pr=await useAt(...p,1.0); ok=await S(()=>!!STONED.G.carry); if(!ok) console.log('pick fail',i,pr); else console.log('pick ok on retry',i); }
  await S(()=>STONED.at(10,0)); await W(100); const pr2=await useAt(11.5,1.0,0,1.2); if(i===0) console.log('prompts',pr,'|',pr2); }
console.log('jordan done', await S(()=>STONED.G.done.jordan));
for(let i=0;i<40 && !(await S(()=>document.getElementById('toast').textContent.includes('door')));i++) await W(250);
await S(()=>STONED.at(12.8,4.5)); await waitArea('hall'); console.log('back in', await S(()=>STONED.G.area), 'loop', await S(()=>STONED.G.loop));
// ALTAR
console.log('attuned', await enterVia(Math.PI*.75)); await S(()=>STONED.narrClear());
const stones=await S(()=>STONED.G.pick.filter(o=>o.userData.r).map(o=>[o.position.x,o.position.y,o.position.z,!!o.userData.hewn]));
const hewn=stones.findIndex(s=>s[3]); await useAt(...stones[hewn].slice(0,3),1.0); await S(()=>STONED.at(0,-.8)); await useAt(0,.3,-3,1.2); await W(2500);
console.log('after hewn count', await S(()=>document.getElementById('count').textContent));
let placed=0; for(let k=0;k<20 && placed<6;k++){ const st=await S(()=>STONED.G.pick.filter(o=>o.userData.r && !o.userData.hewn && !o.userData.placed).map(o=>[o.position.x,o.position.y,o.position.z])); if(!st.length) break; await useAt(...st[0],1.0); if(!(await S(()=>!!STONED.G.carry))) { console.log('altar pick fail'); continue; } await S(()=>STONED.at(0,-.8)); await useAt(0,.3,-3,1.2); placed++; }
await W(3000); console.log('altar', await S(()=>STONED.G.done.altar), await S(()=>document.getElementById('count').textContent));
await S(()=>STONED.at(0,-7.4)); await waitArea('hall');
// HOUSE
console.log('attuned', await enterVia(Math.PI*1.25)); await S(()=>STONED.narrClear());
await S(()=>STONED.at(0,3)); await useAt(0,1.4,5,1.5); console.log('told priest');
for(let i=0;i<80 && !(await S(()=>document.getElementById('count').textContent.includes('TAKEN')));i++) await W(250);
const inf=await S(()=>STONED.G.pick.filter(b=>b.userData.infected).map(b=>[b.position.x,b.position.y,b.position.z]));
for(const b of inf){ await S(()=>STONED.at(0,0)); const pr=await useAt(...b,1.6); }
console.log(await S(()=>document.getElementById('count').textContent));
await page.screenshot({path:out+'07-house-removing.png'});
await S(()=>STONED.at(0,2.5)); await W(200); const pp=await S(()=>STONED.G.near[0].pos()); await useAt(pp.x,1.4,pp.z,1.5);
for(let i=0;i<80 && !(await S(()=>STONED.G.done.house));i++) await W(250); console.log('house', await S(()=>STONED.G.done.house));
await W(1500); await S(()=>STONED.at(0,7.3)); await waitArea('hall');
// STONES: refuse first
console.log('attuned', await enterVia(Math.PI*1.75)); 
for(let i=0;i<80 && await S(()=>document.getElementById('choices').style.display)!=='flex';i++) await W(250);
await page.keyboard.press('Digit1');
for(let i=0;i<20 && await S(()=>document.getElementById('choices').style.display)==='flex';i++) await W(100);
for(let i=0;i<80 && await S(()=>document.getElementById('choices').style.display)!=='flex';i++) await W(250);
await page.screenshot({path:out+'08-stones-choice.png'});
await page.keyboard.press('Digit2'); await W(4000); await page.screenshot({path:out+'09-stones-refuse.png'});
await waitArea('hall'); console.log('stones', await S(()=>STONED.G.done.stones), 'loop', await S(()=>STONED.G.loop));
// ending (hell): merge + telescope
await S(()=>{STONED.narrClear(); STONED.at(0,-6); STONED.look(0,0);}); await page.keyboard.press('KeyK'); await S(()=>{STONED.G.turn=0.0;});
for(let i=0;i<40 && !(await S(()=>STONED.G.merged));i++) await W(250); console.log('merged', await S(()=>STONED.G.merged));
await page.screenshot({path:out+'10-kaleido-merge.png'});
await page.keyboard.press('KeyK'); await page.keyboard.press('KeyT'); await S(()=>{ STONED.G.zoom=6; STONED.lookAt(1.22,2.82,-20.72); });
for(let i=0;i<40 && await S(()=>STONED.G.area)==='hall';i++) await W(250);
console.log('area', await S(()=>STONED.G.area));
for(let i=0;i<120 && await S(()=>document.getElementById('end').style.display)!=='flex';i++){ await page.keyboard.press('Enter'); await W(400); }
await page.screenshot({path:out+'11-end-hell.png'}); console.log('end', await S(()=>document.getElementById('end').textContent.slice(0,80)));
await page.click('#end button'); await W(1500); console.log('after return', await S(()=>[STONED.G.area, JSON.stringify(STONED.G.done)]));
// repent path
await enterVia(Math.PI*1.75);
for(let i=0;i<80 && await S(()=>document.getElementById('choices').style.display)!=='flex';i++) await W(250);
await page.keyboard.press('Digit2');
for(let i=0;i<20 && await S(()=>document.getElementById('choices').style.display)==='flex';i++) await W(100);
for(let i=0;i<80 && await S(()=>document.getElementById('choices').style.display)!=='flex';i++) await W(250);
await page.keyboard.press('Digit1');
for(let i=0;i<120 && !(await S(()=>/Acts 7:5[56]/.test(document.getElementById('narr').innerText)));i++) await W(100);
await W(250); await page.screenshot({path:pv+'v3-nowebgl-stones-stephen.png'}); console.log('stephen beat on screen', await S(()=>document.getElementById('narr').innerText.slice(0,160).replace(/\n/g,' | ')));
await waitArea('hall'); console.log('stones', await S(()=>STONED.G.done.stones));
await S(()=>{STONED.narrClear(); STONED.at(0,-6); STONED.look(0,0);}); await page.keyboard.press('KeyK'); await S(()=>{STONED.G.turn=Math.PI*2*3;});
for(let i=0;i<40 && !(await S(()=>STONED.G.merged));i++) await W(250);
await page.keyboard.press('KeyK'); await page.keyboard.press('KeyT'); await S(()=>{ STONED.G.zoom=6; STONED.lookAt(1.22,2.82,-20.72); });
await page.screenshot({path:out+'03-telescope-headstone.png'});
for(let i=0;i<40 && await S(()=>STONED.G.area)==='hall';i++) await W(250);
for(let i=0;i<30 && await S(()=>document.getElementById('ledger').style.display)!=='flex';i++){ await page.keyboard.press('Enter'); await W(400); }
await page.keyboard.press('Enter'); await page.keyboard.press('Enter'); await W(800); await page.screenshot({path:out+'13-ledger.png'});
for(let i=0;i<120 && await S(()=>document.getElementById('end').style.display)!=='flex';i++){ await page.keyboard.press('Enter'); await W(400); }
await page.screenshot({path:out+'14-end-heaven.png'}); console.log('end', await S(()=>document.getElementById('end').textContent.slice(0,80)));
const seen=await S(()=>window.__seen.join('\n#\n')); const kjv=await S(()=>['Romans.6.23','Acts.7.55','Acts.7.56','Acts.7.59','Acts.7.60'].map(id=>[id,STONED.data.verses[id]?.text||null]));
const ex=JSON.parse((await import('fs')).readFileSync('/workspace/stoned/extra_verses.json','utf8'));
console.log('label IMAGINED VISION seen', /IMAGINED VISION/.test(seen), '| SCENE label', /SCENE/.test(seen), '| Stephen OBS', /Stephen · Acts 7:54–60/i.test(seen));
for(const id of ['Romans.6.23','Acts.7.55','Acts.7.56','Acts.7.59','Acts.7.60']){ const txt=(await S(i=>{ const v=(STONED.data.verses[i])||null; return v?v.text:null; },id)) || ex[id]?.text; console.log('verbatim shown', id, seen.includes(txt)); }
console.log('ERRORS:', errs.length? errs.join('\n') : 'none');
await browser.close();
