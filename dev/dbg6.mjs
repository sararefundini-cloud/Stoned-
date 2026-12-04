import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath:'/usr/bin/google-chrome', args:['--disable-webgl','--disable-webgl2','--disable-gpu','--disable-software-rasterizer'] });
const page = await browser.newPage({ viewport:{width:1024,height:576} }); const errs=[];
page.on('pageerror', e=>errs.push(e.message)); page.on('console', m=>{ if(m.type()==='error'||m.type()==='warning') errs.push(m.text()); });
await page.goto('file:///workspace/stoned/index.html?fast'); await page.waitForTimeout(1000); await page.mouse.click(500,300); await page.waitForTimeout(1000);
const S=(fn,a)=>page.evaluate(fn,a); const out='/workspace/stoned/test-shots-v3/';
await S(()=>STONED.takeScope());
const views={jordan:[[-2.6,.4],[0,1.2,-3.6]], altar:[[1.5,3.2],[0,.4,-4]], house:[[.3,1.2],[0,1.3,5]], stones:null};
for(const v of Object.keys(views)){ await S(v=>STONED.startVision(v),v); await page.waitForTimeout(1500); const p=views[v]; if(p){ await S(p=>{ STONED.narrClear(); STONED.at(p[0][0],p[0][1]); },p); await page.waitForTimeout(300); await S(p=>STONED.lookAt(...p[1]),p); } else await S(()=>{ STONED.narrClear(); STONED.look(.5,.1); });
  await page.waitForTimeout(1500); await S(()=>STONED.narrClear()); await page.waitForTimeout(400); await page.screenshot({path:out+'2d-'+v+'.png'}); }
await S(()=>{ STONED.G.done={jordan:1,altar:1,house:1,stones:'repent'}; STONED.beginEnding(); }); await page.waitForTimeout(6000); await page.screenshot({path:out+'2d-heaven.png'});
console.log('errors', errs.length?errs.slice(0,5):'none');
await browser.close();
