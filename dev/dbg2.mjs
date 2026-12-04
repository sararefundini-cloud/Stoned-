import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath:'/usr/bin/google-chrome', args:['--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
const page = await browser.newPage({ viewport:{width:1024,height:576} });
await page.goto('http://localhost:8931/index.html?fast'); await page.waitForTimeout(1500);
const S=(fn,a)=>page.evaluate(fn,a); const W=ms=>page.waitForTimeout(ms);
await page.mouse.click(600,300); await W(1500);
await S(()=>{STONED.takeScope(); STONED.narrClear(); STONED.at(0,-4); }); await W(300);
await S(()=>STONED.lookAt(1.49,1.55,-11)); await page.keyboard.press('KeyT'); await S(()=>{STONED.G.zoom=6;});
for(let i=0;i<6;i++){ await W(500); console.log(await S(()=>[STONED.camera.fov, STONED.G.mode, STONED.G.zoom])); }
await page.screenshot({path:'/tmp/scope.png'}); console.log(await S(()=>[STONED.camera.position.toArray(), STONED.player.yaw, STONED.player.pitch])); await browser.close();
