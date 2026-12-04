/* ---------- Realistic people (Microsoft Rocketbox avatars, MIT; see people/LICENSE_Rocketbox_MIT.txt) ----------
   Upgrades every makePerson() figure in place: the procedural figure is built as before (so game code that
   reads userData.ra / stone / walk keeps working), then a rigged, textured avatar is loaded from ./people/
   and the procedural body is hidden. If the files can't load (e.g. opened from file://), the old figure stays. */
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { clone as skClone } from 'three/examples/jsm/utils/SkeletonUtils.js';
makePerson = (function(orig){
  const BASE = (()=>{ try{ return new URL('people/', document.baseURI).href; }catch(e){ return 'people/'; } })();
  if(location.protocol==='file:') return orig;
  const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
  const models={}, clips={};
  const getModel=n=>models[n]||(models[n]=loader.loadAsync(BASE+'models/'+n+'.glb').then(g=>{ prepModel(g.scene); return g.scene; }));
  const getClip=n=>clips[n]||(clips[n]=fetch(BASE+'clips/'+n+'.json').then(r=>{ if(!r.ok) throw new Error(r.status); return r.json(); }));
  function prepModel(sc){ // normalise to 1.75 m, feet on the ground, facing +z
    sc.updateMatrixWorld(true); const b=new THREE.Box3().setFromObject(sc); const k=1.75/(b.max.y-b.min.y);
    sc.userData.k=k; sc.userData.y0=-b.min.y*k;
    sc.traverse(o=>{ if(o.isMesh){ o.castShadow=true; o.receiveShadow=true; o.frustumCulled=false; } }); }
  const ARM_R=/Bip01_R_(Clavicle|UpperArm|Forearm|Hand|Finger)/, ARM_L=/Bip01_L_(Clavicle|UpperArm|Forearm|Hand|Finger)/;
  function buildClip(j, bones, skip){
    const tracks=[]; const N=Math.round(j.duration*j.fps)+1;
    for(const t of j.tracks){ if(skip&&skip.test(t.n)) continue; const bone=bones[t.n]; if(!bone) continue;
      const sz=t.p==='quaternion'?4:3; let v=t.v; const n=v.length/sz;
      if(t.p==='position'){ // offsets relative to this avatar's own bind position
        const b0=[bone.position.x,bone.position.y,bone.position.z]; const f0=v.slice(0,3); v=v.map((x,i)=>x-f0[i%3]+b0[i%3]); }
      const times=n===1?[0]:Array.from({length:n},(_,i)=>i/j.fps);
      tracks.push(t.p==='quaternion'?new THREE.QuaternionKeyframeTrack(t.n+'.quaternion',times,v):new THREE.VectorKeyframeTrack(t.n+'.position',times,v)); }
    return new THREE.AnimationClip(j.name||'clip',j.duration,tracks); }
  const _a=new THREE.Vector3(), _b=new THREE.Vector3(), _q=new THREE.Quaternion(), _p=new THREE.Quaternion();
  function aimBone(b, child, dirWorld){ b.updateWorldMatrix(true,true);
    _a.setFromMatrixPosition(b.matrixWorld); _b.setFromMatrixPosition(child.matrixWorld); _b.sub(_a).normalize();
    _q.setFromUnitVectors(_b, dirWorld.clone().normalize()); const bw=new THREE.Quaternion(); b.getWorldQuaternion(bw);
    _q.multiply(bw); b.parent.getWorldQuaternion(_p); b.quaternion.copy(_p.invert().multiply(_q)); b.updateWorldMatrix(true,true); }
  function reach(root, bones, side, targetLocal, bias){ // two-bone reach toward a point given in the figure's root space
    const ua=bones[`Bip01_${side}_UpperArm`], fa=bones[`Bip01_${side}_Forearm`], ha=bones[`Bip01_${side}_Hand`]; if(!ua||!fa||!ha) return;
    root.updateMatrixWorld(true); const T=root.localToWorld(targetLocal.clone()); const S=new THREE.Vector3().setFromMatrixPosition(ua.matrixWorld);
    const E=S.clone().lerp(T,.5).add(root.localToWorld(bias.clone()).sub(root.localToWorld(new THREE.Vector3())));
    aimBone(ua, fa, E.clone().sub(S)); fa.updateWorldMatrix(true,true);
    const Ew=new THREE.Vector3().setFromMatrixPosition(fa.matrixWorld); aimBone(fa, ha, T.clone().sub(Ew)); }
  function pick(o){
    if(o.dress==='high') return {m:'highpriest'};
    if(o.dress==='linen') return {m:'priest'};
    if(o.dress==='cloak') return (o.h||1.75)>=1.9 ? {m:'mason_jesus', jesus:true} : {m:'shadow'};
    return {m: (o.head==='bare'||(o.seed||0)%3===0) ? 'crowd_a' : 'crowd_b', tint:o.color};
  }
  async function upgrade(root, o){
    const v=pick(o); const ud=root.userData;
    const base=await getModel(v.m); const fig=skClone(base); fig.scale.setScalar(base.userData.k); fig.position.y=base.userData.y0;
    const bones={}; fig.traverse(n=>{ if(n.isBone) bones[n.name]=n; });
    if(v.tint!=null){ const c=new THREE.Color(v.tint); const l=(c.r+c.g+c.b)/3||1; c.multiplyScalar(.62/l).lerp(new THREE.Color(1,1,1),.45);
      fig.traverse(n=>{ if(n.isMesh){ n.material=n.material.clone(); if(/body/.test(n.material.name)) n.material.color.copy(c); } }); }
    if(v.jesus){ fig.traverse(n=>{ if(n.isMesh){ n.material=n.material.clone(); n.material.emissive=new THREE.Color(0x2a2620); n.material.emissiveIntensity=.6; } }); }
    // hide the procedural body (keep stones and anything game code parents onto the figure)
    const keep=new Set(); if(ud.stone) ud.stone.traverse(n=>keep.add(n));
    ud.body.traverse(n=>{ if(n.isMesh&&!keep.has(n)) n.visible=false; });
    root.add(fig); root.updateMatrixWorld(true);
    const pose=o.pose||'stand';
    // arms reach the same hand targets the procedural figure used (pole, stone overhead, stone in both hands, inspecting)
    // the procedural 'ra' arm sits at +x; find which avatar side is at +x in the figure's own space
    let plusX='L'; if(bones.Bip01_L_UpperArm){ const p=bones.Bip01_L_UpperArm.getWorldPosition(new THREE.Vector3()); root.worldToLocal(p); plusX=p.x>0?'L':'R'; }
    const sideOf=arm=>arm===ud.ra?plusX:(plusX==='L'?'R':'L');
    if(pose!=='stand'){ for(const arm of [ud.ra,ud.la]){ if(!arm) continue; const side=sideOf(arm);
      const t=arm.position.clone().add(arm.userData.hand); const bias=new THREE.Vector3(Math.sign(arm.position.x)*.12,-.12,-.02); reach(root,bones,side,t,bias); } }
    if(ud.stone && pose==='raise'){ const h=bones[`Bip01_${sideOf(ud.ra)}_Hand`]; if(h){ root.updateMatrixWorld(true); const hp=h.getWorldPosition(new THREE.Vector3());
      ud.stone.parent.worldToLocal(hp); ud.stone.position.copy(hp); h.attach(ud.stone); } }
    if(v.jesus){ const sp=bones.Bip01_Spine2; if(sp){ // golden girdle about the paps (Rev 1:13)
      const gm=new THREE.MeshStandardMaterial({color:0xd8b45a,metalness:.85,roughness:.3,emissive:0x3a2a08,emissiveIntensity:.5});
      const g=new THREE.Mesh(new THREE.TorusGeometry(.165,.022,8,40),gm); g.rotation.x=Math.PI/2; g.scale.set(1,.78,1);
      root.updateMatrixWorld(true); const p=sp.getWorldPosition(new THREE.Vector3()); root.worldToLocal(p); g.position.set(0,p.y-.02,.01); root.add(g); root.updateMatrixWorld(true); sp.attach(g); } }
    // animation: subtle idle (arms left out when they hold something), walking when the game says so
    const mixer=new THREE.AnimationMixer(fig); let idleA=null, walkA=null;
    const skip = pose==='stand' ? null : new RegExp(ARM_R.source+'|'+ARM_L.source);
    try{ const ij=await getClip(v.jesus?'listen':'idle'); idleA=mixer.clipAction(buildClip(ij,bones,skip)); idleA.setLoop(THREE.LoopPingPong); idleA.time=Math.random()*ij.duration; idleA.play(); }catch(e){}
    let last=-1, walking=false;
    const prev=ud.anim;
    ud.anim=function(t){ prev.call(this,t); const dt=last<0?0:Math.min(.1,Math.max(0,t-last)); last=t;
      if(ud.walk!==walking){ walking=ud.walk;
        if(walking&&!walkA){ getClip('walk').then(j=>{ walkA=mixer.clipAction(buildClip(j,bones,skip)); if(walking){ walkA.play(); if(idleA) idleA.crossFadeTo(walkA,.3,false); } }).catch(()=>{}); }
        else if(walkA){ if(walking){ walkA.reset().play(); if(idleA) idleA.crossFadeTo(walkA,.3,false); } else if(idleA){ idleA.reset().play(); walkA.crossFadeTo(idleA,.3,false); } } }
      mixer.update(dt*(walking?(ud.sp||1):1)); };
    ud.realistic=fig;
  }
  return function(o={}){ const root=orig(o); upgrade(root,o).catch(e=>{ if(!window.__peopleWarned){ window.__peopleWarned=1; console.warn('people: keeping simple figures',e&&e.message); } }); return root; };
})(makePerson);
