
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
