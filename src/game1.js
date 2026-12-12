import * as THREE from 'three';
/* =====================================================================
   The Stoning: first playable prototype
   A companion to Sara's Scripture Ripples (Stonings tab).
   All Scripture text comes verbatim (KJV) from stoning_tab.json, or from
   the KJV file of the Scripture Ripples project (extra-data block).
   v2 stubs (not built in this demo, by scope):
     - VISION: Mount Sinai bounds (Exodus 19:12-13; Hebrews 12:20), card sinai_bounds_ex19
     - VISION: Achan (Joshua 7), card achan_josh7; spot disturbed ground under the
       tent with the telescope, dig, lots from tribe to man, valley of Achor heap
     - VISION: house on sand / house on rock
   ===================================================================== */
const DATA = JSON.parse(document.getElementById('stoning-data').textContent);
const EXTRA = JSON.parse(document.getElementById('extra-data').textContent);
const QS = new URLSearchParams(location.search);
const FAST = QS.has('fast') ? 0.15 : 1;
function V(id){ const v = DATA.verses[id] || EXTRA[id]; if(!v){ console.warn('verse not in data:', id); return {ref:id,text:''}; } return v; }
function cardById(id){ return DATA.cards.find(c=>c.id===id); }
const T = id => ({lab:'TEXT', id});
const esc = s => String(s).replace(/[&<>]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
function rng(a){ return function(){ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
const R0 = rng(7);
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)); const lerp=(a,b,t)=>a+(b-a)*t;
const sleep = ms => new Promise(r=>setTimeout(r, ms*FAST));
const $ = id => document.getElementById(id);

/* ---------------- renderer ---------------- */
// Resilient start-up: try WebGL2/WebGL with decreasing demands, then an explicit WebGL1 context;
// if all fail (or ?2d is in the URL) fall back to the 2D compatibility renderer so the game stays playable.
const URLQ = new URLSearchParams(location.search);
let NO_WEBGL = URLQ.has('2d'); let WEBGL_FAIL = NO_WEBGL ? 'requested with ?2d' : '';
const webglProbe = ()=>{ try{ const c=document.createElement('canvas'); return !!(c.getContext('webgl2')||c.getContext('webgl',{failIfMajorPerformanceCaveat:false})||c.getContext('experimental-webgl')); }catch(e){ return false; } };
let renderer = null;
if(!NO_WEBGL){
  if(!webglProbe()) WEBGL_FAIL='WebGL is not available in this browser';
  else for(const make of [
    ()=>new THREE.WebGLRenderer({antialias:true, powerPreference:'high-performance'}),
    ()=>new THREE.WebGLRenderer({antialias:false, failIfMajorPerformanceCaveat:false, powerPreference:'default'}),
    ()=>{ const canvas=document.createElement('canvas'); const o={failIfMajorPerformanceCaveat:false, antialias:false}; const context=canvas.getContext('webgl',o)||canvas.getContext('experimental-webgl',o); if(!context) throw new Error('no WebGL1 context'); return new THREE.WebGLRenderer({canvas, context}); } ]){
    try{ renderer=make(); if(renderer && renderer.getContext && renderer.getContext()) break; renderer=null; }catch(e){ WEBGL_FAIL=String(e&&e.message||e); renderer=null; } }
}
if(!renderer){ NO_WEBGL=true; renderer=new SoftwareRenderer(); }
window.NO_WEBGL = NO_WEBGL;
if(!NO_WEBGL){ renderer.domElement.addEventListener('webglcontextlost', e=>{ e.preventDefault(); try{ ui.toast('The graphics context was lost. Restoring…',4000); }catch(_){} }, false);
  renderer.domElement.addEventListener('webglcontextrestored', ()=>{ try{ ui.toast('Graphics restored.',2000); }catch(_){} }, false); }
// Software-emulated WebGL (GPU blocklisted / hardware acceleration off) runs at a few fps at full resolution,
// which made walking crawl. Detect it and start at a lower resolution; frame() also adapts resolution to the frame rate.
let GL_RENDERER='', SOFT_GL=false;
if(!NO_WEBGL){ try{ const gl=renderer.getContext(); const ext=gl.getExtension('WEBGL_debug_renderer_info'); GL_RENDERER=String((ext&&gl.getParameter(ext.UNMASKED_RENDERER_WEBGL))||gl.getParameter(gl.RENDERER)||''); SOFT_GL=/swiftshader|llvmpipe|softpipe|software|basic render/i.test(GL_RENDERER); }catch(e){} }
const PR_MAX=Math.min(devicePixelRatio||1,2), PR_MIN=NO_WEBGL?1:.5;
let PR = SOFT_GL ? Math.min(PR_MAX,.6) : PR_MAX;
window.STONED_GFX={ get renderer(){ return GL_RENDERER; }, get soft(){ return SOFT_GL; }, get pr(){ return PR; } };
renderer.setPixelRatio(PR);
renderer.setSize(innerWidth, innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.15;
document.body.prepend(renderer.domElement);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(70, innerWidth/innerHeight, 0.03, 300);
scene.add(camera);
addEventListener('resize', ()=>{ renderer.setSize(innerWidth, innerHeight); camera.aspect=innerWidth/innerHeight; camera.updateProjectionMatrix(); kMat.uniforms.uRes.value.set(innerWidth,innerHeight); });

/* ---------------- procedural textures ---------------- */
function canvasTex(c, rep=[1,1]){ const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(rep[0],rep[1]); t.anisotropy=4; return t; }
function stoneCanvas({w=512,h=512,base=[74,66,58],vary=28,rows=6,mortar='#120d0a',seed=1,minW=60,maxW=150,gap=4,tint=null}={}){
  const c=document.createElement('canvas'); c.width=w; c.height=h; const g=c.getContext('2d'); const R=rng(seed);
  g.fillStyle=mortar; g.fillRect(0,0,w,h); const rh=h/rows;
  for(let r=0;r<rows;r++){ let x=-R()*maxW;
    while(x<w){ const bw=minW+R()*(maxW-minW); const v=(R()-.5)*vary;
      const col=`rgb(${base[0]+v|0},${base[1]+v*.95|0},${base[2]+v*.9|0})`;
      for(const off of [0,w,-w]){ g.fillStyle=col; g.beginPath(); const j=()=>(R()-.5)*gap*1.4;
        g.moveTo(x+off+gap+j(), r*rh+gap+j()); g.lineTo(x+off+bw-gap+j(), r*rh+gap+j()); g.lineTo(x+off+bw-gap+j(), (r+1)*rh-gap+j()); g.lineTo(x+off+gap+j(), (r+1)*rh-gap+j()); g.closePath(); g.fill(); }
      x+=bw; } }
  for(let i=0;i<w*h/22;i++){ const a=R(); g.fillStyle = a<.5?`rgba(0,0,0,${R()*.22})`:`rgba(255,240,220,${R()*.06})`; g.fillRect(R()*w,R()*h,1+R()*2.5,1+R()*2.5); }
  if(tint){ g.fillStyle=tint; g.fillRect(0,0,w,h); }
  return c;
}
function stainCanvas(color, seed){ // hollow strakes, greenish or reddish (Lev 14:37)
  const c=stoneCanvas({w:128,h:128,rows:1,minW:200,maxW:200,base:[78,70,60],seed,gap:2}); const g=c.getContext('2d'); const R=rng(seed+9);
  for(let i=0;i<14;i++){ g.strokeStyle=color.replace('A',(.18+R()*.25).toFixed(2)); g.lineWidth=2+R()*5; g.beginPath(); let x=R()*128, y=R()*128; g.moveTo(x,y); for(let k=0;k<5;k++){ x+= (R()-.5)*40; y+= (R()-.3)*30; g.lineTo(x,y);} g.stroke(); }
  return c;
}
function textCanvas(lines, {w=512,h=160,size=34,color='rgba(215,200,170,.75)',font='italic'}={}){
  const c=document.createElement('canvas'); c.width=w; c.height=h; const g=c.getContext('2d'); const R=rng(lines.join('').length);
  g.font=`${font} ${size}px Georgia, serif`; g.textAlign='center'; g.textBaseline='middle';
  lines.forEach((ln,i)=>{ const y=h/2+(i-(lines.length-1)/2)*size*1.25;
    for(let k=0;k<3;k++){ g.fillStyle=k<2?'rgba(0,0,0,.35)':color; g.fillText(ln, w/2+(k<2?(R()-.5)*3:0), y+(k<2?2:0)); } });
  return c;
}
const stoneWallTex = canvasTex(stoneCanvas({seed:3}), [2,1]);
const floorTex = canvasTex(stoneCanvas({seed:11,rows:4,minW:110,maxW:200,base:[58,52,46],vary:20}), [1,6]);
const beamTex = canvasTex(stoneCanvas({seed:5,rows:12,minW:400,maxW:500,base:[44,30,20],vary:10,gap:1,mortar:'#0b0705'}), [1,1]);

/* ---------------- geometry helpers ---------------- */
function roughGeo(size, seed, squash=.75){
  const geo=new THREE.IcosahedronGeometry(size,1); const p=geo.attributes.position; const R=rng(seed); const m=new Map();
  for(let i=0;i<p.count;i++){ const k=p.getX(i).toFixed(3)+','+p.getY(i).toFixed(3)+','+p.getZ(i).toFixed(3); let f=m.get(k); if(f===undefined){ f=.72+R()*.5; m.set(k,f);} p.setXYZ(i,p.getX(i)*f*1.15,p.getY(i)*f*squash,p.getZ(i)*f); }
  geo.computeVertexNormals(); return geo;
}
const roughMat = new THREE.MeshStandardMaterial({color:0x8a7f70, roughness:.95, flatShading:true});
function roughStone(size=.25, seed=1, color=null){ const m=new THREE.Mesh(roughGeo(size,seed), color?new THREE.MeshStandardMaterial({color,roughness:.95,flatShading:true}):roughMat); m.userData.r=size; return m; }
function hewnStone(seed){
  const c=document.createElement('canvas'); c.width=c.height=128; const g=c.getContext('2d'); g.fillStyle='#b8ab92'; g.fillRect(0,0,128,128);
  const R=rng(seed); for(let i=0;i<40;i++){ g.strokeStyle=`rgba(70,60,45,${.2+R()*.3})`; g.lineWidth=1; const y=R()*128; g.beginPath(); g.moveTo(0,y); g.lineTo(128,y+(R()-.5)*8); g.stroke(); }
  const m=new THREE.Mesh(new THREE.BoxGeometry(.5,.32,.36), new THREE.MeshStandardMaterial({map:canvasTex(c), roughness:.7})); m.userData.r=.3; return m;
}
function makeFigure({robe=0x3a2f28, skin=0x7a5a44, h=1, hood=true, raise=false, beard=null, bent=0, glow=null}={}){
  const g=new THREE.Group(); const rm=new THREE.MeshStandardMaterial({color:robe,roughness:1,flatShading:true}); const sm=new THREE.MeshStandardMaterial({color:skin,roughness:.9,flatShading:true});
  const up=new THREE.Group(); up.position.y=.75; up.rotation.x=bent; g.add(up);
  const legs=new THREE.Mesh(new THREE.CylinderGeometry(.3,.44,.8,7),rm); legs.position.y=.4; g.add(legs);
  const body=new THREE.Mesh(new THREE.CylinderGeometry(.17,.3,.8,7),rm); body.position.y=.38; up.add(body);
  const head=new THREE.Mesh(new THREE.IcosahedronGeometry(.14,0),sm); head.position.set(0,.9,.02); up.add(head);
  if(beard){ const b=new THREE.Mesh(new THREE.ConeGeometry(.09,.22,5),new THREE.MeshStandardMaterial({color:beard,flatShading:true})); b.position.set(0,.78,.1); b.rotation.x=Math.PI; up.add(b); }
  if(hood){ const hd=new THREE.Mesh(new THREE.SphereGeometry(.2,8,6,0,Math.PI*2,0,Math.PI*.62),rm); hd.position.set(0,.93,-.03); hd.scale.set(1,1.15,1.05); up.add(hd); }
  const armG=new THREE.CylinderGeometry(.05,.06,.6,5);
  const la=new THREE.Mesh(armG,rm); la.position.set(-.24,.42,.05); la.rotation.z=.25; up.add(la);
  const ra=new THREE.Group(); ra.position.set(.24,.7,0); up.add(ra);
  const raM=new THREE.Mesh(armG,rm); raM.position.y=-.3; ra.add(raM); ra.rotation.z=-.2;
  let stone=null;
  if(raise){ ra.rotation.set(-.3,0,Math.PI*.92); stone=roughStone(.11, (Math.random()*1e6)|0); stone.position.y=-.64; ra.add(stone); }
  g.scale.setScalar(h);
  g.userData={up,ra,stone,head,rm};
  return g;
}
function makeDoorway(color=0x2a1a10){
  const g=new THREE.Group(); const wm=new THREE.MeshStandardMaterial({color,roughness:.8});
  const a=new THREE.Mesh(new THREE.BoxGeometry(.15,2.3,.2),wm); a.position.set(-.6,1.15,0);
  const b=a.clone(); b.position.x=.6; const t=new THREE.Mesh(new THREE.BoxGeometry(1.35,.15,.2),wm); t.position.y=2.3;
  const v=new THREE.Mesh(new THREE.PlaneGeometry(1.05,2.25), new THREE.MeshBasicMaterial({color:0x000000})); v.position.set(0,1.12,-.02);
  const l=new THREE.Mesh(new THREE.PlaneGeometry(1.05,.03), new THREE.MeshBasicMaterial({color:0xffd9a0})); l.position.set(0,.02,.01);
  g.add(a,b,t,v,l); return g;
}
function flame(){ const g=new THREE.Group(); const m=new THREE.MeshBasicMaterial({color:0xffa040,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false});
  const f=new THREE.Mesh(new THREE.ConeGeometry(.07,.26,6),m); f.position.y=.13; const f2=new THREE.Mesh(new THREE.ConeGeometry(.04,.16,6),new THREE.MeshBasicMaterial({color:0xfff0a0,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false})); f2.position.y=.09;
  g.add(f,f2); g.userData.f=f; return g; }

/* ---------------- audio (Web Audio drone + heartbeat) ---------------- */
const Audio = {
  ctx:null, bpm:54, next:0, beatGain:.55,
  start(){ if(this.ctx){ try{ this.ctx.resume&&this.ctx.resume(); }catch(e){} return; } const AC=window.AudioContext||window.webkitAudioContext; if(!AC) return; let c; try{ c=this.ctx=new AC(); }catch(e){ return; } try{ const r=c.resume&&c.resume(); if(r&&r.catch) r.catch(()=>{}); }catch(e){}
    // iOS unlock: play one silent buffer inside the gesture
    try{ const sb=c.createBufferSource(); sb.buffer=c.createBuffer(1,1,22050); sb.connect(c.destination); sb.start(0); }catch(e){}
    this.master=c.createGain(); this.master.gain.value=.7; this.master.connect(c.destination);
    const lp=this.lp=c.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=320; lp.Q.value=4;
    const dg=this.drone=c.createGain(); dg.gain.value=.11; lp.connect(dg); dg.connect(this.master);
    this.oscs=[55,55.35,82.6,41.2].map((f,i)=>{ const o=c.createOscillator(); o.type=i==3?'sine':'sawtooth'; o.frequency.value=f; o.connect(lp); o.start(); return o; });
    const lfo=c.createOscillator(); lfo.frequency.value=.07; const lg=c.createGain(); lg.gain.value=140; lfo.connect(lg); lg.connect(lp.frequency); lfo.start();
    const nb=c.createBuffer(1,c.sampleRate*2,c.sampleRate); const d=nb.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1;
    this.noiseBuf=nb; const n=c.createBufferSource(); n.buffer=nb; n.loop=true; const bp=this.wind=c.createBiquadFilter(); bp.type='bandpass'; bp.frequency.value=500; bp.Q.value=.6;
    const ng=this.windG=c.createGain(); ng.gain.value=.025; n.connect(bp); bp.connect(ng); ng.connect(this.master); n.start();
    this.next=c.currentTime+.5; setInterval(()=>this.tick(),50);
    document.addEventListener('visibilitychange',()=>{ if(!document.hidden) try{ c.resume(); }catch(e){} });
  },
  tick(){ const c=this.ctx; if(!c) return; while(this.next < c.currentTime+.2){ this.beat(this.next, 1); this.beat(this.next+.26, .7); this.next += 60/this.bpm; } },
  beat(t, amp){ const c=this.ctx; const o=c.createOscillator(); const g=c.createGain(); o.type='sine'; o.frequency.setValueAtTime(62,t); o.frequency.exponentialRampToValueAtTime(34,t+.14);
    g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(this.beatGain*amp,t+.02); g.gain.exponentialRampToValueAtTime(.0001,t+.2); o.connect(g); g.connect(this.master); o.start(t); o.stop(t+.25); },
  thud(v=1){ const c=this.ctx; if(!c) return; const t=c.currentTime; const s=c.createBufferSource(); s.buffer=this.noiseBuf; const f=c.createBiquadFilter(); f.type='lowpass'; f.frequency.value=260; const g=c.createGain();
    g.gain.setValueAtTime(.9*v,t); g.gain.exponentialRampToValueAtTime(.001,t+.35); s.connect(f); f.connect(g); g.connect(this.master); s.start(t); s.stop(t+.4);
    const o=c.createOscillator(); o.frequency.setValueAtTime(90,t); o.frequency.exponentialRampToValueAtTime(40,t+.2); const og=c.createGain(); og.gain.setValueAtTime(.5*v,t); og.gain.exponentialRampToValueAtTime(.001,t+.25); o.connect(og); og.connect(this.master); o.start(t); o.stop(t+.3); },
  chime(f=660){ const c=this.ctx; if(!c) return; const t=c.currentTime; [1,1.5,2.01].forEach((m,i)=>{ const o=c.createOscillator(); o.type='sine'; o.frequency.value=f*m; const g=c.createGain(); g.gain.setValueAtTime(.0001,t); g.gain.exponentialRampToValueAtTime(.12/(i+1),t+.02); g.gain.exponentialRampToValueAtTime(.0001,t+2.5); o.connect(g); g.connect(this.master); o.start(t); o.stop(t+2.6); }); },
  whisper(){ const c=this.ctx; if(!c) return; const t=c.currentTime; const s=c.createBufferSource(); s.buffer=this.noiseBuf; const f=c.createBiquadFilter(); f.type='bandpass'; f.frequency.setValueAtTime(1800,t); f.frequency.linearRampToValueAtTime(900,t+1.5); f.Q.value=8;
    const g=c.createGain(); g.gain.setValueAtTime(.0001,t); g.gain.linearRampToValueAtTime(.18,t+.4); g.gain.linearRampToValueAtTime(.0001,t+1.6); const p=c.createStereoPanner?c.createStereoPanner():null; s.connect(f); if(p){p.pan.value=Math.random()*2-1; f.connect(p); p.connect(g);} else f.connect(g); g.connect(this.master); s.start(t); s.stop(t+1.7); },
  // plague-house dread: a low beating drone that grows near the sick walls, a slow wooden creak, a dry crack
  unease(v){ const c=this.ctx; if(!c) return; if(!this.uG){ const g=this.uG=c.createGain(); g.gain.value=0; const lp=c.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=170; [37,38.6,55.3].forEach((f,i)=>{ const o=c.createOscillator(); o.type=i===2?'sawtooth':'sine'; o.frequency.value=f; o.connect(lp); o.start(); }); lp.connect(g); g.connect(this.master); } this.uG.gain.setTargetAtTime(Math.max(0,Math.min(1,v))*.2,c.currentTime,.6); },
  creak(){ const c=this.ctx; if(!c) return; const t=c.currentTime; const o=c.createOscillator(); o.type='sawtooth'; o.frequency.setValueAtTime(92+Math.random()*30,t); o.frequency.exponentialRampToValueAtTime(48+Math.random()*10,t+1.1); const f=c.createBiquadFilter(); f.type='bandpass'; f.frequency.value=340; f.Q.value=9; const g=c.createGain(); g.gain.setValueAtTime(.0001,t); g.gain.linearRampToValueAtTime(.07,t+.25); g.gain.linearRampToValueAtTime(.0001,t+1.2); o.connect(f); f.connect(g); g.connect(this.master); o.start(t); o.stop(t+1.3); },
  crack(v=1){ const c=this.ctx; if(!c) return; const t=c.currentTime; const s=c.createBufferSource(); s.buffer=this.noiseBuf; const f=c.createBiquadFilter(); f.type='bandpass'; f.frequency.value=1400; f.Q.value=.8; const g=c.createGain(); g.gain.setValueAtTime(.5*v,t); g.gain.exponentialRampToValueAtTime(.001,t+.45); s.connect(f); f.connect(g); g.connect(this.master); s.start(t); s.stop(t+.5); },
  mood({bpm=54, filter=320, wind=.025, pitch=1, beat=.55}={}){ this.bpm=bpm; this.beatGain=beat; if(!this.ctx) return; const t=this.ctx.currentTime;
    this.lp.frequency.setTargetAtTime(filter,t,1.5); this.windG.gain.setTargetAtTime(wind,t,1.5); this.oscs.forEach((o,i)=>o.frequency.setTargetAtTime([55,55.35,82.6,41.2][i]*pitch,t,2)); }
};

/* ---------------- UI ---------------- */
let hintsOn = true;
const touchText = h => { h=String(h).replace(' Shift: hurry.','');
  return document.body.classList.contains('touch') ? h.replace('E takes a stone out.','USE takes a stone out.').replace('[Space]','TOOLS').replace(/^E · (take up|lift|leave|set the|take out)/,'TOOLS · $1').replace(/^E · /,'USE · ').replace('Q / E or scroll to turn','hold ◂ TURN ▸') : h.replace('[Space]','Space'); };
const byInput = (desk, tch) => document.body.classList.contains('touch') ? tch : desk;
const ui = {
  toastT:0,
  toast(html, ms=4500){ const t=$('toast'); t.innerHTML=touchText(html); t.style.opacity=1; clearTimeout(this.toastT); this.toastT=setTimeout(()=>{ t._armed=1; }, 900); t._armed=0; },
  prompt(s){ const p=$('prompt'); if(p._s!==s){ p._s=s; p.textContent=touchText(s||''); p.style.opacity=s?1:0; } },
  hud(){ const names=['jordan','altar','house','stones']; const lbl={jordan:'JORDAN',altar:'ALTAR',house:'HOUSE',stones:'STONES'};
    $('hud').innerHTML = `LOOP ${String(G.loop).padStart(2,'0')}<br>` + names.map(n=>`<span class="m ${G.done[n]?'on':''}"></span>${G.done[n]?lbl[n]:'· · ·'}`).join('<br>') + (G.attuned&&G.area==='hall'?`<br><span style="color:#e8d29a">THE DOOR: ${lbl[G.attuned]}</span>`:'');
  },
  // quiet, persistent cue for the ending path (refreshed every frame; only writes when it changes)
  cue(){ let c=''; try{ if(G.area==='hall' && !G.ended && G.hasScope && G.mode!=='scope'){
      if(G.merged) c=byInput('SPACE → TELESCOPE · LOOK HIGH IN THE CORNER','TOOLS → TELESCOPE · LOOK HIGH IN THE CORNER');
      else if(allDone()) c=byInput('4 / 4 · SPACE → KALEIDOSCOPE, TURN IT TO FOUR BECOME ONE','4 / 4 · TOOLS → KALEIDOSCOPE, TURN IT TO FOUR BECOME ONE');
      else if(typeof doorReady==='function' && !doorReady()) c=byInput('THE DOOR STAYS SHUT · TELESCOPE THE WRITINGS, THEN TURN THE GLASS','THE DOOR STAYS SHUT · TELESCOPE THE WRITINGS, THEN TURN THE GLASS'); } }catch(e){}
    const el=$('cue'); if(el && el._c!==c){ el._c=c; if(c) el.textContent=c; el.style.opacity=c?.8:0; } },
  help(){ $('help').style.display=hintsOn?'block':'none';
    $('help').innerHTML = G.hasScope
      ? 'WASD / arrows move · mouse or drag to look · E use · Space tools<br>Kaleidoscope: K raises it · Q / E or scroll turns it · Esc, K, X, right-click or a walking key lowers it · H or ? all controls'
      : 'WASD / arrow keys move (←/→ turn) · mouse or drag to look · E use · Space tools · H or ? all controls'; }
};
function verseHTML(item){
  if(item.lab==='TEXT'){ const v=V(item.id); return `<div><span class="lab TEXT">TEXT</span><span class="ref">${esc(v.ref)}</span><div class="vt kjv">${esc(v.text)}</div></div>`; }
  const lab = item.lab==='SARA' ? `<span class="lab SARA">${esc(item.labText||"SARA'S READING")}</span>` : `<span class="lab ${item.lab}">${({OBS:'OBSERVATION',VISION:'IMAGINED VISION'})[item.lab]||item.lab}</span>`;
  return `<div>${item.title?`<div class="title">${esc(item.title)}</div>`:''}${item.lab?lab:''}<div class="vt">${esc(item.text)}</div></div>`;
}
// narration queue: items are {lab:'TEXT',id} | {lab:'INFERENCE'|'OBS'|'SARA'|'',text,title}
let narrSkip=null, narrBusy=false, seqId=0;
let narrGen=0;
async function narrate(items, {hold=false, stay=false}={}){
  const tok=seqId, gen=++narrGen; narrBusy=true; const n=$('narr'), c=n.querySelector('.c');
  for(const it of items){ if(tok!==seqId) break;
    c.innerHTML=verseHTML(it); n.style.opacity=1;
    const len = it.lab==='TEXT' ? V(it.id).text.length : (it.text||'').length;
    const dur = clamp(2600+len*48, 4200, 15000);
    await new Promise(res=>{ let done=false; const fin=()=>{ if(done) return; done=true; narrSkip=null; res(); }; narrSkip=fin; if(!(stay||it.lab==='TEXT'||it.lab==='INFERENCE'||it.lab==='TYPOLOGY'||it.lab==='OBS'||it.lab==='SARA')) setTimeout(fin, dur*FAST); });
  }
  if(gen===narrGen){ if(!hold){ n.style.opacity=0; } narrBusy=false; } return tok===seqId;
}
function narrClear(){ document.body.classList.remove('choosing','verse-pop'); seqId++; $('narr').style.opacity=0; if(narrSkip) narrSkip(); $('choices').style.display='none'; document.querySelectorAll('#touch .ch').forEach(b=>b.style.display='none'); }
$('narr').addEventListener('click', e=>{ e.stopPropagation(); narrSkip&&narrSkip(); });
function choose(opts){ return new Promise(res=>{ const ch=$('choices'); ch.innerHTML=''; document.body.classList.add('choosing'); G.choosing=(i)=>{ if(!opts[i]) return; document.body.classList.remove('choosing'); ch.style.display='none'; document.querySelectorAll('#touch .ch').forEach(b=>b.style.display='none'); G.choosing=null; if(typeof focusGame==='function') focusGame(); res(i); };
  opts.forEach((o,i)=>{ const b=document.createElement('button'); b.innerHTML=`<b>${i+1}</b>${esc(o)}`; b.onclick=e=>{ e.stopPropagation(); G.choosing&&G.choosing(i); }; ch.appendChild(b); });
  ch.style.display='flex'; document.querySelectorAll('#touch .ch').forEach((b,i)=>b.style.display=i<opts.length?'inline-block':'none'); unlockPointer(); }); }
async function fade(to=1, ms=700){ $('fade').style.transition=`opacity ${ms*FAST}ms`; $('fade').style.opacity=to; await sleep(ms+50); }

/* ---------------- game state ---------------- */
const G = window.G = {
  area:'title', loop:0, done:{}, attuned:null, hasScope:false, mode:'walk', turn:0, zoom:1, merged:false, ended:false,
  carry:null, pick:[], near:[], update:null, walk:null, ground:()=>0, eye:1.62, frozen:false, readScroll:false, choosing:null,
  outcomeStones:null, readVerses:{}, kaleidoTurned:false, kaleidoIndex:-1, kaleidoAcc:0
};
const player = { pos:new THREE.Vector3(0,0,0), yaw:0, pitch:0, bob:0 };
