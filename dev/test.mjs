import { chromium } from 'playwright-core';
const out='/workspace/stoned/screenshots-preview/';
const browser = await chromium.launch({ executablePath:'/usr/bin/google-chrome', args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required'] });
const page = await browser.newPage({ viewport:{width:1280,height:720} });
const errs=[]; page.on('console', m=>{ if(m.type()==='error'||m.type()==='warning') errs.push(m.type()+': '+m.text()); }); page.on('pageerror', e=>errs.push('pageerror: '+e.message));
await page.goto('http://localhost:8931/index.html?fast', {waitUntil:'load'}); await page.waitForTimeout(2500);
await page.screenshot({path:out+'00-title.png'});
await page.mouse.click(640,360); await page.waitForTimeout(2500);
const S = (fn, ...a) => page.evaluate(fn, ...a);
await S(()=>{ STONED.narrClear(); STONED.look(0,-.05); STONED.at(0,0.5); }); await page.waitForTimeout(800);
await page.screenshot({path:out+'01-hallway.png'});
// take the scope
await S(()=>{ STONED.at(0.6,-2.2); STONED.look(-1.2,-0.5); }); await page.waitForTimeout(400);
const prompt = await S(()=>document.getElementById('prompt').textContent); console.log('prompt near table:', prompt);
await page.keyboard.press('KeyE'); await page.waitForTimeout(600);
console.log('hasScope', await S(()=>STONED.G.hasScope));
await S(()=>{ STONED.narrClear(); STONED.at(0,-15); STONED.look(Math.PI,0); }); await page.waitForTimeout(300);
await S(()=>{ STONED.look(0,0); }); 
// kaleidoscope: turn to jordan
await page.keyboard.press('KeyK'); await S(()=>{ STONED.G.turn=Math.PI*.25; }); await page.waitForTimeout(2200);
await page.screenshot({path:out+'02-kaleidoscope.png'});
console.log('attuned', await S(()=>STONED.G.attuned));
await page.keyboard.press('KeyK'); await page.waitForTimeout(500);
// telescope at the head stone from leg A
await S(()=>{ STONED.at(0,-6); const dx=1.22-0, dz=-20.72+6, dy=2.82-1.62; STONED.look(Math.atan2(-dx,-dz), Math.atan2(dy,Math.hypot(dx,dz))); });
await page.keyboard.press('KeyT'); await S(()=>{ STONED.G.zoom=5; }); await page.waitForTimeout(1500);
await page.screenshot({path:out+'03-telescope.png'});
await page.keyboard.press('KeyT');
// scroll of the law
await S(()=>STONED.openScroll(0)); await page.waitForTimeout(400); await page.screenshot({path:out+'04-scroll.png'}); await S(()=>STONED.closeScroll());
// visions
for(const v of ['jordan','altar','house','stones']){
  await S(v=>{ STONED.narrClear(); STONED.startVision(v); }, v); await page.waitForTimeout(500);
  await S(()=>{ document.getElementById('fade').style.opacity=0; }); await page.waitForTimeout(1500);
  if(v==='jordan') await S(()=>STONED.look(-0.3,-0.1));
  if(v==='house') await S(()=>STONED.look(0.6,0.05));
  if(v==='stones') await S(()=>STONED.look(0.25,0.25));
  await page.waitForTimeout(1200);
  await page.screenshot({path:out+`05-vision-${v}.png`});
}
await page.waitForTimeout(1500); console.log('choices visible', await S(()=>document.getElementById('choices').style.display));
await page.keyboard.press('Digit1'); await page.waitForTimeout(4000);
console.log('choices2', await S(()=>document.getElementById('choices').style.display, ));
await page.keyboard.press('Digit1'); await page.waitForTimeout(3500); await S(()=>STONED.look(0,0.6));
await page.screenshot({path:out+'05-vision-stones-repent.png'});
await page.waitForTimeout(9000); console.log('done after repent', JSON.stringify(await S(()=>STONED.G.done)), await S(()=>STONED.G.area));
await S(()=>{ STONED.G.done={jordan:1,altar:1,house:1,stones:'mercy'}; STONED.narrClear(); STONED.beginEnding(); }); await page.waitForTimeout(5000);
await page.screenshot({path:out+'06-ending.png'});
console.log('ERRORS:', errs.length? errs.join('\n') : 'none');
await browser.close();
