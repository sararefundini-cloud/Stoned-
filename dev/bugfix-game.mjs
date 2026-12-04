import { chromium } from 'playwright';
const out='/workspace/stoned/test-shots-bugfix/';
const browser=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const errs=[]; const ok=[]; const chk=(n,c,x='')=>{ok.push([n,!!c]); console.log(c?'PASS':'FAIL',n,x);};
const ctx=await browser.newContext({viewport:{width:900,height:520}});
const p=await ctx.newPage(); p.on('pageerror',e=>errs.push(e.message)); p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
const W=ms=>p.waitForTimeout(ms), S=(f,a)=>p.evaluate(f,a);
await p.goto('http://127.0.0.1:8777/index.html?fast',{waitUntil:'load'}); await W(2500);
await p.mouse.click(450,260); await W(1500);
// ---------- ALTAR ----------
await S(()=>{STONED.takeScope(); STONED.startVision('altar'); STONED.narrClear();}); await W(1500);
const A=await S(()=>{ const G=STONED.G; const all=G.pick.filter(o=>o.userData.interact&&o.userData.interact.label&&/stone/.test(o.userData.interact.label)); return {n:all.length,hewn:all.filter(o=>o.userData.hewn).length}; });
chk('altar has 15 stones (10 whole + 5 hewn)',A.n===15&&A.hewn===5,JSON.stringify(A));
// place 2 whole stones
const place=async(kind)=>{ await S((kind)=>{ const G=STONED.G; const s=G.pick.find(o=>o.userData.interact&&o.userData.interact.can&&o.userData.interact.can()&&!!o.userData.hewn===(kind==='hewn')&&o.userData.interact.label&&/stone/.test(o.userData.interact.label)); window.__s=s; s.userData.interact.act(); },kind); await W(200);
  const pr=S(()=>STONED.G.near[0].act()); await Promise.race([pr,W(400)]); };
await place('whole'); await place('whole');
chk('count 2/6',(await S(()=>document.getElementById('count').textContent))==='WHOLE STONES 2 / 6');
await p.screenshot({path:out+'altar_1_two_whole_placed.png'});
// wrong (hewn) stone
await S(()=>{ const G=STONED.G; const s=G.pick.find(o=>o.userData.hewn&&o.userData.interact.can()); window.__h=s; s.userData.interact.act(); });
await W(200);
const pr=S(()=>STONED.G.near[0].act()); await W(300);
await p.screenshot({path:out+'altar_2_wrong_stone_cut_face.png'});
// narrate for Exodus 20:25 - advance it
for(let i=0;i<12;i++){ const st=await S(()=>document.getElementById('count').textContent); if(st==='WHOLE STONES 0 / 6') break; await S(()=>{const n=document.getElementById('narr'); n&&n.click();}); await W(400); }
await Promise.race([pr,W(1500)]);
const R=await S(()=>{ const h=window.__h, G=STONED.G; return {count:document.getElementById('count').textContent, hVisible:h.visible, hPlaced:h.userData.placed, hCan:h.userData.interact.can(), hInPick:G.pick.includes(h), hParent:!!h.parent, carry:!!G.carry,
  pickable:G.pick.filter(o=>o.userData.interact&&o.userData.interact.can&&o.userData.interact.can()&&o.userData.interact.label&&/stone/.test(o.userData.interact.label)).length, visibleStones:G.pick.filter(o=>o.visible&&o.userData.interact&&/stone/.test(o.userData.interact.label||'')).length}; });
console.log(JSON.stringify(R));
chk('altar reset: count back to 0/6',R.count==='WHOLE STONES 0 / 6');
chk('dropped hewn stone visible & unplaced & pickable again',R.hVisible&&!R.hPlaced&&R.hCan&&R.hInPick&&R.hParent);
chk('all 15 stones pickable after reset',R.pickable===15&&R.visibleStones===15);
await S(()=>STONED.narrClear()); await W(500); await p.screenshot({path:out+'altar_3_after_reset_all_stones_back.png'});
// rebuild with 6 whole stones -> exit door
for(let i=0;i<6;i++) await place('whole');
await W(800);
const fin=await S(()=>({count:document.getElementById('count').textContent,goal:STONED.G.goalLine()}));
chk('altar completes after reset with 6 whole stones',/stands|door|6 of 6|6 \/ 6/.test(fin.goal+fin.count),JSON.stringify(fin));
await S(()=>STONED.narrClear()); await W(500); await p.screenshot({path:out+'altar_4_completed_after_retry.png'});

// ---------- HOUSE ----------
await S(()=>{STONED.startVision('house'); STONED.narrClear();}); await W(2000);
const api=()=>S(()=>({stage:STONED.G.houseApi.stage,busy:null}));
const adv=async(until,max=120)=>{ for(let i=0;i<max;i++){ if((await api()).stage===until) return true; await S(()=>{STONED.narrClear(); const n=document.getElementById('narr'); n&&n.click();}); await W(350);} return false; };
const nBlocks0=await S(()=>STONED.G.houseApi.blocks.length);
await S(()=>STONED.G.near[0].act());  // tell the priest
chk('house: tell -> remove',await adv('remove'),JSON.stringify(await api()));
for(let i=0;i<5;i++){ for(let k=0;k<80;k++){ await S((i)=>{const H=STONED.G.houseApi; H.pryOut(H.infected[i]);},i); await W(400); if(await S((i)=>STONED.G.houseApi.removed.includes(STONED.G.houseApi.infected[i]),i)) break; } await W(2600); }
console.log('removed',await S(()=>STONED.G.houseApi.removed.length), await api());
chk('house: 5 stones pried -> scrape',await adv('scrape',40),JSON.stringify(await api()));
await S(()=>STONED.G.near[0].act());
chk('house: scrape -> replace',await adv('replace'),JSON.stringify(await api()));
await S(()=>STONED.G.near[0].act());
chk('house: replace -> plaster',await adv('plaster'),JSON.stringify(await api()));
const rep=await S(()=>{ const H=STONED.G.houseApi; return {total:H.blocks.length, newOnes:H.blocks.filter(b=>b.userData.out===false&&!b.userData.home).length, withHome:H.blocks.length}; });
chk('house: replacement stones tracked in blocks (+5)',rep.total===nBlocks0+5,JSON.stringify({nBlocks0,...rep}));
await S(()=>STONED.narrClear()); await S(()=>{ STONED.at(0,3.5); STONED.lookAt(0,1.4,-3); }); await W(600);
await p.screenshot({path:out+'house_1_replacement_stones_set.png'});
await S(()=>STONED.G.near[0].act());
await W(1500); await S(()=>{STONED.narrClear(); STONED.at(0,0.5); STONED.lookAt(0,1.4,-3);}); await W(600); await p.screenshot({path:out+'house_2_plastered_walls.png'}); await W(1500);
const pl=await S(()=>{ const H=STONED.G.houseApi; const live=H.blocks.filter(b=>!b.userData.out); const mats=new Set(live.map(b=>b.material.uuid)); const olds=H.blocks.slice(0,H.blocks.length-5).filter(b=>!b.userData.out); const news=H.blocks.slice(-5); return {live:live.length,distinctMats:mats.size,newPlastered:news.every(b=>b.material===live[0].material),oldPlastered:olds.every(b=>b.material===live[0].material)}; });
chk('house: plaster covers every standing stone incl. the 5 replacements',pl.distinctMats===1&&pl.newPlastered&&pl.oldPlastered,JSON.stringify(pl));
await S(()=>{ STONED.narrClear(); STONED.at(0,0.5); STONED.lookAt(0,1.4,-3); }); fs_dump: {
}
await browser.close();
console.log('errors',JSON.stringify(errs));
console.log('SUMMARY',ok.filter(x=>x[1]).length+'/'+ok.length);
