import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath:'/usr/bin/google-chrome', args:['--disable-webgl','--disable-webgl2','--disable-gpu','--disable-software-rasterizer'] });
const page = await browser.newPage({ viewport:{width:1024,height:576} });
page.on('pageerror', e=>console.log('pageerror: '+e.message+'\n'+(e.stack||'').slice(0,600)));
await page.goto('file:///workspace/stoned/index.html?fast'); await page.waitForTimeout(1000); await page.mouse.click(500,300); await page.waitForTimeout(1000);
const S=(fn,a)=>page.evaluate(fn,a);
await S(()=>{ STONED.takeScope(); STONED.G.done={jordan:1,altar:1,house:1,stones:'refuse'}; STONED.beginEnding(); }); await page.waitForTimeout(6000);
await page.screenshot({path:'/workspace/stoned/test-shots-v3/dbg-hell.png'});
await browser.close();
