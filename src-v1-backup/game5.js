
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
