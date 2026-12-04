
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
  void main(){ vec2 p=(vUv-.5)*vec2(uRes.x/uRes.y,1.)*2.; float r=length(p); float a=atan(p.y,p.x);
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
  if(G.scrollOpen){ if(k==='KeyR') closeScroll(true); else if(k==='Escape') closeScroll(false); if(k==='KeyA'||k==='ArrowLeft') $('sprev').click(); if(k==='KeyD'||k==='ArrowRight') $('snext').click(); return; }
  if(G.choosing && /^Digit[1-9]$/.test(k)){ G.choosing(+k.slice(5)-1); return; }
  if(k==='Space' && !narrSkip && !G.ledgerNext && G.mode==='walk' && !G.choosing) interact();
  if(k==='Enter'||k==='Space'){ narrSkip&&narrSkip(); if(G.ledgerNext) G.ledgerNext(); }
  if(k==='KeyH'||e.key==='?'){ toggleControls(); }
  if(k==='KeyK') toggleMode('kaleido');
  if(k==='KeyT') toggleMode('scope');
  if(k==='Escape' && G.mode!=='walk') setMode('walk');
  if(k==='KeyR'){ if(G.readScroll || G.area==='stones') openScroll(G.area==='stones'?0:null); else ui.toast('The scroll of the Law lies on the lectern, past the corner.'); }
  if(k==='KeyE' && G.mode==='walk') interact();
  if((k==='KeyQ'||k==='KeyG') && G.mode==='walk' && G.carry) putDownCarry();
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
  if(e.button===2){ toggleMode('kaleido'); return; }
  if(e.button!==0) return;
  if(document.pointerLockElement===cv){ if(G.mode==='walk') interact(); return; }
  drag.recap = hadLock; // mouse look was captured before and got lost (Esc, scroll, alt-tab): this click only takes it back
  drag.on=true; drag.x=e.clientX; drag.y=e.clientY; drag.moved=0;
});
addEventListener('mouseup', e=>{ if(!drag.on || e.button!==0) return; drag.on=false;
  if(drag.moved<6 && !isTouch && lastPT!=='touch' && !G.choosing && !G.scrollOpen){ if(G.mode==='walk' && !drag.recap) interact(); lockPointer(); } });
// pointer-lock bookkeeping: once granted, a lost lock is recaptured by the next click; if the browser refuses, clicks use things again
let hadLock=false;
document.addEventListener('pointerlockchange',()=>{ if(document.pointerLockElement===cv) hadLock=true; else { drag.on=false; focusGame(); } });
document.addEventListener('pointerlockerror',()=>{ hadLock=false; });
addEventListener('mousemove', e=>{
  if(document.pointerLockElement===cv){ const s=.0022/(G.mode==='scope'?G.zoom*.7:1); player.yaw-=e.movementX*s; player.pitch=clamp(player.pitch-e.movementY*s,-1.45,1.45); return; }
  if(!drag.on) return; const dx=e.clientX-drag.x, dy=e.clientY-drag.y; drag.x=e.clientX; drag.y=e.clientY; drag.moved+=Math.abs(dx)+Math.abs(dy);
  if(drag.moved<6) return; const s=.0045/(G.mode==='scope'?G.zoom*.7:1); player.yaw-=dx*s; player.pitch=clamp(player.pitch-dy*s,-1.45,1.45); });
addEventListener('wheel', e=>{ const d=Math.sign(e.deltaY); if(G.mode==='kaleido') G.turn+=d*.045; else if(G.mode==='scope') G.zoom=clamp(G.zoom*(d<0?1.18:1/1.18),1,12); }, {passive:true});
// touch: left half = move stick, right half = look drag
const touch={move:null,look:null,mx:0,mz:0};
let lastPT='';
function enableTouchUI(){ isTouch=true; document.body.classList.add('touch'); $('touch').style.display='flex'; if(typeof frame==='function') frame._pl=undefined; if(typeof setCtlText==='function') setCtlText(); }
// back to desktop controls when a mouse or the keyboard is used (hybrid laptops); the stick/buttons stay usable by mouse until then
function disableTouchUI(){ if(!isTouch) return; isTouch=false; document.body.classList.remove('touch','playing'); $('touch').style.display='none'; touch.move=null; touch.mx=touch.mz=0; if(typeof setCtlText==='function') setCtlText(); }
addEventListener('pointerdown',e=>{ lastPT=e.pointerType||''; if(e.pointerType==='mouse' && isTouch && G.area!=='title' && !(e.target.closest && e.target.closest('#stick,#touch,#choices,#narr,#scroll,#ledger,#end,#cardp,#controls-panel,#controls-btn,#hint-btn'))) disableTouchUI(); },{capture:true});
addEventListener('touchstart',()=>{ if(!document.body.classList.contains('touch')) enableTouchUI(); },{passive:true,capture:true});
// block page scroll / pinch / double-tap zoom (scrollable panels excepted)
document.addEventListener('touchmove',e=>{ if(!(e.target.closest && e.target.closest('#scroll .parch,#ledger .in'))) e.preventDefault(); },{passive:false});
['gesturestart','gesturechange','dblclick'].forEach(ev=>document.addEventListener(ev,e=>e.preventDefault(),{passive:false}));
if(isTouch) enableTouchUI();
{
  const stickHome=()=>{ const s=$('stick'); s.classList.remove('drag'); s.style.left=s.style.top=s.style.bottom=''; s.firstChild.style.transform=''; };
  const endMove=()=>{ touch.move=null; touch.mx=touch.mz=0; stickHome(); };
  const UI='#touch,#choices,#narr,#scroll,#ledger,#end,#title,#cardp,#controls-panel,#controls-btn,#hint-btn';
  addEventListener('touchstart',e=>{ for(const t of e.changedTouches){ const tg=t.target; if(tg.closest && tg.closest(UI)) continue;
    const s=$('stick'); const inStick=tg.closest && tg.closest('#stick');
    if(!touch.move && (inStick || (t.clientX<innerWidth*.46 && t.clientY>innerHeight*.32))){
      if(inStick){ const r=s.getBoundingClientRect(); touch.move={id:t.identifier,x:r.left+r.width/2,y:r.top+r.height/2}; }
      else { touch.move={id:t.identifier,x:t.clientX,y:t.clientY}; s.classList.add('drag'); s.style.left=(t.clientX-75)+'px'; s.style.top=(t.clientY-75)+'px'; s.style.bottom='auto'; }
    }
    else if(!touch.look) touch.look={id:t.identifier,x:t.clientX,y:t.clientY}; } },{passive:true});
  addEventListener('touchmove',e=>{ for(const t of e.changedTouches){
    if(touch.move&&t.identifier===touch.move.id){ let dx=(t.clientX-touch.move.x)/STICK_TRAVEL, dy=(t.clientY-touch.move.y)/STICK_TRAVEL; const m=Math.hypot(dx,dy); if(m>1){ dx/=m; dy/=m; }
      const mm=Math.min(1,m); const k=mm<.1?0:(mm-.1)/.9/(mm||1); touch.mx=dx*k*(m>1?1:1); touch.mz=dy*k; $('stick').firstChild.style.transform=`translate(${dx*Math.min(1,m)*STICK_KNOB}px,${dy*Math.min(1,m)*STICK_KNOB}px)`; }
    if(touch.look&&t.identifier===touch.look.id){ const s=.0055/(G.mode==='scope'?G.zoom*.7:1); player.yaw-=(t.clientX-touch.look.x)*s; player.pitch=clamp(player.pitch-(t.clientY-touch.look.y)*s,-1.45,1.45); touch.look.x=t.clientX; touch.look.y=t.clientY; } } },{passive:true});
  addEventListener('touchend',e=>{ for(const t of e.changedTouches){ if(touch.move&&t.identifier===touch.move.id) endMove(); if(touch.look&&t.identifier===touch.look.id) touch.look=null; } });
  addEventListener('touchcancel',()=>{ endMove(); touch.look=null; });
  const hold={}; $('touch').querySelectorAll('button').forEach(b=>{ const k=b.dataset.k;
    const press=()=>{ if(G.area==='title') return; if(k==='use') interact(); if(k==='kal') toggleMode('kaleido'); if(k==='tel') toggleMode('scope');
      if(k==='scr'){ if(G.scrollOpen) closeScroll(); else if(G.readScroll||G.area==='stones') openScroll(G.area==='stones'?0:null); else ui.toast('The scroll of the Law lies on the lectern, past the corner.'); }
      if(k==='next'){ narrSkip&&narrSkip(); if(G.ledgerNext) G.ledgerNext(); } if(k==='c1'&&G.choosing) G.choosing(0); if(k==='c2'&&G.choosing) G.choosing(1); if(k==='l'||k==='r') hold[k]=true; };
    b.addEventListener('touchstart',e=>{ e.preventDefault(); e.stopPropagation(); b._t=Date.now(); press(); b.classList.add('on'); },{passive:false});
    b.addEventListener('touchend',e=>{ e.preventDefault(); e.stopPropagation(); hold[k]=false; b.classList.remove('on'); },{passive:false});
    b.addEventListener('touchcancel',()=>{ hold[k]=false; b.classList.remove('on'); });
    // a tap fires touchstart and may also fire a compatibility click: ignore that click so SCOPE/KALEID never toggle twice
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
  G.mode=m; document.body.classList.toggle('using-scope', m==='kaleido'||m==='scope'); $('scope').style.display = m==='scope'?'block':'none'; $('kh').style.display = m==='kaleido'?'block':'none';
  $('cross').style.display = m==='walk'?'block':'none';
  if(m!=='scope') G.zoom=1; if(m!=='kaleido'){ kHold=0; kLockId=null; }
  if(m==='kaleido') Audio.chime(220);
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
const canPutDown=()=>!!G.carry && !G.frozen && !G.choosing && !G.scrollOpen && (G.area==='jordan'||G.area==='altar');
function putDownCarry(){ if(!canPutDown()) return false;
  const sy=Math.sin(player.yaw), cy=Math.cos(player.yaw); let x=player.pos.x, z=player.pos.z;
  for(const d of [1.15,.6]){ const tx=player.pos.x-sy*d, tz=player.pos.z-cy*d; if(!G.walk || G.walk(tx,tz)){ x=tx; z=tz; break; } }
  const s=dropCarry(); if(!s) return false; areaGroup.add(s); s.position.set(x, G.ground(x,z)+.14, z); s.rotation.set(0,player.yaw,0);
  s.userData.placed=false; s.visible=true; if(G.pick.indexOf(s)<0) G.pick.push(s); Audio.thud(.35); return true; }

/* ---------------- forgiving reach, drop zones, phone controls ---------------- */
const STONE_REACH={dist:2.4,cone:.45,anyDirWithin:.9,nearCone:.6};
// Where PUT DOWN is offered. "origin" = the spot the stone was lifted from. Add {area,x,z,r} entries for story places.
const STONE_DROP_ZONES=['origin'];
const STONE_DROP_RADIUS=1.2;
const STICK_TRAVEL=56, STICK_KNOB=46;
const TOUCH_STEER=false; // sideways on the stick also turns; switch on once approved
function nearestStone(){
  let best=null, score=1e9; const hl=Math.hypot(fwd.x,fwd.z)||1;
  for(const o of G.pick){ const it=o.userData&&o.userData.interact; if(!o.visible||!it||(it.can&&!it.can())) continue;
    o.getWorldPosition(tmpV); tmpV.sub(camera.position); const d=Math.hypot(tmpV.x,tmpV.z); if(d>STONE_REACH.dist) continue;
    const dot=d<STONE_REACH.anyDirWithin?1:(tmpV.x*fwd.x+tmpV.z*fwd.z)/(d*hl); if(dot<STONE_REACH.cone) continue;
    const sc=d*(1.6-dot); if(sc<score){ score=sc; best=it; } }
  return best;
}
function dropZoneHere(){ const h=G.carry&&G.carry.userData.__home; if(!h) return null;
  for(const z of STONE_DROP_ZONES){ const zone=z==='origin'?{area:h.area,x:h.world.x,z:h.world.z,r:STONE_DROP_RADIUS}:z;
    if(zone.area===G.area && Math.hypot(player.pos.x-zone.x,player.pos.z-zone.z)<=(zone.r||STONE_DROP_RADIUS)) return zone; }
  return null; }
const canPutDownHere=()=>!!G.carry&&!G.frozen&&!G.choosing&&!G.scrollOpen&&!!dropZoneHere();
function putDownInZone(){ if(!canPutDownHere()) return false; const h=G.carry.userData.__home, s=dropCarry(); if(!s) return false;
  if(h.parent&&h.parent.parent){ h.parent.add(s); s.position.copy(h.pos); s.rotation.copy(h.rot); }
  else { areaGroup.add(s); s.position.set(player.pos.x, G.ground(player.pos.x,player.pos.z)+.14, player.pos.z); }
  s.userData.placed=false; s.visible=true; if(G.pick.indexOf(s)<0) G.pick.push(s); Audio.thud(.35); return true; }
{ const bar=$('touch'), use=bar.querySelector('button[data-k=use]');
  const put=document.createElement('button'); put.type='button'; put.dataset.k='putdown'; put.textContent='PUT DOWN'; put.hidden=true; use.after(put);
  const press=e=>{ e.preventDefault(); e.stopPropagation(); putDownInZone(); };
  put.addEventListener('touchstart',press,{passive:false}); put.addEventListener('click',press);
  addEventListener('keydown',e=>{ if(keyOf(e)==='KeyG' && !e.repeat) putDownInZone(); });
  setInterval(()=>{ const it=G.area!=='title'&&G.mode==='walk'&&!G.frozen&&!G.choosing?currentTarget():null;
    use.textContent=it&&/stone/i.test(it.label||'')&&!G.carry?'PICK UP':'USE'; put.hidden=!canPutDownHere(); },200); }
// directions stay up until the player does something
['keydown','pointerdown','touchstart'].forEach(t=>addEventListener(t,()=>{ const e=$('toast'); if(e&&e._armed){ e.style.opacity=0; e._armed=0; } },{capture:true,passive:true}));

/* ---------------- controls panel, Hint button and idle nudges ---------------- */
const CONTROLS={
  keys:[['W S or ↑ ↓','Walk forward / back'],['A D','Step sideways'],['← → (or J L)','Turn'],['Mouse or drag','Look around'],['E, Space or click','Use what is in reach: pick up a stone, place it, read'],['G','Put a stone back down where it belongs (when PUT DOWN shows)'],['Q','Set a carried stone down (Jordan, altar)'],['K or right-click','Kaleidoscope (raise it to the eye)'],['Scroll or Q / E','Turn the kaleidoscope / zoom the telescope'],['T','Telescope'],['R','Scroll of the Law'],['Enter or Space','Continue the text'],['1 / 2','Choose an answer'],['Shift','Hurry'],['Esc','Back to walking / close this panel'],['H or ?','Show or hide these controls']],
  touch:[['Left stick','Walk (push further to go faster)'],['Drag right side','Look and turn'],['PICK UP / USE','Pick up the stone or use what is in reach'],['PUT DOWN','Appears where a stone can be set down'],['KALEID / SCOPE','Kaleidoscope / telescope · TURN ◂ ▸ turns or zooms'],['SCROLL','Scroll of the Law'],['NEXT','Continue the text'],['1 / 2','Choose an answer']]
};
const ctlBox=document.createElement('section'); ctlBox.id='controls-panel'; ctlBox.hidden=true; ctlBox.setAttribute('role','dialog'); ctlBox.setAttribute('aria-label','Controls');
const ctlBtn=document.createElement('button'); ctlBtn.type='button'; ctlBtn.id='controls-btn'; ctlBtn.textContent='? Controls';
const hintBtn=document.createElement('button'); hintBtn.type='button'; hintBtn.id='hint-btn'; hintBtn.textContent='Hint';
const nudge=document.createElement('div'); nudge.id='nudge'; nudge.setAttribute('role','status');
document.body.append(ctlBox,ctlBtn,hintBtn,nudge);
const nextStep=()=>{ for(const id of ['prompt','cue','toast']){ const n=$(id); const t=n&&n.style.opacity!=='0'&&n.textContent.trim(); if(t) return t; } return 'Walk the hallway and look for something you can use. When a name appears in the middle of the screen, press E (or tap USE).'; };
function renderControls(){ const row=([k,v])=>`<tr><td>${esc(k)}</td><td>${esc(v)}</td></tr>`, t=document.body.classList.contains('touch');
  const a=`<h3>${t?'TOUCH':'KEYBOARD'}</h3><table>${(t?CONTROLS.touch:CONTROLS.keys).map(row).join('')}</table>`, b=`<h3>${t?'KEYBOARD':'TOUCH'}</h3><table>${(t?CONTROLS.keys:CONTROLS.touch).map(row).join('')}</table>`;
  ctlBox.innerHTML=`<button type="button" class="x">Close</button><h2>Controls</h2><p class="next">Next step: ${esc(nextStep())}</p>`+a+b;
  ctlBox.querySelector('.x').onclick=e=>{ e.stopPropagation(); toggleControls(false); }; }
function toggleControls(on){ on=on===undefined?ctlBox.hidden:on; if(on){ renderControls(); unlockPointer(); } ctlBox.hidden=!on; if(!on) focusGame(); }
ctlBtn.addEventListener('click',e=>{ e.stopPropagation(); toggleControls(); });
addEventListener('keydown',e=>{ if(e.key==='Escape'&&!ctlBox.hidden){ toggleControls(false); } },true);
let idleSince=performance.now(), nudgeLevel=0;
const sayNudge=l=>{ nudgeLevel=l; nudge.textContent=(l>1?'Here is exactly what to do: ':'Next step: ')+nextStep()+(l>1?'  (Press H or tap ? Controls for every key.)':''); nudge.style.display='block'; };
hintBtn.addEventListener('click',e=>{ e.stopPropagation(); sayNudge(Math.max(1,nudgeLevel+1)); });
['keydown','pointerdown','touchstart'].forEach(t=>addEventListener(t,e=>{ if(e.target===hintBtn) return; idleSince=performance.now(); if(nudgeLevel){ nudgeLevel=0; nudge.style.display='none'; } },{capture:true,passive:true}));
setInterval(()=>{ const playing=G.area!=='title'&&!G.frozen&&!G.scrollOpen&&ctlBox.hidden&&!document.hidden; document.body.classList.toggle('in-game',G.area!=='title');
  if(!playing){ idleSince=performance.now(); return; } const idle=performance.now()-idleSince; if(idle>50000&&nudgeLevel<2) sayNudge(2); else if(idle>25000&&nudgeLevel<1) sayNudge(1); },1000);
