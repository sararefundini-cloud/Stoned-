import { chromium } from 'playwright-core';
const out=process.argv[2]||'/workspace/stoned/test-shots-v2/';
const only=process.argv[3];
const browser = await chromium.launch({ executablePath:'/usr/bin/google-chrome', args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport:{width:1280,height:720} });
const errs=[]; page.on('console', m=>{ if(m.type()==='error'||m.type()==='warning') errs.push(m.text()); }); page.on('pageerror', e=>errs.push('pageerror: '+e.message));
await page.goto('file:///workspace/stoned/index.html?fast'); await page.waitForTimeout(1500); await page.mouse.click(600,300); await page.waitForTimeout(1200);
const S=(fn,a)=>page.evaluate(fn,a); const W=ms=>page.waitForTimeout(ms);
const hide=()=>S(()=>{ STONED.narrClear(); for(const id of ['toast','help','prompt','cardp']){ const e=document.getElementById(id); if(e) e.style.opacity=0; } document.body.classList.add('shot'); });
const st=document=>0;
async function shot(name){ if(only && !name.includes(only)) return; await W(1800); await hide(); await W(900); await page.screenshot({path:out+name}); console.log('saved',name); }
// 1. hallway table with the kaleidoscope and caustics
await S(()=>{ STONED.at(.45,-2.35); STONED.lookAt(1.0,.86,-3.0); }); await shot('v2-hallway-kaleidoscope.png');
// 2. kaleidoscope view, near the Jordan lock
await S(()=>{ STONED.takeScope(); STONED.at(0,-6); STONED.look(0,0); }); await page.keyboard.press('KeyK'); await S(()=>{ STONED.G.turn=Math.PI*.25+.06; }); await W(2500); await shot('v2-kaleidoscope-shader.png'); await page.keyboard.press('KeyK'); await W(800);
// 3. Jordan
await S(()=>{ STONED.startVision('jordan'); }); await W(1500); await S(()=>{ STONED.narrClear(); STONED.at(-2.6,.4); STONED.lookAt(0,1.2,-3.6); }); await shot('v2-jordan-priests.png');
// 4. Altar
await S(()=>{ STONED.startVision('altar'); }); await W(1500); await S(()=>{ STONED.narrClear(); STONED.at(1.5,3.2); STONED.lookAt(0,.4,-4); }); await shot('v2-altar.png');
// 5. House with the priest at the door
await S(()=>{ STONED.startVision('house'); }); await W(1500); await S(()=>{ STONED.narrClear(); STONED.at(.3,1.2); STONED.lookAt(0,1.3,5); }); await shot('v2-house-priest.png');
// 6. Stones crowd
await S(()=>{ STONED.startVision('stones'); }); await W(1500); await S(()=>{ STONED.narrClear(); STONED.look(0.5,.1); }); await shot('v2-stones-crowd.png');
console.log('ERRORS:', errs.length?errs.join('\n'):'none');
await browser.close();
