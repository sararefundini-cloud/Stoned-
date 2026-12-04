import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath:'/usr/bin/google-chrome', args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport:{width:800,height:450} });
page.on('pageerror', e=>console.log('pageerror: '+e.message)); page.on('console', m=>{ if(m.type()==='error'||m.type()==='warning') console.log(m.type(),m.text()); });
await page.goto('file:///workspace/stoned/index.html?fast'); await page.waitForTimeout(1500); await page.mouse.click(400,200); await page.waitForTimeout(1000);
const S=(fn,a)=>page.evaluate(fn,a);
await S(()=>{ STONED.takeScope(); STONED.startVision('jordan'); STONED.narrClear(); }); await page.waitForTimeout(1500);
for(const i of [0,7,11]){ const r=await S(i=>{ const s=STONED.G.pick[i]; const v=s.getWorldPosition(new s.position.constructor()); STONED.at(v.x-1, v.z); return [v.x,v.y,v.z, s.scale.x]; },i);
  await page.waitForTimeout(200); await S(r=>STONED.lookAt(r[0],r[1],r[2]),r); await page.waitForTimeout(300);
  console.log(i, r.map(x=>x.toFixed(2)).join(','), await S(()=>[STONED.player.pos.x.toFixed(2),STONED.player.pos.z.toFixed(2),STONED.camera.position.y.toFixed(2), document.getElementById('prompt').textContent, STONED.G.frozen])); }
await page.screenshot({path:'/workspace/stoned/test-shots-v2/dbg-jordan.png'});
await browser.close();
