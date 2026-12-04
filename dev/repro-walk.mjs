import { chromium, webkit } from 'playwright';
const GL=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'];
const NOGL=['--disable-webgl','--disable-webgl2','--disable-gpu','--disable-software-rasterizer'];
const envs={
  c3d: async()=>chromium.launch({executablePath:'/usr/bin/google-chrome',args:GL}),
  c2d: async()=>chromium.launch({executablePath:'/usr/bin/google-chrome',args:NOGL}),
  wk: async()=>webkit.launch(),
  touchlaptop: async()=>chromium.launch({executablePath:'/usr/bin/google-chrome',args:GL}),
};
const file=process.argv[3]||'index.html';
for(const name of (process.argv[2]||'c3d,c2d,wk,touchlaptop').split(',')){
  const b=await envs[name](); const ctx=await b.newContext({viewport:{width:1280,height:800}});
  if(name==='touchlaptop') await ctx.addInitScript(()=>{ Object.defineProperty(Navigator.prototype,'maxTouchPoints',{get:()=>5}); window.ontouchstart=null; });
  const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message)); p.on('console',m=>{ if(m.type()==='error') errs.push(m.text()); });
  await p.goto('file:///workspace/stoned/'+file); await p.waitForTimeout(1500);
  const S=(f,a)=>p.evaluate(f,a);
  const info=await S(()=>({go:document.getElementById('go').textContent, touch:document.body.classList.contains('touch'), ctl:document.getElementById('ctl').innerText.slice(0,60)}));
  await p.mouse.click(640,400); await p.waitForTimeout(2200);
  const st=await S(()=>({area:STONED.G.area,frozen:STONED.G.frozen,walk:!!STONED.G.walk,lock:!!document.pointerLockElement,active:document.activeElement&&document.activeElement.tagName}));
  const res={};
  for(const k of ['KeyW','KeyS','KeyA','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight']){
    await S(()=>{ STONED.at(0,-4); STONED.look(0,0); });
    const a=await S(()=>[STONED.player.pos.x,STONED.player.pos.z,STONED.player.yaw]);
    await p.keyboard.down(k); await p.waitForTimeout(700); await p.keyboard.up(k);
    const c=await S(()=>[STONED.player.pos.x,STONED.player.pos.z,STONED.player.yaw]);
    res[k]=`dx${(c[0]-a[0]).toFixed(2)} dz${(c[1]-a[1]).toFixed(2)} dyaw${(c[2]-a[2]).toFixed(2)}`;
  }
  console.log(name, JSON.stringify(info), JSON.stringify(st)); console.log('  ', JSON.stringify(res)); console.log('   errs', errs.length, errs.slice(0,3));
  await b.close();
}
