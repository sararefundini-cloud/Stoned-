import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath:'/usr/bin/google-chrome', args:['--disable-webgl','--disable-webgl2','--disable-gpu','--disable-software-rasterizer'] });
const page = await browser.newPage({ viewport:{width:1024,height:576} }); const errs=[]; page.on('pageerror', e=>errs.push(e.message)); page.on('console', m=>{ if(m.type()==='error'||m.type()==='warning') errs.push(m.text()); });
await page.goto('file:///workspace/stoned/index.html?fast'); await page.waitForTimeout(1000); await page.mouse.click(500,300); await page.waitForTimeout(1500);
const S=(fn,a)=>page.evaluate(fn,a); await S(()=>{ STONED.narrClear(); STONED.takeScope(); STONED.at(0,-6); STONED.look(0,0); }); await page.keyboard.press('KeyK'); await S(()=>{ STONED.G.turn=Math.PI*.25+.05; }); await page.waitForTimeout(2500); await S(()=>STONED.narrClear()); await page.waitForTimeout(500);
await page.screenshot({path:'/workspace/stoned/screenshots-preview/v3-nowebgl-kaleidoscope.png'}); console.log('NO_WEBGL', await S(()=>window.NO_WEBGL), 'attuned', await S(()=>STONED.G.attuned), 'errors', errs.length?errs:'none'); await browser.close();
