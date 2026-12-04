import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath:'/usr/bin/google-chrome', args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport:{width:1024,height:576} });
page.on('pageerror', e=>console.log('pageerror: '+e.message));
await page.goto('file:///workspace/stoned/index.html?fast'); await page.waitForTimeout(1500); await page.mouse.click(400,200); await page.waitForTimeout(1000);
const S=(fn,a)=>page.evaluate(fn,a);
const fps=()=>S(()=>new Promise(r=>{let n=0;const t0=performance.now();const f=()=>{n++; if(performance.now()-t0<2000) requestAnimationFrame(f); else r(n/2);}; requestAnimationFrame(f);}));
console.log('hall',await fps());
for(const v of ['jordan','altar','house','stones']){ await S(v=>{ STONED.startVision(v); STONED.narrClear(); },v); await page.waitForTimeout(1500); console.log(v, await fps(), await S(()=>[STONED.renderer?0:0])); }
await browser.close();
