
/* ---------------- shared vision helpers ---------------- */
const smooth=(a,b,x)=>{ const t=clamp((x-a)/(b-a),0,1); return t*t*(3-2*t); };
let exitDoor=null;
function spawnExit(group, x, z, ry=0, y=0){ const d=makeArchDoor(); d.position.set(x,y,z); d.rotation.y=ry; group.add(d); exitDoor=d; ui.toast('A door stands where there was none.'); Audio.chime(330); }
function completeVision(id, outcome){ G.done[id]=outcome; Audio.chime(523); ui.hud(); }
async function returnFromVision(){ if(G.returning) return; G.returning=true; G.frozen=true; narrClear(); await fade(1,800); exitDoor=null; G.loop++; enterHall(true); G.returning=false;
  const n=Object.keys(G.done).length; await fade(0,900);
  ui.toast(n<4 ? `The hallway again. ${['','One mark','Two marks','Three marks'][n]} burn${n===1?'s':''} above the far door.` : 'Four marks burn above the far door. The loop has not broken.', 6000); }
function checkExit(){ if(!exitDoor || G.returning) return; const p=exitDoor.getWorldPosition(tmpV); if(Math.hypot(player.pos.x-p.x, player.pos.z-p.z)<.75) returnFromVision(); }
function groundMesh(w,d,seg,hf,colorFn){ const geo=new THREE.PlaneGeometry(w,d,seg,seg); geo.rotateX(-Math.PI/2); const p=geo.attributes.position; const col=new Float32Array(p.count*3); const c=new THREE.Color();
  for(let i=0;i<p.count;i++){ const x=p.getX(i), z=p.getZ(i); const y=hf(x,z); p.setY(i,y); colorFn(x,z,y,c); col.set([c.r,c.g,c.b],i*3); }
  geo.setAttribute('color',new THREE.BufferAttribute(col,3)); geo.computeVertexNormals(); return new THREE.Mesh(geo,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1,flatShading:true})); }
/* cinematic area dressing: sky dome, mist, lights; the frame loop follows camera + animates */
function dress(g,{sky,mist=[],rim}={}){ const s=makeSky(sky); g.add(s); G.sky=s; for(const m of mist){ const mm=makeMist(m); g.add(mm); G.fx.push(mm.userData.update); } overcastLights(g,rim||{}); return s; }
/* the waters which came down from above stood and rose up upon an heap (Josh 3:16) */
const heapMat=()=>new THREE.ShaderMaterial({uniforms:{uTime:{value:0}},transparent:true,side:THREE.DoubleSide,
  vertexShader:`varying vec2 vUv; varying vec3 vN; varying vec3 vW; uniform float uTime;
    float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
    void main(){ vUv=uv; vec3 p=position; float y=uv.y; 
      p.z += -pow(1.-y,2.)*3.2 + sin(p.x*.25)*.6*(1.-y);       // the wall leans over at its foot, a standing heap
      p.z += (n(vec2(p.x*.6, y*6.-uTime*1.4))-.5)*.7 + sin(p.x*1.7+uTime*1.1+y*9.)*.08;
      p.y += (n(vec2(p.x*.3,uTime*.3))-.5)*.4*y;
      vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*vec3(0.,.35,1.)); gl_Position=projectionMatrix*viewMatrix*w; }`,
  fragmentShader:`varying vec2 vUv; varying vec3 vW; varying vec3 vN; uniform float uTime;
    float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
    float fbm(vec2 p){ float s=0.,a=.5; for(int i=0;i<4;i++){ s+=a*n(p); p*=2.1; a*=.5; } return s; }
    void main(){ vec2 uv=vUv; float flow=fbm(vec2(uv.x*22., uv.y*5.-uTime*.9)); float streak=fbm(vec2(uv.x*60., uv.y*2.-uTime*1.6));
      vec3 deep=vec3(.025,.06,.07), mid=vec3(.08,.17,.19), lite=vec3(.42,.5,.52);
      vec3 c=mix(deep,mid,flow*.9+uv.y*.3);
      c+=lite*pow(streak,3.)*.9;                                  // ropes of water sliding down the face
      float foam=smoothstep(.55,.85,fbm(vec2(uv.x*30.,uv.y*14.-uTime*2.2)))*(smoothstep(.25,.0,uv.y)+smoothstep(.86,1.,uv.y)*.8);
      c=mix(c,vec3(.82,.86,.86),foam);
      vec3 V=normalize(cameraPosition-vW); float fr=pow(1.-max(dot(normalize(vN),V),0.),3.); c+=vec3(.5,.56,.6)*fr*.35;
      float a=.93*smoothstep(0.,.06,uv.y)*smoothstep(0.,.04,min(uv.x,1.-uv.x));
      gl_FragColor=vec4(c,a); }`});
const riverMat=()=>new THREE.ShaderMaterial({uniforms:{uTime:{value:0}},transparent:true,
  vertexShader:`varying vec2 vUv; varying vec3 vW; void main(){ vUv=uv; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
  fragmentShader:`varying vec2 vUv; varying vec3 vW; uniform float uTime; float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
    void main(){ vec2 p=vW.xz; float r=n(p*.9+vec2(0.,uTime*.6))*.6+n(p*2.3-vec2(uTime*.4,uTime*.9))*.4; vec3 c=mix(vec3(.03,.07,.08),vec3(.2,.27,.29),pow(r,2.)); c+=vec3(.8)*smoothstep(.82,.95,r)*.5; gl_FragColor=vec4(c,.92); }`});
/* ---------------- VISION 1: the Jordan crossing (Joshua 3-4) ---------------- */
function visionJordan(){
  const g=new THREE.Group(); const N=makeNoise(31);
  const hf=(x,z)=>{ const ax=Math.abs(x); const bank=smooth(5.5,10.5,ax+(N.n2(z*.12+9,1.7)-.5)*2.5); return bank*(1.05+N.fbm(x*.07+3,z*.07)*1.1) + (N.fbm(x*.35,z*.35)-.5)*.22*(1-bank) + Math.max(0,ax-12.5)*.3 + (N.n2(x*1.6,z*1.6)-.5)*.05; };
  // the riverbed: wet cobbles and silt in the bed, mud and scrub on the banks
  g.add(terrain({size:46, seg:IS_MOBILE?90:130, hf, kind:'cobbles', rep:22, bump:.05, colorFn:(x,z,y,c)=>{ const bed=1-smooth(.15,.9,y); const n=N.fbm(x*.2,z*.2); c.setRGB(.36+n*.12-bed*.14,.34+n*.1-bed*.12,.3+n*.08-bed*.1); }}));
  // standing pools in the hollows of the bed
  const pm=Object.assign(new THREE.MeshStandardMaterial({color:0x10181c,roughness:.04,metalness:.2,transparent:true,opacity:.85}),{envMap:envTex(),envMapIntensity:.9});
  const pr0=rng(91); for(let i=0;i<14;i++){ const x=(pr0()-.5)*9, z=-11+pr0()*22; if(Math.hypot(x,z+3)<2.2) continue; const p=new THREE.Mesh(cache('pool',()=>{ const c=new THREE.CircleGeometry(1,20); c.rotateX(-Math.PI/2); return c; }),pm); p.scale.set(.4+pr0()*.9,1,.25+pr0()*.6); p.rotation.y=pr0()*3; p.position.set(x,hf(x,z)+.02,z); g.add(p); }
  // the heap of the waters upstream (Josh 3:16), held back as a dark, foaming wall
  const wm=heapMat(); wm.userData.swColor='#24474e'; const heap=new THREE.Mesh(new THREE.PlaneGeometry(30,9,90,40),wm); heap.position.set(0,4.1,-15.5); g.add(heap);
  const rv=riverMat(); rv.userData.swColor='#18302f'; const up=new THREE.Mesh(new THREE.PlaneGeometry(30,40),rv); up.rotation.x=-Math.PI/2; up.position.set(0,8.5,-36); g.add(up);
  // mossy boulders and bank stones
  const br=rng(5); for(let i=0;i<34;i++){ const x=(br()<.5?-1:1)*(7+br()*8), z=-13+br()*28; const b=boulder(.35+br()*1.1,i*3+1,'moss',0xb8b8a8); b.position.set(x,hf(x,z)-.1,z); b.rotation.set(br()*.4,br()*6,br()*.4); g.add(b); }
  for(let i=0;i<26;i++){ const x=(br()-.5)*12, z=-12+br()*26; if(Math.hypot(x,z+3)<2.4) continue; const b=boulder(.12+br()*.3,i*5+2,'basalt',0x9a968e); b.position.set(x,hf(x,z)-.03,z); g.add(b); }
  // the ark of the covenant borne by four priests, standing firm on dry ground in the midst of Jordan (Josh 3:17)
  const ark=makeArk(); const gy=hf(0,-3); ark.position.set(0,gy+1.47-.08,-3); g.add(ark); const figs=[];
  const px=ark.userData.poleX;
  for(const sx of [-1,1]) for(const sz of [-1,1]){ const p=makePerson({dress:'linen', head:'turban', pose:'carry', poleX:-sx*.17, mud:true, seed:11+figs.length*3, beard:[0x2a1c12,0x3a2a1a,0x5a5048,0x1a1410][figs.length]});
    p.position.set(sx*(px+.17),hf(sx*(px+.17),-3+sz*1.15),-3+sz*1.15); g.add(p); figs.push(p); }
  // the people passing over on dry ground, carrying their goods
  const people=[]; const pr=rng(77); const wool=[0x9a7e60,0x86705a,0xa88a68,0x7a6a5a,0xb09878,0x8e7660];
  for(let i=0;i<10;i++){ const f=makePerson({dress:'wool', color:wool[i%6], head:'headcloth', hoodColor:[0xb8ad98,0x8a7a62,0xc8bca4][i%3], pose:i%3?'stand':'hold', seed:30+i, h:1.62+pr()*.2, beard:i%4===3?null:0x2a1c12}); f.userData.walk=true; f.userData.sp=.55+pr()*.35; f.position.set(-14+pr()*28,0,5.5+pr()*6.5); f.rotation.y=Math.PI/2; g.add(f); people.push(f); }
  // twelve stones out of the place where the priests' feet stood firm
  const stones=[]; const sr=rng(12);
  for(let i=0;i<12;i++){ const s=boulder(.17+sr()*.06,900+i,'basalt',0xa89c8a); const a=sr()*Math.PI*2, r=1.6+sr()*2.3; s.position.set(Math.cos(a)*r, 0, -3+Math.sin(a)*r); s.position.y=hf(s.position.x,s.position.z)+.1; g.add(s);
    s.userData.interact={label:'E · take up a stone upon the shoulder', can:()=>!G.carry&&!s.userData.placed, act:()=>carryStone(s)}; stones.push(s); }
  // Gilgal, the lodging place, on the far bank
  const gil=new THREE.Vector3(11.5,hf(11.5,0),0);
  const ring=new THREE.Mesh(new THREE.RingGeometry(1,1.15,40),new THREE.MeshBasicMaterial({color:0xe8d29a,transparent:true,opacity:.3,side:THREE.DoubleSide,fog:false})); ring.rotation.x=-Math.PI/2; ring.position.copy(gil).y+=.05; g.add(ring);
  const slots=[]; for(let i=0;i<7;i++){ const a=i/7*Math.PI*2; slots.push(new THREE.Vector3(Math.cos(a)*.5,.14,Math.sin(a)*.5)); } for(let i=0;i<4;i++){ const a=i/4*Math.PI*2+.3; slots.push(new THREE.Vector3(Math.cos(a)*.25,.42,Math.sin(a)*.25)); } slots.push(new THREE.Vector3(0,.68,0));
  let placed=0;
  setArea('jordan', g, {fog:new THREE.FogExp2(0x8e979b,.034), bg:0x8e979b, walk:(x,z)=>x>-14&&x<14&&z>-12.5&&z<14, ground:hf});
  dress(g,{sky:{top:0x4f5a63,hor:0x9aa3a7,cloud:0x6d767c,sun:[.5,.3,-1],shaft:.55},
    mist:[{count:22,radius:20,y:[.2,1.3],size:[6,12],opacity:.28},{count:20,center:[0,-13.6],spread:[28,3],y:[.3,3.5],size:[3,7],rise:.6,color:0xe4eaec,opacity:.45}],
    rim:{rimPos:[6,9,-14],hemi:1.25,rimI:1.8}});
  G.figs.push(...figs,...people);
  G.pick=stones;
  G.near=[{pos:()=>gil, r:2.6, can:()=>!!G.carry, label:'E · leave the stone in the lodging place', act:()=>{
    const s=dropCarry(); g.add(s); s.position.copy(gil).add(slots[placed]); s.userData.placed=true; placed++; Audio.thud(.7); $('count').textContent=`STONES ${placed} / 12`;
    if(placed===12) finish(); }}];
  $('count').textContent='STONES 0 / 12';
  player.pos.set(-3,0,4); player.yaw=-Math.PI*.12; player.pitch=-.05;
  Audio.mood({bpm:50,filter:600,wind:.05,pitch:1.1});
  G.update=(dt,t)=>{ wm.uniforms.uTime.value=t; rv.uniforms.uTime.value=t; for(const f of people){ f.position.x+=f.userData.sp*dt*.9; if(f.position.x>15) f.position.x=-15; f.position.y=hf(f.position.x,f.position.z); } checkExit(); };
  (async()=>{ await narrate([{lab:'SCENE',title:'Vision · The Jordan',text:'The river has stopped. The bed is dry under bare feet.'},T('Joshua.3.16'),T('Joshua.3.17'),T('Joshua.4.3'),T('Joshua.4.5')]);
    if(G.area==='jordan' && placed<12) ui.toast('Twelve stones lie where the priests stand. Carry each across to the lodging place on the far bank (the pale ring). Shift: hurry.',8000); })();
  async function finish(){ completeVision('jordan','memorial'); await narrate([T('Joshua.4.20'),T('Joshua.4.21'),T('Joshua.4.22'),T('Joshua.4.7')]); if(G.area==='jordan') spawnExit(g,13,4.5,-Math.PI/2,hf(13,4.5)); }
}

/* ---------------- VISION 2: the altar of whole stones (Exodus 20:25; Deut 27:5-6) ---------------- */
function visionAltar(){
  const g=new THREE.Group(); const N=makeNoise(57);
  const hf=(x,z)=>{ const d=Math.hypot(x,z+3); const far=smooth(9,30,d); return (N.fbm(x*.05+2,z*.05)-.5)*2.6*smooth(4,12,d) + N.ridge(x*.025+7,z*.025+1)*far*far*16 + (N.fbm(x*.4,z*.4)-.5)*.18; };
  g.add(terrain({size:90, seg:IS_MOBILE?100:140, hf, kind:'moss', rep:26, bump:.05, colorFn:(x,z,y,c)=>{ const n=N.fbm(x*.15,z*.15); const hi=smooth(2,10,y); c.setRGB(.55+n*.25+hi*.15,.56+n*.22+hi*.12,.5+n*.15+hi*.14); }}));
  // weathered outcrops of basalt in the moorland
  const br=rng(19); for(let i=0;i<46;i++){ const a=br()*Math.PI*2, r=8+br()*26; const x=Math.cos(a)*r, z=-3+Math.sin(a)*r; const b=boulder(.3+br()*(r>16?2.6:1.1),i*7+3,br()<.5?'moss':'basalt',0xa8a8a0); b.position.set(x,hf(x,z)-.15,z); b.rotation.set(br()*.5,br()*6,br()*.5); g.add(b); }
  const site=new THREE.Vector3(0,hf(0,-3),-3);
  const ring=new THREE.Mesh(new THREE.RingGeometry(.9,1.0,32),new THREE.MeshBasicMaterial({color:0xe8b07a,transparent:true,opacity:.3,side:THREE.DoubleSide})); ring.rotation.x=-Math.PI/2; ring.position.copy(site).y+=.04; g.add(ring);
  const slots=[[-.3,.2,-.25],[.3,.2,-.25],[-.3,.2,.25],[.3,.2,.25],[0,.55,0],[0,.85,0]].map(a=>new THREE.Vector3(...a));
  const sr=rng(33); const all=[];
  const scatter=(s)=>{ const a=sr()*Math.PI*2, r=3+sr()*9; s.position.set(Math.cos(a)*r, 0, -3+Math.sin(a)*r); s.position.y=hf(s.position.x,s.position.z)+.15; s.rotation.y=sr()*6; };
  for(let i=0;i<10;i++){ const s=boulder(.2+sr()*.06,1300+i,'basalt',0xb0a896); scatter(s); g.add(s); all.push(s); }
  for(let i=0;i<5;i++){ const s=hewnBlock(40+i); s.userData.hewn=true; scatter(s); g.add(s); all.push(s); }
  all.forEach(s=>s.userData.interact={label:s.userData.hewn?'E · lift the squared stone':'E · lift the stone', can:()=>!G.carry&&!s.userData.placed, act:()=>carryStone(s)});
  // the iron tool
  const tool=new THREE.Group(); const iron=Object.assign(new THREE.MeshStandardMaterial({color:0x7a7e84,metalness:.95,roughness:.32}),{envMap:envTex(),envMapIntensity:1});
  const blade=new THREE.Mesh(new THREE.LatheGeometry([[.0,.0],[.014,.01],[.016,.18],[.022,.26],[.002,.3]].map(([r,y])=>new THREE.Vector2(r,y)),6),iron); blade.scale.set(1.6,1,.45); blade.rotation.x=Math.PI/2; blade.position.z=0;
  const handle=new THREE.Mesh(new THREE.LatheGeometry([[.0,0],[.02,.01],[.022,.12],[.019,.22],[.024,.24],[.0,.25]].map(([r,y])=>new THREE.Vector2(r,y)),10),pmat('wood',{color:0x8a6a48,key:'tool'})); handle.rotation.x=-Math.PI/2; handle.position.z=0;
  tool.add(blade,handle); tool.position.set(2.2,hf(2.2,1)+.03,1); tool.rotation.y=.7; g.add(tool); const glint=new THREE.PointLight(0xc8d8ff,1.2,2.5); glint.position.set(2.2,.5,1); g.add(glint);
  tool.userData.interact={label:'E · take up the iron tool', act:()=>{ narrate([T('Deuteronomy.27.5')]); ui.toast('The tool stays where it lies.'); Audio.thud(.2); }};
  let placed=[]; const fire=flame(); fire.scale.setScalar(4); fire.visible=false; const fireL=new THREE.PointLight(0xff8040,0,8,1.6);
  setArea('altar', g, {fog:new THREE.FogExp2(0x7c858a,.03), bg:0x7c858a, walk:(x,z)=>Math.hypot(x,z+3)<14, ground:hf});
  dress(g,{sky:{top:0x454e57,hor:0x8a9397,cloud:0x5f686e,sun:[-.6,.28,-1],shaft:.6}, mist:[{count:30,radius:24,y:[.1,1.4],size:[7,14],opacity:.3,center:[0,-3]}], rim:{rimPos:[-8,8,-14],hemi:1.1,rimI:1.7}});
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
  (async()=>{ await narrate([{lab:'SCENE',title:'Vision · The Altar',text:'Grey ground. Stones everywhere, some broken by hands, some not. Something iron glints in the grass.'},T('Exodus.20.25'),T('Deuteronomy.27.5'),T('Deuteronomy.27.6')]);
    if(G.area==='altar' && placed.length<6) ui.toast('Build the altar on the pale ring from six whole stones. The telescope helps tell cut from uncut.',8000); })();
  async function finish(){ fire.position.copy(site).add(new THREE.Vector3(0,1.0,0)); fireL.position.copy(fire.position).y+=.5; fire.visible=true; g.add(fire,fireL); completeVision('altar','whole'); await narrate([T('Deuteronomy.27.6')]); if(G.area==='altar') spawnExit(g,0,-7.5,0,hf(0,-7.5)); }
}

/* ---------------- VISION 3: the plague in the stones of a house (Leviticus 14:33-48) ---------------- */
function visionHouse(){
  const g=new THREE.Group(); const W=3.5, bw=.78, bh=.6;
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(7,7),pmat('soil',{color:0xa89480,rep:3,key:'hfloor'})); fl.rotation.x=-Math.PI/2; g.add(fl);
  const roof=new THREE.Mesh(new THREE.PlaneGeometry(7.4,7.4),pmat('wood',{color:0x5a4430,rep:4,side:THREE.DoubleSide,key:'roof'})); roof.rotation.x=Math.PI/2; roof.position.y=3; g.add(roof);
  for(let i=-3;i<=3;i+=1.5){ const b=new THREE.Mesh(cache('beam',()=>{ const c=new THREE.CylinderGeometry(.1,.12,7.2,9,4); const p=c.attributes.position; for(let k=0;k<p.count;k++) p.setX(k,p.getX(k)*(1+Math.sin(p.getY(k)*3+k)*.04)); c.computeVertexNormals(); c.rotateZ(Math.PI/2); return c; }),pmat('wood',{color:0x6a5038,key:'beam'})); b.position.set(0,2.88,i); b.rotation.x=i; g.add(b); }
  const NO=makeNoise(5); const outside=terrain({size:46,seg:60,hf:(x,z)=>Math.max(-.01,(NO.fbm(x*.08,z*.08)-.45)*1.4*smooth(5,12,Math.hypot(x,z)))-.01,kind:'soil',rep:14}); g.add(outside);
  const blocks=[]; const br=rng(144); const geos=[0,1,2,3].map(v=>{ const q=new RoundedBoxGeometry(bw-.03,bh-.03,.34,3,.05); const p=q.attributes.position; const Nn=makeNoise(300+v);
    for(let i=0;i<p.count;i++){ const x=p.getX(i),y=p.getY(i),z=p.getZ(i); const d=(Nn.fbm(x*6+v*3,y*6+z*4)-.5)*.05; p.setXYZ(i,x*(1+d*.4),y*(1+d*.5),z+(z>0?d:0)); } q.computeVertexNormals(); q.userData.keep=false; return q; }); const geo=geos[0]; const blockM=[0,1,2,3].map(i=>pmat('block',{color:[0xe2dccf,0xd6cfc0,0xe8e2d4,0xccc4b4][i],bump:.03,key:'hb'+i})); const plasterM=pmat('plaster',{color:0xe8e0d2,bump:.02,key:'plas'}); const plagueM=pmat('mildew',{color:0xffffff,bump:.04,key:'plague'}); const replasterSick=pmat('mildew',{color:0xd8e8c8,bump:.03,key:'plague2'});
  const sides=[ {n:'N',pos:(u,y)=>[u,y,-W],ry:0}, {n:'S',pos:(u,y)=>[u,y,W],ry:Math.PI}, {n:'W',pos:(u,y)=>[-W,y,u],ry:Math.PI/2}, {n:'E',pos:(u,y)=>[W,y,u],ry:-Math.PI/2} ];
  for(const s of sides) for(let r=0;r<5;r++) for(let c=0;c<9;c++){
    const u=-W+bw/2+c*bw+(r%2?bw/2:0); if(u>W-.2) continue; const y=bh/2+r*bh;
    if(s.n==='S' && Math.abs(u)<.75 && r<4) continue; // doorway
    const m=new THREE.Mesh(geos[(br()*4)|0],blockM[(br()*4)|0]); const [x,yy,z]=s.pos(u,y); m.position.set(x,yy,z); m.rotation.y=s.ry; m.userData.side=s; m.userData.row=r; g.add(m); blocks.push(m); }
  // hollow strakes, greenish or reddish, lower than the wall (Lev 14:37)
  const cands=blocks.filter(b=>b.userData.row>=1&&b.userData.row<=3&&b.userData.side.n!=='S'); const infected=[];
  while(infected.length<5){ const b=cands[(br()*cands.length)|0]; if(infected.includes(b)) continue; infected.push(b); b.userData.infected=true;
    b.material=plagueM;
    const inward=new THREE.Vector3(0,0,-1).applyAxisAngle(new THREE.Vector3(0,1,0),b.rotation.y); b.position.addScaledVector(inward,-.06); }
  const lamp=new THREE.PointLight(0xffc890,7,9,1.5); lamp.position.set(0,2.3,0); g.add(lamp); const doorFill=new THREE.PointLight(0xffd8a8,2.6,4.5,1.6); doorFill.position.set(0,1.9,2.6); g.add(doorFill); const lf=flame(); lf.scale.setScalar(.5); lf.position.set(0,2.1,0); g.add(lf);
  const clay=new THREE.Mesh(new THREE.LatheGeometry([[0,0],[.07,.01],[.1,.04],[.09,.07],[.03,.08]].map(([r,y])=>new THREE.Vector2(r,y)),16),pmat('soil',{color:0xb07a50,key:'clay'})); clay.position.set(0,2.02,0); g.add(clay);
  for(const sx of [-1,1]){ const ch=new THREE.Mesh(cache('chain',()=>new THREE.CylinderGeometry(.004,.004,.86,4)),goldMat()); ch.position.set(sx*.05,2.45,0); g.add(ch); }
  g.add(new THREE.HemisphereLight(0x9a8a70,0x1a140e,.6)); const hsky=makeSky({top:0x46505a,hor:0x8a9296,shaft:.3}); g.add(hsky); { const mm=makeMist({count:14,radius:14,center:[0,12],y:[.2,1.2],opacity:.3}); g.add(mm); G._houseMist=mm; } const doorL=new THREE.PointLight(0xe8eef2,3.5,7,1.4); doorL.position.set(-.8,2.6,6.2); g.add(doorL);
  // Lev 14 names only "the priest"; dressed here in the high priest's garments of Ex 28 (switch dress:'linen' for an ordinary priest)
  const priest=makePerson({dress:'high', head:'turban', pose:'inspect', beard:0x8a8278, seed:7});
  priest.position.set(0,0,5); priest.rotation.y=Math.PI; g.add(priest);
  let stage='tell'; let removed=[]; const falling=[];
  setArea('house', g, {fog:new THREE.FogExp2(0x2a2c2c,.045), bg:0x2a2c2c, walk:(x,z)=>(Math.abs(x)<3.1&&Math.abs(z)<3.1)||(Math.abs(x)<.5&&z<6.2&&z>2.9)||(stage==='done'&&Math.abs(x)<5&&z>3.6&&z<9)});
  for(const b of blocks) b.userData.interact={label:'E · take out this stone', can:()=>stage==='remove'&&!b.userData.out, act:()=>{ b.userData.out=true; removed.push(b); Audio.thud(.6);
    const inward=new THREE.Vector3(0,0,1).applyAxisAngle(new THREE.Vector3(0,1,0),b.rotation.y); falling.push({b,v:inward.multiplyScalar(1.6),vy:1,t:0}); $('count').textContent=`STONES TAKEN OUT ${removed.length}`; }};
  G.sky=hsky; if(G._houseMist){ G.fx.push(G._houseMist.userData.update); G._houseMist=null; } G.figs.push(priest);
  G.pick=blocks;
  G.near=[{pos:()=>priest.position, r:2.4, can:()=>stage==='tell'||stage==='remove', label:'', act:()=>{ if(stage==='tell') tell(); else if(stage==='remove') callPriest(); }}];
  Object.defineProperty(G.near[0],'label',{get:()=>stage==='tell'?'E · tell the priest':'E · call the priest back to look'});
  player.pos.set(0,0,-1.5); player.yaw=Math.PI; player.pitch=0; Audio.mood({bpm:58,filter:280,wind:.02,pitch:.92});
  let pw=null; // priest walk target
  G.update=(dt,t)=>{ lamp.intensity=7+Math.sin(t*9)*.6+Math.sin(t*23)*.3;
    priest.userData.walk=!!pw; if(pw){ const d=pw.clone().sub(priest.position); d.y=0; const L=d.length(); if(L>.05){ priest.position.addScaledVector(d.normalize(),Math.min(L,dt*1.2)); priest.rotation.y=Math.atan2(d.x,d.z); } else pw=null; }
    for(const f of falling){ if(f.t>1.4){ f.b.visible=false; continue; } f.t+=dt; f.b.position.addScaledVector(f.v,dt); f.vy-=9*dt; f.b.position.y=Math.max(.17,f.b.position.y+f.vy*dt); f.b.rotation.x+=dt*2; }
    checkExit(); };
  (async()=>{ await narrate([{lab:'SCENE',title:'Vision · The House',text:'A house of stone, your own. Something is in the walls.'},T('Leviticus.14.34'),T('Leviticus.14.35')]);
    if(stage==='tell') ui.toast('The priest waits at the door.',6000); })();
  async function tell(){ stage='wait'; pw=new THREE.Vector3(0,0,.5);
    await narrate([T('Leviticus.14.37'),T('Leviticus.14.38')]); if(G.area!=='house') return; pw=new THREE.Vector3(0,0,5);
    await fade(1,900); $('toast').style.opacity=0; ui.toast('<span style="letter-spacing:.4em">SEVEN DAYS</span>',3000); await sleep(2200); await fade(0,900);
    await narrate([T('Leviticus.14.39'),T('Leviticus.14.40')]); if(G.area!=='house') return;
    stage='remove'; $('count').textContent='STONES TAKEN OUT 0';
    ui.toast('Find the stones with hollow strakes, greenish or reddish, lower than the wall. E takes a stone out.<br>The telescope (T) shows the walls up close. Call the priest back when the work is done.',10000); }
  async function callPriest(){ stage='judge'; pw=new THREE.Vector3(0,0,.5);
    await narrate([T('Leviticus.14.42')]); if(G.area!=='house') return;
    for(const b of removed){ const n=new THREE.Mesh(geo,plasterM); n.position.copy(b.userData.home||b.position); n.rotation.y=b.rotation.y; g.add(n); }
    for(const b of removed){ b.visible=false; }
    const missed=infected.filter(b=>!b.userData.out);
    // re-seat new stones where the old ones were
    removed.forEach(b=>{}); blocks.forEach(b=>{ if(!b.userData.out) b.material=b.userData.infected?replasterSick:plasterM; });
    await fade(1,800); ui.toast('<span style="letter-spacing:.4em">AFTER DAYS</span>',2600); await sleep(1800); await fade(0,800);
    if(missed.length){ for(const b of missed){ b.material=plagueM; } $('count').textContent=`MISSED ${missed.length} OF 5`;
      await narrate([T('Leviticus.14.43'),T('Leviticus.14.44'),T('Leviticus.14.45')]); if(G.area!=='house') return;
      Audio.thud(1); setTimeout(()=>Audio.thud(.8),300); setTimeout(()=>Audio.thud(.9),700);
      for(const b of blocks){ if(b.userData.out) continue; const out=new THREE.Vector3(b.position.x,0,b.position.z).normalize(); falling.push({b,v:out.multiplyScalar(1+Math.random()*2),vy:Math.random()*2,t:-Math.random()*.8}); }
      roof.visible=false; completeVision('house','torn'); ui.toast('The house is broken down and carried out of the city.',6000);
    } else { $('count').textContent='ALL 5 FOUND'; doorL.intensity=12; await narrate([T('Leviticus.14.48')]); completeVision('house','clean'); ui.toast('The house is pronounced clean.',5000); }
    stage='done'; pw=new THREE.Vector3(-2,0,7); spawnExit(g,0,7.5,0); }
  // remember original block homes (for re-seating new stones)
  blocks.forEach(b=>b.userData.home=b.position.clone());
}
