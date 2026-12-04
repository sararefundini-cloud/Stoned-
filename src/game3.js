
/* ---------------- areas ---------------- */
let areaGroup=null;
function setArea(name, group, {fog, bg, walk, ground=()=>0, eye=1.62}={}){
  if(areaGroup && areaGroup!==hall.g) { areaGroup.removeFromParent(); areaGroup.traverse(o=>{ if(o.geometry && !o.geometry.userData.keep) o.geometry.dispose(); }); }
  hall.g.visible = name==='hall'; if(name!=='hall' && group){ scene.add(group); }
  areaGroup = name==='hall' ? hall.g : group; document.querySelectorAll('.bubble').forEach(b=>b.remove()); { const tt=$('toast'); if(tt){ tt.style.opacity=0; tt._armed=0; } } { const hc=$('housecap'); if(hc) hc.style.display='none'; } if(Audio.unease) Audio.unease(0); G.area=name; G.goalLine=null; G.goalHint=null; G.walk=walk; G.ground=ground; G.eye=eye; G.update=null; G.pick=[]; G.near=[]; G.frozen=false; G.sky=null; G.fx=[]; G.figs=[]; document.body.classList.toggle('cine', name!=='hall');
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
  S.table=top; scopeObj.g.position.set(1.0,.889,-3); scopeObj.g.rotation.set(0,.4,0); g.add(scopeObj.g);
  // prismatic rainbow caustics thrown across the table by the crystal
  S.caustic=makeCaustics(.56,.86); S.caustic.position.set(1.05,.8455,-3); g.add(S.caustic); S.prism=new THREE.PointLight(0xfff2dc,.6,1.4,2); S.prism.position.set(1.0,1.05,-3); g.add(S.prism);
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
  S.head.material.emissive=new THREE.Color(0xffd890); S.head.material.emissiveIntensity=0;
  // once the four become one, the stone gleams (the halo sprite also draws in the 2D view)
  S.headHalo=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex(),color:0xffe6b0,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));
  S.headHalo.scale.set(1.1,1.1,1); S.headHalo.position.set(1.1,2.8,-20.6); S.headHalo.visible=false; g.add(S.headHalo);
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
  S.fig=makePerson({dress:'cloak',color:0x0c0a09,head:'hood',beard:null,skin:0x1a1512,h:1.85,seed:3}); S.fig.position.set(-11.2,0,-19.5); S.fig.rotation.y=Math.PI/2; g.add(S.fig); S.fig.visible=false;
  // loose stones on the floor (more each loop)
  S.cairn=new THREE.Group(); S.cairn.position.set(.3,0,-9.5); g.add(S.cairn);
  scene.add(g); g.visible=false;
  return {g,...S};
})();
const HALL_RECTS=[[-1.2,1.2,-20.7,1.7],[-11.9,1.2,-20.7,-18.3]];

/* door lock: the end door leads nowhere until every hall scripture has been
   looked at through the telescope, and the kaleidoscope has been turned to a held pattern. */
function hallScriptureIds(){ return (hall.clues||[]).filter(c=>c.vid).map(c=>c.vid); }
function hallScriptureLeft(){ G.readVerses=G.readVerses||{}; return hallScriptureIds().filter(id=>!G.readVerses[id]); }
function hallScriptureAllRead(){ return hallScriptureLeft().length===0 && hallScriptureIds().length>0; }
function markHallVerse(id){ if(!id) return; G.readVerses=G.readVerses||{}; if(G.readVerses[id]) return; G.readVerses[id]=true;
  const n=hallScriptureLeft().length;
  const msg=n===0?'read · every scripture looked at': n===1?'read · 1 left':`read · ${n} left`;
  if(ui&&ui.toast) ui.toast(msg,4500);
  if(typeof syncEndDoor==='function') syncEndDoor(); if(ui&&ui.hud) ui.hud(); }
function doorReady(){ if(G.ended||G.merged) return false; return hallScriptureAllRead() && !!G.attuned; }
function doorHintOpen(){ const e=$('doorhint'); return !!(e && e.style.display==='block'); }
function doorHintText(){
  if(G.merged) return 'The door is shut. It leads nowhere now. Raise the telescope and look high in the corner of the hallway bend, at the glowing stone.';
  const left=hallScriptureLeft(); const n=left.length;
  const held=!!G.attuned;
  const turned=!!(G.kaleidoTurned||G.attuned);
  const bits=[];
  if(n) bits.push(n===1 ? '1 scripture still unread' : n+' scriptures still unread');
  if(!turned) bits.push('the kaleidoscope has not been turned');
  else if(!held) bits.push('turn the kaleidoscope until a pattern holds');
  return 'The door is shut. It leads nowhere. '+(bits.length?bits.join(', and ')+'. ':'')+'Read every scripture through the telescope, and turn the kaleidoscope first.';
}
function hideDoorHint(){ const e=$('doorhint'); if(e) e.style.display='none'; }
function showDoorHint(){
  let el=$('doorhint');
  if(!el){ el=document.createElement('div'); el.id='doorhint'; el.setAttribute('role','status');
    el.innerHTML='<span></span><button type="button" class="x">I hear</button>';
    document.body.append(el);
    el.querySelector('.x').addEventListener('click',e=>{ e.stopPropagation(); hideDoorHint(); });
    el.addEventListener('click',e=>{ if(e.target===el||e.target.tagName==='SPAN') hideDoorHint(); }); }
  el.querySelector('span').textContent=doorHintText();
  el.style.display='block';
}
function syncEndDoor(){
  const on=doorReady();
  if(on && !G.seqDoorOpen && G.area==='hall'){
    G.seqDoorOpen=true;
    narrate([{lab:'INFERENCE',text:'The scriptures have been read, and the kaleidoscope has been turned. The door now leads on.'}],{stay:true});
  }
  if(!hall.endDoor) return;
  const strip=hall.endDoor.children[4];
  if(strip){ strip.visible=true; strip.material.color.set(on?0xffe2b0:0x1a120c); }
  const voidP=hall.endDoor.children[3];
  if(voidP) voidP.material.color.set(on?0x1a0e08:0x000000);
  if(!hall.endGlow){ hall.endGlow=new THREE.PointLight(0xffd9a0,0,5.5,2); hall.endGlow.position.set(-11.35,1.45,-19.5); hall.g.add(hall.endGlow); }
  hall.endGlow.intensity=on?6.2:0;
  if(ui&&ui.hud) ui.hud();
}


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
  syncEndDoor();
  headGleam(0,0);
  const done=Object.keys(G.done).length;
  Audio.mood({bpm:54+n*4+done*3, filter:320-Math.min(n,6)*25, wind:.025+n*.006, pitch:1-Math.min(n,8)*.015});
}

function hallWalk(x,z){
  if(inRects(HALL_RECTS,x,z)) return true;
  // soften the inner L-corner so a thumb-stick turn does not snag
  const dx=x-(-1.2), dz=z-(-18.3); return dx*dx+dz*dz<.18;
}
function enterHall(fromVision=false){
  setArea('hall', null, {walk:hallWalk});
  applyLoop(G.loop);
  player.pos.set(0,0,.8); player.yaw=0; player.pitch=0; // G.merged persists once the four become one
  G.near=[
    {pos:()=>hall.table.position, r:2, can:()=>!G.hasScope, label:'E · take the kaleidoscope', act:takeScope},
    {pos:()=>hall.lectern.position, r:2.2, label:'E · read the scroll of the Law', act:()=>openScroll()},
    {pos:()=>new THREE.Vector3(0,1,1.9), r:1.6, label:'E · the door is shut', act:()=>{ Audio.thud(.4); ui.toast(G.loop>=2?'Red light under the door. It does not open from this side.':'It does not open.'); }},
    {pos:()=>new THREE.Vector3(-11.5,1,-19.5), r:2.4, can:()=>!doorReady(), label:'E · the door is shut', act:()=>{ Audio.thud(.45); showDoorHint(); }},
  ];
  G.update=updateHall; ui.hud(); syncEndDoor();
  if(fromVision && typeof allDone==='function' && allDone() && !G.seqHallOutro){
    G.seqHallOutro=true;
    narrate([
      {lab:'INFERENCE',text:'A memorial, a cleansing, a sentence: the stones have spoken. Look up, to the head of the corner.'},
      T('Psalms.118.22')
    ],{stay:true});
  }
  G.goalLine=()=>{ if(G.ended) return ''; const n=Object.keys(G.done).length;
    if(!G.hasScope) return 'HALL · take the kaleidoscope from the table';
    if(G.merged) return 'HALL · use the telescope on the glowing stone high in the hallway bend';
    const unread=hallScriptureLeft().length;
    if(unread) return `HALL · the door is shut · ${unread} scripture${unread===1?'':'s'} still unread · look through the telescope`;
    if(allDone()) return 'HALL · 4 of 4 places · turn the kaleidoscope until the four become one';
    if(doorReady() && G.attuned) return `HALL · ${n} of 4 places · the door now leads to ${PLACE_NAME[G.attuned]}`;
    return `HALL · ${n} of 4 places · turn the kaleidoscope until a pattern holds · the door stays shut until then`; };
  if(G.loop===4) setTimeout(()=>Audio.whisper(),3000);
}
function takeScope(){
  G.hasScope=true; scopeObj.g.removeFromParent(); camera.add(scopeObj.g); scopeObj.g.rotation.set(0,0,0); hall.caustic.visible=false; hall.prism.visible=false; Audio.chime(440); ui.help();
  narrate([{lab:'',title:'The kaleidoscope',text:'Gold and cut crystal, cold, heavier than it looks. Turned, it shows stones. Drawn out, it shows what is far.'}]);
  ui.toast(byInput('[Space] opens Tools. Choose Kaleidoscope to raise it to the eye (Q / E or scroll turn it), or Telescope (zoom in) to see far.','TOOLS opens the kaleidoscope (hold ◂ TURN ▸ to turn it) and the telescope (zoom in).'), 9000);
}
let figSeen=0;
function updateHall(dt,t){
  // end door: the loop
  if(player.pos.x < -11.25) { throughDoor(); return; }
  if(hall.fig.visible){ hall.fig.rotation.y=Math.PI/2+Math.sin(t*.3)*.05; const d=Math.hypot(player.pos.x-hall.fig.position.x, player.pos.z-hall.fig.position.z);
    if(d<6.5 && G.mode!=='scope'){ hall.fig.visible=false; Audio.whisper(); Audio.bpm+=10; } }
  if(hall.caustic.visible){ hall.caustic.userData.u.uTime.value=t; scopeObj.chamber.rotation.z=t*.05; }
  headGleam(t, typeof breakT==='number'?breakT:0);
}
function headGleam(t, boost){ const on=!!G.merged, p=Math.sin(t*3);
  hall.headGlow.intensity = on ? 2+p*.8+boost*6 : 0;
  hall.head.material.emissiveIntensity = on ? .45+p*.2+boost*.5 : 0;
  hall.headHalo.visible = on; if(on){ hall.headHalo.material.opacity=Math.min(1,.45+p*.15+boost*.2); const s=1.1+p*.08+boost*.35; hall.headHalo.scale.set(s,s,1); } }
async function throughDoor(){
  if(G.frozen) return;
  if(!doorReady()){
    if(player.pos.x<-11.0) player.pos.x=-11.0;
    if(!doorHintOpen()){ Audio.thud(.4); showDoorHint(); }
    return;
  }
  hideDoorHint();
  G.frozen=true; setMode('walk'); narrClear(); Audio.thud(.5); await fade(1,600);
  if(G.attuned){ const v=G.attuned; G.attuned=null; startVision(v); }
  else { G.loop++; enterHall(); if(G.loop===1 && !G.merged) setTimeout(()=>ui.toast('The same hallway. Not quite the same.'),900); }
  await fade(0,900);
  if(G.merged && !G.attuned && !G.ended && G.area==='hall') ui.toast(byInput('The door only brings you back. Open Tools (Space), choose Telescope (zoom in) and look high in the corner of the hallway bend for the glowing stone.','The door only brings you back. Tap TOOLS, then Telescope, and look high in the corner of the hallway bend for the glowing stone.'),10000);
}
