import { chromium, webkit, devices } from 'playwright';
const out='/workspace/stoned/test-shots-v2/';
const engine = process.argv[2]||'chromium'; const orient = process.argv[3]||'landscape';
const dev = devices[orient==='landscape'?'iPhone 13 landscape':'iPhone 13'];
const browser = engine==='webkit' ? await webkit.launch() : await chromium.launch({ executablePath:'/usr/bin/google-chrome', args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
const ctx = await browser.newContext({ ...dev });
const page = await ctx.newPage();
const errs=[], net=[];
page.on('console', m=>{ if(m.type()==='error'||m.type()==='warning') errs.push(m.type()+': '+m.text()); }); page.on('pageerror', e=>errs.push('pageerror: '+e.message));
await page.route('**/*', r=>{ const u=r.request().url(); if(u.startsWith('file:')||u.startsWith('data:')) return r.continue(); net.push(u); return r.abort(); });
await page.goto('file:///workspace/stoned/index.html', {waitUntil:'load'}); await page.waitForTimeout(2500);
const S=(fn,a)=>page.evaluate(fn,a); const W=ms=>page.waitForTimeout(ms);
const tag=`${engine}-${orient}`;
console.log(tag,'title button text:', await S(()=>document.getElementById('go').textContent), '| errbar:', await S(()=>document.getElementById('errbar').textContent||'-'));
await page.screenshot({path:out+`m-${tag}-0-title.png`});
// REAL tap to start
await page.locator('#title').tap(); await W(2500);
console.log('after tap: area', await S(()=>STONED.G.area), 'title hidden', await S(()=>getComputedStyle(document.getElementById('title')).display), 'touch ui', await S(()=>getComputedStyle(document.getElementById('touch')).display), 'audio', await S(()=>{ try{ return 'ctx'; }catch(e){ return e.message; } }));
// synthetic touch drags (move stick on left half, look on right half)
const touchEv=(type,id,x,y,sel)=>S(([type,id,x,y,sel])=>{ const tgt=sel?document.querySelector(sel):document.elementFromPoint(x,y)||document.body; const ev=new Event(type,{bubbles:true,cancelable:true}); const t={identifier:id,clientX:x,clientY:y,target:tgt}; Object.defineProperty(ev,'changedTouches',{value:[t]}); Object.defineProperty(ev,'touches',{value:type==='touchend'?[]:[t]}); tgt.dispatchEvent(ev); },[type,id,x,y,sel]);
const vw=page.viewportSize().width, vh=page.viewportSize().height;
await S(()=>STONED.narrClear());
const z0=await S(()=>STONED.player.pos.z);
await touchEv('touchstart',1,80,vh-90); await touchEv('touchmove',1,80,vh-140); await W(1500); await touchEv('touchend',1,80,vh-140);
const z1=await S(()=>STONED.player.pos.z); console.log('stick walk forward: z', z0.toFixed(2),'->',z1.toFixed(2));
const y0=await S(()=>STONED.player.yaw); await touchEv('touchstart',2,vw*.6,vh*.4); await touchEv('touchmove',2,vw*.6+120,vh*.4); await touchEv('touchend',2,vw*.6+120,vh*.4);
console.log('look drag: yaw', y0.toFixed(2),'->', (await S(()=>STONED.player.yaw)).toFixed(2));
await page.screenshot({path:out+`m-${tag}-1-hallway.png`});
// walk to the table and USE (real tap on the button)
await S(()=>{ STONED.at(0.55,-2.3); }); await W(400); await S(()=>{ STONED.lookAt(1.0,0.88,-3); }); await W(500);
console.log('prompt:', await S(()=>document.getElementById('prompt').textContent));
await page.locator('#touch button[data-k=use]').tap(); await W(600); console.log('hasScope', await S(()=>STONED.G.hasScope));
await page.locator('#touch button[data-k=next]').tap(); await W(300);
// kaleidoscope via KALEID button; hold TURN until near Jordan (pi/4), release, magnet locks
await S(()=>{ STONED.narrClear(); STONED.at(0,-8); STONED.look(0,0); });
await page.locator('#touch button[data-k=kal]').tap(); await W(400); console.log('mode', await S(()=>STONED.G.mode));
await touchEv('touchstart',5,0,0,'#touch button[data-k=r]');
for(let i=0;i<80;i++){ const t=await S(()=>STONED.G.turn); if(t>Math.PI*.25-.12) break; await W(40); }
await touchEv('touchend',5,0,0,'#touch button[data-k=r]');
console.log('turn after release', (await S(()=>STONED.G.turn)).toFixed(3), 'target', (Math.PI/4).toFixed(3));
for(let i=0;i<40 && !(await S(()=>STONED.G.attuned));i++) await W(250);
console.log('attuned:', await S(()=>STONED.G.attuned));
await page.screenshot({path:out+`m-${tag}-2-kaleidoscope.png`});
await page.locator('#touch button[data-k=kal]').tap(); await W(300);
// telescope + TURN zoom
await S(()=>{ STONED.at(-1.0,-8.5); STONED.lookAt(1.49,1.55,-11); });
await page.locator('#touch button[data-k=tel]').tap(); await touchEv('touchstart',6,0,0,'#touch button[data-k=r]'); await W(2500); await touchEv('touchend',6,0,0,'#touch button[data-k=r]'); await W(800);
console.log('scope zoom', (await S(()=>STONED.G.zoom)).toFixed(1));
await page.screenshot({path:out+`m-${tag}-3-telescope.png`});
await page.locator('#touch button[data-k=tel]').tap();
// through the door into the vision, then the stones choice buttons
await S(()=>STONED.at(-11.6,-19.5)); for(let i=0;i<40 && await S(()=>STONED.G.area)==='hall';i++) await W(250); await W(1500);
console.log('area after door', await S(()=>STONED.G.area));
await page.locator('#touch button[data-k=next]').tap(); await W(600);
await page.screenshot({path:out+`m-${tag}-4-vision.png`});
await S(()=>{ STONED.narrClear(); STONED.startVision('stones'); }); await W(300); await S(()=>document.getElementById('fade').style.opacity=0);
for(let i=0;i<20;i++){ if(await S(()=>document.getElementById('choices').style.display)==='flex') break; await page.locator('#touch button[data-k=next]').tap(); await W(500); }
for(let i=0;i<60 && await S(()=>document.getElementById('choices').style.display)!=='flex';i++) await W(250);
console.log('choice buttons visible', await S(()=>[...document.querySelectorAll('#touch .ch')].map(b=>getComputedStyle(b).display).join(',')));
await page.screenshot({path:out+`m-${tag}-5-choice.png`});
await page.locator('#touch button[data-k=c1]').tap(); await W(500); console.log('choice taken', await S(()=>document.getElementById('choices').style.display));
console.log('page scroll', await S(()=>[scrollX,scrollY, document.documentElement.scrollHeight<=innerHeight+1]));
console.log('network requests attempted:', net.length? net.join(', '):'none');
console.log('ERRORS:', errs.length? errs.join('\n') : 'none', '| errbar:', await S(()=>document.getElementById('errbar').textContent||'-'));
await browser.close();
