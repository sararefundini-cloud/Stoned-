
/* ---------------- shared vision helpers ---------------- */
const smooth=(a,b,x)=>{ const t=clamp((x-a)/(b-a),0,1); return t*t*(3-2*t); };
let exitDoor=null;
const PLACE_NAME={jordan:'the Jordan',altar:'the altar',house:'the house',stones:'the stones'};
function bearingTo(x,z){ const dx=x-player.pos.x, dz=z-player.pos.z, d=Math.hypot(dx,dz); let r=Math.atan2(-dx,-dz)-player.yaw; r=((r+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;
  return {d, dir:Math.abs(r)<.5?'straight ahead':Math.abs(r)>2.4?'behind you':r>0?'to your left':'to your right', steps:Math.round(d/.8)}; }
// a lit circle: soft additive gold glow + brighter ring + warm light; brighter while a stone is carried
function litCircle(g,pos,{inner=1,outer=1.18,glowR=2.3,color=0xf4d793,tint=[244,215,147],lightColor=0xffe0a0}={}){ const hi=tint.map(v=>Math.round(v+(255-v)*.55));
  const ring=new THREE.Mesh(new THREE.RingGeometry(inner,outer,48),new THREE.MeshBasicMaterial({color,transparent:true,opacity:.5,side:THREE.DoubleSide,fog:false})); ring.rotation.x=-Math.PI/2; ring.position.copy(pos).y+=.05; g.add(ring);
  const c=document.createElement('canvas'); c.width=c.height=128; const x=c.getContext('2d'); const gr=x.createRadialGradient(64,64,4,64,64,62); gr.addColorStop(0,`rgba(${hi},.95)`); gr.addColorStop(.35,`rgba(${tint},.45)`); gr.addColorStop(1,`rgba(${tint},0)`); x.fillStyle=gr; x.fillRect(0,0,128,128);
  const glow=new THREE.Mesh(new THREE.CircleGeometry(glowR,48),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,opacity:.45,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,side:THREE.DoubleSide})); glow.rotation.x=-Math.PI/2; glow.position.copy(pos).y+=.08; g.add(glow);
  const light=new THREE.PointLight(lightColor,1.4,7,1.6); light.position.copy(pos).y+=1.2; g.add(light); let k=0;
  return { update(dt,t){ k+=((G.carry?1:0)-k)*Math.min(1,dt*3); const p=.5+.5*Math.sin(t*2.2); glow.material.opacity=.28+.16*p+.4*k*(.7+.3*p); ring.material.opacity=.42+.22*p+.3*k; light.intensity=1.1+.5*p+2.6*k; } }; }
function spawnExit(group, x, z, ry=0, y=0){ const d=makeArchDoor(); d.position.set(x,y,z); d.rotation.y=ry; group.add(d); exitDoor=d;
  const lit=new THREE.PointLight(0xffe2b0,9,8,1.5); lit.position.set(0,1.55,.55); d.add(lit);
  ui.toast('A door stands where there was none. Walk through it to return to the hallway.',12000); Audio.chime(330); }
// spawn a lit door a few steps in front of the player (never behind a far hill, never delayed)
function spawnExitAhead(group, hf, avoid){
  const tryAt=(dist,ang)=>{ const a=player.yaw+ang; return {x:player.pos.x-Math.sin(a)*dist, z:player.pos.z-Math.cos(a)*dist}; };
  const ok=(x,z)=>{ if(G.walk && !G.walk(x,z)) return false; if(avoid && Math.hypot(x-avoid.x,z-avoid.z)<2.3) return false; return true; };
  let x,z,found=false;
  for(const [dist,ang] of [[3.2,0],[3.8,0],[4.4,0],[3.4,.45],[3.4,-.45],[4.2,.7],[4.2,-.7],[2.8,1.0],[2.8,-1.0],[5.0,0]]){
    const p=tryAt(dist,ang); if(ok(p.x,p.z)){ x=p.x; z=p.z; found=true; break; } }
  if(!found){ const p=tryAt(3.2,0); x=p.x; z=p.z; }
  const y=typeof hf==='function'?hf(x,z):0;
  const ry=Math.atan2(player.pos.x-x, player.pos.z-z);
  spawnExit(group,x,z,ry,y);
  return exitDoor;
}
function completeVision(id, outcome){ G.done[id]=outcome; Audio.chime(523); ui.hud(); }
async function returnFromVision(){ if(G.returning) return; G.returning=true; G.frozen=true; narrClear(); await fade(1,800); exitDoor=null; G.loop++; enterHall(true); G.returning=false;
  const n=Object.keys(G.done).length; await fade(0,900);
  const list=['jordan','altar','house','stones'].filter(k=>G.done[k]).map(k=>PLACE_NAME[k]).join(', ');
  const sp=byInput('Space menu','TOOLS button');
  const text = G.merged ? `Open Tools (${sp}), choose Telescope (zoom in) and look at the glowing stone high in the hallway bend.`
    : n<4 ? `You've finished ${n} of 4 places: ${list}. Open the kaleidoscope (${sp}) and turn it until a new pattern holds. The door at the end of the hall will lead there. Each pattern points the door to a different place.`
    : `You've finished all 4 places: ${list}. Open the kaleidoscope (${sp}) and turn it until the four become one. Then use the telescope (${sp}) on the glowing stone high in the hallway bend.`;
  seqId++; if(narrSkip) narrSkip(); narrate([{lab:'',title:'The hallway again',text}],{stay:true}); }
function checkExit(){ if(!exitDoor || G.returning) return; const p=exitDoor.getWorldPosition(tmpV); if(Math.hypot(player.pos.x-p.x, player.pos.z-p.z)<1.2) returnFromVision(); }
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
  
  // the lodging place is lit: a soft gold glow that brightens while a stone is carried
  const lit=litCircle(g,gil,{color:0x9cd0ff,tint:[130,196,255],lightColor:0x9cc8ff}); /*
  const gtex=(()=>{ const c=document.createElement('canvas'); c.width=c.height=128; const x=c.getContext('2d'); const gr=x.createRadialGradient(64,64,4,64,64,62); gr.addColorStop(0,'rgba(255,236,190,.95)'); gr.addColorStop(.35,'rgba(244,215,147,.45)'); gr.addColorStop(1,'rgba(244,215,147,0)'); x.fillStyle=gr; x.fillRect(0,0,128,128); return new THREE.CanvasTexture(c); })();
  const glow=new THREE.Mesh(new THREE.CircleGeometry(2.3,48),new THREE.MeshBasicMaterial({map:gtex,transparent:true,opacity:.45,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,side:THREE.DoubleSide})); glow.rotation.x=-Math.PI/2; glow.position.copy(gil).y+=.08; g.add(glow);
  const glowL=new THREE.PointLight(0xffe0a0,1.4,7,1.6); glowL.position.copy(gil).y+=1.2; g.add(glowL); let glowK=0; */
  // the opening passage unfolds as the stones are gathered (verbatim KJV, in order)
  // memorial: Joshua 4 unfolds as each stone is set in the blue-lit lodging place (verbatim KJV, TEXT-labelled)
  const PLACE_VERSES={1:'Joshua.4.3',2:'Joshua.4.5',3:'Joshua.4.6',4:'Joshua.4.7',5:'Joshua.4.8',6:'Joshua.4.9',9:'Joshua.4.18'};
  G.passage=[]; G.jPlaced=0;
  const jShow=items=>{ G.passage.push(...items.filter(x=>x.lab==='TEXT')); seqId++; if(narrSkip) narrSkip(); narrate(items,{stay:true}); };
  const jReveal=n=>{ if(G.area==='jordan' && PLACE_VERSES[n]) jShow([T(PLACE_VERSES[n])]); };
  G.showPassage=()=>{ seqId++; if(narrSkip) narrSkip(); narrate(G.passage.slice(),{stay:true}); };
  // twelve stones stand upright in a row at Gilgal, a memorial (not a pile)
  const slots=[]; for(let i=0;i<12;i++){ const z=(i-5.5)*.42; slots.push(new THREE.Vector3(z*z*.07-.3, .3, z)); }
  let placed=0;
  setArea('jordan', g, {fog:new THREE.FogExp2(0x8e979b,.034), bg:0x8e979b, walk:(x,z)=>x>-14&&x<14&&z>-12.5&&z<14, ground:hf});
  dress(g,{sky:{top:0x4f5a63,hor:0x9aa3a7,cloud:0x6d767c,sun:[.5,.3,-1],shaft:.55},
    mist:[{count:22,radius:20,y:[.2,1.3],size:[6,12],opacity:.28},{count:20,center:[0,-13.6],spread:[28,3],y:[.3,3.5],size:[3,7],rise:.6,color:0xe4eaec,opacity:.45}],
    rim:{rimPos:[6,9,-14],hemi:1.25,rimI:1.8}});
  G.figs.push(...figs,...people);
  G.pick=stones;
  // two Israelites at Gilgal with their own stones; their bubbles are verbatim KJV pieces (swap here)
  // bubbles: [{id,from,ref}] per figure; several entries take turns. Only verbatim KJV, with its reference.
  const BUBBLES=[[{id:'Joshua.4.6',from:'What mean ye',ref:'Joshua 4:6'}],[{id:'Joshua.4.7',from:'these stones shall be',ref:'Joshua 4:7'},{id:'Joshua.4.24',from:'That all the people',ref:'Joshua 4:24'}],[]];
  const bubTxt=list=>list.map(b=>{ const bt=V(b.id).text; return `<span>“${esc(bt.slice(bt.indexOf(b.from)))}”</span><i>${b.ref}</i>`; }).join('');
  const jf=[0,1,2].map(i=>{ const f=makePerson({dress:'wool',color:[0x3a3228,0x2e2a26,0x403830][i],head:'headcloth',hoodColor:[0x2a2620,0x24221e,0x302a24][i],pose:'hold',seed:61+i,h:1.66+i*.05,beard:i===2?null:0x2a1c12}); f.userData.walk=false; g.add(f);
    const st=boulder(.15,970+i,'basalt',0xa89c8a); st.position.set(0,1.08,-.32); f.add(st); f.userData.st=st;
    if(BUBBLES[i].length){ const el=document.createElement('div'); el.className='bubble'; el.innerHTML=bubTxt(BUBBLES[i]); el.title='Click to dismiss'; el.addEventListener('click',e=>{ e.stopPropagation(); el.dataset.gone=1; el.style.display='none'; }); document.body.append(el); f.userData.bub=el; } return f; });
  jf[1].position.set(gil.x+.6,hf(gil.x+.6,-3.5),-3.5); jf[1].rotation.y=Math.PI*.9;
  jf[2].position.set(gil.x+.8,hf(gil.x+.8,3.4),3.4); jf[2].rotation.y=Math.PI*1.1;
  const jfPath={a:new THREE.Vector3(3.5,0,3.2),b:new THREE.Vector3(gil.x-3.6,0,3.4)}; let jfT=0,jfDir=1; const _jp=new THREE.Vector3();
  function jFigs(dt,t){ const f=jf[0]; jfT+=dt*.07*jfDir; if(jfT>1){ jfT=1; jfDir=-1; } if(jfT<0){ jfT=0; jfDir=1; }
    const x=jfPath.a.x+(jfPath.b.x-jfPath.a.x)*jfT, z=jfPath.a.z+(jfPath.b.z-jfPath.a.z)*jfT; f.position.set(x,hf(x,z),z); f.rotation.y=jfDir>0?Math.PI/2:-Math.PI/2; f.userData.walk=true; f.userData.st.visible=jfDir>0;
    // the one who answers sets a stone down and takes up another as the stones are placed
    jf[2].userData.st.visible=(G.jPlaced%2)===0;
    for(const q of jf){ const el=q.userData.bub; if(!el) continue; q.getWorldPosition(_jp); _jp.y+=2.05; const d=Math.hypot(player.pos.x-_jp.x,player.pos.z-_jp.z); _jp.project(camera);
      const on=d<9&&_jp.z<1&&Math.abs(_jp.x)<1.1&&Math.abs(_jp.y)<1.1&&G.area==='jordan'&&!el.dataset.gone; if(on&&el.style.display!=='block') Audio.whisper(); el.style.display=on?'block':'none'; if(on){ el.style.left=((_jp.x*.5+.5)*innerWidth)+'px'; el.style.top=((-_jp.y*.5+.5)*innerHeight)+'px'; placeBubble(el); } } }
  // keep a bubble clear of the goal line and the screen edges (it is anchored above the head: translate(-50%,-100%))
  function placeBubble(el){ const W=innerWidth,H=innerHeight,w=el.offsetWidth,h=el.offsetHeight; let l=parseFloat(el.style.left),t=parseFloat(el.style.top); const mt=10;
    l=Math.max(w/2+8,Math.min(W-w/2-8,l));
    const g=$('goal'); const gr=(g&&g.style.display!=='none')?g.getBoundingClientRect():null; const hudTop=gr&&gr.top<H/2?gr.bottom+8:54; const hudBot=gr&&gr.top>=H/2?gr.top-8:H-8;
    let top=t-mt-h; let shifted=false;
    if(top<hudTop){ top=hudTop; shifted=true; } if(top+h>hudBot){ top=hudBot-h; shifted=true; }
    el.style.left=l+'px'; el.style.top=(top+h+mt)+'px'; el.classList.toggle('shifted',shifted); }
  G.figs.push(...jf);
  G.near=[{pos:()=>gil, r:2.6, can:()=>!!G.carry, label:'E · leave the stone in the lodging place', act:()=>{
    const s=dropCarry(); g.add(s); s.position.copy(gil).add(slots[placed]); s.scale.set(.8,1.7,.8); s.rotation.set(0,placed*1.7,0); s.userData.placed=true; placed++; G.jPlaced=placed; Audio.thud(.7); $('count').textContent=`STONES ${placed} / 12`; jReveal(placed);
    if(placed===12) finish(); }}];
  $('count').textContent='STONES 0 / 12';
  G.goalLine=()=> G.jPlaced>=12 ? 'STONES 12/12 · the twelve stones stand at the lodging place' : `Carry twelve stones from the riverbed to the lodging place, to remember the crossing · STONES ${G.jPlaced}/12`;
  G.goalHint=()=>{ if(G.area!=='jordan'||G.jPlaced>=12) return ''; const tools=document.body.classList.contains('touch')?'tap TOOLS':'press Space';
    if(!G.carry) return `Walk to a stone from the riverbed, ${tools} and choose Pick up rock. Twelve are needed.`;
    const b=bearingTo(gil.x,gil.z); if(b.d<=2.6) return `You are at the lodging place, in the blue light: ${tools} and choose Put down rock to stand the stone there.`;
    return `Carry the stone to the lodging place on the far bank, the blue light. It is ${b.dir}, about ${b.steps} steps away. There, ${tools} and choose Put down rock.`; };
  jShow([{lab:'SCENE',title:'Vision · The Jordan',text:'The river has stopped. The bed is dry under bare feet.'},T('Joshua.3.16'),{lab:'INFERENCE',text:'The LORD has delivered His people through the water. These stones are to be set for a memorial, so that you remember.'}],{stay:true});
  player.pos.set(-3,0,4); player.yaw=-Math.PI*.12; player.pitch=-.05;
  Audio.mood({bpm:50,filter:600,wind:.05,pitch:1.1});
  G.update=(dt,t)=>{ lit.update(dt,t); jFigs(dt,t); wm.uniforms.uTime.value=t; rv.uniforms.uTime.value=t; for(const f of people){ f.position.x+=f.userData.sp*dt*.9; if(f.position.x>15) f.position.x=-15; f.position.y=hf(f.position.x,f.position.z); } checkExit(); };
  setTimeout(()=>{ if(G.area==='jordan' && placed<12 && !narrSkip) ui.toast('Twelve stones lie where the priests stand. Carry each across to the lodging place on the far bank (the blue light).',8000); },1200);
  async function finish(){ completeVision('jordan','memorial');
    if(G.area==='jordan' && !exitDoor) spawnExitAhead(g,hf,null);
    narrate([T('Joshua.4.20'),T('Joshua.4.21'),T('Joshua.4.22'),{lab:'INFERENCE',text:'God delivers, and He wants you to remember. These twelve stones are that memory.'}],{stay:true}); }
}

/* ---------------- VISION 2: the altar of whole stones (Exodus 20:25; Deut 27:5-6) ---------------- */
function visionAltar(){
  const g=new THREE.Group(); const N=makeNoise(57);
  const hf=(x,z)=>{ const d=Math.hypot(x,z+3); const far=smooth(9,30,d); return (N.fbm(x*.05+2,z*.05)-.5)*2.6*smooth(4,12,d) + N.ridge(x*.025+7,z*.025+1)*far*far*16 + (N.fbm(x*.4,z*.4)-.5)*.18; };
  g.add(terrain({size:90, seg:IS_MOBILE?100:140, hf, kind:'moss', rep:26, bump:.05, colorFn:(x,z,y,c)=>{ const n=N.fbm(x*.15,z*.15); const hi=smooth(2,10,y); c.setRGB(.55+n*.25+hi*.15,.56+n*.22+hi*.12,.5+n*.15+hi*.14); }}));
  // weathered outcrops of basalt in the moorland
  const br=rng(19); for(let i=0;i<46;i++){ const a=br()*Math.PI*2, r=8+br()*26; const x=Math.cos(a)*r, z=-3+Math.sin(a)*r; const b=boulder(.3+br()*(r>16?2.6:1.1),i*7+3,br()<.5?'moss':'basalt',0xa8a8a0); b.position.set(x,hf(x,z)-.15,z); b.rotation.set(br()*.5,br()*6,br()*.5); g.add(b); }
  const site=new THREE.Vector3(0,hf(0,-3),-3);
  const lit=litCircle(g,site,{inner:.9,outer:1.08,glowR:2.1,color:0xff9a50,tint:[255,140,60],lightColor:0xff9040});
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
      for(const p of [...placed,s]){ p.userData.placed=false; p.visible=true; scatter(p); } placed=[]; $('count').textContent='WHOLE STONES 0 / 6'; Audio.thud(1); ui.toast('The altar falls apart. Begin again with whole stones.'); return; }
    s.position.copy(site).add(slots[placed.length]); s.userData.placed=true; placed.push(s); $('count').textContent=`WHOLE STONES ${placed.length} / 6`;
    if(placed.length===6) finish(); }}];
  $('count').textContent='WHOLE STONES 0 / 6';
  G.goalLine=()=>placed.length>=6?'ALTAR · a door stands where there was none · walk through it to return to the hallway':`ALTAR · whole, uncut stones only · set them on the lit circle · ${placed.length} of 6`;
  G.goalHint=()=>{ if(G.area!=='altar') return '';
    if(placed.length>=6){ if(!exitDoor) return 'The altar stands. A door will appear in front of you — walk through it to return to the hallway and the kaleidoscope.';
      const b=bearingTo(exitDoor.position.x, exitDoor.position.z);
      return `A door stands where there was none, ${b.dir}, about ${b.steps} steps. Walk through it to return to the hallway and the kaleidoscope.`; }
    const tools=document.body.classList.contains('touch')?'tap TOOLS':'press Space';
    if(!G.carry) return `Pick up a rough, uncut stone from the ground: stand next to it, ${tools} and choose Pick up rock. Squared (cut) stones do not belong on the altar. The telescope helps tell them apart. ${placed.length} of 6 set.`;
    const b=bearingTo(site.x,site.z); if(b.d<=2.4) return `You are at the lit circle: ${tools} and choose Put down rock (or press E).`;
    return `Carry the stone to the lit circle. It is ${b.dir}, about ${b.steps} steps away. ${placed.length} of 6 set.`; };
  player.pos.set(0,0,3.5); player.yaw=0; player.pitch=-.1; Audio.mood({bpm:52,filter:420,wind:.07,pitch:.95});
  G.update=(dt,t)=>{ lit.update(dt,t); glint.intensity=1+Math.sin(t*5)*.6; if(fire.visible){ fire.userData.f.scale.y=1+Math.sin(t*14)*.15; fireL.intensity=14+Math.sin(t*11)*4; } checkExit(); };
  (async()=>{ await narrate([{lab:'SCENE',title:'Vision · The Altar',text:'Grey ground. Stones everywhere, some broken by hands, some not. Something iron glints in the grass.'},T('Exodus.20.25'),T('Deuteronomy.27.5'),T('Deuteronomy.27.6'),{lab:'INFERENCE',text:'The altar is of whole stones, not hewn by a tool. What God has made is not to be improved by the hand of a man.'}],{stay:true});
    if(G.area==='altar' && placed.length<6) ui.toast('Build the altar on the lit circle from six whole stones. The telescope helps tell cut from uncut.',8000); })();
  async function finish(){ if(typeof setMode==='function') setMode('walk');
    fire.position.copy(site).add(new THREE.Vector3(0,1.0,0)); fireL.position.copy(fire.position).y+=.5; fire.visible=true; g.add(fire,fireL);
    completeVision('altar','whole');
    // spawn the door at once, in front of the player — do not wait for the verse to be dismissed
    if(G.area==='altar' && !exitDoor) spawnExitAhead(g,hf,site);
    ui.hud();
    try{ if(typeof sayNudge==='function') sayNudge(2); }catch(e){}
    narrate([T('Deuteronomy.27.6'),{lab:'INFERENCE',text:'The altar stands of whole stones. The work is the LORD’s, not the craftsman’s.'}],{stay:true}); }
}


function makeHouseBird(){
  const g=new THREE.Group();
  const fe=new THREE.MeshStandardMaterial({color:0xddd4c6,roughness:.9});
  const body=new THREE.Mesh(new THREE.SphereGeometry(.042,10,8),fe); body.scale.set(1,.72,1.35); g.add(body);
  const head=new THREE.Mesh(new THREE.SphereGeometry(.022,8,8),fe); head.position.set(0,.02,.055); g.add(head);
  const beak=new THREE.Mesh(new THREE.ConeGeometry(.007,.028,6), new THREE.MeshStandardMaterial({color:0xb88840,roughness:.6})); beak.rotation.x=Math.PI/2; beak.position.set(0,.016,.078); g.add(beak);
  const wingM=new THREE.MeshStandardMaterial({color:0xcfc6b8,roughness:.92, side:THREE.DoubleSide});
  for(const s of [-1,1]){ const w=new THREE.Mesh(new THREE.CircleGeometry(.05,8,0,Math.PI),wingM); w.rotation.set(.3,s*.7,.2*s); w.position.set(s*.03,.01,0); g.add(w); }
  const tail=new THREE.Mesh(new THREE.PlaneGeometry(.04,.05),wingM); tail.position.set(0,.01,-.07); tail.rotation.x=.4; g.add(tail);
  g.rotation.x=-.2; return g;
}
/* ---------------- VISION 3: the plague in the stones of a house (Leviticus 14:33-48) ---------------- */
function visionHouse(){
  const g=new THREE.Group(); const W=3.5, bw=.78, bh=.6;
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(7,7),pmat('soil',{color:0xa89480,rep:3,key:'hfloor'})); fl.rotation.x=-Math.PI/2; g.add(fl);
  const roof=new THREE.Mesh(new THREE.PlaneGeometry(7.4,7.4),pmat('wood',{color:0x5a4430,rep:4,side:THREE.DoubleSide,key:'roof'})); roof.rotation.x=Math.PI/2; roof.position.y=3; g.add(roof);
  for(let i=-3;i<=3;i+=1.5){ const b=new THREE.Mesh(cache('beam',()=>{ const c=new THREE.CylinderGeometry(.1,.12,7.2,9,4); const p=c.attributes.position; for(let k=0;k<p.count;k++) p.setX(k,p.getX(k)*(1+Math.sin(p.getY(k)*3+k)*.04)); c.computeVertexNormals(); c.rotateZ(Math.PI/2); return c; }),pmat('wood',{color:0x6a5038,key:'beam'})); b.position.set(0,2.88,i); b.rotation.x=i; g.add(b); }
  const NO=makeNoise(5); const outside=terrain({size:46,seg:60,hf:(x,z)=>Math.max(-.01,(NO.fbm(x*.08,z*.08)-.45)*1.4*smooth(5,12,Math.hypot(x,z)))-.01,kind:'soil',rep:14}); g.add(outside);
  const blocks=[]; const br=rng(144); const geos=[0,1,2,3].map(v=>{ const q=new RoundedBoxGeometry(bw-.03,bh-.03,.34,3,.05); const p=q.attributes.position; const Nn=makeNoise(300+v);
    for(let i=0;i<p.count;i++){ const x=p.getX(i),y=p.getY(i),z=p.getZ(i); const d=(Nn.fbm(x*6+v*3,y*6+z*4)-.5)*.1; p.setXYZ(i,x*(1+d*.4),y*(1+d*.5),z+(z>0?d:0)); } q.computeVertexNormals(); q.userData.keep=false; return q; }); const geo=geos[0]; const blockM=[0,1,2,3].map(i=>pmat('block',{color:[0xe2dccf,0xd6cfc0,0xe8e2d4,0xccc4b4][i],bump:.03,key:'hb'+i})); const plasterM=pmat('plaster',{color:0xe8e0d2,bump:.02,key:'plas'}); const plagueM=pmat('mildew',{color:0xffffff,bump:.04,key:'plague'}); const replasterSick=pmat('mildew',{color:0xd8e8c8,bump:.03,key:'plague2'});
  const sides=[ {n:'N',pos:(u,y)=>[u,y,-W],ry:0}, {n:'S',pos:(u,y)=>[u,y,W],ry:Math.PI}, {n:'W',pos:(u,y)=>[-W,y,u],ry:Math.PI/2}, {n:'E',pos:(u,y)=>[W,y,u],ry:-Math.PI/2} ];
  for(const s of sides) for(let r=0;r<5;r++) for(let c=0;c<9;c++){
    const u=-W+bw/2+c*bw+(r%2?bw/2:0); if(u>W-.2) continue; const y=bh/2+r*bh;
    if(s.n==='S' && Math.abs(u)<.75 && r<4) continue; // doorway
    const m=new THREE.Mesh(geos[(br()*4)|0],blockM[(br()*4)|0]); const [x,yy,z]=s.pos(u,y); m.position.set(x,yy,z); m.rotation.y=s.ry; m.userData.side=s; m.userData.row=r; m.scale.set(.93+br()*.1,.93+br()*.1,.9+br()*.3); m.rotation.z=(br()-.5)*.05; g.add(m); blocks.push(m); }
  // only the five stones with the plague (Lev 14:37, 14:40) — never the whole wall
  const cands=blocks.filter(b=>b.userData.row>=1&&b.userData.row<=3&&b.userData.side.n!=='S'); const infected=[];
  blocks.forEach(b=>b.userData.home=b.position.clone());
  // pale limestone with thin branching mold that seeps down the cracks (greenish or reddish, Lev 14:37)
  function limestoneCanvas(seed, mold){
    const S=256, c=document.createElement('canvas'); c.width=c.height=S; const x=c.getContext('2d'), R=rng(seed), N=makeNoise(seed+11);
    const img=x.createImageData(S,S), d=img.data;
    for(let y=0;y<S;y++) for(let xx=0;xx<S;xx++){
      const u=xx/S, v=y/S, f=N.fbm(u*5,v*5,8,4), f2=N.fbm(u*14+3,v*14,16,3);
      let r=214+f*22+f2*10, g=206+f*18+f2*8, b=190+f*14+f2*6;
      const edge=Math.min(u,1-u,v,1-v);
      if(edge<.04){ const t=(.04-edge)/.04; r-=t*36; g-=t*34; b-=t*32; }
      const i=(y*S+xx)*4; d[i]=r; d[i+1]=g; d[i+2]=b; d[i+3]=255;
    }
    x.putImageData(img,0,0);
    if(mold) drawMoldStreaks(x,S,mold,seed+29);
    return c;
  }
  function drawMoldStreaks(x,S,kind,seed){
    // kind 'green' | 'red' | 'both' — thin tendrils following cracks, seeping downward, darker in the fissure
    const R=rng(seed);
    const pal=kind==='red'
      ? {core:[36,12,8], mid:[128,52,26], edge:[156,86,40]}
      : {core:[10,16,9], mid:[46,76,34], edge:[78,104,50]};
    const cols=[kind==='both' ? null : pal];
    const palettes=kind==='both'
      ? [{core:[10,16,9], mid:[46,76,34], edge:[78,104,50]}, {core:[36,12,8], mid:[128,52,26], edge:[156,86,40]}]
      : [pal];
    function stroke(col, x0, y0, dirx, length, width){
      let px=x0, py=y0;
      for(let i=0;i<length;i++){
        py+=1.1; px+=dirx+(R()-.5)*.7;
        const w=width*(1-i/length*.35)*(0.65+R()*.5);
        const a=Math.max(0, .18+(1-i/length)*.42);
        const grd=x.createRadialGradient(px,py,0,px,py,Math.max(1.2,w*2.2));
        grd.addColorStop(0,`rgba(${col.core[0]},${col.core[1]},${col.core[2]},${Math.min(.92,a*1.35)})`);
        grd.addColorStop(.4,`rgba(${col.mid[0]},${col.mid[1]},${col.mid[2]},${a})`);
        grd.addColorStop(1,`rgba(${col.edge[0]},${col.edge[1]},${col.edge[2]},0)`);
        x.fillStyle=grd; x.beginPath(); x.arc(px,py,w*2.2,0,7); x.fill();
        if(R()<.08 && i>8 && i<length-10){
          // fine branching tendril, still downward
          const branch=8+((R()*16)|0); let bx=px, by=py; const bdx=(R()<.5?-1:1)*(0.6+R()*.8);
          for(let k=0;k<branch;k++){
            by+=1; bx+=bdx+(R()-.5)*.4;
            const wa=.12+(1-k/branch)*.28;
            x.fillStyle=`rgba(${col.core[0]},${col.core[1]},${col.core[2]},${wa})`;
            x.beginPath(); x.arc(bx,by,0.7+R()*.8,0,7); x.fill();
          }
        }
        if(R()<.12){ // speckled spatter near the crack, not a flat patch
          x.fillStyle=`rgba(${col.mid[0]},${col.mid[1]},${col.mid[2]},${.1+R()*.2})`;
          x.beginPath(); x.arc(px+(R()-.5)*6,py+(R()-.2)*4,0.4+R()*.7,0,7); x.fill();
        }
      }
    }
    palettes.forEach((col,pi)=>{
      const n=3+((R()*3)|0);
      for(let k=0;k<n;k++){
        const x0=12+R()*(S-24); const y0=4+R()*36+pi*8;
        stroke(col, x0, y0, (R()-.5)*.35, 90+((R()*90)|0), 1.1+R()*1.4);
      }
    });
  }
  function moldDecalTex(kind,seed){
    const S=256, c=document.createElement('canvas'); c.width=c.height=S; const x=c.getContext('2d');
    drawMoldStreaks(x,S,kind,seed);
    const tx=new THREE.CanvasTexture(c); tx.colorSpace=THREE.SRGBColorSpace; return tx;
  }
  function plaguedMat(kind,seed){
    const map=new THREE.CanvasTexture(limestoneCanvas(seed,kind)); map.colorSpace=THREE.SRGBColorSpace;
    return new THREE.MeshStandardMaterial({map, roughness:.96, metalness:0, color:0xffffff});
  }
  const freshMats=[0,1,2,3].map(i=>new THREE.MeshStandardMaterial({map:(()=>{ const t=new THREE.CanvasTexture(limestoneCanvas(800+i,null)); t.colorSpace=THREE.SRGBColorSpace; return t; })(), roughness:.95, color:0xffffff}));

  while(infected.length<5){ const b=cands[(br()*cands.length)|0]; if(infected.includes(b)) continue; infected.push(b); b.userData.infected=true;
    const kind=infected.length%2?'red':'green';
    b.material=plaguedMat(kind, 400+infected.length);
    b.userData.moldKind=kind;
    const inward=new THREE.Vector3(0,0,-1).applyAxisAngle(new THREE.Vector3(0,1,0),b.rotation.y); b.position.addScaledVector(inward,-.06);
    // a second, semi-transparent streak layer sitting in the face, not a painted patch
    const dec=new THREE.Mesh(new THREE.PlaneGeometry(bw*.9,bh*.92), new THREE.MeshBasicMaterial({map:moldDecalTex(kind,510+infected.length), transparent:true, opacity:.85, depthWrite:false, polygonOffset:true, polygonOffsetFactor:-2, polygonOffsetUnits:-2}));
    dec.position.set(0,0,.175); b.add(dec);
  }

  const stains=[]; // kept so any leftover update is harmless
  const debris=[], dust=[]; const chipGeo=new THREE.IcosahedronGeometry(1,0);
  const dustTex=(()=>{ const c=document.createElement('canvas'); c.width=c.height=64; const x=c.getContext('2d'); const gr=x.createRadialGradient(32,32,2,32,32,30); gr.addColorStop(0,'rgba(150,146,126,.8)'); gr.addColorStop(1,'rgba(150,146,126,0)'); x.fillStyle=gr; x.fillRect(0,0,64,64); return new THREE.CanvasTexture(c); })();
  function crumble(b,quiet){ const n=quiet?3:16;
    for(let i=0;i<n;i++){ const m=new THREE.Mesh(chipGeo,b.userData.infected?b.material:blockM[i%4]); const s=.025+Math.random()*(quiet?.03:.06); m.scale.set(s*(1+Math.random()),s,s*(1+Math.random())); m.position.copy(b.position).add(new THREE.Vector3((Math.random()-.5)*.5,Math.random()*.2,(Math.random()-.5)*.3)); g.add(m); debris.push({m,v:new THREE.Vector3((Math.random()-.5)*1.6,1+Math.random()*1.8,(Math.random()-.5)*1.6),w:new THREE.Vector3(Math.random()*8,Math.random()*8,Math.random()*8)}); }
    while(debris.length>170){ const d=debris.shift(); g.remove(d.m); }
    if(!quiet){ for(let i=0;i<7;i++){ const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:dustTex,transparent:true,opacity:.5,depthWrite:false})); sp.position.copy(b.position).add(new THREE.Vector3((Math.random()-.5)*.6,.1+Math.random()*.3,(Math.random()-.5)*.6)); sp.scale.setScalar(.3); g.add(sp); dust.push({sp,t:-Math.random()*.15,v:new THREE.Vector3((Math.random()-.5)*.5,.35+Math.random()*.4,(Math.random()-.5)*.5)}); } Audio.thud(1); Audio.crack(.9); } }
  let h0=null, nextCreak=0;
  const lamp=new THREE.PointLight(0xc8c890,4.4,8,1.6); lamp.position.set(0,2.3,0); g.add(lamp); const doorFill=new THREE.PointLight(0xb8c8a0,1.6,4.5,1.6); doorFill.position.set(0,1.9,2.6); g.add(doorFill); const lf=flame(); lf.scale.setScalar(.5); lf.position.set(0,2.1,0); g.add(lf);
  const clay=new THREE.Mesh(new THREE.LatheGeometry([[0,0],[.07,.01],[.1,.04],[.09,.07],[.03,.08]].map(([r,y])=>new THREE.Vector2(r,y)),16),pmat('soil',{color:0xb07a50,key:'clay'})); clay.position.set(0,2.02,0); g.add(clay);
  for(const sx of [-1,1]){ const ch=new THREE.Mesh(cache('chain',()=>new THREE.CylinderGeometry(.004,.004,.86,4)),goldMat()); ch.position.set(sx*.05,2.45,0); g.add(ch); }
  g.add(new THREE.HemisphereLight(0x7c8a68,0x10140c,.42)); const hsky=makeSky({top:0x46505a,hor:0x8a9296,shaft:.3}); g.add(hsky); { const mm=makeMist({count:14,radius:14,center:[0,12],y:[.2,1.2],color:0x8fa088,opacity:.42}); g.add(mm); G._houseMist=mm; } const doorL=new THREE.PointLight(0xe8eef2,3.5,7,1.4); doorL.position.set(-.8,2.6,6.2); g.add(doorL);
  // Lev 14 names only "the priest"; dressed here in the high priest's garments of Ex 28
  const priest=makePerson({dress:'high', head:'turban', pose:'inspect', beard:0x8a8278, seed:7});
  priest.position.set(0,0,5); priest.rotation.y=Math.PI; g.add(priest);
  const bird=makeHouseBird(); bird.visible=false; priest.add(bird); bird.position.set(0,1.14,.34);
  let stage='tell'; let removed=[]; const falling=[]; let houseBusy=false; const tweens=[];
  function tween(obj, to, dur, ease){ return new Promise(res=>{ const from=obj.clone(); tweens.push({from,to,obj,t:0,dur,ease,res}); }); }
  function setCap(html){ let el=$('housecap'); if(!el){ el=document.createElement('div'); el.id='housecap'; el.setAttribute('role','status');
    el.innerHTML='<span></span><button type="button" class="x" aria-label="Dismiss">×</button>'; document.body.append(el);
    el.querySelector('.x').addEventListener('click',e=>{ e.stopPropagation(); el.style.display='none'; });
    el.addEventListener('click',e=>{ if(e.target===el||e.target.tagName==='SPAN') el.style.display='none'; }); }
    el.querySelector('span').innerHTML=html||''; el.style.display=html?'block':'none'; }
  function capVerse(id, short){ const v=V(id); setCap(`<i class="lab TEXT">TEXT</i> <span class="ref">${esc(v.ref)}</span> · ${esc(short)}`); }

  setArea('house', g, {fog:new THREE.FogExp2(0x1f2a22,.062), bg:0x1f2a22, walk:(x,z)=>(Math.abs(x)<3.1&&Math.abs(z)<3.1)||(Math.abs(x)<.5&&z<6.2&&z>2.9)||((stage==='done'||stage==='bird')&&Math.abs(x)<5&&z>3.6&&z<9)});
  // only visibly plagued stones can be pried out, one at a time, and they are cast without the city
  for(const b of blocks) b.userData.interact={label:'E · pry out this stone (the plague is in it)', can:()=>stage==='remove'&&!houseBusy&&b.userData.infected&&!b.userData.out, act:()=>pryOut(b)};
  G.sky=hsky; if(G._houseMist){ G.fx.push(G._houseMist.userData.update); G._houseMist=null; } G.figs.push(priest);
  G.pick=infected;
  function priestAct(){
    if(stage==='tell') tell();
    else if(stage==='remove'){ if(removed.length<infected.length) ui.toast('Take away every stone in which the plague is, one at a time, and cast it without the city.',7000);
      else beginScrape(); }
    else if(stage==='scrape') beginScrape();
    else if(stage==='replace') beginReplace();
    else if(stage==='plaster') beginPlaster();
  }
  G.near=[{pos:()=>priest.position, r:2.6, can:()=>stage==='tell'||(stage==='remove'&&removed.length===infected.length&&!houseBusy)||stage==='scrape'||stage==='replace'||stage==='plaster', label:'', act:priestAct}];
  Object.defineProperty(G.near[0],'label',{get:()=> stage==='tell'?'E · tell the priest'
    : stage==='remove'?'E · the stones are taken away'
    : stage==='scrape'?'E · scrape the house within'
    : stage==='replace'?'E · set new stones in their place'
    : stage==='plaster'?'E · plaister the house with other morter'
    : 'E · the priest'});
  player.pos.set(0,0,-1.5); player.yaw=Math.PI; player.pitch=0; Audio.mood({bpm:58,filter:280,wind:.02,pitch:.92});
  G.goalHint=()=>{ if(G.area!=='house') return ''; const use=document.body.classList.contains('touch')?'tap USE':'press E';
    if(stage==='tell') return `Walk to the priest standing at the door and ${use} to tell him about the marks in your wall.`;
    if(stage==='remove') return `Only the stones with greenish or reddish mold in the cracks (five of them) are taken away. Stand at one and ${use} to pry it out; it is cast without the city. ${removed.length} of 5 taken away.`;
    if(stage==='scrape') return `${use} to scrape the house within round about (Leviticus 14:41).`;
    if(stage==='replace') return `${use} to set other stones in the place of those stones (Leviticus 14:42).`;
    if(stage==='plaster') return `${use} to plaister the house with other morter (Leviticus 14:42).`;
    if(stage==='bird') return 'Read the text. It stays until you dismiss it.';
    if(stage==='done') return ''; return 'Read the text, then wait. The priest is looking at the house.'; };
  let pw=null;
  async function pryOut(b){
    if(houseBusy||!b.userData.infected||b.userData.out||stage!=='remove') return;
    houseBusy=true; b.userData.out=true; removed.push(b); Audio.crack(.7); Audio.thud(.5);
    $('count').textContent=`STONES TAKEN AWAY ${removed.length} / 5`;
    const inward=new THREE.Vector3(0,0,1).applyAxisAngle(new THREE.Vector3(0,1,0),b.rotation.y);
    const mid=b.position.clone().add(inward.multiplyScalar(0.85)); mid.y=Math.max(.4, mid.y);
    await tween(b.position, mid, .45);
    const door=new THREE.Vector3(0, Math.max(.35,b.position.y), 3.4);
    await tween(b.position, door, .7);
    const pile=new THREE.Vector3((removed.length-3)*0.45, .22, 7.2+((removed.length%2)*.25));
    await tween(b.position, pile, .8);
    b.rotation.set(Ror(b)*.4, b.rotation.y+(Ror(b)-.5), (Ror(b)-.5)*.6);
    Audio.thud(.7);
    houseBusy=false;
    if(removed.length===infected.length){ stage='scrape'; capVerse('Leviticus.14.41', 'scraped within round about'); ui.toast('The plagued stones lie without the city. Scrape the house within.',8000); }
  }
  function Ror(){ return Math.random(); }

  function beginScrape(){ if(stage!=='scrape'||houseBusy) return; houseBusy=true; (async()=>{
    capVerse('Leviticus.14.41', 'scraped within round about');
    await narrate([T('Leviticus.14.41')],{stay:true}); if(G.area!=='house') return;
    const walls=blocks.filter(b=>!b.userData.out);
    for(let i=0;i<walls.length;i++){ const b=walls[i];
      crumble(b,true);
      const scraped=pmat('plaster',{color:0xcfc6b4,bump:.05,key:'scraped'+i});
      b.material=scraped;
      if(i%3===0) Audio.crack(.25);
      await sleep(90);
    }
    houseBusy=false; stage='replace'; capVerse('Leviticus.14.42', 'other stones, and other morter');
    ui.toast('The house is scraped. Set other stones in the place of those stones, then plaister with other morter.',8000);
  })(); }

  function beginReplace(){ if(stage!=='replace'||houseBusy) return; houseBusy=true; (async()=>{
    capVerse('Leviticus.14.42', 'other stones in the place of those stones');
    await narrate([T('Leviticus.14.42')],{stay:true}); if(G.area!=='house') return;
    const slots=removed.slice();
    for(let i=0;i<slots.length;i++){
      const old=slots[i]; const home=old.userData.home.clone();
      const n=new THREE.Mesh(geo, freshMats[i%freshMats.length]);
      n.rotation.y=old.rotation.y; n.userData.out=false; n.userData.home=home.clone(); n.position.copy(home).add(new THREE.Vector3(0,-1.2,0)); g.add(n); blocks.push(n);
      Audio.thud(.35); await tween(n.position, home, .5); await sleep(180);
    }
    // hide the piled plagued stones? keep them visible outside as "cast out"
    houseBusy=false; stage='plaster'; capVerse('Leviticus.14.42', 'other morter, and shall plaister the house');
    ui.toast('The new stones are set. Plaister the house with other morter.',7000);
  })(); }

  function beginPlaster(){ if(stage!=='plaster'||houseBusy) return; houseBusy=true; (async()=>{
    const left=blocks.filter(b=>!b.userData.out);
    for(let i=0;i<left.length;i++){ left[i].material=plasterM; if(i%4===0) await sleep(80); }
    houseBusy=false; await showBird();
  })(); }

  async function showBird(){
    stage='bird'; bird.visible=true; pw=new THREE.Vector3(0,0,.6);
    capVerse('Leviticus.14.52', 'cleanse the house with the blood of the bird');
    await narrate([T('Leviticus.14.52'),{lab:'INFERENCE',text:'The priest has cleansed the house with the blood of the bird. God purifies the stones.'}],{stay:true}); if(G.area!=='house') return;
    doorL.intensity=12; completeVision('house','cleansed');
    stage='done'; pw=new THREE.Vector3(-2,0,7); spawnExit(g,0,7.5,0);
    ui.toast('The house is cleansed. A door stands to return.',5000);
  }

  G.update=(dt,t)=>{ lamp.intensity=(4.6+Math.sin(t*9)*.9+Math.sin(t*23)*.6)*(Math.random()<.02?.35:1);
    for(let i=tweens.length-1;i>=0;i--){ const tw=tweens[i]; tw.t+=dt; const k=Math.min(1,tw.t/tw.dur); const e=k*k*(3-2*k);
      tw.obj.lerpVectors(tw.from,tw.to,e); if(k>=1){ tweens.splice(i,1); tw.res(); } }
    for(const d of debris){ d.v.y-=14*dt; d.m.position.addScaledVector(d.v,dt); d.m.rotation.x+=d.w.x*dt; d.m.rotation.y+=d.w.y*dt; if(d.m.position.y<.04){ d.m.position.y=.04; d.v.y*=-.25; d.v.x*=.55; d.v.z*=.55; d.w.multiplyScalar(.6); } }
    for(let i=dust.length-1;i>=0;i--){ const d=dust[i]; d.t+=dt; if(d.t<0) continue; const k=d.t/1.8; d.sp.position.addScaledVector(d.v,dt); d.sp.scale.setScalar(.3+k*1.3); d.sp.material.opacity=Math.max(0,.5*(1-k)); if(k>=1){ g.remove(d.sp); dust.splice(i,1); } }
    { let near=0; for(const b of infected){ if(b.userData.out) continue; const dd=Math.hypot(player.pos.x-b.position.x,player.pos.z-b.position.z); near=Math.max(near,1-smooth(.8,4.5,dd)); }
      Audio.unease(stage==='done'||stage==='bird'?.08:.22+near*.78); if(near>.35 && t>nextCreak){ Audio.creak(); nextCreak=t+5+Math.random()*7; } }
    priest.userData.walk=!!pw; if(pw){ const d=pw.clone().sub(priest.position); d.y=0; const L=d.length(); if(L>.05){ priest.position.addScaledVector(d.normalize(),Math.min(L,dt*1.2)); priest.rotation.y=Math.atan2(d.x,d.z); } else pw=null; }
    // falling is only for a clearly captioned later break-down, not used on the success path
    for(const f of falling){ if(f.done) continue; if(f.t>3){ f.b.visible=false; f.done=1; continue; } f.t+=dt; if(f.t<0) continue;
      f.b.position.addScaledVector(f.v,dt); f.vy-=(f.heavy?15:9)*dt; const ny=f.b.position.y+f.vy*dt;
      if(ny<=.17){ f.b.position.y=.17; crumble(f.b,!f.heavy); f.b.visible=false; f.done=1; continue; } f.b.position.y=ny;
      f.b.rotation.x+=dt*(f.sp?f.sp[0]:2); if(f.sp) f.b.rotation.z+=dt*f.sp[1]; }
    if(typeof checkExit==='function') checkExit(); };
  (async()=>{ await narrate([{lab:'SCENE',title:'Vision · The House',text:'A house of stone, your own. Something is in the walls.'},T('Leviticus.14.34'),T('Leviticus.14.35'),{lab:'INFERENCE',text:'Here God purifies the stones of the house. The plague is taken away, and the house is cleansed.'}],{stay:true});
    if(stage==='tell') ui.toast('The priest waits at the door.',6000); })();
  async function tell(){ stage='wait'; pw=new THREE.Vector3(0,0,.5);
    capVerse('Leviticus.14.38', 'shut up the house seven days');
    await narrate([T('Leviticus.14.37'),T('Leviticus.14.38')],{stay:true}); if(G.area!=='house') return; pw=new THREE.Vector3(0,0,5);
    await fade(1,900); $('toast').style.opacity=0; ui.toast('<span style="letter-spacing:.4em">SEVEN DAYS</span>',3000); await sleep(2200); await fade(0,900);
    await narrate([T('Leviticus.14.39'),T('Leviticus.14.40')],{stay:true}); if(G.area!=='house') return;
    stage='remove'; $('count').textContent='STONES TAKEN AWAY 0 / 5';
    capVerse('Leviticus.14.40', 'take away the stones in which the plague is');
    ui.toast('Take away only the stones in which the plague is — the ones with mold in the cracks. Pry them out one at a time; they are cast without the city. The whole wall stays.',12000); }

  G.houseApi={ get stage(){ return stage; }, blocks, infected, removed, pryOut, beginScrape, beginReplace, beginPlaster, showBird, setCap };
}

