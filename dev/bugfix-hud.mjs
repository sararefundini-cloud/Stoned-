import { chromium } from 'playwright';
const out='/workspace/stoned/test-shots-bugfix/';
const tag=process.argv[2]||'after';
const browser=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const errs=[];
for(const [w,h] of [[375,667],[390,844]]){
  const ctx=await browser.newContext({viewport:{width:w,height:h},hasTouch:true,isMobile:true,deviceScaleFactor:2});
  const p=await ctx.newPage(); p.on('pageerror',e=>errs.push(e.message)); p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await p.goto('http://127.0.0.1:8777/index.html?fast',{waitUntil:'load'}); await p.waitForTimeout(2500);
  await p.touchscreen.tap(w/2,h/2); await p.waitForTimeout(1500);
  await p.evaluate(()=>{ const S=STONED; S.takeScope&&S.takeScope(); S.startVision('altar'); S.narrClear(); });
  await p.waitForTimeout(1500);
  const res=await p.evaluate(()=>{
    const S=STONED; S.narrClear();
    const st=(id,txt)=>{const e=document.getElementById(id); if(txt!=null) e.textContent=txt; return e;};
    document.body.classList.add('touch','playing');
    const pr=st('prompt','E · set the stone on the altar'); pr.style.opacity=1;
    const to=st('toast','The altar falls apart. Begin again with whole stones. Squared stones do not belong.'); to.style.opacity=1;
    const g=document.getElementById('goal'); g.style.display='block'; g.textContent='ALTAR · whole, uncut stones only · set them on the lit circle · 2 of 6';
    const c=st('count','WHOLE STONES 2 / 6');
    const nr=document.getElementById('narr'); nr.style.opacity=1; nr.innerHTML='<div class="box"><div class="vt">And thou shalt not lift up any tool upon it, lest thou pollute it, and the stones.</div><div class="more">tap</div></div>';
    const ids=['toast','prompt','goal','count','narr','stick','touch','ktip','link','cardp'];
    const R={}; for(const i of ids){const e=document.getElementById(i); if(!e) continue; const cs=getComputedStyle(e); if(cs.display==='none'||cs.visibility==='hidden') continue; const r=e.getBoundingClientRect(); if(r.width) R[i]=[Math.round(r.left),Math.round(r.top),Math.round(r.right),Math.round(r.bottom)];}
    const ov=[]; const k=Object.keys(R); for(let a=0;a<k.length;a++)for(let b=a+1;b<k.length;b++){const A=R[k[a]],B=R[k[b]]; if(A[0]<B[2]&&B[0]<A[2]&&A[1]<B[3]&&B[1]<A[3]) ov.push(k[a]+'×'+k[b]);}
    return {R,ov};
  });
  console.log(w+'x'+h,JSON.stringify(res));
  await p.screenshot({path:`${out}hud_${tag}_${w}x${h}.png`});
  await ctx.close();
}
console.log('errors',JSON.stringify(errs));
await browser.close();
