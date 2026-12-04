
/* ---------------- VISION 4: the stones (the player is the accused) ----------------
   Crowd: one figure per card in "Recorded events" and "Attempts, threats, and fears"
   (stoning_tab.json), each with a lightbulb coloured by the card's practice verdict. */
const verdictColor = v => /as commanded|under the ban/.test(v) ? 0xfff1c0 : /misused|not presented|not a legal|not a formal|assault/.test(v) ? 0xff4a30 : 0x6a8aff;
function visionStones(){
  const g=new THREE.Group();
  const N=makeNoise(64); const hf=(x,z)=>(N.fbm(x*.07+5,z*.07)-.5)*1.6*smooth(5,14,Math.hypot(x,z))+(N.fbm(x*.5,z*.5)-.5)*.08;
  g.add(terrain({size:80,seg:IS_MOBILE?80:120,hf,kind:'soil',rep:22,bump:.05,colorFn:(x,z,y,c)=>{ const n=N.fbm(x*.2,z*.2); c.setRGB(.7+n*.25,.62+n*.22,.54+n*.18); }}));
  // outside the city wall (Lev 24:14; Acts 7:58): weathered stone with a dark gateway
  { const sh=new THREE.Shape(); const R0=rng(4); sh.moveTo(-26,0); for(let x=-26;x<=26;x+=1.3) sh.lineTo(x,6.4+R0()*1.1-(Math.abs(x)>18?R0()*2:0)); sh.lineTo(26,0); sh.lineTo(-26,0);
    const hole=new THREE.Path(); hole.moveTo(-1.6,0); hole.lineTo(-1.6,3.2); hole.absarc(0,3.2,1.6,Math.PI,0,true); hole.lineTo(1.6,0); hole.lineTo(-1.6,0); sh.holes.push(hole);
    const wg=new THREE.ExtrudeGeometry(sh,{depth:2,bevelEnabled:false,curveSegments:14}); const uv=wg.attributes.uv; for(let i=0;i<uv.count;i++) uv.setXY(i,uv.getX(i)*.16,uv.getY(i)*.16);
    const wall=new THREE.Mesh(wg,pmat('wall',{color:0xb8a690,bump:.05,key:'citywall'})); wall.position.set(0,-.3,-18); g.add(wall);
    const vs=new THREE.Mesh(new THREE.PlaneGeometry(3.2,4.8),new THREE.MeshBasicMaterial({color:0x060403})); vs.position.set(0,2.1,-17.2); g.add(vs);
    const br=rng(8); for(let i=0;i<30;i++){ const x=(br()-.5)*44, z=-16+br()*4; if(Math.abs(x)<2.5) continue; const b=boulder(.3+br()*.9,i+60,'basalt',0xa09482); b.position.set(x,hf(x,z)-.1,z); g.add(b); } }
  { const br=rng(81); for(let i=0;i<40;i++){ const a=br()*Math.PI*2, r=2+br()*16; const x=Math.cos(a)*r, z=Math.sin(a)*r; if(r<2.5) continue; const b=boulder(.06+br()*.14,i*3+7,'basalt',0x9a8e7e); b.position.set(x,hf(x,z)-.02,z); g.add(b); } }
  const crowdCards=DATA.cards.filter(c=>(c.group==='Recorded events'||/^Attempts/.test(c.group)) && c.id!=='woman_adultery_john8');
  const crowd=[]; const cr=rng(808); const wool=[0x9a7e60,0x86705a,0xa88a68,0x7a6a5a,0xb09878,0x8e7660];
  crowdCards.forEach((c,i)=>{ const a=i/crowdCards.length*Math.PI*2+Math.PI/2; const r=4.1+(i%2)*.5;
    const eldest=i===0; const f=makePerson({dress:'wool',color:wool[i%6],head:i%5===4?'bare':'headcloth',hoodColor:[0xb8ad98,0x8a7a62,0xa89474,0x6a5a48][i%4],pose:'raise',h:1.66+cr()*.18,seed:40+i,beard:eldest?0xe8e4dc:[0x2a1c10,0x4a3a2a,0x6a6a6a][i%3],bent:eldest?.14:0});
    f.position.set(Math.sin(a)*r,0,Math.cos(a)*r); f.position.y=hf(f.position.x,f.position.z); f.lookAt(0,f.position.y,0); g.add(f);
    const bulb=makeBulb(verdictColor(c.practice_verdict)); bulb.userData.cord.visible=false; bulb.position.set(f.position.x,f.position.y+2.25,f.position.z); g.add(bulb);
    crowd.push({f,card:c,bulb,halo:bulb.userData.halo,seen:false,a,r,leave:-1}); });
  const flying=[];
  setArea('stones', g, {fog:new THREE.FogExp2(0x7a7470,.04), bg:0x7a7470, walk:()=>false, eye:.95});
  const sky=dress(g,{sky:{top:0x3c434c,hor:0xa0928a,cloud:0x5e6066,lit:0xf0dcc8,sun:[-.7,.16,-1],shaft:.7}, mist:[{count:24,radius:18,y:[.1,1.1],size:[6,12],opacity:.28,color:0xc8c0b8}], rim:{rimPos:[-10,5,-12],rim:0xffd2a8,rimI:1.9,hemi:1.0,ground:0x2a2420}});
  G.figs.push(...crowd.map(c=>c.f));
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
    if(best!==looked){ looked=best; if(best && phase!=='end'){ showCard(best); if(!best.seen){ best.seen=true; seenN++; best.halo.scale.set(.9,.9,1); } } else $('cardp').style.display='none'; }
    for(const cw of crowd){ cw.halo.material.opacity=.42+Math.sin(t*3+cw.a*5)*.12; if(cw.f.userData.stone && !cw.f.userData.walk) cw.f.userData.ra.rotation.x=Math.sin(t*2+cw.a)*.06;
      if(cw.leave>=0){ cw.leave+=dt; if(cw.leave>.6){ const out=new THREE.Vector3(cw.f.position.x,0,cw.f.position.z).normalize(); cw.f.position.addScaledVector(out,dt*1.3); cw.f.rotation.y=Math.atan2(out.x,out.z); cw.f.userData.walk=true; cw.f.position.y=hf(cw.f.position.x,cw.f.position.z); cw.bulb.position.set(cw.f.position.x,cw.f.position.y+2.25,cw.f.position.z); } } }
    for(const s of flying){ if(s.done) continue; s.t+=dt/s.dur; const k=Math.min(1,s.t); s.m.position.lerpVectors(s.from,s.to,k); s.m.position.y+=Math.sin(k*Math.PI)*1.2; s.m.rotation.x+=dt*8;
      if(k>=1){ s.done=true; s.m.position.y=.1; if(s.hit){ shake=.35; Audio.thud(1); const d=$('dark'); d.style.transition='none'; d.style.opacity=beam?.45:.8; setTimeout(()=>{ d.style.transition='opacity .9s'; d.style.opacity=s.keepDark||0; },60); } } }
    if(shake>0){ shake=Math.max(0,shake-dt); camera.position.x+=(Math.random()-.5)*shake*.3; camera.position.y+=(Math.random()-.5)*shake*.3; }
    if(beam){ beam.material.opacity=Math.min(.45,beam.material.opacity+dt*.15); const u=sky.userData.u; u.uOpen.value=Math.min(1,u.uOpen.value+dt*.25); u.uShaft.value=Math.min(1.6,u.uShaft.value+dt*.3); }
  };
  function throwFrom(cw, keepDark=0){ const st=cw.f.userData.stone; if(!st) return; const from=st.getWorldPosition(new THREE.Vector3()); st.visible=false; const m=boulder(.09,(Math.random()*1e5)|0,'basalt',0x9a9286); m.position.copy(from); g.add(m);
    flying.push({m,from,to:new THREE.Vector3((Math.random()-.5)*.6,.9,(Math.random()-.5)*.6),t:0,dur:.55,hit:true,keepDark}); }
  function dropStone(cw){ const st=cw.f.userData.stone; if(!st) return; const from=st.getWorldPosition(new THREE.Vector3()); st.visible=false; const m=boulder(.09,(Math.random()*1e5)|0,'basalt',0x9a9286); g.add(m); flying.push({m,from,to:new THREE.Vector3(from.x,.1,from.z),t:0,dur:.45,hit:false}); setTimeout(()=>Audio.thud(.35),400); }
  // Sara's clarification: the accused is truly guilty under the Law; the sentence is carried out
  // (Romans 6:23, not softened). Repenting during the stoning leads to heaven; refusing leads to hell.
  // The heavens opening (as for Stephen) is visual only, not a claim of innocence.
  const witnesses=[crowd[0],crowd[1]];
  (async()=>{
    await narrate([{lab:'VISION',title:'Vision · The Stones',text:'Outside the city. Knees in the dust. A ring of faces, and every hand holds a stone. The charge is adultery, and the charge is true.'},T('Leviticus.20.10'),{lab:'INFERENCE',text:'Under the Law, stoning is not inherently wrong. God uses stones to purify the people, even as punishment — but only where the guilt is true, and at the mouth of two or three witnesses.'},T('Deuteronomy.17.6')]);
    if(G.area!=='stones') return;
    ui.toast('Look into each face: every light is a case from the Stonings tab. [Space] → Scroll of the Law reads it.',8000);
    await sleep(5000); if(G.area!=='stones') return;
    const p1=await choose(['Ask for the witnesses (Deuteronomy 17:6–7)','Say nothing']);
    if(G.area!=='stones') return; $('cardp').style.display='none';
    if(p1===0){ for(const w of witnesses){ w.f.position.multiplyScalar(.6); w.f.position.y=hf(w.f.position.x,w.f.position.z); w.bulb.position.set(w.f.position.x,w.f.position.y+2.25,w.f.position.z); w.halo.scale.set(1.1,1.1,1); }
      await narrate([T('Deuteronomy.17.6'),{lab:'VISION',text:'Two witnesses step forward. The judges have heard the matter.'},T('Deuteronomy.17.9')]); }
    if(G.area!=='stones') return;
    narrate([T('Deuteronomy.17.7')]); phase='end';
    for(const w of witnesses){ throwFrom(w); await sleep(900); }
    await sleep(1200); if(G.area!=='stones') return;
    await choose(['Confess the sin and look up']);
    if(G.area!=='stones') return;
    await repent();
  })();
  async function repent(){
    // the heavens opening: visual only
    beam=new THREE.Mesh(new THREE.CylinderGeometry(.6,2.5,40,24,1,true),new THREE.MeshBasicMaterial({color:0xfff4d0,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide})); beam.position.set(0,20,0); g.add(beam);
    scene.fog.color.set(0xa09486); scene.background.set(0xa09486); G.skyOpen=sky; Audio.chime(392); player.pitch=.9;
    // the imagined vision, tied to Romans 6:23; then Stephen (Acts 7:54-60) in his own, separate beat
    const said=narrate([{lab:'VISION',text:'The stones still come. Above them, the heavens open — an imagined vision of a guilty sinner confessing under the Law\u2019s sentence, looking up for mercy.'},T('Romans.6.23'),
      {lab:'OBS',title:'Stephen · Acts 7:54–60',text:'In Scripture, the opened heavens belong to Stephen, an innocent witness stoned on the word of false witnesses (Acts 6:13). He sees Jesus, and prays for the men stoning him.'},
      T('Acts.7.55'),T('Acts.7.56'),T('Acts.7.59'),T('Acts.7.60'),{lab:'INFERENCE',text:'This vision was of a guilty sinner under a lawful sentence. Stephen is not this man: he was innocent, and false witnesses were set up against him (Acts 6:13).'}]);
    for(let i=0;i<crowd.length;i++){ throwFrom(crowd[(i*5+2)%crowd.length], i>9?.45:0); await sleep(700); }
    await said; if(G.area!=='stones') return; await sleep(1500); $('white').style.opacity=1; await sleep(2400);
    completeVision('stones','repent'); $('dark').style.opacity=0; await returnFromVision(); $('white').style.opacity=0; }
}

function startVision(id){ narrClear(); setMode('walk'); G.zoom=1; dropCarry(); ({jordan:visionJordan, altar:visionAltar, house:visionHouse, stones:visionStones})[id](); ui.help(); }

/* ---------------- the ending: the Stone Mason ---------------- */
async function beginEnding(){
  if(G.ended) return; G.ended=true; G.frozen=true; setMode('walk'); narrClear(); Audio.chime(262); $('white').style.opacity=1; await sleep(2000);
  const hell = G.done.stones==='refuse';
  const g=new THREE.Group(); const sr=rng(99);
  const N=makeNoise(118); const hf=(x,z)=>Math.max(0,Math.hypot(x,z+1)-8)*.25+(N.fbm(x*.1,z*.1)-.5)*.8*smooth(3,9,Math.hypot(x,z+1));
  g.add(terrain({size:70,seg:IS_MOBILE?70:100,hf,kind:'soil',rep:18,colorFn:(x,z,y,c)=>{ const n=N.fbm(x*.3,z*.3); const k=hell?.45:.8; c.setRGB((.6+n*.3)*k,(.56+n*.28)*k,(.52+n*.24)*k); }}));
  // the builders' yard: rubble of rejected stones and squared blocks
  for(let i=0;i<70;i++){ const a=sr()*Math.PI*2, r=2.4+sr()*13; const x=Math.cos(a)*r, z=Math.sin(a)*r-3; const s=sr()<.3?hewnBlock(2000+i):boulder(.1+sr()*.32,2000+i,'basalt',0x8a8070); s.position.set(x,hf(x,z)+.06,z); s.rotation.y=sr()*6; g.add(s); }
  const corner=boulder(.6,4242,'block',hell?0x8a8070:0xe0d2b4); corner.position.set(1.4,hf(1.4,-4)+.35,-4); g.add(corner);
  // the Stone Mason: tall, dark-cloaked, rim-lit, turning the rough stone the builders refused
  const mason=makePerson({dress:'cloak',color:0x221e1a,head:'hood',hoodColor:0x1a1714,pose:'hold',h:1.95,beard:0x2a2420,skin:0x6a5040,seed:9}); mason.position.set(0,hf(0,-3.2),-3.2); g.add(mason);
  const held=mason.userData.stone;
  const rimL=new THREE.DirectionalLight(hell?0xff5a30:0xfff0d8,hell?2.2:3.2); rimL.position.set(0,5,-12); rimL.target=mason; g.add(rimL);
  const warm=new THREE.PointLight(hell?0xff2a10:0xffd8a0, hell?4:14, 12, 1.5); warm.position.set(0,3,-1.5); g.add(warm);
  setArea('ending', g, {fog:new THREE.FogExp2(hell?0x2a0a06:0xb4b2ac,hell?.06:.04), bg:hell?0x2a0a06:0xb4b2ac, walk:(x,z)=>Math.hypot(x,z+1)<5.5, ground:hf});
  const esky=dress(g,{sky:hell?{top:0x140806,hor:0x4a1a10,cloud:0x2a1410,lit:0xff6a30,sun:[0,.1,-1],shaft:.2}:{top:0x7a8692,hor:0xe2e0da,cloud:0xb8bcc0,lit:0xfff4e0,sun:[0,.45,-1],shaft:1.3},
    mist:[{count:26,radius:16,y:[.1,1.2],size:[6,12],opacity:hell?.18:.35,color:hell?0x5a2a20:0xe8e8e4}], rim:hell?{sky:0x5a2a20,ground:0x0a0402,hemi:.7,rim:0xff5a30,rimI:1.2,rimPos:[0,6,-12]}:{sky:0xe8ecf0,hemi:1.3,rimI:2,rimPos:[0,8,-14]}});
  if(!hell){ esky.userData.u.uOpen.value=.55; } G.figs.push(mason);
  player.pos.set(0,0,2); player.yaw=0; player.pitch=.05; Audio.mood({bpm:hell?96:46,filter:hell?220:520,wind:.03,pitch:hell?.8:1.05,beat:hell?.8:.35});
  G.update=(dt,t)=>{ held.rotation.y+=dt*.3; if(hell) mason.rotation.y=lerp(mason.rotation.y,Math.PI,dt*.4); warm.intensity=(hell?4:14)+Math.sin(t*2)*1.2; };
  $('white').style.opacity=0; await sleep(1500);
  if(!hell){
    await narrate([{lab:'SCENE',title:'The Stone Mason',text:'A cloaked figure turns a rough stone in its hands, the one the builders would not use.'},{lab:'TYPOLOGY',text:'God is Jesus; Jesus is the Mason — one figure. The stone the builders refused is become the head of the corner.'},T('Psalms.118.22'),T('1 Peter.2.4'),T('1 Peter.2.5'),T('1 Peter.2.6'),T('1 Peter.2.7')]);
    await showLedger(['debt','bigger','who_pays','payment']);
    await narrate([T('Romans.6.23')]);
    $('white').style.opacity=1; await sleep(2400);
    endPanel('THE LOOP IS BROKEN', `<p>The rejected stone is the head of the corner.</p><p style="font-size:14px;opacity:.85">The debt on the ledger is real: <i>${esc(V('Romans.6.23').text)}</i> <span class="ref">(Romans 6:23)</span><br>Eternal life is God\u2019s gift through Jesus Christ, the stone the builders refused: <i>${esc(V('Psalms.118.22').text)}</i> <span class="ref">(Psalm 118:22)</span></p>${creditHTML()}`, 'WALK THE HALLWAY AGAIN', ()=>location.reload());
  } else {
    await narrate([{lab:'SCENE',title:'The Stone Mason',text:'The figure holds the rough stone, and turns away. In the vision of the stones, the debt was refused.'}]);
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
let focusT=0, focusOn=null, focusMiss=0, breakT=0; const HEAD_C={head:true}, FIG_C={fig:true}; // stable targets so the focus timer can build up
function updateScope(dt){
  $('zoom').textContent='×'+G.zoom.toFixed(1); if(G.area!=='hall'){ return; }
  camera.getWorldDirection(fwd); let best=null, bd=1e9;
  const cands=hall.clues.filter(c=>c.m.visible).map(c=>({o:c.m,c})); cands.push({o:hall.head,c:HEAD_C}); if(hall.fig.visible) cands.push({o:hall.fig,c:FIG_C});
  let headAim=false;
  for(const k of cands){ k.o.getWorldPosition(tmpV); if(k.c.fig) tmpV.y=1.4; const dist=tmpV.distanceTo(camera.position); tmpV.sub(camera.position).normalize(); const ang=Math.acos(clamp(tmpV.dot(fwd),-1,1));
    const isScripture=!!k.c.vid;
    // inscriptions: easy zoom (a little past ×1), generous aim. Head of the corner still needs a closer hold.
    const lim = k.c.head ? Math.max(.04, Math.atan(.3/dist)*1.7)
      : isScripture ? Math.max(.10, Math.atan(.65/Math.max(.4,dist))*1.35)
      : Math.max(.015, Math.atan(.3/dist)*1.2);
    const need = k.c.head ? 2.5 : 1.35;
    if(k.c.head && ang<lim) headAim=true;
    if(ang<lim && G.zoom>=need && ang<bd){ bd=ang; best=k.c; } }
  G._scopeDbg={zoom:G.zoom, vid:best&&best.vid, text:best&&best.text, focusT, ang:best?bd:null, n:cands.length};
  // aimed at the glowing stone but not zoomed in enough yet: say so at once
  if(headAim && !best && G.merged && allDone()){ const now=performance.now(); if(now-(updateScope._zh||-1e9)>6000){ updateScope._zh=now;
    ui.toast(byInput('The stone at the head of the corner. Zoom in closer (scroll or E) and hold it in the glass…','The stone at the head of the corner. Zoom in closer (hold ▸) and hold it in the glass…'),5000); } }
  // brief wobble off-target must not reset the short zoom-in hold
  if(best===focusOn && best){ focusT+=dt; focusMiss=0; }
  else if(!best && focusOn){ focusMiss=(focusMiss||0)+dt; if(focusMiss>.3){ focusOn=null; focusT=0; } }
  else { focusOn=best; focusT=0; focusMiss=0; }
  if(best && focusT>=.5 && !best._shown){
    if(best.fig) { best._shown=true; setTimeout(()=>best._shown=false,6000); ui.toast('A cloaked figure. It is holding something heavy, rough, unshaped. A stone.',5000); Audio.whisper(); }
    else if(best.head){ best._shown=true; setTimeout(()=>best._shown=false,6000); ui.toast(allDone()&&G.merged ? 'The stone at the head of the corner. Uncut. Hold it in the glass…' : 'High in the corner, one stone left rough. The builders passed it over.',5000); }
    else if(best.vid){
      // zoomed in: the full KJV verse pops up above and stays until dismissed; that counts as read
      best._shown=true; markHallVerse(best.vid);
      document.body.classList.add('verse-pop');
      narrate([T(best.vid)],{stay:true}).then(()=>{ best._shown=false; document.body.classList.remove('verse-pop'); syncEndDoor(); });
    } else if(best.text){
      best._shown=true;
      narrate([{lab:'',title:best.ref||'',text:best.text}],{stay:true}).then(()=>{ best._shown=false; });
    }
  }
  if(best&&best.head&&allDone()&&G.merged){ breakT+=dt; if(breakT>2.4) beginEnding(); } else breakT=Math.max(0,breakT-dt);
}

/* ---------------- kaleidoscope update ---------------- */
function kaleidoPlaces(){ return allDone() ? [...VISIONS, MERGE] : VISIONS.slice(); }
function kaleidoBest(){ const list=kaleidoPlaces(); const i=G.kaleidoIndex; if(i==null||i<0||i>=list.length) return null; return list[i]; }
function stepKaleido(dir){
  if(!dir) return kaleidoBest();
  G.kaleidoTurned=true;
  const list=kaleidoPlaces();
  if(!list.length) return null;
  if(G.kaleidoIndex==null||G.kaleidoIndex<0) G.kaleidoIndex = dir>0 ? 0 : list.length-1;
  else G.kaleidoIndex = (G.kaleidoIndex+dir+list.length*8)%list.length;
  kLockId=null; kHold=0;
  if(G.attuned){ G.attuned=null; if(typeof syncEndDoor==='function') syncEndDoor(); if(ui&&ui.hud) ui.hud(); }
  return kaleidoBest();
}
function updateKaleido(dt,t){
  const rate=(keys.KeyE?1:0)-(keys.KeyQ?1:0)+(touch.hold?.r?1:0)-(touch.hold?.l?1:0); G.turn+=rate*dt*.9;
  if(G._kTurn==null) G._kTurn=G.turn;
  if(G.kaleidoAcc==null) G.kaleidoAcc=0;
  if(G.kaleidoIndex==null) G.kaleidoIndex=-1;
  const dTurn=G.turn-G._kTurn; G._kTurn=G.turn;
  // step through places in sequence by rotation direction (Jordan, Altar, House, Stones, and merge once all are seen)
  const STEP=.52;
  if(Math.abs(dTurn)>1e-5){ G.kaleidoAcc+=dTurn;
    while(G.kaleidoAcc>=STEP){ G.kaleidoAcc-=STEP; stepKaleido(1); }
    while(G.kaleidoAcc<=-STEP){ G.kaleidoAcc+=STEP; stepKaleido(-1); } }
  let best=kaleidoBest();
  // when still, ease the glass toward the current place so the pattern can hold — never snap to a nearest other place
  if(best && !rate && Math.abs(dTurn)<.002){
    const tt=((G.turn%(Math.PI*2))+Math.PI*2)%(Math.PI*2);
    let diff=((best.a-tt)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI;
    if(Math.abs(diff)>.002) G.turn+=diff*Math.min(1,dt*3);
  }
  const avail = !!(best && G.area==='hall' && (best.id==='merge' ? allDone() : !G.done[best.id]));
  const still = !rate && Math.abs(dTurn)<.01 && !!best;
  let lock = still ? (avail?1:.35) : 0;
  if(best){ kMat.uniforms.uTint.value.copy(best.tint); kMat.uniforms.uDots.value=best.dots; kMat.uniforms.uMerge.value=best.id==='merge'?1:0; }
  kMat.uniforms.uLock.value=lock; kMat.uniforms.uFold.value = 12;
  const kh=$('kh'); const name=kh.querySelector('.n'), ref=kh.querySelector('.r'), bar=kh.querySelector('i');
  if(best && G.area==='hall'){ name.textContent = (best.id!=='merge'&&G.done[best.id]) ? best.name+' · SEEN' : best.name; ref.textContent=best.ref; }
  else { name.textContent=''; ref.textContent= G.area==='hall' ? touchText('Turn the glass: one way steps Jordan, Altar, House, Stones') : ''; }
  if(lock>.85 && avail){ kHold+=dt; bar.style.width=Math.min(100,kHold/1.3*100)+'%';
    if(kHold>1.3 && kLockId!==best.id){ kLockId=best.id; Audio.chime(best.id==='merge'?784:494);
      if(best.id==='merge'){ if(G.merged) ui.toast(byInput('Already one stone. Lower the kaleidoscope, open Tools and choose Telescope (zoom in), and look high in the corner of the hallway bend for the glowing stone.','Already one stone. Lower the kaleidoscope, tap TOOLS, then Telescope, and look high in the corner of the hallway bend for the glowing stone.'),8000);
        else { G.merged=true; G.attuned=null; ui.hud(); syncEndDoor(); ui.toast(byInput('The four patterns fold into one stone. Lower the kaleidoscope, open Tools and choose Telescope (zoom in), and look high in the corner of the hallway bend for the glowing stone.','The four patterns fold into one stone. Lower the kaleidoscope, tap TOOLS, then Telescope, and look high in the corner of the hallway bend for the glowing stone.'),10000); } }
      else { G.attuned=best.id; ui.hud(); applyLoop(G.loop); syncEndDoor();
        const leads=doorReady();
        ui.toast(leads?`The pattern holds: ${best.name}. The door at the end of the hall leads there now.`:`The pattern holds: ${best.name}. The door stays shut until every scripture has been looked at through the telescope.`,6000); } } }
  else { kHold=0; bar.style.width='0%'; if(lock<.3) kLockId=null; }
}
