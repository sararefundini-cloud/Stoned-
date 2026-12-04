import { chromium } from 'playwright-core';
const [W,H,tag]=[+process.argv[2]||1024,+process.argv[3]||640,process.argv[4]||'d'];
const OUT='/workspace/publish/game_test_shots/';
const browser = await chromium.launch({ executablePath:'/usr/bin/google-chrome', args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport:{width:W,height:H} });
const errs=[]; page.on('pageerror', e=>errs.push('pageerror: '+e.message)); page.on('console', m=>{ if(/people|error/i.test(m.text())) errs.push(m.type()+' '+m.text().slice(0,200)); });
await page.goto('http://127.0.0.1:18491/index.html?fast'); await page.waitForTimeout(1500);
const S=(fn,a)=>page.evaluate(fn,a); const Wt=ms=>page.waitForTimeout(ms);
await page.mouse.click(W/2,H/2.5); await Wt(1000);
const count=()=>S(()=>{ let n=0,r=0; for(const f of STONED.G.figs||[]){ n++; if(f.userData.realistic) r++; } return n+' figs, '+r+' realistic'; });
// house: priest
await S(()=>{STONED.takeScope(); STONED.startVision('house'); STONED.narrClear();}); await Wt(5000);
await S(()=>{STONED.at(0,3.2); STONED.lookAt(0,1.3,5);}); await Wt(1200);
console.log('house', await count()); await page.screenshot({path:OUT+`people_stoned_priest_${tag}.png`});
// show bird in priest's hands
await S(()=>{ const p=STONED.G.figs.find(f=>f.userData.realistic); if(p) p.traverse(o=>{ if(o.name==='__bird') o.visible=true; }); for(const f of STONED.G.figs) f.children.forEach(c=>{ if(c.type==='Group'&&c!==f.userData.body&&c!==f.userData.realistic) c.visible=true; }); }); await Wt(800);
await S(()=>{STONED.at(0,3.9); STONED.lookAt(0,1.25,5);}); await Wt(800);
await page.screenshot({path:OUT+`people_stoned_priest_bird_${tag}.png`});
// jordan memorial / crossing
await S(()=>{STONED.startVision('jordan'); STONED.narrClear();}); await Wt(5000);
console.log('jordan', await count()); await page.screenshot({path:OUT+`people_stoned_jordan_${tag}.png`});
// stoning crowd
await S(()=>{STONED.startVision('stones'); STONED.narrClear();}); await Wt(6000);
console.log('stones', await count()); await page.screenshot({path:OUT+`people_stoned_crowd_${tag}.png`});
await S(()=>{ const f=STONED.G.figs[2]; STONED.at(f.position.x*0.55,f.position.z*0.55); STONED.lookAt(f.position.x,f.position.y+1.5,f.position.z); }); await Wt(800); await page.screenshot({path:OUT+`people_stoned_crowd2_${tag}.png`});
// ending: the Mason
await S(()=>{STONED.beginEnding(); STONED.narrClear();}); await Wt(6000);
await S(()=>{STONED.at(0.3,-1.2); STONED.lookAt(0,1.5,-3.2);}); await Wt(1200);
console.log('mason', await count()); await page.screenshot({path:OUT+`people_stoned_mason_${tag}.png`});
console.log(errs.slice(0,12).join('\n'));
await browser.close();
