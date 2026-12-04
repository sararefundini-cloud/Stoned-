
/* ---------------- shared vision helpers ---------------- */
const smooth=(a,b,x)=>{ const t=clamp((x-a)/(b-a),0,1); return t*t*(3-2*t); };
let exitDoor=null;
function spawnExit(group, x, z, ry=0, y=0){ const d=makeDoorway(); d.position.set(x,y,z); d.rotation.y=ry; group.add(d); exitDoor=d; ui.toast('A door stands where there was none.'); Audio.chime(330); }
function completeVision(id, outcome){ G.done[id]=outcome; Audio.chime(523); ui.hud(); }
async function returnFromVision(){ if(G.returning) return; G.returning=true; G.frozen=true; narrClear(); await fade(1,800); exitDoor=null; G.loop++; enterHall(true); G.returning=false;
  const n=Object.keys(G.done).length; await fade(0,900);
  ui.toast(n<4 ? `The hallway again. ${['','One mark','Two marks','Three marks'][n]} burn${n===1?'s':''} above the far door.` : 'Four marks burn above the far door. The loop has not broken.', 6000); }
function checkExit(){ if(!exitDoor || G.returning) return; const p=exitDoor.getWorldPosition(tmpV); if(Math.hypot(player.pos.x-p.x, player.pos.z-p.z)<.75) returnFromVision(); }
function groundMesh(w,d,seg,hf,colorFn){ const geo=new THREE.PlaneGeometry(w,d,seg,seg); geo.rotateX(-Math.PI/2); const p=geo.attributes.position; const col=new Float32Array(p.count*3); const c=new THREE.Color();
  for(let i=0;i<p.count;i++){ const x=p.getX(i), z=p.getZ(i); const y=hf(x,z); p.setY(i,y); colorFn(x,z,y,c); col.set([c.r,c.g,c.b],i*3); }
  geo.setAttribute('color',new THREE.BufferAttribute(col,3)); geo.computeVertexNormals(); return new THREE.Mesh(geo,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1,flatShading:true})); }
const waterMat=()=>new THREE.ShaderMaterial({uniforms:{uTime:{value:0}},transparent:true,
  vertexShader:`varying vec2 vUv; varying vec3 vP; uniform float uTime; void main(){ vUv=uv; vec3 p=position; p.z+=sin(p.x*1.3+uTime*1.7)*.15+sin(p.y*2.+uTime)*.1; vP=p; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,
  fragmentShader:`varying vec2 vUv; uniform float uTime; void main(){ float s=sin(vUv.x*40.+sin(vUv.y*8.+uTime)*2.)*.5+.5; float f=sin(vUv.y*30.-uTime*3.+vUv.x*6.)*.5+.5; vec3 c=mix(vec3(.08,.2,.3),vec3(.35,.55,.65),s*f*.7+vUv.y*.3); gl_FragColor=vec4(c,.82); }`});

/* ---------------- VISION 1: the Jordan crossing (Joshua 3-4) ---------------- */
function visionJordan(){
  const g=new THREE.Group(); const hf=(x,z)=>.9*smooth(6.5,10,Math.abs(x)) + (Math.abs(x)>10? Math.sin(z*.4)*.1:0);
  g.add(groundMesh(40,40,70,hf,(x,z,y,c)=>{ const n=(Math.sin(x*3.1+z*1.7)*.5+.5)*.08; if(y<.2) c.setRGB(.36+n,.31+n,.24+n); else c.setRGB(.42+n,.4+n,.26+n); }));
  const wm=waterMat(); const heap=new THREE.Mesh(new THREE.PlaneGeometry(16,7,40,20),wm); heap.position.set(0,3.2,-16); g.add(heap);
  const heapTop=new THREE.Mesh(new THREE.BoxGeometry(16,.6,12),new THREE.MeshStandardMaterial({color:0x2a4a5a,transparent:true,opacity:.7})); heapTop.position.set(0,6.4,-22); g.add(heapTop);
  g.add(new THREE.HemisphereLight(0xe8dcc0,0x4a3a28,1.6)); const sun=new THREE.DirectionalLight(0xffe2b0,1.6); sun.position.set(8,12,6); g.add(sun);
  // the ark, borne by priests standing firm in the midst of Jordan
  const ark=new THREE.Group(); const gold=new THREE.MeshStandardMaterial({color:0xc9a032,metalness:.9,roughness:.3,emissive:0x2a1a00});
  const box=new THREE.Mesh(new THREE.BoxGeometry(1.15,.62,.68),gold); ark.add(box);
  for(const s of [-1,1]){ const w=new THREE.Mesh(new THREE.ConeGeometry(.12,.45,4),gold); w.position.set(s*.38,.5,0); w.rotation.z=s*.6; ark.add(w); const pole=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,2.6,6),new THREE.MeshStandardMaterial({color:0x6a4a1a})); pole.rotation.x=Math.PI/2; pole.position.set(s*.5,-.2,0); ark.add(pole); }
  ark.position.set(0,1.42,-3); g.add(ark);
  for(const [x,z] of [[-.5,-4.1],[.5,-4.1],[-.5,-1.9],[.5,-1.9]]){ const p=makeFigure({robe:0xd9d2c2,hood:false,skin:0x8a6a50,beard:0x3a2a1a}); p.position.set(x,0,z); g.add(p); }
  // the people passing over on dry ground
  const people=[]; const pr=rng(77); for(let i=0;i<9;i++){ const f=makeFigure({robe:[0x5a4030,0x40382a,0x6a5a40][i%3],h:.9+pr()*.15}); f.userData.sp=.8+pr()*.6; f.userData.z=5+pr()*7; f.position.set(-15+pr()*30,0,f.userData.z); f.rotation.y=Math.PI/2; g.add(f); people.push(f); }
  // twelve stones out of the place where the priests' feet stood firm
  const stones=[]; const sr=rng(12);
  for(let i=0;i<12;i++){ const s=roughStone(.17+sr()*.06,900+i,0x8c7f6c); const a=sr()*Math.PI*2, r=1.3+sr()*2.4; s.position.set(Math.cos(a)*r, .1, -3+Math.sin(a)*r); g.add(s);
    s.userData.interact={label:'E · take up a stone upon the shoulder', can:()=>!G.carry&&!s.userData.placed, act:()=>carryStone(s)}; stones.push(s); }
  // Gilgal, the lodging place, on the far bank
  const gil=new THREE.Vector3(11.5,hf(11.5,0),0);
  const ring=new THREE.Mesh(new THREE.RingGeometry(1,1.15,32),new THREE.MeshBasicMaterial({color:0xe8d29a,transparent:true,opacity:.35,side:THREE.DoubleSide})); ring.rotation.x=-Math.PI/2; ring.position.copy(gil).y+=.03; g.add(ring);
  const slots=[]; for(let i=0;i<7;i++){ const a=i/7*Math.PI*2; slots.push(new THREE.Vector3(Math.cos(a)*.5,.14,Math.sin(a)*.5)); } for(let i=0;i<4;i++){ const a=i/4*Math.PI*2+.3; slots.push(new THREE.Vector3(Math.cos(a)*.25,.42,Math.sin(a)*.25)); } slots.push(new THREE.Vector3(0,.68,0));
  let placed=0;
  setArea('jordan', g, {fog:new THREE.FogExp2(0xc2b393,.028), bg:0xc2b393, walk:(x,z)=>x>-14&&x<14&&z>-12.5&&z<14, ground:hf});
  G.pick=stones;
  G.near=[{pos:()=>gil, r:2.6, can:()=>!!G.carry, label:'E · leave the stone in the lodging place', act:()=>{
    const s=dropCarry(); g.add(s); s.position.copy(gil).add(slots[placed]); s.userData.placed=true; placed++; Audio.thud(.7); $('count').textContent=`STONES ${placed} / 12`;
    if(placed===12) finish(); }}];
  $('count').textContent='STONES 0 / 12';
  player.pos.set(-3,0,4); player.yaw=-Math.PI*.12; player.pitch=-.05;
  Audio.mood({bpm:50,filter:600,wind:.05,pitch:1.1});
  G.update=(dt,t)=>{ wm.uniforms.uTime.value=t; for(const f of people){ f.position.x+=f.userData.sp*dt; if(f.position.x>15) f.position.x=-15; f.userData.up.rotation.z=Math.sin(t*4*f.userData.sp)*.04; } checkExit(); };
  (async()=>{ await narrate([{lab:'',title:'Vision · The Jordan',text:'The river has stopped. The bed is dry under bare feet.'},T('Joshua.3.16'),T('Joshua.3.17'),T('Joshua.4.3'),T('Joshua.4.5')]);
    if(G.area==='jordan' && placed<12) ui.toast('Twelve stones lie where the priests stand. Carry each across to the lodging place on the far bank (the pale ring). Shift: hurry.',8000); })();
  async function finish(){ completeVision('jordan','memorial'); await narrate([T('Joshua.4.20'),T('Joshua.4.21'),T('Joshua.4.22'),T('Joshua.4.7')]); if(G.area==='jordan') spawnExit(g,13,4.5,-Math.PI/2,hf(13,4.5)); }
}

/* ---------------- VISION 2: the altar of whole stones (Exodus 20:25; Deut 27:5-6) ---------------- */
function visionAltar(){
  const g=new THREE.Group(); const hf=(x,z)=>Math.sin(x*.35)*Math.cos(z*.3)*.25+Math.max(0,Math.hypot(x,z)-16)*.4;
  g.add(groundMesh(60,60,60,hf,(x,z,y,c)=>{ const n=(Math.sin(x*2.3)*Math.cos(z*1.9)*.5+.5)*.06; c.setRGB(.33+n,.32+n,.27+n); }));
  for(let i=0;i<14;i++){ const m=new THREE.Mesh(new THREE.ConeGeometry(6+i%4*2,10+(i*7)%9,5),new THREE.MeshStandardMaterial({color:0x3a3a36,flatShading:true})); const a=i/14*Math.PI*2; m.position.set(Math.cos(a)*34,3,Math.sin(a)*34); g.add(m); }
  g.add(new THREE.HemisphereLight(0xb8b0a0,0x2a261e,1.3)); const sun=new THREE.DirectionalLight(0xffd8b0,1.2); sun.position.set(-6,10,4); g.add(sun);
  const site=new THREE.Vector3(0,hf(0,-3),-3);
  const ring=new THREE.Mesh(new THREE.RingGeometry(.9,1.0,32),new THREE.MeshBasicMaterial({color:0xe8b07a,transparent:true,opacity:.3,side:THREE.DoubleSide})); ring.rotation.x=-Math.PI/2; ring.position.copy(site).y+=.04; g.add(ring);
  const slots=[[-.3,.2,-.25],[.3,.2,-.25],[-.3,.2,.25],[.3,.2,.25],[0,.55,0],[0,.85,0]].map(a=>new THREE.Vector3(...a));
  const sr=rng(33); const all=[];
  const scatter=(s)=>{ const a=sr()*Math.PI*2, r=3+sr()*9; s.position.set(Math.cos(a)*r, 0, -3+Math.sin(a)*r); s.position.y=hf(s.position.x,s.position.z)+.15; s.rotation.y=sr()*6; };
  for(let i=0;i<10;i++){ const s=roughStone(.2+sr()*.06,1300+i,0x8a8274); scatter(s); g.add(s); all.push(s); }
  for(let i=0;i<5;i++){ const s=hewnStone(40+i); s.userData.hewn=true; scatter(s); g.add(s); all.push(s); }
  all.forEach(s=>s.userData.interact={label:s.userData.hewn?'E · lift the squared stone':'E · lift the stone', can:()=>!G.carry&&!s.userData.placed, act:()=>carryStone(s)});
  // the iron tool
  const tool=new THREE.Group(); const iron=new THREE.MeshStandardMaterial({color:0x6a6e74,metalness:.9,roughness:.35});
  const blade=new THREE.Mesh(new THREE.BoxGeometry(.04,.02,.3),iron); blade.position.z=.15; const handle=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,.25,6),new THREE.MeshStandardMaterial({color:0x4a3020})); handle.rotation.x=Math.PI/2; handle.position.z=-.12;
  tool.add(blade,handle); tool.position.set(2.2,hf(2.2,1)+.03,1); tool.rotation.y=.7; g.add(tool); const glint=new THREE.PointLight(0xc8d8ff,1.2,2.5); glint.position.set(2.2,.5,1); g.add(glint);
  tool.userData.interact={label:'E · take up the iron tool', act:()=>{ narrate([T('Deuteronomy.27.5')]); ui.toast('The tool stays where it lies.'); Audio.thud(.2); }};
  let placed=[]; const fire=flame(); fire.scale.setScalar(4); fire.visible=false; const fireL=new THREE.PointLight(0xff8040,0,8,1.6);
  setArea('altar', g, {fog:new THREE.FogExp2(0x6e6a62,.035), bg:0x6e6a62, walk:(x,z)=>Math.hypot(x,z+3)<14, ground:hf});
  G.pick=[...all,tool];
  G.near=[{pos:()=>site, r:2.4, can:()=>!!G.carry, label:'E · set the stone on the altar', act:async()=>{
    const s=dropCarry(); g.add(s); Audio.thud(.8);
    if(s.userData.hewn){ s.position.copy(site).add(slots[Math.min(placed.length,5)]); ui.toast('The cut face catches the light.');
      await narrate([T('Exodus.20.25')]);
      for(const p of [...placed,s]){ p.userData.placed=false; scatter(p); } s.visible=false; s.userData.placed=true; placed=[]; $('count').textContent='WHOLE STONES 0 / 6'; Audio.thud(1); ui.toast('The altar falls apart. Begin again with whole stones.'); return; }
    s.position.copy(site).add(slots[placed.length]); s.userData.placed=true; placed.push(s); $('count').textContent=`WHOLE STONES ${placed.length} / 6`;
    if(placed.length===6) finish(); }}];
  $('count').textContent='WHOLE STONES 0 / 6';
  player.pos.set(0,0,3.5); player.yaw=0; player.pitch=-.1; Audio.mood({bpm:52,filter:420,wind:.07,pitch:.95});
  G.update=(dt,t)=>{ glint.intensity=1+Math.sin(t*5)*.6; if(fire.visible){ fire.userData.f.scale.y=1+Math.sin(t*14)*.15; fireL.intensity=14+Math.sin(t*11)*4; } checkExit(); };
  (async()=>{ await narrate([{lab:'',title:'Vision · The Altar',text:'Grey ground. Stones everywhere, some broken by hands, some not. Something iron glints in the grass.'},T('Exodus.20.25'),T('Deuteronomy.27.5'),T('Deuteronomy.27.6')]);
    if(G.area==='altar' && placed.length<6) ui.toast('Build the altar on the pale ring from six whole stones. The telescope helps tell cut from uncut.',8000); })();
  async function finish(){ fire.position.copy(site).add(new THREE.Vector3(0,1.0,0)); fireL.position.copy(fire.position).y+=.5; fire.visible=true; g.add(fire,fireL); completeVision('altar','whole'); await narrate([T('Deuteronomy.27.6')]); if(G.area==='altar') spawnExit(g,0,-7.5,0,hf(0,-7.5)); }
}

/* ---------------- VISION 3: the plague in the stones of a house (Leviticus 14:33-48) ---------------- */
function visionHouse(){
  const g=new THREE.Group(); const W=3.5, bw=.78, bh=.6;
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(7,7),new THREE.MeshStandardMaterial({map:floorTex,color:0x8a7a68,roughness:1})); fl.rotation.x=-Math.PI/2; g.add(fl);
  const roof=new THREE.Mesh(new THREE.PlaneGeometry(7.4,7.4),new THREE.MeshStandardMaterial({color:0x2a1c12})); roof.rotation.x=Math.PI/2; roof.position.y=3; g.add(roof);
  for(let i=-3;i<=3;i+=1.5){ const b=new THREE.Mesh(new THREE.BoxGeometry(7.2,.18,.2),new THREE.MeshStandardMaterial({color:0x3a2616})); b.position.set(0,2.9,i); g.add(b); }
  const outside=groundMesh(40,40,10,()=>-.01,(x,z,y,c)=>c.setRGB(.45,.4,.3)); g.add(outside);
  const variants=[1,2,3,4].map(s=>canvasTex(stoneCanvas({w:128,h:128,rows:1,minW:200,maxW:200,base:[96,86,72],vary:30,seed:s*13,gap:2})));
  const blocks=[]; const br=rng(144); const geo=new THREE.BoxGeometry(bw-.03,bh-.03,.34);
  const sides=[ {n:'N',pos:(u,y)=>[u,y,-W],ry:0}, {n:'S',pos:(u,y)=>[u,y,W],ry:Math.PI}, {n:'W',pos:(u,y)=>[-W,y,u],ry:Math.PI/2}, {n:'E',pos:(u,y)=>[W,y,u],ry:-Math.PI/2} ];
  for(const s of sides) for(let r=0;r<5;r++) for(let c=0;c<9;c++){
    const u=-W+bw/2+c*bw+(r%2?bw/2:0); if(u>W-.2) continue; const y=bh/2+r*bh;
    if(s.n==='S' && Math.abs(u)<.75 && r<4) continue; // doorway
    const m=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({map:variants[(br()*4)|0],roughness:.95})); const [x,yy,z]=s.pos(u,y); m.position.set(x,yy,z); m.rotation.y=s.ry; m.userData.side=s; m.userData.row=r; g.add(m); blocks.push(m); }
  // hollow strakes, greenish or reddish, lower than the wall (Lev 14:37)
  const cands=blocks.filter(b=>b.userData.row>=1&&b.userData.row<=3&&b.userData.side.n!=='S'); const infected=[];
  while(infected.length<5){ const b=cands[(br()*cands.length)|0]; if(infected.includes(b)) continue; infected.push(b); b.userData.infected=true;
    b.material=new THREE.MeshStandardMaterial({map:canvasTex(stainCanvas(br()<.5?'rgba(70,130,60,A)':'rgba(140,60,50,A)', 300+infected.length)),roughness:1});
    const inward=new THREE.Vector3(0,0,-1).applyAxisAngle(new THREE.Vector3(0,1,0),b.rotation.y); b.position.addScaledVector(inward,-.06); }
  const lamp=new THREE.PointLight(0xffb070,7,9,1.5); lamp.position.set(0,2.3,0); g.add(lamp); const lf=flame(); lf.scale.setScalar(.5); lf.position.set(0,2.1,0); g.add(lf);
  g.add(new THREE.HemisphereLight(0x9a8a70,0x1a140e,.6)); const doorL=new THREE.PointLight(0xfff0d0,6,6,1.4); doorL.position.set(0,1.6,4.6); g.add(doorL);
  const priest=makeFigure({robe:0xe2dacb,hood:false,skin:0x8a6a50,beard:0x9a9088}); const turban=new THREE.Mesh(new THREE.CylinderGeometry(.16,.15,.14,10),new THREE.MeshStandardMaterial({color:0xf0ead8})); turban.position.set(0,1.02,.01); priest.userData.up.add(turban);
  priest.position.set(0,0,5); priest.rotation.y=Math.PI; g.add(priest);
  let stage='tell'; let removed=[]; const falling=[];
  setArea('house', g, {fog:new THREE.FogExp2(0x0a0806,.05), bg:0x1a1610, walk:(x,z)=>(Math.abs(x)<3.1&&Math.abs(z)<3.1)||(Math.abs(x)<.5&&z<6.2&&z>2.9)||(stage==='done'&&Math.abs(x)<5&&z>3.6&&z<9)});
  for(const b of blocks) b.userData.interact={label:'E · take out this stone', can:()=>stage==='remove'&&!b.userData.out, act:()=>{ b.userData.out=true; removed.push(b); Audio.thud(.6);
    const inward=new THREE.Vector3(0,0,1).applyAxisAngle(new THREE.Vector3(0,1,0),b.rotation.y); falling.push({b,v:inward.multiplyScalar(1.6),vy:1,t:0}); $('count').textContent=`STONES TAKEN OUT ${removed.length}`; }};
  G.pick=blocks;
  G.near=[{pos:()=>priest.position, r:2.4, can:()=>stage==='tell'||stage==='remove', label:'', act:()=>{ if(stage==='tell') tell(); else if(stage==='remove') callPriest(); }}];
  Object.defineProperty(G.near[0],'label',{get:()=>stage==='tell'?'E · tell the priest':'E · call the priest back to look'});
  player.pos.set(0,0,-1.5); player.yaw=Math.PI; player.pitch=0; Audio.mood({bpm:58,filter:280,wind:.02,pitch:.92});
  let pw=null; // priest walk target
  G.update=(dt,t)=>{ lamp.intensity=7+Math.sin(t*9)*.6+Math.sin(t*23)*.3;
    if(pw){ const d=pw.clone().sub(priest.position); d.y=0; const L=d.length(); if(L>.05){ priest.position.addScaledVector(d.normalize(),Math.min(L,dt*1.2)); priest.rotation.y=Math.atan2(d.x,d.z); } else pw=null; }
    for(const f of falling){ if(f.t>1.4){ f.b.visible=false; continue; } f.t+=dt; f.b.position.addScaledVector(f.v,dt); f.vy-=9*dt; f.b.position.y=Math.max(.17,f.b.position.y+f.vy*dt); f.b.rotation.x+=dt*2; }
    checkExit(); };
  (async()=>{ await narrate([{lab:'',title:'Vision · The House',text:'A house of stone, your own. Something is in the walls.'},T('Leviticus.14.34'),T('Leviticus.14.35')]);
    if(stage==='tell') ui.toast('The priest waits at the door.',6000); })();
  async function tell(){ stage='wait'; pw=new THREE.Vector3(0,0,.5);
    await narrate([T('Leviticus.14.37'),T('Leviticus.14.38')]); if(G.area!=='house') return; pw=new THREE.Vector3(0,0,5);
    await fade(1,900); $('toast').style.opacity=0; ui.toast('<span style="letter-spacing:.4em">SEVEN DAYS</span>',3000); await sleep(2200); await fade(0,900);
    await narrate([T('Leviticus.14.39'),T('Leviticus.14.40')]); if(G.area!=='house') return;
    stage='remove'; $('count').textContent='STONES TAKEN OUT 0';
    ui.toast('Find the stones with hollow strakes, greenish or reddish, lower than the wall. E takes a stone out.<br>The telescope (T) shows the walls up close. Call the priest back when the work is done.',10000); }
  async function callPriest(){ stage='judge'; pw=new THREE.Vector3(0,0,.5);
    await narrate([T('Leviticus.14.42')]); if(G.area!=='house') return;
    for(const b of removed){ const n=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:0xbab0a0,roughness:.9})); n.position.copy(b.userData.home||b.position); g.add(n); }
    for(const b of removed){ b.visible=false; }
    const missed=infected.filter(b=>!b.userData.out);
    // re-seat new stones where the old ones were
    removed.forEach(b=>{}); blocks.forEach(b=>{ if(!b.userData.out) b.material.color.set(0xd8d0c0); });
    await fade(1,800); ui.toast('<span style="letter-spacing:.4em">AFTER DAYS</span>',2600); await sleep(1800); await fade(0,800);
    if(missed.length){ for(const b of missed){ b.material.color.set(0x7aa060); b.material.emissive=new THREE.Color(0x0a2a08); } $('count').textContent=`MISSED ${missed.length} OF 5`;
      await narrate([T('Leviticus.14.43'),T('Leviticus.14.44'),T('Leviticus.14.45')]); if(G.area!=='house') return;
      Audio.thud(1); setTimeout(()=>Audio.thud(.8),300); setTimeout(()=>Audio.thud(.9),700);
      for(const b of blocks){ if(b.userData.out) continue; const out=new THREE.Vector3(b.position.x,0,b.position.z).normalize(); falling.push({b,v:out.multiplyScalar(1+Math.random()*2),vy:Math.random()*2,t:-Math.random()*.8}); }
      roof.visible=false; completeVision('house','torn'); ui.toast('The house is broken down and carried out of the city.',6000);
    } else { $('count').textContent='ALL 5 FOUND'; doorL.intensity=12; await narrate([T('Leviticus.14.48')]); completeVision('house','clean'); ui.toast('The house is pronounced clean.',5000); }
    stage='done'; pw=new THREE.Vector3(-2,0,7); spawnExit(g,0,7.5,0); }
  // remember original block homes (for re-seating new stones)
  blocks.forEach(b=>b.userData.home=b.position.clone());
}
