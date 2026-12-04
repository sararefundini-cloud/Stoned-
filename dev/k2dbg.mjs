import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath:'/usr/bin/google-chrome', args:['--disable-webgl','--disable-webgl2','--disable-gpu','--disable-software-rasterizer'] });
const page = await browser.newPage({ viewport:{width:1024,height:576} });
await page.goto('file:///workspace/stoned/index.html?fast'); await page.waitForTimeout(1000); await page.mouse.click(500,300); await page.waitForTimeout(1500);
const S=(fn,a)=>page.evaluate(fn,a); await S(()=>{ STONED.narrClear(); STONED.takeScope(); STONED.at(0,-6); }); await page.keyboard.press('KeyK'); await S(()=>{ STONED.G.turn=Math.PI*.25+.05; }); await page.waitForTimeout(2500); await page.screenshot({path:'/workspace/stoned/test-shots-v3/kdbg.png'});
console.log(await S(()=>{ const cv=document.querySelector('canvas'); const g=cv.getContext('2d'); const px=(x,y)=>Array.from(g.getImageData(x,y,1,1).data).join(','); return {size:[cv.width,cv.height], a:px(780,320), c:px(775,340), d:px(790,300), b:px(780,250), els:[...document.elementsFromPoint(780,330)].map(e=>e.id||e.tagName).join('>') }; }));
await browser.close();
