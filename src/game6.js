
/* ---------------- main loop ---------------- */
const clock=new THREE.Clock(); const mv=new THREE.Vector3();
function frame(){
  requestAnimationFrame(frame);
  const rawDt=Math.min(clock.getDelta(),.25), dt=Math.min(rawDt,.05), t=clock.elapsedTime;
  adaptRes(rawDt);
  // movement
  if(G.area!=='title' && !G.frozen && !G.scrollOpen && !G.choosing){
    // walking keys (or the joystick) put the glass down, so you are never stuck behind it
    if(G.mode==='kaleido' && performance.now()-(G._kRaisedAt||0)>350 && (keys.KeyW||keys.KeyA||keys.KeyS||keys.KeyD||keys.ArrowUp||keys.ArrowDown||Math.hypot(touch.mx,touch.mz)>.4)) setMode('walk');
    let f=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)-touch.mz, s=(keys.KeyD?1:0)-(keys.KeyA?1:0)+touch.mx;
    if(TOUCH_STEER && touch.move && Math.abs(touch.mx)>.25) player.yaw-=(touch.mx-Math.sign(touch.mx)*.25)*dt*2.2;
    { const tr=(keys.ArrowRight||keys.KeyL?1:0)-(keys.ArrowLeft||keys.KeyJ?1:0); if(tr) player.yaw-=tr*rawDt*(G.mode==='scope'?.6/G.zoom:1.9); }
    if(G.mode==='kaleido'){ f=0; s=0; } // the glass never walks for you
    let sp=(keys.ShiftLeft||keys.ShiftRight?4.4:2.5)*(G.area==='hall'?.9:1);
    if(touch.move){ const tm=Math.hypot(touch.mx,touch.mz);
      const base=G.area==='hall'?2.3:2.65, fast=G.area==='hall'?2.85:3.15;
      sp=lerp(base, fast, Math.min(1,tm)); }
    const L=Math.hypot(f,s); if(L>1){ f/=L; s/=L; }
    // walking speed is independent of the frame rate (sub-stepped so collisions stay exact on slow machines)
    // radius + axis slide + half-step retry so thumbs do not snag on corners
    if(L>.01 && G.walk){ const cy=Math.cos(player.yaw), sy=Math.sin(player.yaw); const n=Math.max(1,Math.ceil(rawDt/.05)), h=rawDt/n;
      const rad=.2, can=(x,z)=>G.walk(x,z)&&G.walk(x+rad,z)&&G.walk(x-rad,z)&&G.walk(x,z+rad)&&G.walk(x,z-rad);
      for(let i=0;i<n;i++){ const dx=(-sy*f+cy*s)*sp*h, dz=(-cy*f-sy*s)*sp*h;
        if(can(player.pos.x+dx,player.pos.z+dz)){ player.pos.x+=dx; player.pos.z+=dz; }
        else {
          if(can(player.pos.x+dx,player.pos.z)) player.pos.x+=dx;
          else if(can(player.pos.x+dx*.5,player.pos.z)) player.pos.x+=dx*.5;
          if(can(player.pos.x,player.pos.z+dz)) player.pos.z+=dz;
          else if(can(player.pos.x,player.pos.z+dz*.5)) player.pos.z+=dz*.5;
        } }
      player.bob+=Math.min(rawDt,.1)*sp*2.4; }
  }
  if(G.area==='hall' && player.pos.x < -11.25 && !G.frozen) throughDoor();
  const gy=G.ground(player.pos.x,player.pos.z);
  camera.position.set(player.pos.x, gy+G.eye+Math.sin(player.bob)*.035, player.pos.z);
  camera.rotation.set(player.pitch, player.yaw, 0, 'YXZ');
  // modes
  const kal=G.mode==='kaleido', sc=G.mode==='scope';
  raise=lerp(raise, kal?1:0, Math.min(1,Math.min(rawDt,.25)*6)); if(!kal && raise<.02) raise=0; else if(kal && raise>.98) raise=1; kMat.uniforms.uRaise.value=smooth(.3,.95,raise); kMat.uniforms.uTime.value=t; kMat.uniforms.uTurn.value=G.turn;
  if(kal) updateKaleido(dt,t);
  const zoomT=sc?G.zoom:1; camera.fov=lerp(camera.fov,70/zoomT,dt*8); camera.updateProjectionMatrix();
  if(G.hasScope){ const so=scopeObj; const tp= kal? [0,-.02,-.16] : sc? [0,-.02,-.2] : [.26,-.25,-.55];
    so.g.position.lerp(tmpV.set(...tp),dt*8); so.g.rotation.x=lerp(so.g.rotation.x, kal||sc?0:.15, dt*6); so.g.rotation.y=lerp(so.g.rotation.y, kal||sc?0:.25, dt*6);
    so.g.visible = raise<.8 && !sc; so.sleeves[0].position.z=lerp(so.sleeves[0].position.z, sc?-.22:-.05, dt*6); so.sleeves[1].position.z=lerp(so.sleeves[1].position.z, sc?-.36:-.05, dt*6);
    so.chamber.rotation.z=G.turn; if(G.carry) so.g.visible=false; else if(!so.g.parent) camera.add(so.g); }
  if(sc){ const zr=(touch.hold?.r?1:0)-(touch.hold?.l?1:0)+(keys.KeyE?1:0)-(keys.KeyQ?1:0); if(zr) G.zoom=clamp(G.zoom*Math.pow(2.2,zr*dt),1,ZOOM_MAX); updateScope(dt); }
  // hallway life
  if(G.area==='hall'){ for(const tr of hall.torches){ tr.l.intensity=tr.base*(.82+Math.sin(t*13+tr.t.position.z)*.08+Math.sin(t*31+tr.t.position.x)*.06+Math.random()*.06); tr.f.userData.f.scale.y=1+Math.sin(t*17+tr.t.position.z)*.15; } hall.candleL.intensity=2.2+Math.sin(t*11)*.3; }
  if(G.update) G.update(dt,t);
  if(G.sky){ G.sky.position.copy(camera.position); G.sky.userData.u.uTime.value=t; } if(G.fx) for(const f of G.fx) f(dt,t); if(G.figs) for(const f of G.figs) if(f.visible) f.userData.anim(t); if(G.area==='hall' && hall.fig.visible) hall.fig.userData.anim(t);
  // interaction prompt
  { let it=null, drop=false; if(G.mode==='walk' && !G.frozen && !G.choosing){ it=currentTarget(); drop=!it && canPutDown();
      ui.prompt(it ? it.label : drop ? byInput('E / Q · set stone down','USE · set stone down') : ''); } else ui.prompt('');
    if(isTouch){ const hl=!!it||drop; if(hl!==frame._hl){ frame._hl=hl; const ub=document.querySelector('#touch button[data-k=use]'); if(ub) ub.classList.toggle('hl',hl); }
      const play=G.area!=='title' && !G.scrollOpen && !G.choosing && $('ledger').style.display!=='flex' && $('end').style.display!=='flex';
      if(play!==frame._pl){ frame._pl=play; document.body.classList.toggle('playing',play); if(!play && touch.move){ touch.move=null; touch.mx=touch.mz=0; } } } }
  ui.cue();
  renderer.autoClear=true; renderer.render(scene,camera);
  if(raise>.05){ renderer.autoClear=false; renderer.render(kScene,kCam); }
}

/* adaptive resolution: drop the pixel ratio while the frame rate is low, recover slowly when it is high */
const ares={n:0,sum:0,good:0};
function adaptRes(d){ if(NO_WEBGL || document.hidden || G.area==='title') return; ares.n++; ares.sum+=d; if(ares.sum<1.2) return;
  const fps=ares.n/ares.sum; ares.n=0; ares.sum=0; let np=PR;
  if(fps<26 && PR>PR_MIN){ np=Math.max(PR_MIN, +(PR*(fps<14?.7:.85)).toFixed(2)); ares.good=0; }
  else if(fps>57 && PR<PR_MAX && !SOFT_GL){ if(++ares.good>=3){ np=Math.min(PR_MAX, +(PR+.15).toFixed(2)); ares.good=0; } }
  else ares.good=0;
  if(np!==PR){ PR=np; renderer.setPixelRatio(PR); renderer.setSize(innerWidth, innerHeight); } }

/* ---------------- start ---------------- */
async function start(){
  if(G.area!=='title') return; G.area='starting'; $('title').style.display='none'; Audio.start(); ui.help();
  G.seqDoorOpen=false; G.seqHallOutro=false; enterHall(); G.loop=0; applyLoop(0); ui.hud(); focusGame(); await fade(0,1400);
  focusGame(); if(!document.pointerLockElement) lockPointer();
  await narrate([
    {lab:'',title:'The Stoning',text:'A hallway of stone. A heartbeat that is not quite yours. At the far end, a door.'},
    {lab:'INFERENCE',text:'The door leads nowhere until every scripture in this hall has been looked at through the telescope, and the kaleidoscope has been turned. Then you may leave.'}
  ],{stay:true});
  if(!G.hasScope) ui.toast('Something lies on the table to the right.',6000);
}
// start on tap / click / touchend (whichever arrives first); no pointer lock on touch devices
const startTap=e=>{ if(e.type==='touchend'){ e.preventDefault(); enableTouchUI(); }
  // ask for pointer lock inside the click itself (the user gesture), not after the fade; drag-to-look works if refused
  const mouseish = e.type==='click' || (e.type==='pointerup' && e.pointerType!=='touch') || e.type==='keydown';
  const first=G.area==='title'; Audio.start(); start(); if(first && mouseish && !isTouch) lockPointer(); };
['click','touchend','pointerup'].forEach(ev=>$('title').addEventListener(ev,startTap,{passive:false}));
addEventListener('keydown',e=>{ if(G.area!=='title') return; const k=keyOf(e); if(k==='Enter'||k==='Space'){ e.preventDefault(); startTap(e); } });
function setCtlText(){
  $('go').textContent = (isTouch ? 'TAP TO ENTER' : 'CLICK TO ENTER') + (NO_WEBGL ? ' · 2D VIEW' : '');
  $('ctl').innerHTML = isTouch ? 'Left side: drag to walk · right side: drag to look<br>TOOLS: pick up / put down a rock, kaleidoscope, telescope, scroll · ◂ TURN ▸ turns or zooms<br>NEXT continues the text · 1 / 2 choose · headphones recommended'
    : CTL_DESK; if(G.area!=='title') ui.help(); }
const CTL_DESK=$('ctl').innerHTML;
setCtlText();
if(NO_WEBGL){ const n=$('nojs'); n.style.display='block'; n.style.opacity='.9'; n.textContent='3D WebGL is turned off or unsupported in this browser. Running in 2D compatibility mode so you can still play the full experience — enable WebGL/hardware acceleration for full 3D visuals.'; document.body.classList.add('soft2d'); } else $('nojs').style.display='none';
let rotSince=0, rotWas=false;
function checkRot(){ const portrait=isTouch && innerHeight>innerWidth*1.15 && G.area!=='title'; if(portrait&&!rotWas) rotSince=performance.now(); rotWas=portrait; $('rot').style.display = (portrait && performance.now()-rotSince<5000) ? 'block':'none'; }
addEventListener('resize',checkRot); addEventListener('orientationchange',()=>setTimeout(()=>{ dispatchEvent(new Event('resize')); checkRot(); },250)); setInterval(checkRot,1000);
frame();
ui.hud();

/* test hooks (used by the automated preview; harmless in play) */
window.STONED = { returnFromVision, G, player, camera, hall, start, startVision, beginEnding, setMode, takeScope, enterHall, applyLoop, openScroll, closeScroll, narrClear, doorReady, hallScriptureLeft, markHallVerse, showDoorHint, hideDoorHint, syncEndDoor, stepKaleido, kaleidoBest,
  lookAt(x,y,z){ const px=player.pos.x, py=(G.ground?G.ground(player.pos.x,player.pos.z):0)+(G.eye||1.62), pz=player.pos.z; const dx=x-px, dy=y-py, dz=z-pz; player.yaw=Math.atan2(-dx,-dz); player.pitch=Math.atan2(dy,Math.hypot(dx,dz)); },
  look(yaw,pitch){ player.yaw=yaw; player.pitch=pitch; }, at(x,z){ player.pos.set(x,0,z); }, data:DATA, scrollPages };
