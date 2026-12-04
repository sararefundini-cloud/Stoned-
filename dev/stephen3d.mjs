import { chromium } from 'playwright-core';
const browser = await chromium.launch({ executablePath:'/usr/bin/google-chrome', args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport:{width:1024,height:576} }); const errs=[];
page.on('pageerror', e=>errs.push(e.message)); page.on('console', m=>{ if(m.type()==='error'||m.type()==='warning') errs.push(m.text()); });
await page.goto('file:///workspace/stoned/index.html'); await page.waitForTimeout(1500);
const S=(fn,a)=>page.evaluate(fn,a); const W=ms=>page.waitForTimeout(ms);
console.log('go', await S(()=>document.getElementById('go').textContent), 'NO_WEBGL', await S(()=>window.NO_WEBGL), 'webgl', await S(()=>!!STONED && !!document.querySelector('canvas').getContext('webgl2')));
await page.mouse.click(500,300); await W(1500);
await S(()=>{ STONED.takeScope(); STONED.startVision('stones'); }); 
const ch=async()=>{ for(let i=0;i<160 && await S(()=>document.getElementById('choices').style.display)!=='flex';i++){ await page.keyboard.press('Enter'); await W(250); } };
const seen=[]; const grab=async()=>{ const t=await S(()=>document.getElementById('narr').innerText); if(t && seen[seen.length-1]!==t) seen.push(t); };
for(let i=0;i<20;i++){ await grab(); await W(150); }
await ch(); await page.keyboard.press('Digit1'); for(let i=0;i<20 && await S(()=>document.getElementById('choices').style.display)==='flex';i++) await W(100);
await ch(); await page.keyboard.press('Digit1');
for(let i=0;i<200 && !(await S(()=>/IMAGINED VISION/.test(document.getElementById('narr').innerText)));i++){ await grab(); await W(60); }
await page.screenshot({path:'/workspace/stoned/test-shots-v3/v3-webgl-imagined-vision.png'}); await grab();
for(let i=0;i<300 && !(await S(()=>/Stephen · Acts 7:54/.test(document.getElementById('narr').innerText)));i++){ await grab(); await W(60); }
await W(300); await page.screenshot({path:'/workspace/stoned/screenshots-preview/v3-webgl-stephen.png'}); await grab();
console.log('labels', /IMAGINED VISION/.test(seen.join(' ')), 'stephen', seen[seen.length-1].slice(0,200).replace(/\n/g,' | '));
console.log('ERRORS', errs.length?errs:'none');
await browser.close();
