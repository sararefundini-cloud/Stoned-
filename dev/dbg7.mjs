import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath:'/usr/bin/google-chrome', args:['--disable-webgl','--disable-webgl2','--disable-gpu','--disable-software-rasterizer'] });
const page = await browser.newPage({ viewport:{width:1024,height:576} }); const errs=[]; page.on('pageerror', e=>errs.push(e.message));
await page.goto('file:///workspace/stoned/index.html?fast'); await page.waitForTimeout(1000); await page.mouse.click(500,300); await page.waitForTimeout(1500);
const S=(fn,a)=>page.evaluate(fn,a); await S(()=>STONED.narrClear()); await page.waitForTimeout(1500);
await page.screenshot({path:'/workspace/stoned/test-shots-v3/2d-hall-start.png'});
const fps=await S(()=>new Promise(r=>{let n=0;const t0=performance.now();const f=()=>{n++; if(performance.now()-t0<2000) requestAnimationFrame(f); else r(n/2);}; requestAnimationFrame(f);})); console.log('fps', fps, errs);
await browser.close();
