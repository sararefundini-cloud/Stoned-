import * as THREE from 'three';
/* =====================================================================
   STONED: first playable prototype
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
const renderer = new THREE.WebGLRenderer({antialias:true, powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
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
  mood({bpm=54, filter=320, wind=.025, pitch=1, beat=.55}={}){ this.bpm=bpm; this.beatGain=beat; if(!this.ctx) return; const t=this.ctx.currentTime;
    this.lp.frequency.setTargetAtTime(filter,t,1.5); this.windG.gain.setTargetAtTime(wind,t,1.5); this.oscs.forEach((o,i)=>o.frequency.setTargetAtTime([55,55.35,82.6,41.2][i]*pitch,t,2)); }
};

/* ---------------- UI ---------------- */
let hintsOn = true;
const touchText = h => !document.body.classList.contains('touch') ? h : String(h)
  .replace('Right-click or K: raise it to the eye. Scroll or Q/E: turn it.<br>T: draw it out as a telescope. Scroll: zoom.','KALEID: raise it to the eye. TURN ◂ ▸: turn it.<br>SCOPE: draw it out as a telescope. TURN ◂ ▸: zoom.')
  .replace(' Shift: hurry.','').replace('E takes a stone out.','USE takes a stone out.').replace('The telescope (T)','The telescope (SCOPE)')
  .replace('R opens the scroll','SCROLL opens the scroll').replace(/^E · /,'USE · ').replace('scroll or Q/E to turn','TURN ◂ ▸');
const ui = {
  toastT:0,
  toast(html, ms=4500){ const t=$('toast'); t.innerHTML=touchText(html); t.style.opacity=1; clearTimeout(this.toastT); this.toastT=setTimeout(()=>t.style.opacity=0, ms*Math.max(FAST,.4)); },
  prompt(s){ const p=$('prompt'); if(p._s!==s){ p._s=s; p.textContent=touchText(s||''); p.style.opacity=s?1:0; } },
  hud(){ const names=['jordan','altar','house','stones']; const lbl={jordan:'JORDAN',altar:'ALTAR',house:'HOUSE',stones:'STONES'};
    $('hud').innerHTML = `LOOP ${String(G.loop).padStart(2,'0')}<br>` + names.map(n=>`<span class="m ${G.done[n]?'on':''}"></span>${G.done[n]?lbl[n]:'· · ·'}`).join('<br>') + (G.attuned&&G.area==='hall'?`<br><span style="color:#e8d29a">THE DOOR: ${lbl[G.attuned]}</span>`:'');
  },
  help(){ $('help').style.display=hintsOn?'block':'none';
    $('help').innerHTML = G.hasScope
      ? 'WASD move · mouse look · E use<br>Right-click / K kaleidoscope · scroll or Q/E turn<br>T telescope · scroll or Q/E zoom · R scroll of the Law · H hide'
      : 'WASD move · mouse look · E use · H hide hints'; }
};
function verseHTML(item){
  if(item.lab==='TEXT'){ const v=V(item.id); return `<div><span class="lab TEXT">TEXT</span><span class="ref">${esc(v.ref)}</span><div class="vt kjv">${esc(v.text)}</div></div>`; }
  const lab = item.lab==='SARA' ? `<span class="lab SARA">${esc(item.labText||"SARA'S READING")}</span>` : `<span class="lab ${item.lab}">${item.lab==='OBS'?'OBSERVATION':item.lab}</span>`;
  return `<div>${item.title?`<div class="title">${esc(item.title)}</div>`:''}${item.lab?lab:''}<div class="vt">${esc(item.text)}</div></div>`;
}
// narration queue: items are {lab:'TEXT',id} | {lab:'INFERENCE'|'OBS'|'SARA'|'',text,title}
let narrSkip=null, narrBusy=false, seqId=0;
async function narrate(items, {hold=false}={}){
  const tok=seqId; narrBusy=true; const n=$('narr'), c=n.querySelector('.c');
  for(const it of items){ if(tok!==seqId) break;
    c.innerHTML=verseHTML(it); n.style.opacity=1;
    const len = it.lab==='TEXT' ? V(it.id).text.length : (it.text||'').length;
    const dur = clamp(2600+len*48, 4200, 15000);
    await new Promise(res=>{ let done=false; const fin=()=>{ if(done) return; done=true; narrSkip=null; res(); }; narrSkip=fin; setTimeout(fin, dur*FAST); });
  }
  if(!hold){ n.style.opacity=0; } narrBusy=false; return tok===seqId;
}
function narrClear(){ document.body.classList.remove('choosing'); seqId++; $('narr').style.opacity=0; if(narrSkip) narrSkip(); $('choices').style.display='none'; document.querySelectorAll('#touch .ch').forEach(b=>b.style.display='none'); }
$('narr').addEventListener('click', e=>{ e.stopPropagation(); narrSkip&&narrSkip(); });
function choose(opts){ return new Promise(res=>{ const ch=$('choices'); ch.innerHTML=''; document.body.classList.add('choosing'); G.choosing=(i)=>{ if(!opts[i]) return; document.body.classList.remove('choosing'); ch.style.display='none'; document.querySelectorAll('#touch .ch').forEach(b=>b.style.display='none'); G.choosing=null; res(i); };
  opts.forEach((o,i)=>{ const b=document.createElement('button'); b.innerHTML=`<b>${i+1}</b>${esc(o)}`; b.onclick=e=>{ e.stopPropagation(); G.choosing&&G.choosing(i); }; ch.appendChild(b); });
  ch.style.display='flex'; document.querySelectorAll('#touch .ch').forEach((b,i)=>b.style.display=i<opts.length?'inline-block':'none'); unlockPointer(); }); }
async function fade(to=1, ms=700){ $('fade').style.transition=`opacity ${ms*FAST}ms`; $('fade').style.opacity=to; await sleep(ms+50); }

/* ---------------- game state ---------------- */
const G = window.G = {
  area:'title', loop:0, done:{}, attuned:null, hasScope:false, mode:'walk', turn:0, zoom:1, merged:false, ended:false,
  carry:null, pick:[], near:[], update:null, walk:null, ground:()=>0, eye:1.62, frozen:false, readScroll:false, choosing:null,
  outcomeStones:null
};
const player = { pos:new THREE.Vector3(0,0,0), yaw:0, pitch:0, bob:0 };


/* ---------------- the kaleidoscope-telescope (procedural model) ---------------- */
const scopeObj = (()=>{
  const g=new THREE.Group();
  const brass=new THREE.MeshStandardMaterial({color:0xb08d57,metalness:.85,roughness:.32,emissive:0x1a1006});
  const dark=new THREE.MeshStandardMaterial({color:0x2a1d14,metalness:.3,roughness:.6});
  const tube=new THREE.Mesh(new THREE.CylinderGeometry(.034,.042,.30,18),brass); tube.rotation.x=Math.PI/2; g.add(tube);
  for(const z of [-.13,0,.13]){ const r=new THREE.Mesh(new THREE.TorusGeometry(.043,.006,6,20),dark); r.position.z=z; g.add(r); }
  const sleeves=[]; let rad=.03;
  for(let i=0;i<2;i++){ const s=new THREE.Mesh(new THREE.CylinderGeometry(rad,rad,.2,16),i?dark:brass); s.rotation.x=Math.PI/2; s.position.z=-.05; g.add(s); sleeves.push(s); rad-=.006; }
  const chamber=new THREE.Group(); chamber.position.z=-.17; g.add(chamber);
  const ch=new THREE.Mesh(new THREE.CylinderGeometry(.052,.052,.06,8),dark); ch.rotation.x=Math.PI/2; chamber.add(ch);
  const gemCols=[0xc0392b,0x2e86c1,0x27ae60,0xf1c40f,0x8e44ad,0xe67e22];
  for(let i=0;i<8;i++){ const a=i/8*Math.PI*2; const gm=new THREE.Mesh(new THREE.OctahedronGeometry(.012,0),new THREE.MeshStandardMaterial({color:gemCols[i%6],emissive:gemCols[i%6],emissiveIntensity:.5,metalness:.2,roughness:.2})); gm.position.set(Math.cos(a)*.035,Math.sin(a)*.035,-.032); chamber.add(gm); }
  const eye=new THREE.Mesh(new THREE.CylinderGeometry(.02,.026,.04,12),dark); eye.rotation.x=Math.PI/2; eye.position.z=.17; g.add(eye);
  g.scale.setScalar(.8);
  return {g, sleeves, chamber};
})();

/* kaleidoscope full-screen shader */
const kScene=new THREE.Scene(); const kCam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
const kMat=new THREE.ShaderMaterial({ depthTest:false, depthWrite:false,
  uniforms:{uTime:{value:0},uTurn:{value:0},uFold:{value:6},uLock:{value:0},uTint:{value:new THREE.Color(1,1,1)},uDots:{value:0},uMerge:{value:0},uRes:{value:new THREE.Vector2(innerWidth,innerHeight)},uRaise:{value:0}},
  vertexShader:`varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,
  fragmentShader:`precision highp float; varying vec2 vUv; uniform float uTime,uTurn,uFold,uLock,uDots,uMerge,uRaise; uniform vec3 uTint; uniform vec2 uRes;
  vec2 h2(vec2 p){ p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))); return fract(sin(p)*43758.5453); }
  vec3 vor(vec2 x){ vec2 n=floor(x),f=fract(x),mg,mr; float md=8.;
    for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){ vec2 g=vec2(float(i),float(j)); vec2 o=h2(n+g); vec2 r=g+o-f; float d=dot(r,r); if(d<md){md=d;mr=r;mg=g;} }
    md=8.; for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){ vec2 g=mg+vec2(float(i),float(j)); vec2 o=h2(n+g); vec2 r=g+o-f; if(dot(mr-r,mr-r)>1e-5) md=min(md,dot(.5*(mr+r),normalize(r-mr))); }
    return vec3(md,n+mg); }
  void main(){ vec2 p=(vUv-.5)*vec2(uRes.x/uRes.y,1.)*2.; float r=length(p); float a=atan(p.y,p.x);
    float seg=6.2831853/uFold; float aa=mod(a,seg); aa=abs(aa-seg*.5);
    vec2 q=vec2(cos(aa),sin(aa))*r; float t=uTurn; mat2 R=mat2(cos(t),-sin(t),sin(t),cos(t));
    vec2 s=R*(q*3.2)+vec2(t*.9,t*.35)+vec2(sin(uTime*.05),cos(uTime*.04))*.15;
    vec3 v=vor(s); float h=fract(sin(dot(v.yz,vec2(12.9898,78.233)))*43758.5453);
    vec3 stone=mix(vec3(.13,.11,.1),vec3(.58,.52,.46),h*h);
    vec3 gem=.5+.5*cos(6.2831*(h*1.7+vec3(0.,.33,.67))+t*.5);
    float gm=step(.74,h); vec3 col=mix(stone,gem*1.15,gm);
    col=mix(col,uTint*(.55+.5*h),uLock*.6);
    float edge=smoothstep(0.,.05,v.x); col*=mix(.08,1.,edge); col+=(1.-edge)*uTint*uLock*.9;
    float em=0.; if(uDots>.5){ float k=6.2831853/uDots; float a2=mod(a+uTime*.08,k)-k*.5; vec2 d=vec2(r*cos(a2)-.55,r*sin(a2)); em=smoothstep(.075,.045,length(d)); }
    em=max(em,smoothstep(.24,.2,r)*uMerge);
    col=mix(col,uTint*1.5+.15,em*uLock);
    col=mix(col,vec3(1.,.94,.82)*(.75+.25*h),uMerge*uLock*.55);
    float vig=smoothstep(1.02,.86,r); col*=vig; col*=.9+.1*sin(uTime*.7+r*5.);
    gl_FragColor=vec4(col,uRaise); }`, transparent:true });
kScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),kMat));
const VISIONS = [
  {id:'jordan', a:Math.PI*.25, name:'THE JORDAN', ref:'Joshua 3–4 · twelve stones', tint:new THREE.Color(.35,.6,1), dots:12},
  {id:'altar',  a:Math.PI*.75, name:'THE ALTAR', ref:'Exodus 20:25 · Deuteronomy 27:5–6', tint:new THREE.Color(1,.55,.25), dots:6},
  {id:'house',  a:Math.PI*1.25,name:'THE HOUSE', ref:'Leviticus 14:33–48', tint:new THREE.Color(.45,.9,.4), dots:7},
  {id:'stones', a:Math.PI*1.75,name:'THE STONES', ref:'Leviticus 20:10 · Deuteronomy 17:6–7 · Romans 6:23', tint:new THREE.Color(1,.25,.2), dots:3},
];
const MERGE = {id:'merge', a:0, name:'FOUR BECOME ONE', ref:'', tint:new THREE.Color(1,.92,.7), dots:0};
const allDone = ()=>VISIONS.every(v=>G.done[v.id]);
const angDist=(a,b)=>{ let d=((a-b)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI; return Math.abs(d); };
let kHold=0, kLockId=null, raise=0;

/* ---------------- scroll of the Law (fed by stoning_tab.json) ---------------- */
const scrollPages = (()=>{
  const pages=[]; const ii=DATA.intro_interpretation;
  const hier = ii.split('. ').find(s=>s.startsWith('The LORD gave the command'));
  pages.push({title:'The order of judgment', sub:'The LORD · the judges · the witnesses · the people',
    items:[T('Leviticus.24.13'),T('Leviticus.24.14'),T('Deuteronomy.17.8'),T('Deuteronomy.17.9'),T('Deuteronomy.17.6'),T('Deuteronomy.17.7'), {lab:'INFERENCE', text: hier ? hier.replace(/\.?$/,'.') : ''}]});
  const bl=cardById('blasphemer_lev24');
  pages.push({title:'Leviticus 24', sub:bl.title, items:[{lab:'OBS',text:bl.law_observation}, T('Leviticus.24.14'), T('Leviticus.24.16')]});
  const wa=cardById('woman_adultery_john8');
  pages.push({title:'The charge in John 8', sub:wa.title, items:[{lab:'OBS',text:wa.law_observation}, ...wa.law_ids.filter(i=>!/Deuteronomy\.17/.test(i)).map(T)]});
  for(const c of DATA.cards.filter(c=>/^What the Law said/.test(c.group))){
    const ids=c.law_ids.filter(i=>!/Deuteronomy\.17\.[67]$/.test(i) || c.id==='idolater_deut17');
    pages.push({title:c.title, sub:`${c.outcome}`, items:[{lab:'OBS',text:c.law_observation}, ...ids.map(T)], note: c.law_ids.length!==ids.length ? 'With the witness rule, Deuteronomy 17:6–7 (page 1).' : ''});
  }
  return pages;
})();
let scrollPage=0;
function renderScroll(){ const p=scrollPages[scrollPage];
  $('scroll').querySelector('.pg').innerHTML = `<h2>${esc(p.title)}</h2><div class="sub">${esc(p.sub||'')}</div>` + p.items.map(it=>`<div class="v">${verseHTML(it)}</div>`).join('') + (p.note?`<div style="font-size:12px;opacity:.7">${esc(p.note)}</div>`:'');
  $('snum').textContent=`THE SCROLL OF THE LAW · ${scrollPage+1} / ${scrollPages.length}`; }
function openScroll(page=null){ if(page!==null) scrollPage=page; renderScroll(); $('scroll').style.display='flex'; G.scrollOpen=true; G.readScroll=true; unlockPointer(); }
function closeScroll(){ $('scroll').style.display='none'; G.scrollOpen=false; }
$('sprev').onclick=e=>{e.stopPropagation(); scrollPage=(scrollPage+scrollPages.length-1)%scrollPages.length; renderScroll();};
$('snext').onclick=e=>{e.stopPropagation(); scrollPage=(scrollPage+1)%scrollPages.length; renderScroll();};
$('scroll').addEventListener('click',e=>{ if(e.target.id==='scroll') closeScroll(); });

/* ---------------- input ---------------- */
const keys={}; let isTouch = (window.matchMedia && matchMedia('(pointer:coarse)').matches) || 'ontouchstart' in window || (navigator.maxTouchPoints||0)>0;
function lockPointer(){ if(isTouch) return; try{ const r=cv.requestPointerLock && cv.requestPointerLock(); if(r && r.catch) r.catch(()=>{}); }catch(e){} }
function unlockPointer(){ try{ if(document.pointerLockElement && document.exitPointerLock) document.exitPointerLock(); }catch(e){} }
addEventListener('keydown', e=>{
  if(G.area==='title') return; const k=e.code; keys[k]=true;
  if(G.scrollOpen){ if(k==='KeyR'||k==='Escape') closeScroll(); if(k==='KeyA'||k==='ArrowLeft') $('sprev').click(); if(k==='KeyD'||k==='ArrowRight') $('snext').click(); return; }
  if(G.choosing && /^Digit[1-9]$/.test(k)){ G.choosing(+k.slice(5)-1); return; }
  if(k==='Enter'||k==='Space'){ narrSkip&&narrSkip(); if(G.ledgerNext) G.ledgerNext(); }
  if(k==='KeyH'){ hintsOn=!hintsOn; ui.help(); }
  if(k==='KeyK') toggleMode('kaleido');
  if(k==='KeyT') toggleMode('scope');
  if(k==='Escape' && G.mode!=='walk') setMode('walk');
  if(k==='KeyR'){ if(G.readScroll || G.area==='stones') openScroll(G.area==='stones'?0:null); else ui.toast('The scroll of the Law lies on the lectern, past the corner.'); }
  if(k==='KeyE' && G.mode==='walk') interact();
});
addEventListener('keyup', e=>{ keys[e.code]=false; });
const cv=renderer.domElement;
cv.addEventListener('contextmenu', e=>e.preventDefault());
cv.addEventListener('mousedown', e=>{
  if(G.area==='title') return;
  if(!document.pointerLockElement && !isTouch && !G.choosing && !G.scrollOpen){ lockPointer(); if(e.button!==2) return; }
  if(e.button===2) toggleMode('kaleido'); else if(e.button===0 && G.mode==='walk') interact();
});
addEventListener('mousemove', e=>{ if(document.pointerLockElement!==cv) return; const s=.0022/(G.mode==='scope'?G.zoom*.7:1);
  player.yaw-=e.movementX*s; player.pitch=clamp(player.pitch-e.movementY*s,-1.45,1.45); });
addEventListener('wheel', e=>{ const d=Math.sign(e.deltaY); if(G.mode==='kaleido') G.turn+=d*.045; else if(G.mode==='scope') G.zoom=clamp(G.zoom*(d<0?1.18:1/1.18),1,12); }, {passive:true});
// touch: left half = move stick, right half = look drag
const touch={move:null,look:null,mx:0,mz:0};
function enableTouchUI(){ isTouch=true; document.body.classList.add('touch'); $('touch').style.display='flex'; }
addEventListener('touchstart',()=>{ if(!document.body.classList.contains('touch')) enableTouchUI(); },{passive:true,capture:true});
// block page scroll / pinch / double-tap zoom (scrollable panels excepted)
document.addEventListener('touchmove',e=>{ if(!(e.target.closest && e.target.closest('#scroll .parch,#ledger .in'))) e.preventDefault(); },{passive:false});
['gesturestart','gesturechange','dblclick'].forEach(ev=>document.addEventListener(ev,e=>e.preventDefault(),{passive:false}));
if(isTouch) enableTouchUI();
{
  addEventListener('touchstart',e=>{ for(const t of e.changedTouches){ if(t.target.closest && t.target.closest('#touch,#choices,#narr,#scroll,#ledger,#end,#title')) continue;
    if(t.clientX<innerWidth/2 && !touch.move){ touch.move={id:t.identifier,x:t.clientX,y:t.clientY}; const s=$('stick'); s.style.display='block'; s.style.left=(t.clientX-55)+'px'; s.style.top=(t.clientY-55)+'px'; s.style.bottom='auto'; }
    else if(!touch.look) touch.look={id:t.identifier,x:t.clientX,y:t.clientY}; } },{passive:true});
  addEventListener('touchmove',e=>{ for(const t of e.changedTouches){
    if(touch.move&&t.identifier===touch.move.id){ const dx=clamp((t.clientX-touch.move.x)/50,-1,1), dy=clamp((t.clientY-touch.move.y)/50,-1,1); touch.mx=dx; touch.mz=dy; $('stick').firstChild.style.transform=`translate(${dx*35}px,${dy*35}px)`; }
    if(touch.look&&t.identifier===touch.look.id){ const s=.005/(G.mode==='scope'?G.zoom*.7:1); player.yaw-=(t.clientX-touch.look.x)*s; player.pitch=clamp(player.pitch-(t.clientY-touch.look.y)*s,-1.45,1.45); touch.look.x=t.clientX; touch.look.y=t.clientY; } } },{passive:true});
  addEventListener('touchend',e=>{ for(const t of e.changedTouches){ if(touch.move&&t.identifier===touch.move.id){ touch.move=null; touch.mx=touch.mz=0; $('stick').style.display='none'; $('stick').firstChild.style.transform=''; } if(touch.look&&t.identifier===touch.look.id) touch.look=null; } });
  const hold={}; $('touch').querySelectorAll('button').forEach(b=>{ const k=b.dataset.k;
    const press=()=>{ if(G.area==='title') return; if(k==='use') interact(); if(k==='kal') toggleMode('kaleido'); if(k==='tel') toggleMode('scope');
      if(k==='scr'){ if(G.scrollOpen) closeScroll(); else if(G.readScroll||G.area==='stones') openScroll(G.area==='stones'?0:null); else ui.toast('The scroll of the Law lies on the lectern, past the corner.'); }
      if(k==='next'){ narrSkip&&narrSkip(); if(G.ledgerNext) G.ledgerNext(); } if(k==='c1'&&G.choosing) G.choosing(0); if(k==='c2'&&G.choosing) G.choosing(1); if(k==='l'||k==='r') hold[k]=true; };
    b.addEventListener('touchstart',e=>{ e.preventDefault(); e.stopPropagation(); press(); b.classList.add('on'); },{passive:false});
    b.addEventListener('touchend',e=>{ e.preventDefault(); e.stopPropagation(); hold[k]=false; b.classList.remove('on'); },{passive:false});
    b.addEventListener('touchcancel',()=>{ hold[k]=false; b.classList.remove('on'); });
    b.addEventListener('click',e=>{ e.stopPropagation(); if(!b._t) press(); setTimeout(()=>hold[k]=false,150); }); });
  touch.hold=hold;
}

/* ---------------- modes ---------------- */
function setMode(m){
  if(m!=='walk' && !G.hasScope){ ui.toast('Nothing is in your hands yet.'); return; }
  if(m==='kaleido' && G.area!=='hall'){ ui.toast('Here the kaleidoscope shows only stones. It turns in the hallway.'); }
  G.mode=m; $('scope').style.display = m==='scope'?'block':'none'; $('kh').style.display = m==='kaleido'?'block':'none';
  $('cross').style.display = m==='walk'?'block':'none';
  if(m!=='scope') G.zoom=1; if(m!=='kaleido'){ kHold=0; }
  if(m==='kaleido') Audio.chime(220);
}
function toggleMode(m){ setMode(G.mode===m?'walk':m); }

/* ---------------- interaction ---------------- */
const ray=new THREE.Raycaster(); const v2=new THREE.Vector2(0,0); const tmpV=new THREE.Vector3(); const fwd=new THREE.Vector3();
function currentTarget(){
  camera.getWorldDirection(fwd);
  if(G.pick.length){ ray.setFromCamera(v2,camera); ray.far=2.8; const hits=ray.intersectObjects(G.pick.filter(o=>o.visible&&o.userData.interact&&(!o.userData.interact.can||o.userData.interact.can())),true);
    if(hits.length){ let o=hits[0].object; while(o && !o.userData.interact) o=o.parent; if(o) return o.userData.interact; } }
  let best=null, bd=.82;
  for(const it of G.near){ if(it.can && !it.can()) continue; const p=it.pos(); tmpV.copy(p).sub(camera.position); const dist=Math.hypot(tmpV.x,tmpV.z); if(dist>(it.r||2.2)) continue;
    const hl=Math.hypot(fwd.x,fwd.z)||1; const dot= dist<.3 ? 1 : (tmpV.x*fwd.x+tmpV.z*fwd.z)/(dist*hl); if(dot>bd){ bd=dot; best=it; } }
  return best;
}
function interact(){ if(G.frozen||G.choosing) return; const t=currentTarget(); if(t) t.act(); }
function carryStone(mesh){ G.carry=mesh; mesh.removeFromParent(); camera.add(mesh); mesh.position.set(.0,-.38,-.62); mesh.rotation.set(.3,.2,0); Audio.thud(.3); }
function dropCarry(){ const m=G.carry; G.carry=null; if(m) m.removeFromParent(); return m; }


/* ---------------- areas ---------------- */
let areaGroup=null;
function setArea(name, group, {fog, bg, walk, ground=()=>0, eye=1.62}={}){
  if(areaGroup && areaGroup!==hall.g) { areaGroup.removeFromParent(); areaGroup.traverse(o=>{ if(o.geometry) o.geometry.dispose(); }); }
  hall.g.visible = name==='hall'; if(name!=='hall' && group){ scene.add(group); }
  areaGroup = name==='hall' ? hall.g : group; G.area=name; G.walk=walk; G.ground=ground; G.eye=eye; G.update=null; G.pick=[]; G.near=[]; G.frozen=false;
  scene.fog = fog||null; scene.background = bg!==undefined ? new THREE.Color(bg) : new THREE.Color(0);
  $('cardp').style.display='none'; $('count').textContent=''; ui.hud();
}
const inRects=(rects,x,z)=>rects.some(r=>x>=r[0]&&x<=r[1]&&z>=r[2]&&z<=r[3]);

/* ---------------- the hallway (P.T.-style L-shaped loop) ---------------- */
const hall = (()=>{
  const g=new THREE.Group(); const H=3.2; const S={};
  const wallMat=(len)=>{ const t=stoneWallTex.clone(); t.needsUpdate=true; t.repeat.set(len/3.2,1); return new THREE.MeshStandardMaterial({map:t,bumpMap:t,bumpScale:.04,roughness:.95,color:0xcfc6b8}); };
  const wall=(len,x,z,ry)=>{ const m=new THREE.Mesh(new THREE.PlaneGeometry(len,H),wallMat(len)); m.position.set(x,H/2,z); m.rotation.y=ry; g.add(m); return m; };
  S.walls=[ wall(23,1.5,-9.5,-Math.PI/2), wall(20,-1.5,-8,Math.PI/2), wall(3,0,2,Math.PI), wall(13.5,-5.25,-21,0), wall(10.5,-6.75,-18,Math.PI), wall(3,-12,-19.5,Math.PI/2) ];
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(13.5,23),new THREE.MeshStandardMaterial({map:floorTex,bumpMap:floorTex,bumpScale:.03,roughness:.9})); fl.rotation.x=-Math.PI/2; fl.position.set(-5.25,0,-9.5); floorTex.repeat.set(4,7); g.add(fl);
  const ce=new THREE.Mesh(new THREE.PlaneGeometry(13.5,23),new THREE.MeshStandardMaterial({color:0x1a120c,roughness:1})); ce.rotation.x=Math.PI/2; ce.position.set(-5.25,H,-9.5); g.add(ce);
  const beamM=new THREE.MeshStandardMaterial({map:beamTex,color:0x8a6a50,roughness:.9});
  for(let z=0;z>-21;z-=2.6){ const b=new THREE.Mesh(new THREE.BoxGeometry(3,.22,.25),beamM); b.position.set(0,H-.11,z); g.add(b); }
  for(let x=-2.6;x>-12;x-=2.6){ const b=new THREE.Mesh(new THREE.BoxGeometry(.25,.22,3),beamM); b.position.set(x,H-.11,-19.5); g.add(b); }
  // skirting stones along the floor (Diablo feel)
  const rs=rng(21); for(let i=0;i<30;i++){ const s=roughStone(.08+rs()*.1,100+i); const leg=rs()<.65; s.position.set(leg?(rs()<.5?-1.4:1.4):-1.5-rs()*10, .04, leg?-rs()*20:(rs()<.5?-18.1:-20.9)); s.rotation.y=rs()*6; g.add(s); }
  // torches
  S.torches=[];
  const torch=(x,z,ry)=>{ const t=new THREE.Group(); const br=new THREE.Mesh(new THREE.CylinderGeometry(.03,.05,.4,6),new THREE.MeshStandardMaterial({color:0x221810,metalness:.5,roughness:.6})); br.rotation.z=.5; t.add(br);
    const f=flame(); f.position.set(.1,.2,0); t.add(f); const l=new THREE.PointLight(0xff9a55, 9, 11, 1.7); l.position.set(.15,.35,0); t.add(l);
    t.position.set(x,2.0,z); t.rotation.y=ry; g.add(t); S.torches.push({t,f,l,base:9}); };
  torch(1.38,-5,Math.PI); torch(-1.38,-12.5,0); torch(.2,-20.85,Math.PI/2); torch(-7.5,-20.85,Math.PI/2);
  S.amb=new THREE.HemisphereLight(0x5a4a3a,0x0a0806,.5); g.add(S.amb);
  // start door (closed; opens ajar in later loops)
  S.doorPivot=new THREE.Group(); S.doorPivot.position.set(-.62,0,1.96); g.add(S.doorPivot);
  const dm=new THREE.MeshStandardMaterial({color:0x3a2416,roughness:.8}); const door=new THREE.Mesh(new THREE.BoxGeometry(1.24,2.3,.08),dm); door.position.set(.62,1.15,0); S.doorPivot.add(door);
  const knob=new THREE.Mesh(new THREE.SphereGeometry(.035,8,6),new THREE.MeshStandardMaterial({color:0xb08d57,metalness:.9,roughness:.3})); knob.position.set(1.1,1.05,-.06); S.doorPivot.add(knob);
  const fr=makeDoorway(0x24160d); fr.position.set(0,0,1.99); fr.rotation.y=Math.PI; fr.children[3].visible=false; fr.children[4].visible=false; g.add(fr);
  S.redLight=new THREE.PointLight(0xff2a10,0,6,2); S.redLight.position.set(0,1.2,2.6); g.add(S.redLight);
  // end door (the loop)
  S.endDoor=makeDoorway(); S.endDoor.position.set(-11.98,0,-19.5); S.endDoor.rotation.y=Math.PI/2; g.add(S.endDoor);
  // marks above the end door, one per vision
  S.marks=VISIONS.map((v,i)=>{ const m=new THREE.Mesh(new THREE.OctahedronGeometry(.06,0),new THREE.MeshStandardMaterial({color:0x332a20,emissive:v.tint,emissiveIntensity:0,roughness:.5})); m.position.set(-11.9,2.65,-19.95+i*.3); g.add(m); return m; });
  // table with the kaleidoscope
  const tm=new THREE.MeshStandardMaterial({color:0x2e1c10,roughness:.85});
  const top=new THREE.Mesh(new THREE.BoxGeometry(.6,.05,.9),tm); top.position.set(1.05,.82,-3); g.add(top);
  for(const [dx,dz] of [[-.25,-.4],[.25,-.4],[-.25,.4],[.25,.4]]){ const l=new THREE.Mesh(new THREE.BoxGeometry(.05,.8,.05),tm); l.position.set(1.05+dx,.4,-3+dz); g.add(l); }
  S.table=top; scopeObj.g.position.set(1.0,.88,-3); scopeObj.g.rotation.set(0,.4,Math.PI/2*0); g.add(scopeObj.g);
  const candle=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,.12,8),new THREE.MeshStandardMaterial({color:0xd8cdb0})); candle.position.set(1.15,.905,-3.3); g.add(candle);
  const cf=flame(); cf.scale.setScalar(.35); cf.position.set(1.15,.97,-3.3); g.add(cf); S.candleL=new THREE.PointLight(0xffb070,2.2,4,1.6); S.candleL.position.set(1.1,1.15,-3.2); g.add(S.candleL);
  S.pebbles=new THREE.Group(); S.pebbles.position.set(1.12,.845,-2.7); g.add(S.pebbles); // the subtle loop counter: one pebble per loop
  // lectern with the scroll of the Law
  const lec=new THREE.Group(); const st=new THREE.Mesh(new THREE.CylinderGeometry(.06,.14,1.0,6),tm); st.position.y=.5; lec.add(st);
  const lt=new THREE.Mesh(new THREE.BoxGeometry(.6,.04,.42),tm); lt.position.y=1.04; lt.rotation.x=-.35; lec.add(lt);
  const parch=new THREE.Mesh(new THREE.PlaneGeometry(.46,.3),new THREE.MeshStandardMaterial({map:canvasTex(textCanvas(['THE LAW','Deut. 17:6-7 · Lev. 24'],{w:256,h:160,size:22,color:'rgba(60,35,15,.9)',font:'bold'})),color:0xe8d8b0,roughness:.9}));
  parch.position.set(0,1.065,0); parch.rotation.x=-Math.PI/2+.35; parch.position.z+=.0; lec.add(parch);
  for(const s of [-1,1]){ const rl=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,.36,8),new THREE.MeshStandardMaterial({color:0x5a3a20})); rl.rotation.x=Math.PI/2; rl.rotation.z=Math.PI/2; rl.position.set(s*.24,1.08,0); lec.add(rl); }
  lec.position.set(-4.5,0,-20.55); g.add(lec); S.lectern=lec;
  const lecL=new THREE.PointLight(0xffc080,2.5,4,1.6); lecL.position.set(-4.5,1.7,-20.1); g.add(lecL);
  // the head stone of the corner (Psalm 118:22), outer corner, high
  S.head=roughStone(.26,4242,0x9a8e7c); S.head.position.set(1.22,2.82,-20.72); g.add(S.head);
  const hl=new THREE.PointLight(0xffc890,3.2,4,1.5); hl.position.set(.6,2.2,-20.2); g.add(hl);
  S.headGlow=new THREE.PointLight(0xffe0a0,0,3,2); S.headGlow.position.set(.9,2.6,-20.4); g.add(S.headGlow);
  // scratched clues, readable only through the telescope
  S.clues=[];
  const clue=(lines,x,y,z,ry,{w=.42,ref='',vid=null,minLoop=0,minDone=0}={})=>{ w*=1.3; const m=new THREE.Mesh(new THREE.PlaneGeometry(w,w*.31),new THREE.MeshBasicMaterial({map:canvasTex(textCanvas(lines)),transparent:true,depthWrite:false,opacity:.9,fog:false}));
    m.position.set(x,y,z); m.rotation.y=ry; g.add(m); const c={m,text:lines.join(' '),ref,vid,minLoop,minDone}; S.clues.push(c); return c; };
  clue(['the stone which the builders refused'],1.49,1.55,-11,-Math.PI/2,{ref:'Psalm 118:22',vid:'Psalms.118.22'});
  clue(['What mean these stones?'],-1.49,1.3,-7,Math.PI/2,{ref:'Joshua 4:21',vid:'Joshua.4.21'});
  clue(['no iron tool'],1.49,.6,-15.5,-Math.PI/2,{w:.3,ref:'Deuteronomy 27:5',vid:'Deuteronomy.27.5'});
  clue(['hollow strakes, greenish or reddish'],-2.2,.9,-20.99,0,{ref:'Leviticus 14:37',vid:'Leviticus.14.37'});
  clue(['He that is without sin among you'],-1.49,2.4,-15.5,Math.PI/2,{ref:'John 8:7',vid:'John.8.7'});
  clue(['four become one'],-10.4,2.45,-20.99,0,{w:.3,minDone:1});
  clue(['then look up, to the head of the corner'],-3.2,.35,-18.01,Math.PI,{w:.45,minDone:2});
  clue(['turn it until the pattern is still'],1.49,1.0,-1.2,-Math.PI/2,{w:.4,minLoop:1});
  // the figure at the end of the hall
  S.fig=makeFigure({robe:0x0c0a09,skin:0x1a1512,h:1.08}); S.fig.position.set(-11.2,0,-19.5); S.fig.rotation.y=Math.PI/2; g.add(S.fig); S.fig.visible=false;
  // loose stones on the floor (more each loop)
  S.cairn=new THREE.Group(); S.cairn.position.set(.3,0,-9.5); g.add(S.cairn);
  scene.add(g); g.visible=false;
  return {g,...S};
})();
const HALL_RECTS=[[-1.2,1.2,-20.7,1.7],[-11.9,1.2,-20.7,-18.3]];

function applyLoop(n){
  const R=rng(1000+n*31);
  hall.torches.forEach((t,i)=>{ t.base = 9; t.l.color.set(0xff9a55); t.f.visible=true; });
  hall.doorPivot.rotation.y=0; hall.redLight.intensity=0; hall.fig.visible=false; hall.amb.intensity=.5;
  let fogD=.075, fogC=0x070504;
  if(n>=1){ hall.torches[1].base=5; }
  if(n>=2){ hall.doorPivot.rotation.y=-.35; hall.redLight.intensity=6; }
  if(n>=3 && n%2===1){ hall.torches.forEach((t,i)=>{ if(i!==2){ t.base=0; t.f.visible=false; } }); hall.amb.intensity=.32; fogD=.1; }
  if(n>=3 && n%2===0){ hall.torches.forEach(t=>t.l.color.set(0xd06040)); }
  if(n>=2 && (n%3===2 || Object.keys(G.done).length>=2)) hall.fig.visible=true;
  // omen: the hallway leans toward the attuned vision
  const omen={jordan:0x0a1420, altar:0x14100c, house:0x08140a, stones:0x1a0a06}[G.attuned];
  if(omen){ fogC=omen; fogD+=.02; }
  scene.fog=new THREE.FogExp2(fogC,fogD); scene.background=new THREE.Color(fogC);
  // the cairn grows by one stone each loop
  while(hall.cairn.children.length<Math.min(n,14)){ const i=hall.cairn.children.length; const s=roughStone(.09+R()*.05,500+i); const a=i*2.4; s.position.set(Math.cos(a)*.25*(i>6?.5:1), .06+(i>6?.13:0)+(i>11?.12:0), Math.sin(a)*.25*(i>6?.5:1)); hall.cairn.add(s); }
  while(hall.pebbles.children.length<Math.min(n,10)){ const i=hall.pebbles.children.length; const p=new THREE.Mesh(new THREE.IcosahedronGeometry(.012,0),roughMat); p.position.set((i%5)*.03,0,Math.floor(i/5)*.03); hall.pebbles.add(p); }
  hall.marks.forEach((m,i)=>{ m.material.emissiveIntensity = G.done[VISIONS[i].id] ? 2.2 : 0; });
  hall.clues.forEach(c=>{ c.m.visible = n>=c.minLoop && Object.keys(G.done).length>=c.minDone; });
  hall.headGlow.intensity = 0;
  const done=Object.keys(G.done).length;
  Audio.mood({bpm:54+n*4+done*3, filter:320-Math.min(n,6)*25, wind:.025+n*.006, pitch:1-Math.min(n,8)*.015});
}

function enterHall(fromVision=false){
  setArea('hall', null, {walk:(x,z)=>inRects(HALL_RECTS,x,z)});
  applyLoop(G.loop);
  player.pos.set(0,0,.8); player.yaw=0; player.pitch=0; G.merged=false;
  G.near=[
    {pos:()=>hall.table.position, r:2, can:()=>!G.hasScope, label:'E · take the kaleidoscope', act:takeScope},
    {pos:()=>hall.lectern.position, r:2.2, label:'E · read the scroll of the Law', act:()=>openScroll()},
    {pos:()=>new THREE.Vector3(0,1,1.9), r:1.6, label:'E · the door is shut', act:()=>{ Audio.thud(.4); ui.toast(G.loop>=2?'Red light under the door. It does not open from this side.':'It does not open.'); }},
  ];
  G.update=updateHall; ui.hud();
  if(G.loop===4) setTimeout(()=>Audio.whisper(),3000);
}
function takeScope(){
  G.hasScope=true; scopeObj.g.removeFromParent(); camera.add(scopeObj.g); scopeObj.g.rotation.set(0,0,0); Audio.chime(440); ui.help();
  narrate([{lab:'',title:'The kaleidoscope',text:'Brass, cold, heavier than it looks. Turned, it shows stones. Drawn out, it shows what is far.'}]);
  ui.toast('Right-click or K: raise it to the eye. Scroll or Q/E: turn it.<br>T: draw it out as a telescope. Scroll: zoom.', 9000);
}
let figSeen=0;
function updateHall(dt,t){
  // end door: the loop
  if(player.pos.x < -11.25) { throughDoor(); return; }
  if(hall.fig.visible){ hall.fig.rotation.y=Math.PI/2+Math.sin(t*.3)*.05; const d=Math.hypot(player.pos.x-hall.fig.position.x, player.pos.z-hall.fig.position.z);
    if(d<6.5 && G.mode!=='scope'){ hall.fig.visible=false; Audio.whisper(); Audio.bpm+=10; } }
  if(G.merged){ hall.headGlow.intensity=2+Math.sin(t*3)*.8; }
}
async function throughDoor(){
  if(G.frozen) return; G.frozen=true; setMode('walk'); narrClear(); Audio.thud(.5); await fade(1,600);
  if(G.attuned){ const v=G.attuned; G.attuned=null; startVision(v); }
  else { G.loop++; enterHall(); if(G.loop===1) setTimeout(()=>ui.toast('The same hallway. Not quite the same.'),900); }
  await fade(0,900);
}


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


/* ---------------- VISION 4: the stones (the player is the accused) ----------------
   Crowd: one figure per card in "Recorded events" and "Attempts, threats, and fears"
   (stoning_tab.json), each with a lightbulb coloured by the card's practice verdict. */
const verdictColor = v => /as commanded|under the ban/.test(v) ? 0xfff1c0 : /misused|not presented|not a legal|not a formal|assault/.test(v) ? 0xff4a30 : 0x6a8aff;
function visionStones(){
  const g=new THREE.Group();
  g.add(groundMesh(60,60,40,(x,z)=>Math.sin(x*.2)*Math.cos(z*.25)*.15,(x,z,y,c)=>{ const n=(Math.sin(x*3)*Math.cos(z*2.7)*.5+.5)*.06; c.setRGB(.42+n,.34+n,.26+n); }));
  const cw=new THREE.Mesh(new THREE.BoxGeometry(40,7,2),new THREE.MeshStandardMaterial({map:(()=>{const t=stoneWallTex.clone(); t.needsUpdate=true; t.repeat.set(10,2); return t;})(),color:0x9a8268})); cw.position.set(0,3.5,-16); g.add(cw);
  const gate=new THREE.Mesh(new THREE.PlaneGeometry(3,4.5),new THREE.MeshBasicMaterial({color:0x080504})); gate.position.set(0,2.25,-14.98); g.add(gate);
  g.add(new THREE.HemisphereLight(0xffa070,0x2a1a20,1.1)); const sun=new THREE.DirectionalLight(0xff8a50,1.4); sun.position.set(-10,4,-6); g.add(sun);
  const crowdCards=DATA.cards.filter(c=>(c.group==='Recorded events'||/^Attempts/.test(c.group)) && c.id!=='woman_adultery_john8');
  const crowd=[]; const cr=rng(808);
  crowdCards.forEach((c,i)=>{ const a=i/crowdCards.length*Math.PI*2+Math.PI/2; const r=4.1+(i%2)*.5;
    const eldest=i===0; const f=makeFigure({robe:[0x4a3a2c,0x3a3028,0x5a4632,0x2e2a26][i%4],h:.95+cr()*.15,raise:true,beard:eldest?0xe8e4dc:[0x2a1c10,0x4a3a2a,0x6a6a6a][i%3],bent:eldest?.22:0});
    f.position.set(Math.sin(a)*r,0,Math.cos(a)*r); f.lookAt(0,0,0); g.add(f);
    const bulb=new THREE.Mesh(new THREE.SphereGeometry(.07,10,8),new THREE.MeshBasicMaterial({color:verdictColor(c.practice_verdict)})); bulb.position.set(f.position.x,2.45,f.position.z); g.add(bulb);
    const halo=new THREE.Mesh(new THREE.SphereGeometry(.2,10,8),new THREE.MeshBasicMaterial({color:verdictColor(c.practice_verdict),transparent:true,opacity:.18,blending:THREE.AdditiveBlending,depthWrite:false})); bulb.add(halo);
    crowd.push({f,card:c,bulb,halo,seen:false,a,r,leave:-1}); });
  const flying=[];
  setArea('stones', g, {fog:new THREE.FogExp2(0x6a3a2a,.045), bg:0x6a3a2a, walk:()=>false, eye:.95});
  player.pos.set(0,0,0); player.yaw=0; player.pitch=.12;
  Audio.mood({bpm:84,filter:260,wind:.06,pitch:.88,beat:.75});
  let looked=null, shake=0, beam=null, seenN=0, phase='look';
  const head=new THREE.Vector3();
  function showCard(cw){ const c=cw.card; const vid=(c.practice_ids&&c.practice_ids.length?c.practice_ids:c.passage_ids).slice(-1)[0]; const v=V(vid);
    $('cardp').innerHTML=`<div class="title">${esc(c.title)}</div><div>${esc(c.outcome)}</div><div class="verdict"><span style="color:#${verdictColor(c.practice_verdict).toString(16).padStart(6,'0')}">●</span> Verdict in the text: ${esc(c.practice_verdict)}</div>`+
      `<div style="margin:6px 0"><span class="lab OBS">OBSERVATION</span>${esc(c.practice_observation.length>330?c.practice_observation.slice(0,330).replace(/\s\S*$/,'')+' …':c.practice_observation)}</div>`+
      `<div><span class="lab TEXT">TEXT</span><span class="ref">${esc(v.ref)}</span><div style="font-style:italic;margin-top:4px">${esc(v.text)}</div></div>`;
    $('cardp').style.display='block'; }
  G.update=(dt,t)=>{
    camera.getWorldDirection(fwd); let best=null, bd=.985;
    for(const cw of crowd){ if(cw.leave>=0) continue; cw.f.getWorldPosition(head); head.y=1.65; tmpV.copy(head).sub(camera.position).normalize(); const d=tmpV.dot(fwd); if(d>bd){ bd=d; best=cw; } }
    if(best!==looked){ looked=best; if(best && phase!=='end'){ showCard(best); if(!best.seen){ best.seen=true; seenN++; best.halo.scale.setScalar(1.8); } } else $('cardp').style.display='none'; }
    for(const cw of crowd){ cw.halo.material.opacity=.15+Math.sin(t*3+cw.a*5)*.06; if(cw.f.userData.stone) cw.f.userData.ra.rotation.x=-.3+Math.sin(t*2+cw.a)*.08;
      if(cw.leave>=0){ cw.leave+=dt; if(cw.leave>.6){ const out=new THREE.Vector3(cw.f.position.x,0,cw.f.position.z).normalize(); cw.f.position.addScaledVector(out,dt*1.3); cw.f.rotation.y=Math.atan2(out.x,out.z); cw.bulb.position.x=cw.f.position.x; cw.bulb.position.z=cw.f.position.z; } } }
    for(const s of flying){ if(s.done) continue; s.t+=dt/s.dur; const k=Math.min(1,s.t); s.m.position.lerpVectors(s.from,s.to,k); s.m.position.y+=Math.sin(k*Math.PI)*1.2; s.m.rotation.x+=dt*8;
      if(k>=1){ s.done=true; s.m.position.y=.1; if(s.hit){ shake=.35; Audio.thud(1); const d=$('dark'); d.style.transition='none'; d.style.opacity=beam?.45:.8; setTimeout(()=>{ d.style.transition='opacity .9s'; d.style.opacity=s.keepDark||0; },60); } } }
    if(shake>0){ shake=Math.max(0,shake-dt); camera.position.x+=(Math.random()-.5)*shake*.3; camera.position.y+=(Math.random()-.5)*shake*.3; }
    if(beam){ beam.material.opacity=Math.min(.45,beam.material.opacity+dt*.15); }
  };
  function throwFrom(cw, keepDark=0){ const st=cw.f.userData.stone; if(!st) return; const from=st.getWorldPosition(new THREE.Vector3()); st.visible=false; const m=roughStone(.11,(Math.random()*1e5)|0); m.position.copy(from); g.add(m);
    flying.push({m,from,to:new THREE.Vector3((Math.random()-.5)*.6,.9,(Math.random()-.5)*.6),t:0,dur:.55,hit:true,keepDark}); }
  function dropStone(cw){ const st=cw.f.userData.stone; if(!st) return; const from=st.getWorldPosition(new THREE.Vector3()); st.visible=false; const m=roughStone(.11,(Math.random()*1e5)|0); g.add(m); flying.push({m,from,to:new THREE.Vector3(from.x,.1,from.z),t:0,dur:.45,hit:false}); setTimeout(()=>Audio.thud(.35),400); }
  // Sara's clarification: the accused is truly guilty under the Law; the sentence is carried out
  // (Romans 6:23, not softened). Repenting during the stoning leads to heaven; refusing leads to hell.
  // The heavens opening (as for Stephen) is visual only, not a claim of innocence.
  const witnesses=[crowd[0],crowd[1]];
  (async()=>{
    await narrate([{lab:'',title:'Vision · The Stones',text:'Outside the city. Knees in the dust. A ring of faces, and every hand holds a stone. The charge is adultery, and the charge is true.'},T('Leviticus.20.10')]);
    if(G.area!=='stones') return;
    ui.toast('Look into each face: every light is a case from the Stonings tab. R opens the scroll of the Law.',8000);
    await sleep(5000); if(G.area!=='stones') return;
    const p1=await choose(['Ask for the witnesses (Deuteronomy 17:6–7)','Say nothing']);
    if(G.area!=='stones') return; $('cardp').style.display='none';
    if(p1===0){ for(const w of witnesses){ w.f.position.multiplyScalar(.6); w.bulb.position.x=w.f.position.x; w.bulb.position.z=w.f.position.z; w.halo.scale.setScalar(2.4); }
      await narrate([T('Deuteronomy.17.6'),{lab:'',text:'Two witnesses step forward. The judges have heard the matter.'},T('Deuteronomy.17.9')]); }
    if(G.area!=='stones') return;
    narrate([T('Deuteronomy.17.7')]); phase='end';
    for(const w of witnesses){ throwFrom(w); await sleep(900); }
    await sleep(1200); if(G.area!=='stones') return;
    const p2=await choose(['Confess the sin and look up','Refuse: curse them, and throw a stone back']);
    if(G.area!=='stones') return;
    if(p2===0) await repent(); else await refuse();
  })();
  async function repent(){
    // the heavens opening: visual only
    beam=new THREE.Mesh(new THREE.CylinderGeometry(.6,2.5,40,24,1,true),new THREE.MeshBasicMaterial({color:0xfff4d0,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide})); beam.position.set(0,20,0); g.add(beam);
    scene.fog.color.set(0x8a5a40); scene.background.set(0x8a5a40); Audio.chime(392); player.pitch=.9;
    narrate([{lab:'',text:'The stones still come. Above them, the heavens open.'},T('Romans.6.23')]);
    for(let i=0;i<crowd.length;i++){ throwFrom(crowd[(i*5+2)%crowd.length], i>9?.45:0); await sleep(700); }
    await sleep(3500); $('white').style.opacity=1; await sleep(2400);
    completeVision('stones','repent'); $('dark').style.opacity=0; await returnFromVision(); $('white').style.opacity=0; }
  async function refuse(){
    const mine=roughStone(.12,555); carryStone(mine); await sleep(900);
    const target=looked||crowd[2]; dropCarry(); g.add(mine); const from=camera.getWorldPosition(new THREE.Vector3()); flying.push({m:mine,from,to:target.f.position.clone().setY(1.2),t:0,dur:.5,hit:false}); Audio.thud(.6);
    for(const cw of crowd){ cw.bulb.material.color.set(0xff2a10); cw.halo.material.color.set(0xff2a10); }
    narrate([T('Romans.6.23'),T('Matthew.10.28')]);
    for(let i=0;i<crowd.length;i++){ throwFrom(crowd[(i*3+2)%crowd.length], i>8?.92:0); await sleep(650); }
    await sleep(6000); completeVision('stones','refuse'); await sleep(800); $('dark').style.opacity=0; returnFromVision(); }
}

function startVision(id){ narrClear(); setMode('walk'); dropCarry(); ({jordan:visionJordan, altar:visionAltar, house:visionHouse, stones:visionStones})[id](); ui.help(); }

/* ---------------- the ending: the Stone Mason ---------------- */
async function beginEnding(){
  if(G.ended) return; G.ended=true; G.frozen=true; setMode('walk'); narrClear(); Audio.chime(262); $('white').style.opacity=1; await sleep(2000);
  const hell = G.done.stones==='refuse';
  const g=new THREE.Group(); const sr=rng(99);
  g.add(groundMesh(50,50,30,(x,z)=>Math.max(0,Math.hypot(x,z)-9)*.3,(x,z,y,c)=>c.setRGB(.2,.17,.14)));
  for(let i=0;i<90;i++){ const s=roughStone(.1+sr()*.25,2000+i,0x6a6052); const a=sr()*Math.PI*2, r=2+sr()*12; s.position.set(Math.cos(a)*r,.05,Math.sin(a)*r-3); g.add(s); }
  const corner=new THREE.Mesh(roughGeo(.6,4242,.9),new THREE.MeshStandardMaterial({color:0xb8ab92,roughness:.8,flatShading:true,emissive:hell?0x000000:0x2a1e08})); corner.position.set(1.4,.5,-4); g.add(corner);
  const mason=makeFigure({robe:0x2a2420,skin:0x6a5040,h:1.12}); mason.position.set(0,0,-3.2); g.add(mason);
  const held=roughStone(.16,4242,0xb8ab92); held.position.set(0,.55,.32); mason.userData.up.add(held);
  const warm=new THREE.PointLight(hell?0xff2a10:0xffd8a0, hell?4:14, 12, 1.5); warm.position.set(0,3,-1.5); g.add(warm);
  g.add(new THREE.HemisphereLight(0x5a4a3a,0x0a0806,.5));
  setArea('ending', g, {fog:new THREE.FogExp2(hell?0x1a0402:0x1a120a,.06), bg:hell?0x1a0402:0x1a120a, walk:(x,z)=>Math.hypot(x,z+1)<5.5});
  player.pos.set(0,0,2); player.yaw=0; player.pitch=.05; Audio.mood({bpm:hell?96:46,filter:hell?220:520,wind:.03,pitch:hell?.8:1.05,beat:hell?.8:.35});
  G.update=(dt,t)=>{ held.rotation.y+=dt*.3; if(hell) mason.rotation.y=lerp(mason.rotation.y,Math.PI,dt*.4); warm.intensity=(hell?4:14)+Math.sin(t*2)*1.2; };
  $('white').style.opacity=0; await sleep(1500);
  if(!hell){
    await narrate([{lab:'',title:'The Stone Mason',text:'A cloaked figure turns a rough stone in its hands, the one the builders would not use.'},T('Psalms.118.22'),T('1 Peter.2.4'),T('1 Peter.2.5'),T('1 Peter.2.6'),T('1 Peter.2.7')]);
    await showLedger(['debt','bigger','who_pays','payment']);
    await narrate([T('Romans.6.23')]);
    $('white').style.opacity=1; await sleep(2400);
    endPanel('THE LOOP IS BROKEN', `<p>The rejected stone is the head of the corner.</p>${creditHTML()}`, 'WALK THE HALLWAY AGAIN', ()=>location.reload());
  } else {
    await narrate([{lab:'',title:'The Stone Mason',text:'The figure holds the rough stone, and turns away. In the vision of the stones, the debt was refused.'}]);
    await showLedger(['debt','bigger']);
    await narrate([T('Revelation.20.14')]);
    endPanel('THE LOOP HOLDS', `<p>The debt and the bigger debt stand on the ledger. The rows for who pays, and payment, stay unread.</p><p style="opacity:.7">The vision of the stones can be entered again.</p>`, 'RETURN TO THE HALLWAY', ()=>{ $('end').style.display='none'; delete G.done.stones; G.ended=false; G.loop++; fade(1,10); enterHall(); fade(0,1200); });
  }
}
function creditHTML(){ return `<p style="font-size:12px;opacity:.6;letter-spacing:.1em;margin-top:30px">STONED · a companion to Scripture Ripples, by Sara<br>Stonings tab, ledger and readings from Scripture Ripples · KJV text · AI-assisted</p>`; }
function endPanel(title, html, btn, fn){ const e=$('end'); e.innerHTML=`<h2>${title}</h2>${html}<button>${btn}</button>`; e.style.display='flex'; e.querySelector('button').onclick=fn; unlockPointer(); }
function showLedger(ids){ return new Promise(res=>{
  const L=DATA.ledger; const rows=L.rows.filter(r=>ids.includes(r.id)); const box=$('ledger').querySelector('.in');
  box.innerHTML=`<div class="title" style="font-size:15px">${esc(L.title)}</div>` + rows.map(r=>`<div class="row"><div class="lbl">${esc(r.label)} <span class="lab ${r.claim}">${r.claim}</span></div><div class="vt" style="font-size:15px">${esc(r.summary)}</div>`+
    r.verse_ids.map(id=>{ const v=V(id); return `<div class="vv"><span class="lab TEXT">TEXT</span><span class="ref">${esc(v.ref)}</span> ${esc(v.text)}</div>`; }).join('') +
    (r.sara_reading?`<div style="margin-top:8px"><span class="lab SARA">${esc((r.sara_label||"Sara's reading").toUpperCase())}</span>${esc(r.sara_reading)}</div>`:'') + `</div>`).join('') + `<div class="cont">ENTER / CLICK ▸</div>`;
  $('ledger').style.display='flex'; unlockPointer();
  const els=[...box.querySelectorAll('.row')]; let i=0; let timer;
  const next=()=>{ clearTimeout(timer); if(i<els.length){ els[i].classList.add('on'); els[i].scrollIntoView({behavior:'smooth',block:'nearest'}); i++; timer=setTimeout(next, 16000*FAST); } else { $('ledger').style.display='none'; G.ledgerNext=null; res(); } };
  G.ledgerNext=next; $('ledger').onclick=next; next(); }); }

/* ---------------- telescope focus: clues, the figure, the head of the corner ---------------- */
let focusT=0, focusOn=null, breakT=0;
function updateScope(dt){
  $('zoom').textContent='×'+G.zoom.toFixed(1); if(G.area!=='hall'){ return; }
  camera.getWorldDirection(fwd); let best=null, bd=1e9;
  const cands=hall.clues.filter(c=>c.m.visible).map(c=>({o:c.m,c})); cands.push({o:hall.head,c:{head:true}}); if(hall.fig.visible) cands.push({o:hall.fig,c:{fig:true}});
  for(const k of cands){ k.o.getWorldPosition(tmpV); if(k.c.fig) tmpV.y=1.4; const dist=tmpV.distanceTo(camera.position); tmpV.sub(camera.position).normalize(); const ang=Math.acos(clamp(tmpV.dot(fwd),-1,1));
    const lim=Math.max(.015, Math.atan(.3/dist)*1.2); const need = k.c.head ? 3.5 : clamp(dist/2.2,1.5,8);
    if(ang<lim && G.zoom>=need && ang<bd){ bd=ang; best=k.c; } }
  if(best!==focusOn){ focusOn=best; focusT=0; } else focusT+=dt;
  if(best && focusT>.5 && !best._shown){ best._shown=true; setTimeout(()=>best._shown=false,6000);
    if(best.fig) { ui.toast('A cloaked figure. It is holding something heavy, rough, unshaped. A stone.',5000); Audio.whisper(); }
    else if(best.head){ ui.toast(allDone()&&G.merged ? 'The stone at the head of the corner. Uncut. Hold it in the glass…' : 'High in the corner, one stone left rough. The builders passed it over.',5000); }
    else ui.toast(`“${best.text}”${best.ref?`<br><span class="ref">${best.ref}</span>`:''}`,6000); }
  if(best&&best.head&&allDone()&&G.merged){ breakT+=dt; hall.headGlow.intensity=2+breakT*6; if(breakT>2.6) beginEnding(); } else breakT=Math.max(0,breakT-dt);
}

/* ---------------- kaleidoscope update ---------------- */
function updateKaleido(dt,t){
  const rate=(keys.KeyE?1:0)-(keys.KeyQ?1:0)+(touch.hold?.r?1:0)-(touch.hold?.l?1:0); G.turn+=rate*dt*.9;
  const tt=((G.turn%(Math.PI*2))+Math.PI*2)%(Math.PI*2);
  const list=[...VISIONS, MERGE]; let best=null, bd=9; for(const v of list){ const d=angDist(tt,v.a); if(d<bd){bd=d;best=v;} }
  // gentle magnet toward the nearest lock when not turning (helps coarse touch buttons)
  if(!rate && bd<.2 && bd>.002){ let diff=((best.a-tt)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI; G.turn+=diff*Math.min(1,dt*3); }
  let lock = 1-smooth(.025,.13,bd); const avail = G.area==='hall' && (best.id==='merge' ? allDone() : !G.done[best.id]);
  if(!avail) lock*=best.id==='merge'?0:.35;
  kMat.uniforms.uLock.value=lock; kMat.uniforms.uTint.value.copy(best.tint); kMat.uniforms.uDots.value=best.dots; kMat.uniforms.uMerge.value=best.id==='merge'?1:0;
  kMat.uniforms.uFold.value = best.id==='merge' && lock>.5 ? 4 : (best.dots===12||best.dots===6?6:8);
  const kh=$('kh'); const name=kh.querySelector('.n'), ref=kh.querySelector('.r'), bar=kh.querySelector('i');
  if(lock>.5 && G.area==='hall'){ name.textContent = (best.id!=='merge'&&G.done[best.id]) ? best.name+' · SEEN' : best.name; ref.textContent=best.ref; }
  else { name.textContent=''; ref.textContent= G.area==='hall' ? touchText('scroll or Q/E to turn') : ''; }
  if(lock>.85 && avail){ kHold+=dt; bar.style.width=Math.min(100,kHold/1.3*100)+'%';
    if(kHold>1.3 && kLockId!==best.id){ kLockId=best.id; Audio.chime(best.id==='merge'?784:494);
      if(best.id==='merge'){ G.merged=true; ui.toast('The four patterns fold into one stone. It stays, even when the eye is lowered.',7000); }
      else { G.attuned=best.id; ui.hud(); applyLoop(G.loop); ui.toast(`The pattern holds: ${best.name}. The door at the end of the hall leads there now.`,6000); } } }
  else { kHold=0; bar.style.width='0%'; if(lock<.3) kLockId=null; }
}


/* ---------------- main loop ---------------- */
const clock=new THREE.Clock(); const mv=new THREE.Vector3();
function frame(){
  requestAnimationFrame(frame);
  const dt=Math.min(clock.getDelta(),.05), t=clock.elapsedTime;
  // movement
  if(G.area!=='title' && !G.frozen && !G.scrollOpen && !G.choosing){
    let f=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)-touch.mz, s=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0)+touch.mx;
    if(G.mode==='kaleido'){ f*=.3; s*=.3; }
    const sp=(keys.ShiftLeft||keys.ShiftRight?4.4:2.5)*(G.area==='hall'?.9:1);
    const L=Math.hypot(f,s); if(L>1){ f/=L; s/=L; }
    if(L>.01 && G.walk){ const cy=Math.cos(player.yaw), sy=Math.sin(player.yaw);
      const dx=(-sy*f+cy*s)*sp*dt, dz=(-cy*f-sy*s)*sp*dt;
      if(G.walk(player.pos.x+dx,player.pos.z)) player.pos.x+=dx; if(G.walk(player.pos.x,player.pos.z+dz)) player.pos.z+=dz; player.bob+=dt*sp*2.4; }
  }
  if(G.area==='hall' && player.pos.x < -11.25 && !G.frozen) throughDoor();
  const gy=G.ground(player.pos.x,player.pos.z);
  camera.position.set(player.pos.x, gy+G.eye+Math.sin(player.bob)*.035, player.pos.z);
  camera.rotation.set(player.pitch, player.yaw, 0, 'YXZ');
  // modes
  const kal=G.mode==='kaleido', sc=G.mode==='scope';
  raise=lerp(raise, kal?1:0, dt*6); kMat.uniforms.uRaise.value=smooth(.3,.95,raise); kMat.uniforms.uTime.value=t; kMat.uniforms.uTurn.value=G.turn;
  if(kal) updateKaleido(dt,t);
  const zoomT=sc?G.zoom:1; camera.fov=lerp(camera.fov,70/zoomT,dt*8); camera.updateProjectionMatrix();
  if(G.hasScope){ const so=scopeObj; const tp= kal? [0,-.02,-.16] : sc? [0,-.02,-.2] : [.26,-.25,-.55];
    so.g.position.lerp(tmpV.set(...tp),dt*8); so.g.rotation.x=lerp(so.g.rotation.x, kal||sc?0:.15, dt*6); so.g.rotation.y=lerp(so.g.rotation.y, kal||sc?0:.25, dt*6);
    so.g.visible = raise<.8 && !sc; so.sleeves[0].position.z=lerp(so.sleeves[0].position.z, sc?-.22:-.05, dt*6); so.sleeves[1].position.z=lerp(so.sleeves[1].position.z, sc?-.36:-.05, dt*6);
    so.chamber.rotation.z=G.turn; if(G.carry) so.g.visible=false; }
  if(sc){ const zr=(touch.hold?.r?1:0)-(touch.hold?.l?1:0)+(keys.KeyE?1:0)-(keys.KeyQ?1:0); if(zr) G.zoom=clamp(G.zoom*Math.pow(2.2,zr*dt),1,12); updateScope(dt); }
  // hallway life
  if(G.area==='hall'){ for(const tr of hall.torches){ tr.l.intensity=tr.base*(.82+Math.sin(t*13+tr.t.position.z)*.08+Math.sin(t*31+tr.t.position.x)*.06+Math.random()*.06); tr.f.userData.f.scale.y=1+Math.sin(t*17+tr.t.position.z)*.15; } hall.candleL.intensity=2.2+Math.sin(t*11)*.3; }
  if(G.update) G.update(dt,t);
  // interaction prompt
  if(G.mode==='walk' && !G.frozen && !G.choosing){ const it=currentTarget(); ui.prompt(it ? it.label : ''); } else ui.prompt('');
  renderer.autoClear=true; renderer.render(scene,camera);
  if(raise>.05){ renderer.autoClear=false; renderer.render(kScene,kCam); }
}

/* ---------------- start ---------------- */
async function start(){
  if(G.area!=='title') return; G.area='starting'; $('title').style.display='none'; Audio.start(); ui.help();
  enterHall(); G.loop=0; applyLoop(0); ui.hud(); await fade(0,1400);
  lockPointer();
  await narrate([{lab:'',title:'Stoned',text:'A hallway of stone. A heartbeat that is not quite yours. At the far end, a door.'}]);
  if(!G.hasScope) ui.toast('Something lies on the table to the right.',6000);
}
// start on tap / click / touchend (whichever arrives first); no pointer lock on touch devices
const startTap=e=>{ if(e.type==='touchend'){ e.preventDefault(); enableTouchUI(); } Audio.start(); start(); };
['click','touchend','pointerup'].forEach(ev=>$('title').addEventListener(ev,startTap,{passive:false}));
addEventListener('keydown',e=>{ if(G.area==='title' && (e.code==='Enter'||e.code==='Space')) startTap(e); });
$('go').textContent = isTouch ? 'TAP TO ENTER' : 'CLICK TO ENTER'; $('nojs').style.display='none';
if(isTouch) $('ctl').innerHTML='Left side: drag to walk · right side: drag to look<br>USE · KALEID (kaleidoscope) · SCOPE (telescope) · TURN ◂ ▸ turns or zooms<br>NEXT continues the text · 1 / 2 choose · headphones recommended';
let rotSince=0, rotWas=false;
function checkRot(){ const portrait=isTouch && innerHeight>innerWidth*1.15 && G.area!=='title'; if(portrait&&!rotWas) rotSince=performance.now(); rotWas=portrait; $('rot').style.display = (portrait && performance.now()-rotSince<5000) ? 'block':'none'; }
addEventListener('resize',checkRot); addEventListener('orientationchange',()=>setTimeout(()=>{ dispatchEvent(new Event('resize')); checkRot(); },250)); setInterval(checkRot,1000);
frame();
ui.hud();

/* test hooks (used by the automated preview; harmless in play) */
window.STONED = { G, player, camera, start, startVision, beginEnding, setMode, takeScope, enterHall, applyLoop, openScroll, closeScroll, narrClear,
  lookAt(x,y,z){ const c=camera.position; const dx=x-c.x, dy=y-c.y, dz=z-c.z; player.yaw=Math.atan2(-dx,-dz); player.pitch=Math.atan2(dy,Math.hypot(dx,dz)); },
  look(yaw,pitch){ player.yaw=yaw; player.pitch=pitch; }, at(x,z){ player.pos.set(x,0,z); }, data:DATA, scrollPages };
