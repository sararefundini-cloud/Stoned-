
/* ---------------- the kaleidoscope-telescope (procedural model) ---------------- */
const scopeObj = buildScope();

/* kaleidoscope full-screen shader */
const kScene=new THREE.Scene(); const kCam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
const kMat=new THREE.ShaderMaterial({ depthTest:false, depthWrite:false, transparent:true,
  uniforms:{uTime:{value:0},uTurn:{value:0},uFold:{value:12},uLock:{value:0},uTint:{value:new THREE.Color(1,1,1)},uDots:{value:0},uMerge:{value:0},uRes:{value:new THREE.Vector2(innerWidth,innerHeight)},uRaise:{value:0}},
  vertexShader:`varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,
  // "Universe of Japanese kaleidoscope": 12-fold mirrored stained-glass crystal mandala
  fragmentShader:`precision highp float; varying vec2 vUv; uniform float uTime,uTurn,uFold,uLock,uDots,uMerge,uRaise; uniform vec3 uTint; uniform vec2 uRes;
  float h1(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
  vec3 hue(float h){ return clamp(abs(mod(h*6.+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.); }
  vec3 jewel(float h){ return h<.16?vec3(.04,.14,.66): h<.30?vec3(.66,.03,.09): h<.42?vec3(.03,.50,.22): h<.52?vec3(.03,.52,.56): h<.66?vec3(1.,.62,.08): h<.80?vec3(.40,.08,.66): h<.90?vec3(.10,.28,.85): vec3(.95,.97,1.); }
  vec4 tri(vec2 p){ vec2 g=vec2(p.x+p.y*.57735,p.y*1.1547); vec2 i=floor(g), f=fract(g); float up=step(f.x+f.y,1.);
    float e= up>.5 ? min(min(f.x,f.y),1.-f.x-f.y) : min(min(1.-f.x,1.-f.y),f.x+f.y-1.);
    vec2 rel=f-(up>.5?vec2(.3333):vec2(.6667)); return vec4(e, h1(i*2.+up), atan(rel.y,rel.x), length(rel)); }
  void main(){ vec2 p=(vUv-.5)*uRes/min(uRes.x,uRes.y)*2.; float r=length(p); float a=atan(p.y,p.x);
    float seg=6.2831853/uFold; float aa=mod(a+3.14159,seg); aa=abs(aa-seg*.5);
    vec2 q=vec2(cos(aa),sin(aa))*r; float t=uTurn; mat2 R=mat2(cos(t*.7),-sin(t*.7),sin(t*.7),cos(t*.7));
    vec2 s=R*q+vec2(t*.23,t*.11);
    vec4 A=tri(s*5.2+vec2(.3,.1)); mat2 R30=mat2(.866,-.5,.5,.866); vec4 B=tri(R30*s*3.1+vec2(t*.05,1.7));
    float shift=uLock*.0;
    vec3 cA=jewel(A.y); float facA=.55+.45*cos(A.z*3.+A.y*6.28+t*2.); cA*=facA*(1.15-A.w*.9);
    vec3 cB=jewel(fract(B.y*1.7+.13)); float facB=.6+.4*cos(B.z*2.+B.y*9.+t*1.3); cB*=facB;
    float ov=step(.48,B.y); vec3 col=mix(cA,cA*.55+cB*cB*1.4,ov*.6);
    // harmony shifts toward the vision being approached
    col=mix(col,col*(uTint*1.25+.15),uLock*.38);
    float edge=min(A.x,mix(1.,B.x*1.6,ov));
    float seam=1.-smoothstep(.0,.05,edge);
    vec3 seamC=mix(vec3(.42,.3,.08),hue(a*.3+r*2.+t*.4)*1.1,.35+uLock*.4);
    col=mix(col,seamC*.55,seam*.85);
    // crisp crystal glints that sparkle as it turns
    float gl=pow(max(0.,sin(A.y*53.+t*24.+uTime*1.5)),70.)*smoothstep(.12,.25,A.x);
    col+=vec3(1.,.98,.92)*gl*1.6;
    col+=hue(A.y+t*.2)*pow(max(0.,sin(B.y*31.-t*18.)),40.)*.25*ov;
    // vision emblem: a ring of glowing jewels
    float em=0.; if(uDots>.5){ float k=6.2831853/uDots; float a2=mod(a+uTime*.06,k)-k*.5; vec2 d=vec2(r*cos(a2)-.52,r*sin(a2)); em=smoothstep(.04,.02,length(d)); }
    col=mix(col,uTint*1.4+.1,em*uLock*.5);
    // the four become one: radiant white crystal
    float m=uMerge*uLock; vec3 white=vec3(1.,.98,.94)*(.75+.25*facA)+hue(A.y+a*.2)*.12; col=mix(col,white,m*.85); col+=vec3(1.,.95,.85)*smoothstep(.3,.0,r)*m*.8;
    col*=.92+.08*sin(uTime*.7+r*6.);
    col*=smoothstep(.98,.72,r)*.35+.65*step(r,.86);
    // ornate gold eyepiece bezel
    float bz=smoothstep(.855,.865,r)*smoothstep(1.,.99,r);
    vec3 gold=vec3(.86,.62,.22)*(.45+.55*pow(abs(sin(a*72.)),.6))*(.6+.4*sin(r*80.));
    float bead=smoothstep(.016,.008,length(vec2((r-.93),mod(a*.93+.0,6.2831853/64.)*.93-.045)));
    gold+=vec3(1.,.85,.5)*bead*.8; gold*=.7+.3*smoothstep(.86,.9,r);
    col=mix(col,gold,bz); col*=step(r,1.);
    gl_FragColor=vec4(col,uRaise); }` });
kScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),kMat));
const VISIONS = [
  {id:'jordan', a:Math.PI*.25, name:'THE JORDAN', ref:'Joshua 3–4 · twelve stones', tint:new THREE.Color(.35,.6,1), dots:12},
  {id:'altar',  a:Math.PI*.75, name:'THE ALTAR', ref:'Exodus 20:25 · Deuteronomy 27:5–6', tint:new THREE.Color(1,.55,.25), dots:6},
  {id:'house',  a:Math.PI*1.25,name:'THE HOUSE', ref:'Leviticus 14:33–48', tint:new THREE.Color(.45,.9,.4), dots:7},
  {id:'stones', a:Math.PI*1.75,name:'THE STONES', ref:'Leviticus 20:10 · Deuteronomy 17:6–7 · Romans 6:23', tint:new THREE.Color(1,.25,.2), dots:3},
];
// what ties each place to the others: its hall clue / scene wording, already in the game (no new scripture)
const LINKS={
  jordan:'THE JORDAN · twelve stones · Joshua 3–4 · “What mean these stones?” (Joshua 4:21)',
  altar:'THE ALTAR · whole stones · Exodus 20:25, Deuteronomy 27:5–6 · “no iron tool” (Deuteronomy 27:5)',
  house:'THE HOUSE · stones with the plague taken out · Leviticus 14:33–48 · the walls of a house, stone by stone',
  stones:'THE STONES · a ring of hands, each holding a stone · Leviticus 20:10, Deuteronomy 17:6–7 · “He that is without sin among you” (John 8:7)'};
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
// relock=true when closed by a click or R (a user gesture), so mouse look resumes at once; Escape cannot re-lock (browsers reserve it)
function closeScroll(relock=false){ $('scroll').style.display='none'; G.scrollOpen=false;
  try{ const a=document.activeElement; if(a && a!==cv && a.blur) a.blur(); }catch(e){}
  clearKeys(); focusGame(); if(relock && !isTouch && lastPT!=='touch') lockPointer(); }
$('sprev').onclick=e=>{e.stopPropagation(); scrollPage=(scrollPage+scrollPages.length-1)%scrollPages.length; renderScroll();};
$('snext').onclick=e=>{e.stopPropagation(); scrollPage=(scrollPage+1)%scrollPages.length; renderScroll();};
$('scroll').addEventListener('click',e=>{ if(e.target.id==='scroll') closeScroll(true); });
$('sclose').onclick=e=>{ e.stopPropagation(); closeScroll(true); };

/* ---------------- input ---------------- */
const keys={};
// Touch UI only when the primary pointer is genuinely touch-only (phones/tablets). Touchscreen laptops,
// 2-in-1s and Chromebooks report touch points too, but have a fine pointer: they start in desktop mode,
// and switch to touch controls only when the screen is actually touched.
const mq=q=>{ try{ return !!(window.matchMedia && matchMedia(q).matches); }catch(e){ return false; } };
const hasMQ=!!window.matchMedia && (mq('(pointer:coarse)')||mq('(pointer:fine)')||mq('(pointer:none)'));
let isTouch = hasMQ ? (mq('(pointer:coarse)') && !mq('(any-pointer:fine)')) || (mq('(hover:none)') && mq('(pointer:coarse)'))
                    : ('ontouchstart' in window && !/Windows NT|Macintosh|X11|CrOS/.test(navigator.userAgent));
function lockPointer(){ if(isTouch) return; try{ const r=cv.requestPointerLock && cv.requestPointerLock(); if(r && r.catch) r.catch(()=>{}); }catch(e){} }
function unlockPointer(){ try{ if(document.pointerLockElement && document.exitPointerLock) document.exitPointerLock(); }catch(e){} }
// Keyboard: use the physical key (e.code) and, when a browser/viewer leaves it empty, the typed key (e.key).
const KEYMAP={w:'KeyW',a:'KeyA',s:'KeyS',d:'KeyD',e:'KeyE',q:'KeyQ',k:'KeyK',t:'KeyT',r:'KeyR',h:'KeyH',j:'KeyJ',l:'KeyL',
  arrowup:'ArrowUp',arrowdown:'ArrowDown',arrowleft:'ArrowLeft',arrowright:'ArrowRight',up:'ArrowUp',down:'ArrowDown',left:'ArrowLeft',right:'ArrowRight',
  shift:'ShiftLeft',enter:'Enter',' ':'Space',spacebar:'Space',escape:'Escape',esc:'Escape'};
for(let i=1;i<=9;i++) KEYMAP[String(i)]='Digit'+i;
const fromKey=e=>KEYMAP[String(e.key||'').toLowerCase()]||'';
const keyOf=e=>(e.code && e.code!=='Unidentified') ? e.code : fromKey(e);
const MOVEKEYS=/^(KeyW|KeyA|KeyS|KeyD|Arrow(Up|Down|Left|Right)|KeyJ|KeyL)$/;
function clearKeys(){ for(const k in keys) keys[k]=false; }
function focusGame(){ try{ window.focus(); }catch(e){} try{ cv.focus({preventScroll:true}); }catch(e){ try{ cv.focus(); }catch(_){} } }
addEventListener('keydown', e=>{
  if(G.area==='title') return; const k=keyOf(e); if(!k) return; keys[k]=true; const k2=fromKey(e); if(k2) keys[k2]=true;
  const tg=e.target; const typing=tg && (tg.tagName==='INPUT'||tg.tagName==='TEXTAREA'||tg.isContentEditable);
  if(!typing && !G.scrollOpen && (/^Arrow/.test(k)||k==='Space')) e.preventDefault();
  if(isTouch && (MOVEKEYS.test(k)||MOVEKEYS.test(k2))) disableTouchUI();
  // held keys repeat keydown; every toggle / one-shot action below fires only on the first press (no open-close flicker)
  if(e.repeat) return;
  if(!toolsBox.hidden){ toolsKey(k,e); return; }
  if(G.scrollOpen){ if(k==='KeyR') closeScroll(true); else if(k==='Escape') closeScroll(false); if(k==='KeyA'||k==='ArrowLeft') $('sprev').click(); if(k==='KeyD'||k==='ArrowRight') $('snext').click(); return; }
  if(G.choosing && /^Digit[1-9]$/.test(k)){ G.choosing(+k.slice(5)-1); return; }
  if(k==='Space' && !narrSkip && !G.ledgerNext && !G.choosing && G.area!=='title' && G.area!=='starting') openTools();
  if(k==='Enter'||k==='Space'){ narrSkip&&narrSkip(); if(G.ledgerNext) G.ledgerNext(); }
  if(k==='KeyH'||e.key==='?'){ toggleControls(); }
  if(k==='Escape' && narrSkip) narrSkip();
  if(k==='Escape' && G.mode!=='walk') setMode('walk');
  if(k==='KeyX' && G.mode!=='walk') setMode('walk');
  if(k==='KeyK' && G.hasScope && !G.frozen && !G.choosing && G.area!=='title' && G.area!=='starting' && !narrSkip && !G.ledgerNext) { if(G.mode!=='walk') setMode('walk'); else if(G.area==='hall') setMode('kaleido'); }
  if(k==='KeyE' && G.mode==='walk') interact();
  if(k==='KeyQ' && G.mode==='walk' && G.carry){ if(!putDownCarry() && G.area==='jordan') ui.toast('Set it down at the lodging place, in the blue light on the far bank.'); }
});
addEventListener('keyup', e=>{ const k=keyOf(e); if(k) keys[k]=false; const k2=fromKey(e); if(k2) keys[k2]=false;
  if(/^Shift/.test(k)||k2==='ShiftLeft'){ keys.ShiftLeft=keys.ShiftRight=false; } });
// never leave a key "held" when the window loses focus or the tab is hidden
addEventListener('blur', ()=>{ clearKeys(); try{ drag.on=false; }catch(e){} });
document.addEventListener('visibilitychange', ()=>{ if(document.hidden) clearKeys(); });
const cv=renderer.domElement; cv.tabIndex=0; cv.style.outline='none';
cv.addEventListener('contextmenu', e=>e.preventDefault());
// Mouse: pointer lock when the browser allows it; otherwise click-and-drag to look (a short click still uses).
const drag={on:false,x:0,y:0,moved:0};
cv.addEventListener('mousedown', e=>{
  if(G.area==='title') return; focusGame();
  if(e.button===2 && (G.mode==='kaleido'||G.mode==='scope')){ setMode('walk'); return; }
  if(e.button!==0) return;
  if(document.pointerLockElement===cv){ if(G.mode==='walk') interact(); return; }
  drag.recap = hadLock; // mouse look was captured before and got lost (Esc, scroll, alt-tab): this click only takes it back
  drag.on=true; drag.x=e.clientX; drag.y=e.clientY; drag.moved=0;
});
addEventListener('mouseup', e=>{ if(!drag.on || e.button!==0) return; drag.on=false;
  if(drag.moved<6 && !isTouch && lastPT!=='touch' && !G.choosing && !G.scrollOpen){ if(G.mode==='walk' && !drag.recap) interact(); lockPointer(); } });
// pointer-lock bookkeeping: once granted, a lost lock is recaptured by the next click; if the browser refuses, clicks use things again
let hadLock=false;
document.addEventListener('pointerlockchange',()=>{ if(document.pointerLockElement===cv) hadLock=true; else { drag.on=false; focusGame();
  // the browser takes the mouse back on Esc and may not pass that Esc on to the game: treat it as 'lower the glass'
  if((G.mode==='kaleido'||G.mode==='scope') && toolsBox.hidden && !G.choosing && !G.scrollOpen && ctlBox.hidden && $('end').style.display!=='flex' && $('ledger').style.display!=='flex') setMode('walk'); } });
document.addEventListener('pointerlockerror',()=>{ hadLock=false; });
addEventListener('mousemove', e=>{
  if(document.pointerLockElement===cv){ if(G.mode==='kaleido'){ G.turn+=e.movementX*.0022; return; } const s=.0022/(G.mode==='scope'?G.zoom*.7:1); player.yaw-=e.movementX*s; player.pitch=clamp(player.pitch-e.movementY*s,-1.45,1.45); return; }
  if(!drag.on) return; const dx=e.clientX-drag.x, dy=e.clientY-drag.y; drag.x=e.clientX; drag.y=e.clientY; drag.moved+=Math.abs(dx)+Math.abs(dy);
  if(drag.moved<6) return; if(G.mode==='kaleido'){ G.turn+=dx*.0045; return; } const s=.0045/(G.mode==='scope'?G.zoom*.7:1); player.yaw-=dx*s; player.pitch=clamp(player.pitch-dy*s,-1.45,1.45); });
addEventListener('wheel', e=>{ const d=Math.sign(e.deltaY); if(G.mode==='kaleido') G.turn+=d*(Math.PI*2/(allDone()?5:4))*.5; else if(G.mode==='scope') G.zoom=clamp(G.zoom*(d<0?1.18:1/1.18),1,ZOOM_MAX); }, {passive:true});
// touch: left half = move stick, right half = look drag
const touch={move:null,look:null,mx:0,mz:0};
let lastPT='';
function enableTouchUI(){ isTouch=true; document.body.classList.add('touch'); $('touch').style.display='flex'; if(typeof frame==='function') frame._pl=undefined; if(typeof setCtlText==='function') setCtlText(); }
// back to desktop controls when a mouse or the keyboard is used (hybrid laptops); the stick/buttons stay usable by mouse until then
function disableTouchUI(){ if(!isTouch) return; isTouch=false; document.body.classList.remove('touch','playing'); $('touch').style.display='none'; touch.move=null; touch.mx=touch.mz=0; if(typeof setCtlText==='function') setCtlText(); }
addEventListener('pointerdown',e=>{ lastPT=e.pointerType||''; if(e.pointerType==='mouse' && isTouch && G.area!=='title' && !(e.target.closest && e.target.closest('#stick,#touch,#choices,#narr,#scroll,#ledger,#end,#cardp,#controls-panel,#controls-btn,#hint-btn,#tools,#tip,#nudge'))) disableTouchUI(); },{capture:true});
addEventListener('touchstart',()=>{ if(!document.body.classList.contains('touch')) enableTouchUI(); },{passive:true,capture:true});
// block page scroll / pinch / double-tap zoom (scrollable panels excepted)
const SCROLLABLE_PANELS='#scroll .parch,#ledger .in,#controls-panel,#tools';
document.addEventListener('touchmove',e=>{ if(!(e.target.closest && e.target.closest(SCROLLABLE_PANELS))) e.preventDefault(); },{passive:false});
['gesturestart','gesturechange','gestureend','dblclick'].forEach(ev=>document.addEventListener(ev,e=>e.preventDefault(),{passive:false}));
addEventListener('touchmove',e=>{ if(e.touches && e.touches.length>1 && !(e.target.closest && e.target.closest(SCROLLABLE_PANELS))) e.preventDefault(); },{passive:false});
if(isTouch) enableTouchUI();
{
  const stickHome=()=>{ const s=$('stick'); s.classList.remove('drag'); s.style.left=s.style.top=s.style.bottom=''; s.firstChild.style.transform=''; };
  const endMove=()=>{ touch.move=null; touch.mx=touch.mz=0; stickHome(); };
  const UI='#touch,#choices,#narr,#scroll,#ledger,#end,#title,#cardp,#controls-panel,#controls-btn,#hint-btn,#tools,#tip,#nudge';
  addEventListener('touchstart',e=>{ for(const t of e.changedTouches){ const tg=t.target; if(tg.closest && tg.closest(UI)) continue;
    const s=$('stick'); const inStick=tg.closest && tg.closest('#stick');
    if(!touch.move && (inStick || (t.clientX<innerWidth*.46 && t.clientY>innerHeight*.32))){
      if(inStick){ const r=s.getBoundingClientRect(); touch.move={id:t.identifier,x:r.left+r.width/2,y:r.top+r.height/2}; }
      else { touch.move={id:t.identifier,x:t.clientX,y:t.clientY}; s.classList.add('drag'); s.style.left=(t.clientX-STICK_R)+'px'; s.style.top=(t.clientY-STICK_R)+'px'; s.style.bottom='auto'; }
    }
    else if(!touch.look && e.touches.length<2) touch.look={id:t.identifier,x:t.clientX,y:t.clientY}; } },{passive:true});
  addEventListener('touchmove',e=>{ for(const t of e.changedTouches){
    if(touch.move&&t.identifier===touch.move.id){ let dx=(t.clientX-touch.move.x)/STICK_TRAVEL, dy=(t.clientY-touch.move.y)/STICK_TRAVEL; const m=Math.hypot(dx,dy); if(m>1){ dx/=m; dy/=m; }
      const mm=Math.min(1,m); const k=mm<.1?0:(mm-.1)/.9/(mm||1); touch.mx=dx*k*(m>1?1:1); touch.mz=dy*k; $('stick').firstChild.style.transform=`translate(${dx*Math.min(1,m)*STICK_KNOB}px,${dy*Math.min(1,m)*STICK_KNOB}px)`; }
    if(touch.look&&t.identifier===touch.look.id){ const s=.0055/(G.mode==='scope'?G.zoom*.7:1); player.yaw-=(t.clientX-touch.look.x)*s; player.pitch=clamp(player.pitch-(t.clientY-touch.look.y)*s,-1.45,1.45); touch.look.x=t.clientX; touch.look.y=t.clientY; } } },{passive:true});
  addEventListener('touchend',e=>{ for(const t of e.changedTouches){ if(touch.move&&t.identifier===touch.move.id) endMove(); if(touch.look&&t.identifier===touch.look.id) touch.look=null; } });
  addEventListener('touchcancel',()=>{ endMove(); touch.look=null; });
  const hold={}; $('touch').querySelectorAll('button').forEach(b=>{ const k=b.dataset.k;
    const press=()=>{ if(G.area==='title') return; if(k==='use') interact(); if(k==='tools') toggleTools();
      if(k==='next'){ narrSkip&&narrSkip(); if(G.ledgerNext) G.ledgerNext(); } if(k==='c1'&&G.choosing) G.choosing(0); if(k==='c2'&&G.choosing) G.choosing(1); if(k==='l'||k==='r') hold[k]=true; };
    b.addEventListener('touchstart',e=>{ e.preventDefault(); e.stopPropagation(); b._t=Date.now(); press(); b.classList.add('on'); },{passive:false});
    b.addEventListener('touchend',e=>{ e.preventDefault(); e.stopPropagation(); hold[k]=false; b.classList.remove('on'); },{passive:false});
    b.addEventListener('touchcancel',()=>{ hold[k]=false; b.classList.remove('on'); });
    // a tap fires touchstart and may also fire a compatibility click: ignore that click so TOOLS never toggles twice
    b.addEventListener('click',e=>{ e.stopPropagation(); if(b._t && Date.now()-b._t<600) return; press(); setTimeout(()=>hold[k]=false,150); }); });
  touch.hold=hold;
  // the on-screen stick also works with a mouse, trackpad or pen
  const stick=$('stick'); let pid=null;
  const stickMove=(x,y)=>{ let dx=(x-touch.move.x)/STICK_TRAVEL, dy=(y-touch.move.y)/STICK_TRAVEL; const m=Math.hypot(dx,dy); if(m>1){ dx/=m; dy/=m; }
    const mm=Math.min(1,m); const k=mm<.1?0:(mm-.1)/.9/(mm||1); touch.mx=dx*k; touch.mz=dy*k; stick.firstChild.style.transform=`translate(${dx*mm*STICK_KNOB}px,${dy*mm*STICK_KNOB}px)`; };
  const mouseDown=(x,y,id)=>{ if(G.area==='title'||touch.move) return false; const r=stick.getBoundingClientRect(); touch.move={id,x:r.left+r.width/2,y:r.top+r.height/2,mouse:true}; stickMove(x,y); return true; };
  stick.addEventListener('pointerdown',e=>{ if(e.pointerType==='touch') return; if(!mouseDown(e.clientX,e.clientY,'p'+e.pointerId)) return; pid=e.pointerId; e.preventDefault(); e.stopPropagation(); try{ stick.setPointerCapture(e.pointerId); }catch(_){} });
  addEventListener('pointermove',e=>{ if(pid!==null && e.pointerId===pid && touch.move && touch.move.mouse) stickMove(e.clientX,e.clientY); });
  const pEnd=e=>{ if(pid!==null && e.pointerId===pid){ pid=null; if(touch.move && touch.move.mouse) endMove(); } };
  addEventListener('pointerup',pEnd); addEventListener('pointercancel',pEnd);
  stick.addEventListener('mousedown',e=>{ e.stopPropagation(); if(pid!==null||touch.move) return; if(!mouseDown(e.clientX,e.clientY,'m')) return; e.preventDefault();
    const mm=ev=>{ if(touch.move&&touch.move.id==='m') stickMove(ev.clientX,ev.clientY); }; const mu=()=>{ removeEventListener('mousemove',mm); removeEventListener('mouseup',mu); if(touch.move&&touch.move.id==='m') endMove(); };
    addEventListener('mousemove',mm); addEventListener('mouseup',mu); });
  addEventListener('blur',()=>{ if(touch.move&&touch.move.mouse){ pid=null; endMove(); } });
}

/* ---------------- modes ---------------- */
function setMode(m){
  if(m!=='walk' && !G.hasScope){ ui.toast('Nothing is in your hands yet.'); return; }
  if(m==='kaleido' && G.area!=='hall'){ ui.toast('Here the kaleidoscope shows only stones. It turns in the hallway.'); }
  if(m!=='scope') G.zoom=1; G.mode=m; document.body.classList.toggle('using-scope', m==='kaleido'||m==='scope'); $('scope').style.display = m==='scope'?'block':'none'; $('kh').style.display = m==='kaleido'?'block':'none';
  $('cross').style.display = m==='walk'?'block':'none';
  if(m!=='scope') G.zoom=1; if(m!=='kaleido'){ kHold=0; kLockId=null; }
  if(m==='kaleido'){ G._kRaisedAt=performance.now(); Audio.chime(220); }
}
function toggleMode(m){ setMode(G.mode===m?'walk':m); }

/* ---------------- interaction ---------------- */
const ray=new THREE.Raycaster(); const v2=new THREE.Vector2(0,0); const tmpV=new THREE.Vector3(); const fwd=new THREE.Vector3();
function currentTarget(){
  camera.getWorldDirection(fwd);
  if(G.pick.length){ ray.setFromCamera(v2,camera); ray.far=2.8; const hits=ray.intersectObjects(G.pick.filter(o=>o.visible&&o.userData.interact&&(!o.userData.interact.can||o.userData.interact.can())),true);
    if(hits.length){ let o=hits[0].object; while(o && !o.userData.interact) o=o.parent; if(o) return o.userData.interact; } }
  let best=null, bd=STONE_REACH.nearCone;
  for(const it of G.near){ if(it.can && !it.can()) continue; const p=it.pos(); tmpV.copy(p).sub(camera.position); const dist=Math.hypot(tmpV.x,tmpV.z); if(dist>(it.r||2.2)) continue;
    const hl=Math.hypot(fwd.x,fwd.z)||1; const dot= dist<.3 ? 1 : (tmpV.x*fwd.x+tmpV.z*fwd.z)/(dist*hl); if(dot>bd){ bd=dot; best=it; } }
  return best || nearestStone();
}
function interact(){ if(G.frozen||G.choosing) return; const t=currentTarget(); if(t) t.act(); else if(canPutDown()) putDownCarry(); }
function carryStone(mesh){ if(!mesh.userData.__home) mesh.userData.__home={parent:mesh.parent,pos:mesh.position.clone(),rot:mesh.rotation.clone(),world:mesh.getWorldPosition(new THREE.Vector3()),area:G.area}; G.carry=mesh; mesh.removeFromParent(); camera.add(mesh); mesh.position.set(.0,-.38,-.62); mesh.rotation.set(.3,.2,0); Audio.thud(.3); }
function dropCarry(){ const m=G.carry; G.carry=null; if(m) m.removeFromParent(); return m; }
// set a carried stone down on the ground in front of you (Jordan / Altar); it stays there and can be lifted again
const canPutDown=()=>!!G.carry && !G.frozen && !G.choosing && !G.scrollOpen && G.area==='altar';
function putDownCarry(){ if(!canPutDown()) return false;
  const sy=Math.sin(player.yaw), cy=Math.cos(player.yaw); let x=player.pos.x, z=player.pos.z;
  for(const d of [1.15,.6]){ const tx=player.pos.x-sy*d, tz=player.pos.z-cy*d; if(!G.walk || G.walk(tx,tz)){ x=tx; z=tz; break; } }
  const s=dropCarry(); if(!s) return false; areaGroup.add(s); s.position.set(x, G.ground(x,z)+.14, z); s.rotation.set(0,player.yaw,0);
  s.userData.placed=false; s.visible=true; if(G.pick.indexOf(s)<0) G.pick.push(s); Audio.thud(.35); return true; }

/* ---------------- forgiving reach, drop zones, phone controls ---------------- */
const STONE_REACH={dist:2.4,cone:.45,anyDirWithin:.9,nearCone:.6};
const JORDAN_REACH={dist:3.4,cone:.2,anyDirWithin:1.4,nearCone:.6}; // the riverbed stones: generous reach
function nearestStone(){ const R=G.area==='jordan'?JORDAN_REACH:STONE_REACH;
  let best=null, score=1e9; const hl=Math.hypot(fwd.x,fwd.z)||1;
  for(const o of G.pick){ const it=o.userData&&o.userData.interact; if(!o.visible||!it||(it.can&&!it.can())) continue;
    o.getWorldPosition(tmpV); tmpV.sub(camera.position); const d=Math.hypot(tmpV.x,tmpV.z); if(d>R.dist) continue;
    const dot=d<R.anyDirWithin?1:(tmpV.x*fwd.x+tmpV.z*fwd.z)/(d*hl); if(dot<R.cone) continue;
    const sc=d*(1.6-dot); if(sc<score){ score=sc; best=it; } }
  return best;
}
const STICK_TRAVEL=68, STICK_KNOB=52, STICK_R=84; const ZOOM_MAX=4;
const TOUCH_STEER=false; // sideways on the stick also turns; switch on once approved
// No origin drop-zones any more: a stone goes where the story puts it (Jordan: the lit circle; altar: on the altar, or Q).
/* ---------------- one Tools menu (Space, or the TOOLS button) ---------------- */
const PLACE_RE=/leave the stone|set the stone|set stone down|lodging/i;
const isPlaceItem=it=>!!it&&PLACE_RE.test(it.label||'');
function placeItemInReach(){ if(!G.carry) return null;
  for(const it of G.near){ if(!isPlaceItem(it)) continue; if(it.can&&!it.can()) continue; const p=it.pos(); if(Math.hypot(player.pos.x-p.x,player.pos.z-p.z)<=(it.r||2.4)) return it; } return null; }
const toolsBox=document.createElement('section'); toolsBox.id='tools'; toolsBox.hidden=true; toolsBox.setAttribute('role','dialog'); toolsBox.setAttribute('aria-label','Tools'); document.body.append(toolsBox);
let toolsSel=0, toolsList=[], toolsCh=null;
function toolItems(){
  const walking=G.mode==='walk'&&!G.frozen, t=walking?currentTarget():null, place=walking?placeItemInReach():null;
  const stoneT=t&&!isPlaceItem(t)&&/stone/i.test(t.label||'')?t:null, useT=t&&!isPlaceItem(t)&&!stoneT?t:null;
  const putOK=!!G.carry&&walking&&(!!place||canPutDown());
  const items=[
    {label:'Pick up rock', ok:!!stoneT&&!G.carry, why:G.carry?'already carrying one':'no rock nearby', run:()=>stoneT.act()},
    {label:'Put down rock', ok:putOK, why:!G.carry?'not carrying a rock':(G.area==='jordan'?'carry it to the lit circle':'not the right place'), run:()=>{ const p=placeItemInReach(); if(p) p.act(); else putDownCarry(); }},
    {label:useT&&useT.label?('Use · '+useT.label.replace(/^E · /,'')):'Use', ok:!!useT, why:'nothing to use here', run:()=>useT.act()},
    {label:G.mode==='kaleido'?'Lower the kaleidoscope':'Kaleidoscope', ok:G.hasScope, why:'not in your hands yet', run:()=>toggleMode('kaleido')},
    {label:G.mode==='scope'?'Lower the telescope':'Telescope (zoom in)', ok:G.hasScope, why:'not in your hands yet', run:()=>toggleMode('scope')},
    {label:'Scroll of the Law', ok:!!(G.readScroll||G.area==='stones'), why:'not found yet', run:()=>openScroll(G.area==='stones'?0:null)}];
  if(G.area==='jordan' && G.passage && G.passage.length) items.push({label:'Read the passage', ok:true, run:()=>G.showPassage()});
  return items; }
function renderTools(){ toolsBox.innerHTML='<h2>TOOLS</h2>'+toolsList.map((it,i)=>`<button type="button" data-i="${i}" class="${it.ok?'':'dis'}${i===toolsSel?' sel':''}" aria-disabled="${!it.ok}"><span>${esc(it.label)}</span>${it.ok?'':`<em>${esc(it.why)}</em>`}</button>`).join('')+(isTouch?'':'<p>↑ ↓ choose · Space select · Esc close</p>'); }
function openTools(){ if(!toolsBox.hidden||G.area==='title'||G.area==='starting'||G.frozen||G.choosing||G.scrollOpen) return;
  if(G.mode!=='walk') setMode('walk'); // the glass comes down first, so picking up a rock always works at the normal view
  toolsList=toolItems(); toolsSel=Math.max(0,toolsList.findIndex(i=>i.ok)); renderTools(); toolsBox.hidden=false; document.body.classList.add('tools-open');
  toolsCh=n=>pickTool(n); G.choosing=toolsCh; unlockPointer(); tipDone(); }
function closeTools(){ if(toolsBox.hidden) return; toolsBox.hidden=true; document.body.classList.remove('tools-open'); if(G.choosing===toolsCh) G.choosing=null; toolsCh=null; focusGame(); }
function toggleTools(){ if(toolsBox.hidden) openTools(); else closeTools(); }
function pickTool(i){ const it=toolsList[i]; if(!it) return; if(!it.ok){ toolsSel=i; renderTools(); return; } closeTools(); it.run(); }
function toolsKey(k,e){ e.preventDefault(); const n=toolsList.length;
  if(k==='ArrowUp'||k==='KeyW') toolsSel=(toolsSel+n-1)%n; else if(k==='ArrowDown'||k==='KeyS') toolsSel=(toolsSel+1)%n;
  else if(k==='Space'||k==='Enter'||k==='KeyE'){ pickTool(toolsSel); return; }
  else if(k==='Escape'||k==='KeyH'){ closeTools(); return; }
  else if(/^Digit[1-9]$/.test(k)){ pickTool(+k.slice(5)-1); return; }
  else return;
  renderTools(); }
toolsBox.addEventListener('click',e=>{ e.stopPropagation(); const b=e.target.closest('button[data-i]'); if(b) pickTool(+b.dataset.i); });
toolsBox.addEventListener('mouseover',e=>{ const b=e.target.closest('button[data-i]'); if(b&&+b.dataset.i!==toolsSel){ toolsSel=+b.dataset.i; renderTools(); } });
['mousedown','pointerdown','touchstart','touchend'].forEach(ev=>toolsBox.addEventListener(ev,e=>e.stopPropagation(),{passive:true}));
addEventListener('pointerdown',e=>{ if(!toolsBox.hidden && !(e.target.closest&&e.target.closest('#tools,#touch'))) closeTools(); },true);

/* ---------------- quiet tips: how to open Tools at the start, and how to turn the glass ---------------- */
const tipEl=document.createElement('div'); tipEl.id='tip'; tipEl.innerHTML='<span></span><button type="button" class="x" aria-label="Dismiss">×</button>';
const glassTip=document.createElement('div'); glassTip.id='ktip';
const goalEl=document.createElement('div'); goalEl.id='goal'; const linkEl=document.createElement('div'); linkEl.id='link';
document.body.append(tipEl,glassTip,goalEl,linkEl);
let tipGone=false;
function tipDone(){ tipGone=true; tipEl.style.display='none'; }
tipEl.querySelector('.x').addEventListener('click',e=>{ e.stopPropagation(); tipDone(); });
addEventListener('keydown',e=>{ if(e.key==='Escape' && tipEl.style.display==='block' && toolsBox.hidden && G.mode==='walk' && !(typeof nudgeOpen==='function'&&nudgeOpen())){ tipDone(); } },true);
setInterval(()=>{
  const live=G.area!=='title'&&G.area!=='starting';
  const show=live&&!tipGone&&toolsBox.hidden;
  tipEl.querySelector('span').innerHTML= isTouch ? 'Tap <b>TOOLS</b> to pick up or put down a rock, or use the kaleidoscope and telescope' : 'Press <b>SPACE</b> for Tools: pick up or put down a rock, kaleidoscope, telescope';
  tipEl.style.display=show?'block':'none';
  glassTip.innerHTML = G.mode==='kaleido' ? (isTouch ? 'Hold <b>◂ TURN</b> or <b>TURN ▸</b> to turn the glass · <b>TOOLS</b> lowers it' : 'Turn the glass with <b>Q</b> / <b>E</b> or the mouse wheel · <b>Esc</b>, <b>K</b>, right-click or any walking key lowers it')
    : G.mode==='scope' ? (isTouch ? 'Hold <b>◂ TURN</b> or <b>TURN ▸</b> to zoom (up to ×4) · <b>TOOLS</b> lowers it' : 'Zoom with the mouse wheel or <b>E</b> / <b>Q</b> (up to ×4) · <b>Esc</b>, <b>K</b>, <b>X</b> or right-click lowers it') : '';
  glassTip.style.display=glassTip.innerHTML?'block':'none';
  { linkEl.style.display='none'; }
  const gl=G.goalLine?G.goalLine():''; if(goalEl._t!==gl){ goalEl._t=gl; goalEl.textContent=gl; } goalEl.style.display=gl&&live?'block':'none';
},300);
{ const use=document.querySelector('#touch button[data-k=use]');
  setInterval(()=>{ if(!use) return;
    const live=G.area!=='title'&&G.area!=='starting';
    use.hidden=!live;
    if(!live) return;
    const it=G.mode==='walk'&&!G.frozen&&!G.choosing?currentTarget():null;
    const ready=!!(it||(typeof canPutDown==='function'&&canPutDown()));
    use.classList.toggle('hl',ready);
    use.textContent=(G.carry && (ready|| (typeof canPutDown==='function'&&canPutDown()))) ? 'PUT DOWN' : 'USE';
  },200); }
// directions stay up until the player does something
['keydown','pointerdown','touchstart'].forEach(t=>addEventListener(t,()=>{ const e=$('toast'); if(e&&e._armed){ e.style.opacity=0; e._armed=0; } },{capture:true,passive:true}));

/* ---------------- controls panel, Hint button and idle nudges ---------------- */
const CONTROLS={
  keys:[['W S or ↑ ↓','Walk forward / back'],['A D','Step sideways'],['← → (or J L)','Turn'],['Mouse or drag','Look around'],['Space','Open Tools: Pick up rock, Put down rock, Use, Kaleidoscope, Telescope (zoom in), Scroll of the Law'],['In Tools','↑ ↓ choose · Space or Enter selects · 1–6 quick pick · Esc closes'],['E or click','Use what is in reach (a stone, a door, a scroll)'],['Q','Set a carried stone down (altar)'],['K','Raise or lower the kaleidoscope'],['Kaleidoscope open','Q / E or mouse wheel turn the glass · Esc, K, X, right-click or any walking key (W A S D, ↑ ↓) lowers it'],['Telescope open','Mouse wheel or E / Q zoom in and out (up to ×4) · Esc lowers it'],['Enter','Continue the text'],['1 / 2','Choose an answer'],['Shift','Hurry'],['Esc','Back to walking / close a panel'],['H or ?','Show or hide these controls']],
  touch:[['Left stick','Walk (push further to go faster)'],['Drag right side','Look and turn'],['TOOLS','Pick up rock · Put down rock · Use · Kaleidoscope · Telescope (zoom in) · Scroll'],['USE','Appears when something can be used'],['◂ TURN   TURN ▸','Turn the kaleidoscope · zoom the telescope'],['NEXT','Continue the text'],['1 / 2','Choose an answer'],['? and Hint','Controls and the next step']]
};
const ctlBox=document.createElement('section'); ctlBox.id='controls-panel'; ctlBox.hidden=true; ctlBox.setAttribute('role','dialog'); ctlBox.setAttribute('aria-label','Controls');
const ctlBtn=document.createElement('button'); ctlBtn.type='button'; ctlBtn.id='controls-btn'; ctlBtn.textContent='?'; ctlBtn.title='Controls'; ctlBtn.setAttribute('aria-label','Controls (H)');
const hintBtn=document.createElement('button'); hintBtn.type='button'; hintBtn.id='hint-btn'; hintBtn.textContent='Hint';
const nudge=document.createElement('div'); nudge.id='nudge'; nudge.setAttribute('role','status');
nudge.innerHTML='<span></span><button type="button" class="x">Got it</button>'; document.body.append(ctlBox,ctlBtn,hintBtn,nudge);
const nextStep=()=>{ const touch=document.body.classList.contains('touch'), tools=touch?'tap TOOLS':'press Space', use=touch?'tap USE':'press E';
  if(G.area==='title'||G.area==='starting') return 'Press Space, Enter or tap to begin.';
  if(document.body.classList.contains('choosing')) return 'Choose an answer: press 1 or 2, or tap it.';
  if(G.goalHint){ const g=G.goalHint(); if(g) return g; }
  if(narrSkip && G.area!=='hall') return 'Read the text, then press Enter or Space (or tap it) to continue.';
  if(G.area==='altar' && (exitDoor || G.done.altar)){
    if(exitDoor){ const b=bearingTo(exitDoor.position.x, exitDoor.position.z);
      return `A door stands where there was none, ${b.dir}, about ${b.steps} steps away. Walk straight to that lit doorway and go through it to return to the hallway and the kaleidoscope.`; }
    return 'The altar stands. Look a few steps ahead for a lit stone doorway. Walk through it to return to the hallway and the kaleidoscope.'; }
  if(G.area!=='hall' && exitDoor){ const b=bearingTo(exitDoor.position.x, exitDoor.position.z);
    return `A door stands where there was none, ${b.dir}, about ${b.steps} steps away. Walk through it to return to the hallway.`; }
  if(G.area==='stones') return `Look into the faces around you. ${tools}, choose Scroll of the Law to read the case. Choose an answer when you are asked.`;
  if(G.area==='hall'){ const n=Object.keys(G.done).length;
    if(!G.hasScope) return `Walk to the table in the hallway and ${use} to take the kaleidoscope.`;
    if(G.merged) return `${tools}, choose Telescope (zoom in), and look at the glowing stone high in the hallway bend.`;
    const unread=(typeof hallScriptureLeft==='function'?hallScriptureLeft():[]).length;
    if(unread) return `Raise the telescope (${tools}) and look at each writing scratched on the hall walls. ${unread} scripture${unread===1?'':'s'} still unread. The door stays shut until every scripture has been looked at and the kaleidoscope has been turned.`;
    if(allDone()) return `All four places are seen. ${tools}, choose Kaleidoscope and turn it (${touch?'hold ◂ TURN ▸':'Q / E or the mouse wheel'}) until the four become one.`;
    if(typeof doorReady==='function' && doorReady() && G.attuned) return `The door at the end of the hall now leads to ${PLACE_NAME[G.attuned]}. Walk down the hall and through it.`;
    return `${tools}, choose Kaleidoscope and turn it (${touch?'hold ◂ TURN ▸':'Q / E or the mouse wheel'}). Turning one way steps Jordan, Altar, House, Stones; the other way steps back. Hold a pattern until it stills. The door stays shut until a pattern holds. ${n} of 4 places seen.`; }
  return `Look around for something to use. When a name appears in the middle of the screen, ${use}.`; };
function renderControls(){ const row=([k,v])=>`<tr><td>${esc(k)}</td><td>${esc(v)}</td></tr>`, t=document.body.classList.contains('touch');
  const a=`<h3>${t?'TOUCH':'KEYBOARD'}</h3><table>${(t?CONTROLS.touch:CONTROLS.keys).map(row).join('')}</table>`, b=`<h3>${t?'KEYBOARD':'TOUCH'}</h3><table>${(t?CONTROLS.keys:CONTROLS.touch).map(row).join('')}</table>`;
  const chp=window.parent!==window?`<h3>CHAPTERS</h3><table>${row(['Chapters','The button at the top left of the page: The Jordan River, The Baker, The Fig Tree'])}</table>`:'';
  ctlBox.innerHTML=`<button type="button" class="x">Close</button><h2>Controls</h2><p class="next">Next step: ${esc(nextStep())}</p>`+a+b+chp;
  ctlBox.querySelector('.x').onclick=e=>{ e.stopPropagation(); toggleControls(false); }; }
function toggleControls(on){ on=on===undefined?ctlBox.hidden:on; if(on){ renderControls(); unlockPointer(); } ctlBox.hidden=!on; if(!on) focusGame(); }
ctlBtn.addEventListener('click',e=>{ e.stopPropagation(); toggleControls(); });
addEventListener('keydown',e=>{ if(e.key==='Escape'&&!ctlBox.hidden){ toggleControls(false); } },true);
let idleSince=performance.now(), nudgeLevel=0;
const nudgeTxt=nudge.querySelector('span');
const nudgeOpen=()=>nudge.style.display==='block';
function dismissNudge(){ nudgeLevel=0; nudge.style.display='none'; idleSince=performance.now(); focusGame(); }
const sayNudge=l=>{ nudgeLevel=l; nudgeTxt.textContent=(l>1?'Here is exactly what to do: ':'Next step: ')+nextStep()+(l>1?'  (H or the ? button shows every control.)':''); nudge.style.display='block'; };
nudge.addEventListener('click',e=>{ e.stopPropagation(); dismissNudge(); });
hintBtn.addEventListener('click',e=>{ e.stopPropagation(); sayNudge(Math.min(2,Math.max(1,nudgeLevel+1))); });
addEventListener('keydown',e=>{ if(nudgeOpen() && (e.key==='Escape'||e.code==='Space')){ e.preventDefault(); e.stopImmediatePropagation(); if(!e.repeat) dismissNudge(); } },true);
['keydown','pointerdown','touchstart'].forEach(t=>addEventListener(t,e=>{ idleSince=performance.now(); },{capture:true,passive:true}));
setInterval(()=>{ const playing=G.area!=='title'&&!G.frozen&&!G.scrollOpen&&ctlBox.hidden&&!document.hidden; document.body.classList.toggle('in-game',G.area!=='title');
  if(!playing){ idleSince=performance.now(); return; } const idle=performance.now()-idleSince; if(!nudgeOpen()){ if(idle>50000&&nudgeLevel<2) sayNudge(2); else if(idle>25000&&nudgeLevel<1) sayNudge(1); } },1000);
