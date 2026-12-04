import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath:'/usr/bin/google-chrome', args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport:{width:800,height:450} });
page.on('pageerror', e=>console.log('pageerror: '+e.message)); page.on('console', m=>console.log(m.type(), m.text()));
await page.goto('http://localhost:8931/index.html?fast'); await page.waitForTimeout(1500);
const S=(fn,a)=>page.evaluate(fn,a); const W=ms=>page.waitForTimeout(ms);
await page.mouse.click(400,200); await W(1000);
await S(()=>{STONED.takeScope(); STONED.startVision('house'); STONED.narrClear();}); await W(500);
await S(()=>{STONED.at(0,3.5); STONED.lookAt(0,1.4,5);}); await W(500);
console.log('prompt', await S(()=>document.getElementById('prompt').textContent), await S(()=>[STONED.G.frozen, STONED.G.mode, STONED.G.area]));
await page.keyboard.press('KeyE'); 
for(let i=0;i<20;i++){ await W(1000); console.log(i, await S(()=>[document.getElementById('count').textContent, document.getElementById('narr').textContent.slice(0,40)])); }
await browser.close();
