/* =====================================================================
   2D COMPATIBILITY RENDERER
   When a browser has no WebGL (headless browsers, locked-down machines,
   very old devices), the same live three.js scene graph is projected
   through the camera and painted on a plain 2D canvas: atmospheric sky /
   ground / fog, depth-sorted lit boxes, rounded stones and draped
   figures, glowing sprites, readable clue planes, and a 12-fold jewel
   kaleidoscope. Game logic, raycasts and UI are unchanged.
   ===================================================================== */
const SW_JEWEL=['#0b2aa8','#a8081c','#077a3a','#078288','#ff9e14','#6614a8','#1a48d8','#f2f6ff'];
const SW_GROUND={hall:'#120c08',jordan:'#4a4a46',altar:'#3a4034',house:'#3a3026',stones:'#6a5a4a',ending:'#4a4640'};
const _swC=new THREE.Color(), _swL=new THREE.Color();
const swLin2s=x=>x<=.0031308?x*12.92:1.055*Math.pow(x,1/2.4)-.055;
function swCss(c,a){ const q=v=>{ v=Math.round(255*Math.min(1,swLin2s(Math.max(0,v)))); return isFinite(v)?v:0; }; const r=q(c.r), g=q(c.g), b=q(c.b); if(a!==undefined && !isFinite(a)) a=0; return a===undefined?`rgb(${r},${g},${b})`:`rgba(${r},${g},${b},${a})`; }
function swTexAvg(tex){ if(!tex) return null; if(tex.userData.swAvg) return tex.userData.swAvg; const img=tex.image; let col=new THREE.Color(1,1,1);
  try{ if(img && img.width){ const c=document.createElement('canvas'); c.width=c.height=6; const g=c.getContext('2d'); g.drawImage(img,0,0,6,6); const d=g.getImageData(0,0,6,6).data; let r=0,gg=0,b=0; for(let i=0;i<d.length;i+=4){ r+=d[i]; gg+=d[i+1]; b+=d[i+2]; } const n=d.length/4; col=new THREE.Color().setRGB(r/n/255,gg/n/255,b/n/255,THREE.SRGBColorSpace); } }catch(e){}
  tex.userData.swAvg=col; return col; }
function swVColAvg(geo){ if(geo.userData.swVC) return geo.userData.swVC; const a=geo.attributes.color; let c=new THREE.Color(1,1,1); if(a){ let r=0,g=0,b=0; const st=Math.max(1,Math.floor(a.count/400)); let n=0; for(let i=0;i<a.count;i+=st){ r+=a.getX(i); g+=a.getY(i); b+=a.getZ(i); n++; } c=new THREE.Color(r/n,g/n,b/n); } geo.userData.swVC=c; return c; }
const SW_BOXF=[[0,1,3,2,[-1,0,0]],[4,6,7,5,[1,0,0]],[0,4,5,1,[0,-1,0]],[2,3,7,6,[0,1,0]],[0,2,6,4,[0,0,-1]],[1,5,7,3,[0,0,1]]];
class SoftwareRenderer{
  constructor(){ this.domElement=document.createElement('canvas'); this.ctx=this.domElement.getContext('2d'); this.isSoftware=true;
    this.autoClear=true; this.outputColorSpace='srgb'; this.toneMapping=0; this.toneMappingExposure=1; this.pr=1; this.w=300; this.h=150; this.info={render:{frame:0}};
    this.VM=new THREE.Matrix4(); this.MV=new THREE.Matrix4(); this.v=new THREE.Vector3(); this.items=[]; this.lights=[]; }
  setPixelRatio(p){ this.pr=Math.min(p||1,1); } getPixelRatio(){ return this.pr; }
  setSize(w,h){ this.w=w; this.h=h; this.domElement.width=Math.max(1,Math.round(w*this.pr)); this.domElement.height=Math.max(1,Math.round(h*this.pr)); this.domElement.style.width=w+'px'; this.domElement.style.height=h+'px'; }
  getSize(t){ return t?t.set(this.w,this.h):{width:this.w,height:this.h}; } setClearColor(){} dispose(){} compile(){}
  render(scene,camera){ this.info.render.frame++; if(typeof kScene!=='undefined' && scene===kScene) return this.drawKaleido(); this.drawScene(scene,camera); }
  /* camera-space point -> screen */
  proj(v){ const e=this.P, W=this.W2, H=this.H2; const x=e[0]*v.x+e[8]*v.z, y=e[5]*v.y+e[9]*v.z, w=-v.z; return [W+(x/w)*W, H-(y/w)*H]; }
  clipNear(poly){ const n=-this.near, out=[]; for(let i=0;i<poly.length;i++){ const a=poly[i], b=poly[(i+1)%poly.length]; const ain=a.z<=n, bin=b.z<=n; if(ain) out.push(a); if(ain!==bin){ const t=(n-a.z)/(b.z-a.z); out.push(new THREE.Vector3(a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t,n)); } } return out; }
  fogK(d){ const f=this.fog; if(!f) return 0; if(f.isFogExp2){ const x=f.density*d; return 1-Math.exp(-x*x); } return Math.min(1,Math.max(0,(d-f.near)/(f.far-f.near))); }
  shade(out, alb, nrm, pos, mat, dist){ // simple lambert + point lights + emissive, tone mapped, fogged (all linear)
    let r=this.amb.r, g=this.amb.g, b=this.amb.b;
    if(nrm){ for(const L of this.lights){ if(L.dir){ const k=Math.max(0,nrm.x*L.dir.x+nrm.y*L.dir.y+nrm.z*L.dir.z)*L.i; r+=L.c.r*k; g+=L.c.g*k; b+=L.c.b*k; }
        else { const dx=L.p.x-pos.x, dy=L.p.y-pos.y, dz=L.p.z-pos.z; const d=Math.hypot(dx,dy,dz)+1e-3; if(L.dist && d>L.dist) continue; const lam=Math.max(.25,(nrm.x*dx+nrm.y*dy+nrm.z*dz)/d); let k=L.i/Math.max(.6,Math.pow(d,L.decay||2)); if(L.dist){ const q=1-Math.pow(d/L.dist,4); k*=q*q; } k*=lam; r+=L.c.r*k; g+=L.c.g*k; b+=L.c.b*k; } } }
    else { r+=this.dirSum.r; g+=this.dirSum.g; b+=this.dirSum.b; }
    if(mat.isMeshBasicMaterial||mat.isSpriteMaterial){ r=g=b=1; }
    out.setRGB(alb.r*r,alb.g*g,alb.b*b); if(mat.emissive){ const ei=mat.emissiveIntensity??1; out.r+=mat.emissive.r*ei; out.g+=mat.emissive.g*ei; out.b+=mat.emissive.b*ei; }
    if(mat.toneMapped!==false){ const ex=this.ex; out.r=out.r*ex/(1+out.r*ex)*1.15; out.g=out.g*ex/(1+out.g*ex)*1.15; out.b=out.b*ex/(1+out.b*ex)*1.15; }
    if(mat.fog!==false && this.fog){ const k=this.fogK(dist); out.lerp(this.fogC,k); } return out; }
  albedo(o,mat){ const a=new THREE.Color().copy(mat.color||_swL.setRGB(1,1,1)); if(mat.map){ const t=swTexAvg(mat.map); a.r*=t.r; a.g*=t.g; a.b*=t.b; } if(mat.vertexColors && o.geometry.attributes.color){ const t=swVColAvg(o.geometry); a.r*=t.r; a.g*=t.g; a.b*=t.b; }
    if(o.userData.infected && !o.userData.out){ a.lerp(_swL.setRGB(.16,.32,.08),.7); } return a; }
  background(scene,camera){ const c=this.ctx, W=this.W, H=this.H; const cam=camera.getWorldPosition(new THREE.Vector3()); const d=camera.getWorldDirection(new THREE.Vector3()); d.y=0; if(d.lengthSq()<1e-6) d.set(0,0,-1); d.normalize();
    const hp=this.v.copy(cam).addScaledVector(d,400).applyMatrix4(this.VM); let hy=H/2; if(hp.z<0) hy=this.proj(hp)[1]; this.hy=hy;
    const area=(typeof G!=='undefined'&&G.area)||'hall'; const sky=(typeof G!=='undefined')&&G.sky&&G.sky.userData.u; const fogC=this.fogC;
    if(area==='hall'||!sky){ const gr=c.createLinearGradient(0,hy-H,0,hy+H); gr.addColorStop(0,'#050302'); gr.addColorStop(.5,swCss(fogC.clone().multiplyScalar(1.5))); gr.addColorStop(1,'#080504'); c.fillStyle=gr; c.fillRect(0,0,W,H); return; }
    const top=sky.uTop.value, hor=sky.uHor.value, open=sky.uOpen.value, shaft=sky.uShaft.value;
    const gs=c.createLinearGradient(0,Math.min(hy-H*.9,0),0,hy); gs.addColorStop(0,swCss(top)); gs.addColorStop(.75,swCss(hor.clone().lerp(fogC,.3))); gs.addColorStop(1,swCss(fogC)); c.fillStyle=gs; c.fillRect(0,0,W,Math.max(0,hy)+1);
    // drifting cloud banks
    const t=sky.uTime.value; c.save(); c.globalAlpha=.18; for(let i=0;i<7;i++){ const x=((i*W*.37+t*6*(1+i%3))%(W*1.6))-W*.3, y=hy-H*(.12+.09*(i%4)); const rg=c.createRadialGradient(x,y,0,x,y,W*.28); rg.addColorStop(0,swCss(sky.uCloud.value.clone().multiplyScalar(1.3))); rg.addColorStop(1,'rgba(0,0,0,0)'); c.fillStyle=rg; c.fillRect(x-W*.3,y-W*.3,W*.6,W*.6); } c.restore();
    // breaking light shafts from the sun direction, stronger when the heavens open
    const sd=sky.uSun.value; const sp=this.v.copy(cam).addScaledVector(sd,400).applyMatrix4(this.VM); const str=Math.min(1,shaft*.45+open*.9);
    if(str>.05){ let sx=W/2, sy=-H*.3; if(sp.z<0){ [sx,sy]=this.proj(sp); } c.save(); c.beginPath(); c.rect(0,0,W,Math.max(0,hy+H*.04)); c.clip(); c.globalCompositeOperation='lighter'; const lit=sky.uLit.value;
      for(let i=0;i<16;i++){ const a=Math.PI*.5+(i/15-.5)*2.4+Math.sin(t*.07+i*1.7)*.03; const w=.025+.02*((i*7)%3); const L=H*1.8; c.beginPath(); c.moveTo(sx,sy); c.lineTo(sx+Math.cos(a-w)*L,sy+Math.sin(a-w)*L); c.lineTo(sx+Math.cos(a+w)*L,sy+Math.sin(a+w)*L); c.closePath();
        const lg=c.createRadialGradient(sx,sy,0,sx,sy,L*.8); lg.addColorStop(0,swCss(lit,.22*str)); lg.addColorStop(1,'rgba(0,0,0,0)'); c.fillStyle=lg; c.fill(); }
      if(open>.02){ const og=c.createLinearGradient(0,0,0,hy); og.addColorStop(0,`rgba(255,246,222,${.75*open})`); og.addColorStop(1,'rgba(255,246,222,0)'); c.fillStyle=og; c.fillRect(0,0,W,hy); }
      c.restore(); }
    const gc=new THREE.Color(SW_GROUND[area]||'#3a3530'); const gg=c.createLinearGradient(0,hy,0,H+Math.max(0,H-hy)); gg.addColorStop(0,swCss(fogC)); gg.addColorStop(.35,swCss(gc.clone().lerp(fogC,.35))); gg.addColorStop(1,swCss(gc.multiplyScalar(.7))); c.fillStyle=gg; c.fillRect(0,Math.max(0,hy),W,H);
  }
  drawScene(scene,camera){
    const c=this.ctx; this.W=this.domElement.width; this.H=this.domElement.height; this.W2=this.W/2; this.H2=this.H/2;
    scene.updateMatrixWorld(); camera.updateMatrixWorld(); this.VM.copy(camera.matrixWorldInverse); this.P=camera.projectionMatrix.elements; this.near=Math.max(.02,camera.near);
    this.fog=scene.fog; this.fogC=this.fog?this.fog.color.clone():(scene.background&&scene.background.isColor?scene.background.clone():new THREE.Color(0)); this.ex=(this.toneMappingExposure||1)*1.25;
    if(this.autoClear){ c.setTransform(1,0,0,1,0,0); c.globalAlpha=1; c.globalCompositeOperation='source-over'; this.background(scene,camera); }
    // lights
    this.lights=[]; this.amb=new THREE.Color(.03,.03,.03); this.dirSum=new THREE.Color(0,0,0);
    scene.traverseVisible(o=>{ if(!o.isLight) return; const col=o.color.clone(), i=o.intensity; if(i<=0) return;
      if(o.isHemisphereLight){ this.amb.r+=(o.color.r*.6+o.groundColor.r*.4)*i*.55; this.amb.g+=(o.color.g*.6+o.groundColor.g*.4)*i*.55; this.amb.b+=(o.color.b*.6+o.groundColor.b*.4)*i*.55; }
      else if(o.isAmbientLight){ this.amb.r+=col.r*i; this.amb.g+=col.g*i; this.amb.b+=col.b*i; }
      else if(o.isDirectionalLight){ const p=o.getWorldPosition(new THREE.Vector3()), tp=o.target.getWorldPosition(new THREE.Vector3()); const dir=p.sub(tp).normalize(); this.lights.push({dir,c:col,i:i*.8}); this.dirSum.r+=col.r*i*.4; this.dirSum.g+=col.g*i*.4; this.dirSum.b+=col.b*i*.4; }
      else if(o.isPointLight||o.isSpotLight){ this.lights.push({p:o.getWorldPosition(new THREE.Vector3()),c:col,i,dist:o.distance,decay:o.decay}); } });
    // geometry
    const items=[]; const cam=camera.getWorldPosition(new THREE.Vector3()); const wc=[],vc=[]; for(let i=0;i<8;i++){ wc.push(new THREE.Vector3()); vc.push(new THREE.Vector3()); }
    const fogMax=d=>this.fog && this.fogK(d)>.992;
    scene.traverseVisible(o=>{
      if(o.isSprite){ const m=o.material; if(!m.visible||m.opacity<=.01) return; const p=o.getWorldPosition(new THREE.Vector3()); const d=p.distanceTo(cam); if(fogMax(d)) return; const v=p.clone().applyMatrix4(this.VM); if(v.z>-this.near) return;
        const ws=new THREE.Vector3(); o.matrixWorld.decompose(new THREE.Vector3(),new THREE.Quaternion(),ws); const r=Math.abs(ws.x)*.5*this.P[5]/(-v.z)*this.H2; if(r<.6) return; const [sx,sy]=this.proj(v);
        const col=m.color.clone(); if(m.map && !m.blending) { const t=swTexAvg(m.map); col.multiply(t); } if(this.fog && m.fog!==false) col.lerp(this.fogC,this.fogK(d)*.8);
        items.push({z:v.z, k:'spr', x:sx, y:sy, r, ry:r*Math.abs(ws.y/ws.x||1), col:swCss(col), a:m.opacity*(m.blending===THREE.AdditiveBlending?.8:.55), add:m.blending===THREE.AdditiveBlending}); return; }
      if(!o.isMesh || o.isInstancedMesh) return; const mat=Array.isArray(o.material)?o.material[0]:o.material; if(!mat||mat.visible===false) return; const geo=o.geometry;
      if(geo.userData.terrain || o.userData.swSkip) return; let swCol=null;
      if(mat.isShaderMaterial||mat.isRawShaderMaterial){ swCol=mat.userData.swColor; if(!swCol) return; }
      if(mat.transparent && mat.opacity<=.02) return;
      if(!geo.boundingBox) geo.computeBoundingBox(); const bb=geo.boundingBox; if(!isFinite(bb.min.x)) return;
      const ctr=bb.getCenter(new THREE.Vector3()).applyMatrix4(o.matrixWorld); const size=bb.getSize(new THREE.Vector3()); const sc=o.matrixWorld.getMaxScaleOnAxis(); const rad=size.length()*.5*sc; if(rad>120) return;
      const dist=Math.max(0,ctr.distanceTo(cam)-rad); if(fogMax(dist)) return;
      this.MV.multiplyMatrices(this.VM,o.matrixWorld); const vctr=ctr.clone().applyMatrix4(this.VM); if(vctr.z-rad>-this.near) return;
      if(-vctr.z>0 && rad*this.P[5]/(-vctr.z)*this.H2<.7) return;
      const alpha=mat.transparent?mat.opacity:1, add=mat.blending===THREE.AdditiveBlending;
      if(swCol==='caustic'){ const [sx,sy]=this.proj(vctr); const r=rad*this.P[5]/Math.max(.05,-vctr.z)*this.H2*.75; items.push({z:vctr.z-rad, k:'caustic', x:sx, y:sy, r, t:mat.uniforms.uTime.value}); return; }
      const alb=swCol?new THREE.Color(swCol):this.albedo(o,mat); const t=geo.type; const dd=ctr.distanceTo(cam);
      const ROUND=/Sphere|Icosahedron|Octahedron|Dodecahedron|Torus/.test(t)||(t==='CapsuleGeometry')||(t==='LatheGeometry' && size.x*sc<.42 && size.y*sc<.42 && size.z*sc<.42), TUBE=/Cylinder|Lathe|Cone|Capsule/.test(t)&&!ROUND;
      if(ROUND || (TUBE && size.x*sc<.25 && size.z*sc<.25 && size.y*sc<.25)){ const ex=Math.max(size.x,size.z)*.5, ey=size.y*.5; const ws=new THREE.Vector3(); o.matrixWorld.decompose(new THREE.Vector3(),new THREE.Quaternion(),ws);
        const f=this.P[5]/(-vctr.z)*this.H2; const [sx,sy]=this.proj(vctr); const n=cam.clone().sub(ctr).normalize(); n.y+=.5; n.normalize();
        const base=this.shade(new THREE.Color(),alb,n,ctr,mat,dd); const hi=base.clone().multiplyScalar(1.45).addScalar(.03), lo=base.clone().multiplyScalar(.45);
        items.push({z:vctr.z, k:'ball', x:sx, y:sy, rx:Math.max(.6,ex*Math.max(Math.abs(ws.x),Math.abs(ws.z))*f), ry:Math.max(.6,ey*Math.abs(ws.y)*f), hi:swCss(hi), mid:swCss(base), lo:swCss(lo), a:alpha, add}); return; }
      if(TUBE){ const dims=[size.x,size.y,size.z]; const pairs=[[0,1,2],[0,2,1],[1,2,0]]; let best=pairs[0],bd=1e9; for(const p of pairs){ const dv=Math.abs(dims[p[0]]-dims[p[1]])/(dims[p[0]]+dims[p[1]]+1e-6); if(dv<bd){ bd=dv; best=p; } } const ax=best[2];
        const c0=bb.getCenter(new THREE.Vector3()), a=c0.clone(), b=c0.clone(); a.setComponent(ax,bb.min.getComponent(ax)); b.setComponent(ax,bb.max.getComponent(ax));
        const rr=(dims[best[0]]+dims[best[1]])*.25*sc; const va=a.clone().applyMatrix4(this.MV), vb=b.clone().applyMatrix4(this.MV); const nz=-this.near;
        if(va.z>nz && vb.z>nz) return; if(va.z>nz) va.lerp(vb,(va.z-nz)/(va.z-vb.z)+.001); if(vb.z>nz) vb.lerp(va,(vb.z-nz)/(vb.z-va.z)+.001);
        const pa=this.proj(va), pb=this.proj(vb); const ra=rr*this.P[5]/(-va.z)*this.H2, rb=rr*this.P[5]/(-vb.z)*this.H2; let dx=pb[0]-pa[0], dy=pb[1]-pa[1]; const L=Math.hypot(dx,dy)||1; const px=-dy/L, py=dx/L;
        const n=cam.clone().sub(ctr).normalize(); const base=this.shade(new THREE.Color(),alb,n,ctr,mat,dd);
        items.push({z:(va.z+vb.z)/2, k:'tube', pts:[[pa[0]+px*ra,pa[1]+py*ra],[pb[0]+px*rb,pb[1]+py*rb],[pb[0]-px*rb,pb[1]-py*rb],[pa[0]-px*ra,pa[1]-py*ra]], mid:swCss(base), lo:swCss(base.clone().multiplyScalar(.5)), hi:swCss(base.clone().multiplyScalar(1.3)), a:alpha, add}); return; }
      // boxes / planes / everything else: lit, near-clipped faces of the oriented bounding box
      for(let i=0;i<8;i++){ wc[i].set(i&4?bb.max.x:bb.min.x, i&2?bb.max.y:bb.min.y, i&1?bb.max.z:bb.min.z); vc[i].copy(wc[i]).applyMatrix4(this.MV); wc[i].applyMatrix4(o.matrixWorld); }
      const thin=[size.x,size.y,size.z].map(s=>s*sc<1e-4); const flat=thin.some(Boolean);
      const img=(t==='PlaneGeometry' && mat.map && mat.map.image && mat.map.image.width && mat.map.repeat.x===1 && mat.map.repeat.y===1 && thin[2])?mat.map.image:null;
      for(const F of SW_BOXF){ const ax=F[4]; if(flat){ const ai=ax[0]?0:ax[1]?1:2; if(!thin[ai] || (ax[0]+ax[1]+ax[2])<0) continue; }
        const poly=[vc[F[0]],vc[F[1]],vc[F[2]],vc[F[3]]];
        const e1=poly[1].clone().sub(poly[0]), e2=poly[3].clone().sub(poly[0]); const nv=e1.cross(e2); if(!flat && nv.dot(poly[0])>=0) continue;
        const wn=wc[F[1]].clone().sub(wc[F[0]]).cross(wc[F[3]].clone().sub(wc[F[0]])); const area=wn.length(); if(area<1e-8) continue; wn.multiplyScalar(1/area); if(flat && wn.dot(cam.clone().sub(wc[F[0]]))<0) wn.negate();
        const W0=wc[F[0]],W1=wc[F[1]],W3=wc[F[3]]; const lu=W1.distanceTo(W0), lv=W3.distanceTo(W0);
        const nu=img?1:Math.min(12,Math.max(1,Math.ceil(lu/1.4))), nv2=img?1:Math.min(12,Math.max(1,Math.ceil(lv/1.4)));
        const bil=(A,i,j)=>{ const u=i/nu, v=j/nv2; const a=A[0].clone().lerp(A[1],u), b=A[3].clone().lerp(A[2],u); return a.lerp(b,v); };
        const WP=[wc[F[0]],wc[F[1]],wc[F[2]],wc[F[3]]];
        for(let i=0;i<nu;i++) for(let j=0;j<nv2;j++){
          const cp=(nu===1&&nv2===1)?poly:[bil(poly,i,j),bil(poly,i+1,j),bil(poly,i+1,j+1),bil(poly,i,j+1)];
          const cl=this.clipNear(cp); if(cl.length<3) continue; const wctr=(nu===1&&nv2===1)?wc[F[0]].clone().add(wc[F[2]]).multiplyScalar(.5):bil(WP,i+.5,j+.5);
          const col=this.shade(new THREE.Color(),alb,wn,wctr,mat,wctr.distanceTo(cam)); let zk=0, zmin=0; for(const p of cl){ zk+=p.z; zmin=Math.min(zmin,p.z); } zk/=cl.length; if(area*sc*sc>1.5||nu*nv2>1) zk=zmin;
          const it={z:zk, k:'poly', pts:cl.map(p=>this.proj(p)), col:swCss(col), a:alpha, add};
          if(img && cl.length===4 && poly.every(p=>p.z<-this.near)){ it.img=img; it.uv=F; it.fade=this.fog?this.fogK(dd):0; it.fcol=swCss(this.fogC); }
          items.push(it); } } });
    items.sort((a,b)=>a.z-b.z);
    for(const it of items) this.drawItem(c,it);
    c.globalAlpha=1; c.globalCompositeOperation='source-over';
  }
  drawItem(c,it){ c.globalAlpha=Math.max(0,Math.min(1,it.a??1)); c.globalCompositeOperation=it.add?'lighter':'source-over';
    if(it.k==='poly'){ c.beginPath(); c.moveTo(it.pts[0][0],it.pts[0][1]); for(let i=1;i<it.pts.length;i++) c.lineTo(it.pts[i][0],it.pts[i][1]); c.closePath(); c.fillStyle=it.col; c.fill(); if(!it.add && it.a>=.99){ c.strokeStyle=it.col; c.lineWidth=.8; c.stroke(); }
      if(it.img) this.texQuad(c,it); return; }
    if(it.k==='ball'){ const rg=c.createRadialGradient(it.x-it.rx*.3,it.y-it.ry*.35,0,it.x,it.y,Math.max(it.rx,it.ry)); rg.addColorStop(0,it.hi); rg.addColorStop(.55,it.mid); rg.addColorStop(1,it.lo); c.fillStyle=rg; c.beginPath(); c.ellipse(it.x,it.y,it.rx,it.ry,0,0,Math.PI*2); c.fill(); return; }
    if(it.k==='tube'){ const p=it.pts; const g=c.createLinearGradient(p[0][0],p[0][1],p[3][0],p[3][1]); g.addColorStop(0,it.lo); g.addColorStop(.35,it.hi); g.addColorStop(.6,it.mid); g.addColorStop(1,it.lo); c.fillStyle=g; c.beginPath(); c.moveTo(p[0][0],p[0][1]); for(let i=1;i<4;i++) c.lineTo(p[i][0],p[i][1]); c.closePath(); c.fill(); return; }
    if(it.k==='spr'){ const R=Math.max(it.r,it.ry); const rg=c.createRadialGradient(it.x,it.y,0,it.x,it.y,R); rg.addColorStop(0,it.col); rg.addColorStop(1,'rgba(0,0,0,0)'); c.fillStyle=rg; c.save(); c.translate(it.x,it.y); c.scale(1,it.ry/R||1); c.translate(-it.x,-it.y); c.fillRect(it.x-R,it.y-R,R*2,R*2); c.restore(); return; }
    if(it.k==='caustic'){ c.globalCompositeOperation='lighter'; c.globalAlpha=.55; let g; try{ g=c.createConicGradient(it.t*.3,it.x,it.y); for(let i=0;i<=12;i++) g.addColorStop(i/12,`hsla(${(i*97)%360},100%,60%,${i%2?.0:.9})`); }catch(e){ g=null; }
      c.save(); c.beginPath(); c.ellipse(it.x,it.y,it.r,it.r*.45,0,0,Math.PI*2); c.clip(); if(g){ c.fillStyle=g; c.fillRect(it.x-it.r,it.y-it.r,it.r*2,it.r*2); } const rg=c.createRadialGradient(it.x,it.y,0,it.x,it.y,it.r); rg.addColorStop(0,'rgba(255,240,210,.5)'); rg.addColorStop(1,'rgba(0,0,0,0)'); c.fillStyle=rg; c.fillRect(it.x-it.r,it.y-it.r,it.r*2,it.r*2); c.restore(); }
  }
  texQuad(c,it){ // affine-map a canvas texture (clue planes, scroll) onto its projected quad as two triangles
    const img=it.img, w=img.width, h=img.height, P=it.pts; const F=it.uv; const uvOf=i=>[(i&4?1:0)*w,(i&2?0:1)*h]; const U=[uvOf(F[0]),uvOf(F[1]),uvOf(F[2]),uvOf(F[3])];
    const tri=(a,b,d)=>{ const [x0,y0]=P[a],[x1,y1]=P[b],[x2,y2]=P[d]; const [u0,v0]=U[a],[u1,v1]=U[b],[u2,v2]=U[d]; const den=(u1-u0)*(v2-v0)-(u2-u0)*(v1-v0); if(Math.abs(den)<1e-6) return;
      const A=((x1-x0)*(v2-v0)-(x2-x0)*(v1-v0))/den, B=((x2-x0)*(u1-u0)-(x1-x0)*(u2-u0))/den, C=((y1-y0)*(v2-v0)-(y2-y0)*(v1-v0))/den, D=((y2-y0)*(u1-u0)-(y1-y0)*(u2-u0))/den;
      c.save(); c.beginPath(); c.moveTo(x0,y0); c.lineTo(x1,y1); c.lineTo(x2,y2); c.closePath(); c.clip(); c.setTransform(A,C,B,D,x0-A*u0-B*v0,y0-C*u0-D*v0); c.drawImage(img,0,0); c.restore(); };
    c.globalAlpha=Math.max(0,Math.min(1,(it.a??1)*(1-it.fade*.85))); c.globalCompositeOperation='source-over'; tri(0,1,2); tri(0,2,3); }
  /* 12-fold jewel kaleidoscope in a beaded gold bezel, driven by the same uniforms as the WebGL shader */
  drawKaleido(){ const u=kMat.uniforms, c=this.ctx, W=this.domElement.width, H=this.domElement.height; const raise=u.uRaise.value; if(raise<=.01) return;
    const turn=u.uTurn.value, t=u.uTime.value, lock=u.uLock.value, tint=u.uTint.value, merge=u.uMerge.value*lock, dots=u.uDots.value;
    if(!this.shards){ const R=rng(1212); this.shards=[]; for(let i=0;i<46;i++) this.shards.push({r:Math.sqrt(R())*.98, a:R(), s:.05+R()*.13, ci:(R()*SW_JEWEL.length)|0, rot:R()*6.3, spin:(R()-.5)*2, spd:.4+R()*.9, dia:R()<.4}); }
    c.save(); c.setTransform(1,0,0,1,0,0); c.globalCompositeOperation='source-over'; c.globalAlpha=Math.min(1,raise); c.fillStyle='#000'; c.fillRect(0,0,W,H);
    const R0=H*.5*.86, R1=H*.5; c.translate(W/2,H/2); const seg=Math.PI/6, half=seg/2;
    const tc=new THREE.Color(); const cols=SW_JEWEL.map(h=>{ const x=new THREE.Color(h); x.lerp(x.clone().multiply(tint).multiplyScalar(1.25).addScalar(.06),lock*.38); x.lerp(_swL.setRGB(1,.97,.92),merge*.85); return swCss(x); });
    const seam=swCss(tc.setRGB(.36,.25,.06).lerp(_swL.setRGB(.9,.85,.7),merge*.6));
    for(let k=0;k<12;k++) for(const m of [1,-1]){ c.save(); c.rotate(k*seg); c.scale(1,m); c.beginPath(); c.moveTo(0,0); c.arc(0,0,R0,-.002,half+.004); c.closePath(); c.clip(); c.fillStyle='#120c06'; c.fillRect(0,0,R0,R0);
      for(const s of this.shards){ let a=(s.a*half*2+turn*.55*s.spd)%(half*2); if(a<0) a+=half*2; if(a>half) a=half*2-a; const rr=s.r*R0, x=Math.cos(a)*rr, y=Math.sin(a)*rr, sz=s.s*R0*(.7+.3*s.r), ro=s.rot+turn*s.spin;
        c.beginPath(); if(s.dia){ c.moveTo(x+Math.cos(ro)*sz,y+Math.sin(ro)*sz); c.lineTo(x+Math.cos(ro+1.57)*sz*.5,y+Math.sin(ro+1.57)*sz*.5); c.lineTo(x-Math.cos(ro)*sz,y-Math.sin(ro)*sz); c.lineTo(x-Math.cos(ro+1.57)*sz*.5,y-Math.sin(ro+1.57)*sz*.5); }
        else { for(let j=0;j<3;j++){ const aa=ro+j*2.094; j?c.lineTo(x+Math.cos(aa)*sz,y+Math.sin(aa)*sz):c.moveTo(x+Math.cos(aa)*sz,y+Math.sin(aa)*sz); } }
        c.closePath(); c.fillStyle=cols[s.ci]; c.globalAlpha=Math.min(1,raise)*.88; c.fill(); c.globalAlpha=Math.min(1,raise); c.strokeStyle=seam; c.lineWidth=Math.max(1,R0*.006); c.stroke(); }
      // glints
      for(let i=0;i<6;i++){ const g=Math.pow(Math.max(0,Math.sin(i*7.3+turn*9+t*1.5)),30); if(g<.05) continue; const rr=(.15+i*.14)*R0, a=(i*.37)%half; c.fillStyle=`rgba(255,250,235,${g})`; c.beginPath(); c.arc(Math.cos(a)*rr,Math.sin(a)*rr,R0*.012,0,7); c.fill(); }
      c.restore(); }
    // vision emblem: ring of glowing jewels in the tint colour
    if(dots>.5 && lock>.05){ const n=Math.round(dots); c.fillStyle=swCss(tint.clone().multiplyScalar(1.3),lock*.55); for(let i=0;i<n;i++){ const a=i/n*Math.PI*2+t*.06; c.beginPath(); c.arc(Math.cos(a)*R0*.6,Math.sin(a)*R0*.6,R0*.035,0,7); c.fill(); } }
    // radiant centre; the four become one in white crystal
    const cg=c.createRadialGradient(0,0,0,0,0,R0*(.25+merge*.6)); cg.addColorStop(0,`rgba(255,250,240,${.35+merge*.65})`); cg.addColorStop(1,'rgba(255,250,240,0)'); c.fillStyle=cg; c.beginPath(); c.arc(0,0,R0,0,7); c.fill();
    const vg=c.createRadialGradient(0,0,R0*.7,0,0,R0); vg.addColorStop(0,'rgba(0,0,0,0)'); vg.addColorStop(1,'rgba(0,0,0,.45)'); c.fillStyle=vg; c.beginPath(); c.arc(0,0,R0,0,7); c.fill();
    // ornate gold eyepiece bezel with beads
    const bg=c.createRadialGradient(0,0,R0,0,0,R1); bg.addColorStop(0,'#5a3c10'); bg.addColorStop(.35,'#e0b058'); bg.addColorStop(.6,'#9a6a20'); bg.addColorStop(.85,'#f0c870'); bg.addColorStop(1,'#3a260a'); c.fillStyle=bg; c.beginPath(); c.arc(0,0,R1,0,Math.PI*2); c.arc(0,0,R0,Math.PI*2,0,true); c.fill();
    c.fillStyle='#ffe6a8'; for(let i=0;i<64;i++){ const a=i/64*Math.PI*2; c.beginPath(); c.arc(Math.cos(a)*R1*.93,Math.sin(a)*R1*.93,R1*.012,0,7); c.fill(); }
    c.strokeStyle='rgba(60,36,8,.8)'; c.lineWidth=2; c.beginPath(); c.arc(0,0,R0,0,7); c.stroke(); c.restore(); }
}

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
  mood({bpm=54, filter=320, wind=.025, pitch=1, beat=.55}={}){ this.bpm=bpm; this.beatGain=beat; if(!this.ctx) return; const t=this.ctx.currentTime;
    this.lp.frequency.setTargetAtTime(filter,t,1.5); this.windG.gain.setTargetAtTime(wind,t,1.5); this.oscs.forEach((o,i)=>o.frequency.setTargetAtTime([55,55.35,82.6,41.2][i]*pitch,t,2)); }
};

/* ---------------- UI ---------------- */
let hintsOn = true;
const touchText = h => !document.body.classList.contains('touch') ? h : String(h)
  .replace('Right-click or K: raise it to the eye. Scroll or Q/E: turn it.<br>T: draw it out as a telescope. Scroll: zoom.','KALEID: raise it to the eye. TURN ◂ ▸: turn it.<br>SCOPE: draw it out as a telescope. TURN ◂ ▸: zoom.')
  .replace(' Shift: hurry.','').replace('E takes a stone out.','USE takes a stone out.').replace('The telescope (T)','The telescope (SCOPE)')
  .replace('R opens the scroll','SCROLL opens the scroll').replace(/^E · /,'USE · ').replace('scroll or Q/E to turn','TURN ◂ ▸');
const byInput = (desk, tch) => document.body.classList.contains('touch') ? tch : desk;
const ui = {
  toastT:0,
  toast(html, ms=4500){ const t=$('toast'); t.innerHTML=touchText(html); t.style.opacity=1; clearTimeout(this.toastT); this.toastT=setTimeout(()=>t.style.opacity=0, ms*Math.max(FAST,.4)); },
  prompt(s){ const p=$('prompt'); if(p._s!==s){ p._s=s; p.textContent=touchText(s||''); p.style.opacity=s?1:0; } },
  hud(){ const names=['jordan','altar','house','stones']; const lbl={jordan:'JORDAN',altar:'ALTAR',house:'HOUSE',stones:'STONES'};
    $('hud').innerHTML = `LOOP ${String(G.loop).padStart(2,'0')}<br>` + names.map(n=>`<span class="m ${G.done[n]?'on':''}"></span>${G.done[n]?lbl[n]:'· · ·'}`).join('<br>') + (G.attuned&&G.area==='hall'?`<br><span style="color:#e8d29a">THE DOOR: ${lbl[G.attuned]}</span>`:'');
  },
  // quiet, persistent cue for the ending path (refreshed every frame; only writes when it changes)
  cue(){ let c=''; try{ if(G.area==='hall' && !G.ended && G.hasScope && G.mode!=='scope'){
      if(G.merged) c=byInput('USE TELESCOPE (T) · LOOK HIGH IN THE CORNER','TAP SCOPE · LOOK HIGH IN THE CORNER');
      else if(allDone()) c=byInput('4 / 4 · TURN KALEIDOSCOPE (K) TO FOUR BECOME ONE','4 / 4 · TURN KALEIDOSCOPE TO FOUR BECOME ONE'); } }catch(e){}
    const el=$('cue'); if(el && el._c!==c){ el._c=c; if(c) el.textContent=c; el.style.opacity=c?.8:0; } },
  help(){ $('help').style.display=hintsOn?'block':'none';
    $('help').innerHTML = G.hasScope
      ? 'WASD / arrow keys move · mouse or drag to look · E use<br>Right-click / K kaleidoscope · scroll or Q/E turn<br>T telescope · scroll or Q/E zoom · R scroll of the Law · H hide'
      : 'WASD / arrow keys move (←/→ turn) · mouse or drag to look · E use · H hide hints'; }
};
function verseHTML(item){
  if(item.lab==='TEXT'){ const v=V(item.id); return `<div><span class="lab TEXT">TEXT</span><span class="ref">${esc(v.ref)}</span><div class="vt kjv">${esc(v.text)}</div></div>`; }
  const lab = item.lab==='SARA' ? `<span class="lab SARA">${esc(item.labText||"SARA'S READING")}</span>` : `<span class="lab ${item.lab}">${({OBS:'OBSERVATION',VISION:'IMAGINED VISION'})[item.lab]||item.lab}</span>`;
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
function choose(opts){ return new Promise(res=>{ const ch=$('choices'); ch.innerHTML=''; document.body.classList.add('choosing'); G.choosing=(i)=>{ if(!opts[i]) return; document.body.classList.remove('choosing'); ch.style.display='none'; document.querySelectorAll('#touch .ch').forEach(b=>b.style.display='none'); G.choosing=null; if(typeof focusGame==='function') focusGame(); res(i); };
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


/* =====================================================================
   v2 GRAPHICS TOOLKIT: cinematic overcast look for the visions/endings.
   (The hallway keeps its v1 look; only the kaleidoscope + caustics there change.)
   ===================================================================== */
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
const IS_MOBILE = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent) || (navigator.maxTouchPoints||0)>1;
const TEX = IS_MOBILE ? 256 : 512;

/* ---------- tileable value noise (JS, for canvas textures + terrain) ---------- */
function makeNoise(seed){
  const R=rng(seed); const perm=new Uint8Array(512); const p=[...Array(256).keys()];
  for(let i=255;i>0;i--){ const j=(R()*(i+1))|0; [p[i],p[j]]=[p[j],p[i]]; } for(let i=0;i<512;i++) perm[i]=p[i&255];
  const lat=(x,y,P)=>{ x=((x%P)+P)%P; y=((y%P)+P)%P; return perm[(perm[x&255]+(y&255))&511]/255; };
  const n2=(x,y,P=4096)=>{ const ix=Math.floor(x), iy=Math.floor(y), fx=x-ix, fy=y-iy, u=fx*fx*(3-2*fx), v=fy*fy*(3-2*fy);
    const a=lat(ix,iy,P), b=lat(ix+1,iy,P), c=lat(ix,iy+1,P), d=lat(ix+1,iy+1,P); return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v; };
  const fbm=(x,y,P=4096,o=5)=>{ let s=0,a=.5,f=1,n=0; for(let i=0;i<o;i++){ s+=a*n2(x*f,y*f,P*f); n+=a; a*=.5; f*=2; } return s/n; };
  const ridge=(x,y,P=4096,o=4)=>{ let s=0,a=.5,f=1,n=0; for(let i=0;i<o;i++){ s+=a*(1-Math.abs(n2(x*f,y*f,P*f)*2-1)); n+=a; a*=.5; f*=2; } return s/n; };
  // periodic jittered-grid voronoi: returns [f1, f2, cellHash]
  const vor=(x,y,P)=>{ const ix=Math.floor(x), iy=Math.floor(y); let f1=9,f2=9,h=0;
    for(let j=-1;j<=1;j++) for(let i=-1;i<=1;i++){ const cx=ix+i, cy=iy+j; const hx=lat(cx*7+3,cy*13+1,P*20), hy=lat(cx*11+5,cy*3+7,P*20);
      const dx=cx+hx-x, dy=cy+hy-y, d=Math.sqrt(dx*dx+dy*dy); if(d<f1){ f2=f1; f1=d; h=lat(cx*5+1,cy*9+2,P*20);} else if(d<f2) f2=d; }
    return [f1,f2,h]; };
  return {n2,fbm,ridge,vor};
}
const NZ = makeNoise(2026);

/* ---------- procedural PBR canvas textures (diffuse + bump + roughness), cached ---------- */
const _pbr = {};
function pbr(kind){
  if(_pbr[kind]) return _pbr[kind];
  const S=TEX, N=makeNoise(kind.length*97+kind.charCodeAt(0));
  const mk=()=>{ const c=document.createElement('canvas'); c.width=c.height=S; return c; };
  const cC=mk(), cB=mk(), cR=mk(); const iC=cC.getContext('2d').createImageData(S,S), iB=cB.getContext('2d').createImageData(S,S), iR=cR.getContext('2d').createImageData(S,S);
  const P=8;
  for(let y=0;y<S;y++) for(let x=0;x<S;x++){
    const u=x/S*P, v=y/S*P; let r=.5,g=.5,b=.5,h=.5,ro=.8;
    const f=N.fbm(u,v,P,5), f2=N.fbm(u*2+5,v*2+3,P*2,4);
    switch(kind){
      case 'basalt': { const cr=N.ridge(u*1.5,v*1.5,P*1.5,4); h=f*.7+(1-cr)*.3; const k=.2+f*.16; r=k*.95; g=k; b=k*1.08; if(cr>.93){ r*=.5; g*=.5; b*=.5; h-=.2; } ro=.45+f2*.35; break; }
      case 'cobbles': { const [d1,d2,hh]=N.vor(u*2.2,v*2.2,P*2.2); const e=d2-d1; const top=Math.min(1,e*3.2); h=top*.8+f2*.2; const k=(.24+hh*.12+f*.08)*(.8+.2*top);
        r=k*1.0; g=k*.98; b=k*.95; if(e<.07){ r=.07; g=.06; b=.05; h=0; ro=.35; } else ro=.3+(1-top)*.4+f2*.2; break; }
      case 'soil': { h=f; const k=.22+f*.13; r=k*1.15; g=k*.95; b=k*.75; ro=.7+f2*.25; if(f2>.62){ r*=.85; g*=.85; b*=.85; ro=.88; } break; }
      case 'moss': { const m=N.fbm(u*.7+9,v*.7+4,P*.7,4); h=f*.8+f2*.2; const k=.14+f*.14; r=k; g=k*1.02; b=k*.98; if(m>.52){ const t=Math.min(1,(m-.52)*6); r=lerp(r,.12,t); g=lerp(g,.2+f2*.08,t); b=lerp(b,.09,t); ro=lerp(.75,.95,t); } else ro=.55+f2*.3; break; }
      case 'wall': { const row=Math.floor(v*1.5), off=(row%2)*.5; const bx=(u*.9+off)%1, by=(v*1.5)%1; const edge=Math.min(bx,1-bx)*1.8, edgeY=Math.min(by,1-by)*1.8; const mortar=Math.min(edge,edgeY)<.06+f2*.04;
        h=mortar?.1:.55+f*.45; const k=mortar?.12:.30+f*.18; r=k*1.04; g=k*.98; b=k*.9; if(!mortar && f2>.66){ r*=.85; g*=.9; b*=.8; } ro=.85+f2*.1; break; }
      case 'block': { h=f*.8+f2*.2; const k=.52+f*.2; r=k*1.05; g=k*.98; b=k*.88; const cr=N.ridge(u*2,v*2,P*2,3); if(cr>.92){ r*=.6; g*=.6; b*=.6; h-=.25; } ro=.88; break; }
      case 'plaster': { h=.6+f*.2; const k=.70+f*.12; r=k; g=k*.97; b=k*.9; const cr=N.ridge(u*1.3,v*1.3,P*1.3,3); if(cr>.95){ r*=.55; g*=.55; b*=.55; h=.2; } if(f2>.6){ const t=(f2-.6)*2; r-=t*.15; g-=t*.13; b-=t*.16; } ro=.92; break; }
      case 'mildew': { const k=.32+f*.15; r=k*1.03; g=k*.97; b=k*.88; h=.55+f*.3;
        const s1=Math.abs(Math.sin(u*2.2+N.fbm(u,v*.5,P,3)*6)), strake=Math.pow(1-s1,6)*(f2>.42?1:0);
        if(strake>.05){ const red=N.n2(u*.5,v*.5,P*.5)>.5; r=lerp(r, red?.38:.16, strake); g=lerp(g, red?.14:.30, strake); b=lerp(b, red?.12:.12, strake); h-=strake*.45; } ro=.9; break; }
      case 'linen': { const w=(Math.sin(x*Math.PI*.9)*.5+.5)*(Math.sin(y*Math.PI*.9+1)*.5+.5); h=.5+w*.3+f*.2; const k=.80+w*.08+f*.08; r=k; g=k*.985; b=k*.95; ro=.9; break; }
      case 'wool': { const fib=N.fbm(u*6,v*1.5,P*6,3); h=fib*.6+f*.4; const k=.55+fib*.25+f*.15; r=k; g=k; b=k; ro=.97; break; }
      case 'wood': { const gr=N.fbm(u*.6,v*9,P*.6,4); const ring=Math.sin(gr*28)*.5+.5; h=ring*.5+f*.5; const k=.24+ring*.10+f*.06; r=k*1.25; g=k*.95; b=k*.65; ro=.75; break; }
      case 'gold': { const [d1,d2]=N.vor(u*3,v*3,P*3); const dimple=Math.min(1,d1*1.6); h=dimple*.7+f*.3; const k=.78+dimple*.18-f*.1; r=k; g=k*.78; b=k*.38; ro=.22+(1-dimple)*.18+f2*.1; break; }
      case 'skin': { h=f; const k=.86+f*.12; r=k; g=k; b=k; ro=.6; break; }
    }
    const i=(y*S+x)*4; const cl=a=>Math.max(0,Math.min(255,a*255));
    iC.data[i]=cl(r); iC.data[i+1]=cl(g); iC.data[i+2]=cl(b); iC.data[i+3]=255;
    iB.data[i]=iB.data[i+1]=iB.data[i+2]=cl(h); iB.data[i+3]=255;
    iR.data[i]=iR.data[i+1]=iR.data[i+2]=cl(ro); iR.data[i+3]=255;
  }
  cC.getContext('2d').putImageData(iC,0,0); cB.getContext('2d').putImageData(iB,0,0); cR.getContext('2d').putImageData(iR,0,0);
  const t=(c,srgb)=>{ const x=new THREE.CanvasTexture(c); if(srgb) x.colorSpace=THREE.SRGBColorSpace; x.wrapS=x.wrapT=THREE.RepeatWrapping; x.anisotropy=4; return x; };
  return _pbr[kind]={map:t(cC,true), bump:t(cB,false), rough:t(cR,false)};
}
const _mats={};
function pmat(kind,{color=0xffffff, rep=1, bump=.03, metal=0, env=false, envI=.8, side=THREE.FrontSide, vc=false, key=''}={}){
  const k=[kind,color,rep,bump,metal,env,side,vc,key].join('|'); if(_mats[k]) return _mats[k];
  const T=pbr(kind); const cl=x=>{ if(rep===1) return x; const y=x.clone(); y.needsUpdate=true; y.repeat.set(rep,rep); return y; };
  const m=new THREE.MeshStandardMaterial({map:cl(T.map), bumpMap:cl(T.bump), bumpScale:bump, roughnessMap:cl(T.rough), roughness:1, metalness:metal, color, side, vertexColors:vc});
  if(env){ m.envMap=envTex(); m.envMapIntensity=envI; }
  return _mats[k]=m;
}
let _env=null;
function envTex(){ if(NO_WEBGL) return null; if(_env) return _env; const pm=new THREE.PMREMGenerator(renderer); _env=pm.fromScene(new RoomEnvironment(renderer),.04).texture; pm.dispose(); return _env; }

/* ---------- sky dome: overcast silver-slate with drifting cloud layers + breaking light shafts ---------- */
function makeSky({top=0x5d6670, hor=0xa7adb0, sun=[.3,.25,-1], shaft=.35, cloud=0x7d858c, lit=0xe8ecef}={}){
  const m=new THREE.ShaderMaterial({ side:THREE.BackSide, depthWrite:false, fog:false,
    uniforms:{uTime:{value:0},uTop:{value:new THREE.Color(top)},uHor:{value:new THREE.Color(hor)},uCloud:{value:new THREE.Color(cloud)},uLit:{value:new THREE.Color(lit)},uSun:{value:new THREE.Vector3(...sun).normalize()},uShaft:{value:shaft},uOpen:{value:0}},
    vertexShader:`varying vec3 vD; void main(){ vD=normalize(position); vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position=p.xyww; }`,
    fragmentShader:`varying vec3 vD; uniform float uTime,uShaft,uOpen; uniform vec3 uTop,uHor,uCloud,uLit,uSun;
      float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      float fbm(vec2 p){ float s=0.,a=.5; for(int i=0;i<5;i++){ s+=a*n(p); p*=2.03; a*=.5; } return s; }
      void main(){ vec3 d=normalize(vD); float y=max(d.y,0.);
        vec3 col=mix(uHor,uTop,smoothstep(0.,.55,y));
        vec2 uv=d.xz/(y+.18);
        float c1=fbm(uv*.55+vec2(uTime*.006,uTime*.002)); float c2=fbm(uv*1.3-vec2(uTime*.011,0.)+c1);
        float cov=smoothstep(.38,.72,c1*.65+c2*.45);
        float s=max(dot(d,uSun),0.);
        vec3 cl=mix(uCloud*.75,uCloud*1.08,c2); cl=mix(cl,uLit,pow(s,6.)*(1.-cov)*.9+pow(s,3.)*.25);
        col=mix(col,cl,cov*smoothstep(-.02,.12,d.y));
        // breaking light shafts radiating from the sun direction
        vec3 sp=normalize(cross(uSun,vec3(0,1,0))); float ang=atan(dot(d,sp),d.y-uSun.y);
        float rays=pow(fbm(vec2(ang*9.,uTime*.03)),2.2)*pow(s,2.)*(1.-cov*.6);
        col+=uLit*rays*uShaft*1.6;
        col+=uLit*pow(s,24.)*.5*(1.-cov);
        // the heavens opening
        float up=pow(max(d.y,0.),3.); col=mix(col,vec3(1.,.96,.86)*1.25,uOpen*up*(.6+.4*fbm(uv*2.+uTime*.05)));
        col+=vec3(1.,.95,.8)*uOpen*pow(fbm(vec2(atan(d.x,d.z)*6.,uTime*.05)),3.)*up*1.2;
        col=mix(col,uHor,smoothstep(.06,-.05,d.y));
        gl_FragColor=vec4(col,1.); }`});
  const s=new THREE.Mesh(new THREE.SphereGeometry(160,32,16),m); s.frustumCulled=false; s.renderOrder=-1; s.userData.u=m.uniforms; return s;
}

/* ---------- drifting low-lying mist sprites ---------- */
let _mistTex=null;
function mistTex(){ if(_mistTex) return _mistTex; const c=document.createElement('canvas'); c.width=c.height=128; const g=c.getContext('2d'); const R=rng(5);
  for(let i=0;i<18;i++){ const x=30+R()*68, y=40+R()*48, r=20+R()*34; const gr=g.createRadialGradient(x,y,0,x,y,r); gr.addColorStop(0,'rgba(255,255,255,.22)'); gr.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle=gr; g.fillRect(0,0,128,128); }
  _mistTex=new THREE.CanvasTexture(c); return _mistTex; }
let _glowTex=null;
function glowTex(){ if(_glowTex) return _glowTex; const c=document.createElement('canvas'); c.width=c.height=64; const g=c.getContext('2d'); const gr=g.createRadialGradient(32,32,0,32,32,32); gr.addColorStop(0,'rgba(255,255,255,1)'); gr.addColorStop(.25,'rgba(255,255,255,.45)'); gr.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle=gr; g.fillRect(0,0,64,64); _glowTex=new THREE.CanvasTexture(c); return _glowTex; }
function makeMist({count=26, radius=22, y=[.2,1.6], size=[6,12], color=0xc8ced2, opacity=.35, center=[0,0], rise=0, spread=null}={}){
  const g=new THREE.Group(); const R=rng(count*13+radius); const parts=[];
  for(let i=0;i<count;i++){ const m=new THREE.SpriteMaterial({map:mistTex(),color,transparent:true,opacity:opacity*(.5+R()*.5),depthWrite:false}); const s=new THREE.Sprite(m);
    const a=R()*Math.PI*2, r=Math.sqrt(R())*radius; const sx=spread?spread[0]*(R()-.5):Math.cos(a)*r, sz=spread?spread[1]*(R()-.5):Math.sin(a)*r;
    s.position.set(center[0]+sx, y[0]+R()*(y[1]-y[0]), center[1]+sz); const sc=size[0]+R()*(size[1]-size[0]); s.scale.set(sc,sc*.45,1); s.material.rotation=R()*6;
    s.userData={vx:(R()-.5)*.25, vz:(R()-.5)*.15, base:s.position.clone(), ph:R()*6, op:s.material.opacity, rise:rise*(.5+R())}; g.add(s); parts.push(s); }
  g.userData.update=(dt,t)=>{ for(const s of parts){ const u=s.userData; s.position.x+=u.vx*dt; s.position.z+=u.vz*dt;
      if(u.rise){ s.position.y+=u.rise*dt; const life=(s.position.y-u.base.y)/6; s.material.opacity=u.op*Math.max(0,1-life); s.scale.x+=dt*.6; s.scale.y+=dt*.3; if(life>1){ s.position.copy(u.base); s.scale.set(4,2,1); } }
      else { if(Math.hypot(s.position.x-u.base.x,s.position.z-u.base.z)>6){ u.vx*=-1; u.vz*=-1; } s.material.opacity=u.op*(.75+.25*Math.sin(t*.3+u.ph)); }
      s.material.rotation+=dt*.01; } };
  return g;
}

/* ---------- organic displaced heightfield terrain ---------- */
function terrain({size=80, seg=110, hf, kind='soil', rep=10, colorFn=null, bump=.05}){
  const geo=new THREE.PlaneGeometry(size,size,seg,seg); geo.rotateX(-Math.PI/2); const p=geo.attributes.position; const uv=geo.attributes.uv;
  const col=new Float32Array(p.count*3); const c=new THREE.Color();
  for(let i=0;i<p.count;i++){ const x=p.getX(i), z=p.getZ(i), y=hf(x,z); p.setY(i,y); uv.setXY(i,x/size*rep,z/size*rep); c.setRGB(1,1,1); if(colorFn) colorFn(x,z,y,c); col.set([c.r,c.g,c.b],i*3); }
  geo.setAttribute('color',new THREE.BufferAttribute(col,3)); geo.computeVertexNormals();
  geo.userData.terrain=true; const m=new THREE.Mesh(geo,pmat(kind,{vc:true,bump,key:'ter'})); m.receiveShadow=false; return m;
}

/* ---------- organic boulders / uncut stones (smooth, displaced, textured) ---------- */
const _boulderGeo={};
function boulderGeo(seed, squash=.72, detail=2){
  const k=seed+'|'+squash+'|'+detail; if(_boulderGeo[k]) return _boulderGeo[k];
  const geo=new THREE.IcosahedronGeometry(1,detail); const p=geo.attributes.position; const N=makeNoise(seed); const v=new THREE.Vector3();
  for(let i=0;i<p.count;i++){ v.fromBufferAttribute(p,i); const n=N.fbm(v.x*1.3+4,v.y*1.3+v.z*1.1+7,4096,4); const fl=Math.max(.78, 1-Math.max(0,v.y*-1-.55)*.8);
    const f=(.74+n*.55)*fl; v.multiplyScalar(f); v.x*=1.12; v.y*=squash; p.setXYZ(i,v.x,v.y,v.z); }
  geo.computeVertexNormals(); geo.userData.keep=true; return _boulderGeo[k]=geo;
}
function boulder(size=.25, seed=1, kind='basalt', color=0xffffff){ const m=new THREE.Mesh(boulderGeo(seed%23), pmat(kind,{color,bump:.02})); m.scale.setScalar(size); m.userData.r=size; m.rotation.y=seed*1.7; return m; }
function hewnBlock(seed){ const g=new RoundedBoxGeometry(.5,.32,.36,2,.025); const m=new THREE.Mesh(g, pmat('block',{color:0xe4d8c0,bump:.015,key:'hewn'})); m.userData.r=.3;
  // chisel tool marks: shallow parallel grooves on the faces
  const p=g.attributes.position; for(let i=0;i<p.count;i++){ const y=p.getY(i), x=p.getX(i); p.setY(i, y + Math.sin(x*90+seed)*.002); } g.computeVertexNormals(); return m; }

/* ---------- stone archway (vision exit door) ---------- */
function makeArchDoor(){
  const g=new THREE.Group(); const sh=new THREE.Shape(); sh.moveTo(-.95,0); sh.lineTo(.95,0); sh.lineTo(.95,2.9); sh.lineTo(-.95,2.9); sh.lineTo(-.95,0);
  const hole=new THREE.Path(); hole.moveTo(-.55,0); hole.lineTo(-.55,1.75); hole.absarc(0,1.75,.55,Math.PI,0,true); hole.lineTo(.55,0); hole.lineTo(-.55,0); sh.holes.push(hole);
  const geo=new THREE.ExtrudeGeometry(sh,{depth:.5,bevelEnabled:true,bevelSize:.04,bevelThickness:.04,bevelSegments:2,curveSegments:16}); geo.translate(0,0,-.25);
  const uv=geo.attributes.uv; for(let i=0;i<uv.count;i++) uv.setXY(i,uv.getX(i)*.5,uv.getY(i)*.5);
  const arch=new THREE.Mesh(geo,pmat('wall',{color:0x9a958c,bump:.04})); g.add(arch);
  const vs=new THREE.Shape(); vs.moveTo(-.55,0); vs.lineTo(-.55,1.75); vs.absarc(0,1.75,.55,Math.PI,0,true); vs.lineTo(.55,0); vs.lineTo(-.55,0);
  const v=new THREE.Mesh(new THREE.ShapeGeometry(vs,16),new THREE.MeshBasicMaterial({color:0x000000,side:THREE.DoubleSide})); g.add(v);
  const l=new THREE.Mesh(new THREE.PlaneGeometry(1.1,.04),new THREE.MeshBasicMaterial({color:0xffd9a0})); l.position.set(0,.02,.26); g.add(l);
  return g;
}

/* ---------- film grain + vignette (CSS overlay, cheap on phones) ---------- */
(()=>{ const c=document.createElement('canvas'); c.width=c.height=128; const g=c.getContext('2d'); const d=g.createImageData(128,128); for(let i=0;i<d.data.length;i+=4){ const v=Math.random()*255; d.data[i]=d.data[i+1]=d.data[i+2]=v; d.data[i+3]=255; } g.putImageData(d,0,0);
  const st=document.createElement('style'); st.textContent=`#grain{position:fixed;inset:-50%;z-index:4;pointer-events:none;opacity:0;transition:opacity 1s;background-image:url(${c.toDataURL()});mix-blend-mode:overlay;animation:grain .5s steps(4) infinite}
  body.cine #grain{opacity:.16} #vig{position:fixed;inset:0;z-index:4;pointer-events:none;opacity:0;transition:opacity 1s;background:radial-gradient(ellipse at center,rgba(0,0,0,0) 55%,rgba(0,0,0,.55) 100%)} body.cine #vig{opacity:1}
  @keyframes grain{0%{transform:translate(0,0)}25%{transform:translate(-7%,5%)}50%{transform:translate(4%,-8%)}75%{transform:translate(-3%,9%)}100%{transform:translate(6%,-2%)}}`;
  document.head.appendChild(st); const a=document.createElement('div'); a.id='grain'; const b=document.createElement('div'); b.id='vig'; document.body.appendChild(a); document.body.appendChild(b); })();

/* common overcast lighting rig */
function overcastLights(g,{sky=0xb8c2c8, ground=0x2a2a26, hemi=1.15, rim=0xdfe6ea, rimI=1.6, rimPos=[-6,9,-12], fill=.75}={}){
  g.add(new THREE.HemisphereLight(sky,ground,hemi)); const d=new THREE.DirectionalLight(rim,rimI); d.position.set(...rimPos); g.add(d);
  const f=new THREE.DirectionalLight(0xc8ccd0,fill); f.position.set(4,5,8); g.add(f); return d; }

/* =====================================================================
   SCULPTED BIBLICAL FIGURES (lathe-built draped robes, sculpted heads)
   ===================================================================== */
const _geo={};
const cache=(k,f)=>{ if(_geo[k]) return _geo[k]; const v=f(); if(v&&v.isBufferGeometry) v.userData.keep=true; return _geo[k]=v; };
const SKINS=[0xb8885e,0xa87a52,0xc29268,0x9a6c46,0xb08258];
function robeGeo(kind, seed, mud){ return cache('robe'+kind+seed+mud,()=>{
  const prof = kind==='cloak' ? [[.37,.02],[.36,.1],[.33,.45],[.29,.85],[.265,1.1],[.26,1.3],[.24,1.42],[.17,1.5],[.09,1.545]]
             : kind==='overrobe' ? [[.305,.24],[.295,.32],[.268,.55],[.228,.82],[.186,.98],[.2,1.12],[.21,1.26],[.225,1.37],[.198,1.435],[.125,1.485],[.068,1.505]]
             : [[.29,.09],[.285,.16],[.262,.45],[.22,.8],[.178,.98],[.192,1.12],[.202,1.26],[.216,1.37],[.192,1.432],[.122,1.482],[.066,1.502]];
  const pts=new THREE.SplineCurve(prof.map(([r,y])=>new THREE.Vector2(r,y))).getPoints(30);
  const geo=new THREE.LatheGeometry(pts,44); const p=geo.attributes.position; const N=makeNoise(seed+3); const col=new Float32Array(p.count*3);
  for(let i=0;i<p.count;i++){ const x=p.getX(i), y=p.getY(i), z=p.getZ(i); const th=Math.atan2(x,z); let r=Math.hypot(x,z);
    const t=Math.max(0,1-y/1.0); const folds=(Math.sin(th*9+seed)*.6+Math.sin(th*5+seed*2.3)*.4)*.024*Math.pow(t,1.25)+(N.n2(th*2.5+9,y*3.5)-.5)*.022*t;
    r+= y<1.0 ? folds : (N.n2(th*4,y*9)-.5)*.006;
    // shoulders: slope and flatten front/back
    let dz=.74; if(y>1.3) dz=.74-(y-1.3)*.9;
    p.setXYZ(i,Math.sin(th)*r, y, Math.cos(th)*r*dz);
    let c=1; if(mud && y<.3){ c=.45+.55*Math.min(1,(y-.08)/.22)+ (N.n2(th*6,y*20)-.5)*.15; } col.set([c,c*.96,c*.9],i*3); }
  geo.setAttribute('color',new THREE.BufferAttribute(col,3)); geo.computeVertexNormals(); return geo; }); }
function headGeo(seed){ return cache('head'+seed,()=>{
  const g=new THREE.SphereGeometry(.1,30,24); const p=g.attributes.position; const v=new THREE.Vector3();
  for(let i=0;i<p.count;i++){ v.fromBufferAttribute(p,i); let {x,y,z}=v; y*=1.2; x*=.86; z*=1.0;
    if(y<-.02){ const t=Math.min(1,(-.02-y)/.1); x*=1-.3*t; z*=1-.1*t; }
    if(z>.05 && y>.018 && y<.05) z+=.009*Math.max(0,1-Math.abs(x)/.06);           // brow ridge
    const nd=Math.abs(x)/.017; if(z>.06 && nd<1 && y>-.04 && y<.035) z+=.024*(1-nd*nd)*Math.max(0,1-Math.abs(y+.004)/.038)*(y<-.025?.7:1); // nose
    if(z>.06 && Math.abs(Math.abs(x)-.034)<.015 && y>0 && y<.028) z-=.007;          // eye sockets
    if(z>.05 && Math.abs(x)<.03 && y<-.05 && y>-.075) z+=.004;                      // lips/chin
    if(z<-.02 && y>-.02) z*=1.06;                                                   // occiput
    p.setXYZ(i,x,y,z); }
  g.computeVertexNormals(); return g; }); }
function limbGeo(pts, r0, r1, flare=0){ const curve=new THREE.CatmullRomCurve3(pts); const seg=12, rs=10; const g=new THREE.TubeGeometry(curve,seg,1,rs,false); const p=g.attributes.position; const c=new THREE.Vector3(), v=new THREE.Vector3();
  for(let i=0;i<=seg;i++){ curve.getPointAt(i/seg,c); const t=i/seg; const rad=lerp(r0,r1,t)+Math.max(0,t-.75)*flare; for(let j=0;j<=rs;j++){ const k=i*(rs+1)+j; v.fromBufferAttribute(p,k).sub(c).multiplyScalar(rad).add(c); p.setXYZ(k,v.x,v.y,v.z); } }
  g.computeVertexNormals(); return g; }
function stripeTex(cols, vertical=false){ const k='stripe'+cols.join()+vertical; return cache(k,()=>{ const c=document.createElement('canvas'); c.width=c.height=64; const g=c.getContext('2d');
  cols.forEach((cl,i)=>{ g.fillStyle='#'+cl.toString(16).padStart(6,'0'); if(vertical) g.fillRect(i*64/cols.length,0,64/cols.length+1,64); else g.fillRect(0,i*64/cols.length,64,64/cols.length+1); });
  for(let i=0;i<900;i++){ g.fillStyle=`rgba(${Math.random()<.5?0:255},${Math.random()<.5?0:255},${Math.random()<.5?0:200},.08)`; g.fillRect(Math.random()*64,Math.random()*64,1,2); }
  const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.wrapS=t.wrapT=THREE.RepeatWrapping; return t; }); }
const BREAST_GEMS=[0xa3221c,0xd8c040,0x8b0a1e, 0x1f8a4c,0x1e3fa8,0xe8f4ff, 0xd2691e,0x8a7b6a,0x7a3fa0, 0x6fb8a8,0x1c1c1c,0xb03a2e]; // Exodus 28:17-20 (KJV names: sardius, topaz, carbuncle; emerald, sapphire, diamond; ligure, agate, amethyst; beryl, onyx, jasper)
const _gemM={}; const gemMat=c=>_gemM[c]||(_gemM[c]=Object.assign(new THREE.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.28,roughness:.08,metalness:.25,flatShading:true}),{envMap:envTex(),envMapIntensity:1.4}));
const goldMat=()=>pmat('gold',{color:0xffffff,metal:1,env:true,envI:1.1,bump:.004,key:'gold'});
const skinMat=c=>pmat('skin',{color:c,bump:.003,key:'skin'});

/* makePerson: ~1.75 m sculpted figure facing +z.
   pose: 'stand' | 'carry' (pole on shoulder at poleX) | 'raise' (stone overhead) | 'hold' (stone in both hands) | 'inspect'
   dress: 'linen' (priest ketonet) | 'wool' (earth-toned tunic) | 'cloak' (heavy dark mantle) | 'high' (high-priest garments, Ex 28) */
function makePerson({dress='wool', color=0x8a7a64, h=1.75, head='headcloth', beard=0x2a1c12, skin=null, pose='stand', poleX=.2, mud=false, seed=1, bent=0, sash=null, hoodColor=null}={}){
  const R=rng(seed*31+7); const root=new THREE.Group(); const body=new THREE.Group(); root.add(body); const s=h/1.75; root.scale.setScalar(s);
  const skc=skin ?? SKINS[seed%SKINS.length]; const sk=skinMat(skc);
  const robeKind = dress==='cloak' ? 'cloak' : 'tunic';
  const robeM = dress==='linen'||dress==='high' ? pmat('linen',{color:0xf2eee4,vc:true,bump:.004,rep:3,key:'robe'}) : dress==='cloak' ? pmat('wool',{color,vc:true,bump:.006,rep:3,key:'robe'}) : pmat('wool',{color,vc:true,bump:.006,rep:3,key:'robe'});
  const robe=new THREE.Mesh(robeGeo(robeKind, seed%5, mud), robeM); body.add(robe);
  // bare feet + ankles (biblical: barefoot on holy ground / riverbed)
  if(dress!=='cloak'){ for(const sx of [-1,1]){ const f=new THREE.Mesh(cache('foot',()=>{ const g=new THREE.CapsuleGeometry(.032,.11,4,10); g.rotateX(Math.PI/2); g.scale(1,.62,1); return g; }),sk); f.position.set(sx*.075,.022,.08); f.rotation.y=sx*.12; body.add(f);
    const a=new THREE.Mesh(cache('ankle',()=>new THREE.CylinderGeometry(.03,.034,.13,10)),sk); a.position.set(sx*.075,.08,.01); body.add(a); } }
  // high priest: blue robe of the ephod with pomegranates and golden bells (Ex 28:31-35), ephod (28:6-8), onyx shoulders (28:9-12), breastplate (28:15-21), mitre plate (28:36)
  if(dress==='high'){
    const blue=new THREE.Mesh(robeGeo('overrobe',seed%5,false), pmat('wool',{color:0x223f86,bump:.006,rep:3,vc:true,key:'meil'})); body.add(blue);
    const pomC=[0x2e4fb0,0x6a2a8a,0xb02020];
    for(let i=0;i<36;i++){ const a=i/36*Math.PI*2; const r=.312; const pos=new THREE.Vector3(Math.sin(a)*r,.225,Math.cos(a)*r*.74);
      if(i%2===0){ const pm=new THREE.Mesh(cache('pom',()=>{ const g=new THREE.SphereGeometry(.017,8,6); g.scale(1,1.15,1); return g; }), gemMat(pomC[(i/2)%3])); pm.position.copy(pos); body.add(pm); }
      else { const bl=new THREE.Mesh(cache('bell',()=>new THREE.LatheGeometry([new THREE.Vector2(.0,.0),new THREE.Vector2(.016,.0),new THREE.Vector2(.012,.018),new THREE.Vector2(.004,.03)],10)), goldMat()); bl.position.copy(pos).y-=.012; body.add(bl); } }
    const ephodPts=new THREE.SplineCurve([[.205,.80],[.188,.95],[.205,1.12],[.214,1.26],[.229,1.37],[.205,1.43]].map(([r,y])=>new THREE.Vector2(r+.012,y))).getPoints(16);
    const eph=new THREE.Mesh(cache('ephod',()=>{ const g=new THREE.LatheGeometry(ephodPts,40); const p=g.attributes.position; for(let i=0;i<p.count;i++){ const y=p.getY(i); p.setZ(i,p.getZ(i)*(y>1.3?.74-(y-1.3)*.9:.74)); } g.computeVertexNormals(); return g; }),
      new THREE.MeshStandardMaterial({map:stripeTex([0xc9a032,0x223f86,0x5a2a7a,0xa01c1c,0xc9a032,0xf0ece0],true),roughness:.7,metalness:.25})); body.add(eph);
    for(const sx of [-1,1]){ const on=new THREE.Mesh(cache('onyx',()=>{ const g=new THREE.SphereGeometry(.022,12,8); g.scale(1.2,.5,1); return g; }),gemMat(0x16221c)); on.position.set(sx*.135,1.43,.01); body.add(on);
      const st=new THREE.Mesh(cache('onyxset',()=>new THREE.TorusGeometry(.026,.005,6,16)),goldMat()); st.rotation.x=Math.PI/2; st.position.copy(on.position); body.add(st); }
    const bp=new THREE.Group(); bp.position.set(0,1.2,.158); bp.rotation.x=-.1; body.add(bp);
    const frame=new THREE.Mesh(cache('bpf',()=>new RoundedBoxGeometry(.2,.23,.014,2,.006)),goldMat()); bp.add(frame);
    BREAST_GEMS.forEach((c,i)=>{ const row=Math.floor(i/3), col=i%3; const gm=new THREE.Mesh(cache('bgem',()=>{ const g=new THREE.OctahedronGeometry(.02,0); g.scale(1,1.15,.55); return g; }),gemMat(c)); gm.position.set((col-1)*.058,.08-row*.054,.011); bp.add(gm); });
    for(const sx of [-1,1]){ const ch=new THREE.Mesh(limbGeo([new THREE.Vector3(sx*.09,1.31,.16),new THREE.Vector3(sx*.12,1.38,.12),new THREE.Vector3(sx*.135,1.43,.02)],.003,.003),goldMat()); body.add(ch); }
    sash=[0xf0ece0,0x223f86,0x5a2a7a,0xa01c1c];
  }
  // girdle / sash (avnet: fine linen, blue, purple, scarlet, Ex 39:29)
  if(sash||dress==='linen'){ const cols=sash||[0xf0ece0,0x223f86,0x5a2a7a,0xa01c1c,0xf0ece0];
    const sm=new THREE.MeshStandardMaterial({map:stripeTex(cols),roughness:.85}); const band=new THREE.Mesh(cache('sash',()=>{ const g=new THREE.LatheGeometry([[.183,.9],[.196,.95],[.196,1.0],[.186,1.04]].map(([r,y])=>new THREE.Vector2(r,y)),40); const p=g.attributes.position; for(let i=0;i<p.count;i++) p.setZ(i,p.getZ(i)*.76); g.computeVertexNormals(); return g; }),sm); body.add(band);
    for(const [dx,len,rz] of [[-.05,.42,.04],[-.015,.36,-.03]]){ const e=new THREE.Mesh(cache('sashend'+len,()=>{ const g=new THREE.PlaneGeometry(.045,len,1,6); g.translate(0,-len/2,0); const p=g.attributes.position; for(let i=0;i<p.count;i++){ const y=p.getY(i); p.setZ(i,Math.sin(y*9)*.01-y*.06); } g.computeVertexNormals(); return g; }),new THREE.MeshStandardMaterial({map:stripeTex(cols),roughness:.85,side:THREE.DoubleSide}));
      e.position.set(dx,.96,.152); e.rotation.z=rz; body.add(e); } }
  else if(dress==='wool'){ const band=new THREE.Mesh(cache('belt',()=>{ const g=new THREE.TorusGeometry(.186,.016,6,36); g.rotateX(Math.PI/2); g.scale(1,1,.76); return g; }), pmat('wool',{color:0x4a3a2a,key:'belt'})); band.position.y=.97; body.add(band); }
  // neck + sculpted head
  const neck=new THREE.Mesh(cache('neck',()=>new THREE.CylinderGeometry(.045,.055,.12,12)),sk); neck.position.y=1.53; body.add(neck);
  const headG=new THREE.Group(); headG.position.set(0,1.66,.005); body.add(headG);
  headG.add(new THREE.Mesh(headGeo(seed%4),sk));
  if(beard!==null){ const bm=pmat('wool',{color:beard,bump:.008,key:'beard'}); const b=new THREE.Mesh(cache('beard'+(seed%3),()=>{ const len=.11+(seed%3)*.03; const g=new THREE.LatheGeometry([[.083,.01],[.088,-.035],[.075,-.08],[.05,-.08-len*.5],[.022,-.08-len],[.0,-.085-len]].map(([r,y])=>new THREE.Vector2(r,y)),18,-Math.PI*.5,Math.PI); const p=g.attributes.position; for(let i=0;i<p.count;i++) p.setX(i,p.getX(i)*.92); g.computeVertexNormals(); return g; }),bm); b.position.z=.012; headG.add(b);
    const hair=new THREE.Mesh(cache('hair',()=>{ const g=new THREE.SphereGeometry(.104,20,14,0,Math.PI*2,0,Math.PI*.55); g.scale(.9,1.2,1.04); return g; }),bm); hair.position.set(0,.012,-.006); if(head==='bare') headG.add(hair); }
  if(head==='turban'||dress==='high'){ const lm=pmat('linen',{color:0xf6f3ea,bump:.006,rep:2,key:'turban'});
    for(let i=0;i<5;i++){ const t=new THREE.Mesh(cache('turb'+i,()=>{ const g=new THREE.TorusGeometry(.094-i*.004,.03,10,28); g.rotateX(Math.PI/2); return g; }),lm); t.position.y=.045+i*.03; t.rotation.z=(i%2?.12:-.1); t.rotation.x=(i%2?-.08:.1); headG.add(t); }
    const top=new THREE.Mesh(cache('turbtop',()=>{ const g=new THREE.SphereGeometry(.098,18,10,0,Math.PI*2,0,Math.PI/2); g.scale(1,.55,1); return g; }),lm); top.position.y=.165; headG.add(top);
    if(dress==='high'){ const plate=new THREE.Mesh(cache('plate',()=>new RoundedBoxGeometry(.075,.026,.006,1,.003)),goldMat()); plate.position.set(0,.09,.118); plate.rotation.x=-.12; headG.add(plate); } }
  else if(head==='headcloth'||head==='hood'){ const hm=pmat('wool',{color:hoodColor??(head==='hood'?color:0xb8ad98),bump:.006,side:THREE.DoubleSide,rep:2,key:'hc'+head});
    const hc=new THREE.Mesh(cache('hc'+head,()=>{ const big=head==='hood'?1.25:1; const g=new THREE.LatheGeometry([[0.0,.14],[.06,.135],[.11,.09],[.122,.02],[.125,-.06],[.15,-.13],[.2,-.18]].map(([r,y])=>new THREE.Vector2(r*big,y*big+(big-1)*.03)),26,Math.PI*.3,Math.PI*1.4); const p=g.attributes.position; const N=makeNoise(9);
      for(let i=0;i<p.count;i++){ const x=p.getX(i),y=p.getY(i),z=p.getZ(i); const th=Math.atan2(x,z); const f=(N.n2(th*3,y*8)-.5)*.02*Math.max(0,-y*4); p.setXYZ(i,x*(1+f),y,z*(1+f)); } g.computeVertexNormals(); return g; }),hm); hc.position.y=.008; headG.add(hc);
    if(head==='headcloth'){ const cord=new THREE.Mesh(cache('cord',()=>{ const g=new THREE.TorusGeometry(.112,.01,6,24); g.rotateX(Math.PI/2); return g; }),pmat('wool',{color:0x2a2018,key:'cord'})); cord.position.y=.075; headG.add(cord); } }
  // arms (sleeves) to hand targets, elbows solved simply
  const sleeveR = dress==='cloak'?[.07,.085,.06]:[.052,.064,.05];
  const armM = dress==='high' ? pmat('wool',{color:0x223f86,bump:.006,key:'meilarm'}) : dress==='linen' ? pmat('linen',{color:0xf2eee4,bump:.004,rep:3,key:'arm'}) : pmat('wool',{color,bump:.006,rep:3,key:'arm'});
  const mkArm=(side, hand, elbowBias)=>{ const piv=new THREE.Group(); const sh=new THREE.Vector3(side*.2,1.37,0); piv.position.copy(sh); body.add(piv);
    const hd=new THREE.Vector3(...hand).sub(sh); const mid=hd.clone().multiplyScalar(.5).add(new THREE.Vector3(...elbowBias));
    const sl=new THREE.Mesh(limbGeo([new THREE.Vector3(0,0,0),new THREE.Vector3(0,0,0).lerp(mid,.5),mid,hd.clone().multiplyScalar(.92)],sleeveR[0],sleeveR[1],sleeveR[2]),armM); piv.add(sl);
    const hand3=new THREE.Mesh(cache('hand',()=>{ const g=new THREE.CapsuleGeometry(.027,.055,4,8); g.scale(1,1,.62); return g; }),sk); hand3.position.copy(hd); hand3.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),hd.clone().sub(mid).normalize()); piv.add(hand3);
    piv.userData={hand:hd.clone(),bx:0,by:0,bz:0}; return piv; };
  const P={stand:[[.26,.84,.07],[.03,-.02,.03],[-.26,.84,.07],[-.03,-.02,.03]],
    carry:[[poleX,1.46,.24],[poleX*.4+.05,-.14,.12],[poleX,1.46,.1],[-poleX*.2-.1,-.16,.2]],
    raise:[[.24,1.98,-.04],[.12,.06,-.06],[-.26,.86,.08],[-.03,-.02,.03]],
    hold:[[.08,1.08,.27],[.1,-.06,.03],[-.08,1.08,.27],[-.1,-.06,.03]],
    inspect:[[.2,1.3,.36],[.06,-.12,.05],[-.24,.86,.08],[-.03,-.02,.03]]}[pose];
  const ra=mkArm(1,P[0],P[1]), la=mkArm(-1,P[2],P[3]);
  let stone=null;
  if(pose==='raise'){ stone=boulder(.085,seed+40,'basalt',0x9a9286); stone.position.copy(ra.userData.hand).add(new THREE.Vector3(0,.07,0)); ra.add(stone); }
  if(pose==='hold'){ stone=boulder(.15,4242,'block',0xd8ccb4); stone.position.set(0,1.12,.31); body.add(stone); }
  body.rotation.x=bent;
  const ph=R()*6;
  root.userData={up:body, body, ra, la, head:headG, stone, walk:false, sp:1,
    anim(t){ const br=Math.sin(t*1.5+ph); body.scale.y=1+br*.005; body.rotation.z=Math.sin(t*.45+ph)*.012; headG.rotation.y=Math.sin(t*.23+ph)*.12;
      if(root.userData.walk){ const st=t*4.2*root.userData.sp+ph; body.position.y=Math.abs(Math.sin(st))*.025; body.rotation.z=Math.sin(st)*.03; robe.rotation.y=Math.sin(st)*.05; la.rotation.x=Math.sin(st)*.3; ra.rotation.x=-Math.sin(st)*.3; } } };
  return root;
}

/* ---------- vintage blown-glass tungsten filament bulb (Sara's lightbulb mechanic) ---------- */
function makeBulb(color){
  const g=new THREE.Group();
  const glass=new THREE.Mesh(cache('bulb',()=>new THREE.LatheGeometry([[0,0],[.022,.003],[.042,.022],[.052,.05],[.05,.08],[.038,.105],[.022,.125],[.019,.15],[.019,.16]].map(([r,y])=>new THREE.Vector2(r,y)),24)),
    Object.assign(new THREE.MeshStandardMaterial({color:0xfff6e8,transparent:true,opacity:.26,roughness:.04,metalness:0,depthWrite:false,emissive:color,emissiveIntensity:.18}),{envMap:envTex(),envMapIntensity:1.6}));
  g.add(glass);
  const filM=new THREE.MeshBasicMaterial({color,toneMapped:false});
  const fil=new THREE.Mesh(cache('fil',()=>{ const pts=[]; for(let i=0;i<=16;i++){ const a=i/16*Math.PI*2; pts.push(new THREE.Vector3(Math.cos(a)*.022,.055+Math.sin(i*1.9)*.012+(i%2)*.01,Math.sin(a)*.022)); } return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts,true),64,.0018,4,true); }),filM); g.add(fil);
  for(const sx of [-1,1]){ const w=new THREE.Mesh(cache('wire',()=>new THREE.CylinderGeometry(.0009,.0009,.09,4)),new THREE.MeshBasicMaterial({color:0x5a4a3a})); w.position.set(sx*.012,.105,0); w.rotation.z=sx*.12; g.add(w); }
  const cap=new THREE.Mesh(cache('cap',()=>{ const pts=[]; for(let i=0;i<=12;i++){ const y=.155+i*.0045; pts.push(new THREE.Vector2(.021+Math.sin(i*1.6)*.0025,y)); } pts.push(new THREE.Vector2(.008,.21)); return new THREE.LatheGeometry(pts,16); }),goldMat()); g.add(cap);
  const cord=new THREE.Mesh(cache('cord3',()=>{ const c=new THREE.CylinderGeometry(.0035,.0035,4,5); c.translate(0,2.2,0); return c; }),new THREE.MeshStandardMaterial({color:0x1a1612,roughness:.8})); g.add(cord);
  const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex(),color,transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false})); halo.scale.set(.55,.55,1); halo.position.y=.065; g.add(halo);
  const core=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex(),color:0xffffff,transparent:true,opacity:.7,blending:THREE.AdditiveBlending,depthWrite:false})); core.scale.set(.11,.11,1); core.position.y=.065; g.add(core);
  g.scale.setScalar(1.6);
  g.userData={ setColor(c){ filM.color.set(c); halo.material.color.set(c); glass.material.emissive.set(c); }, setOn(on){ fil.visible=on; halo.visible=on; core.visible=on; glass.material.emissiveIntensity=on?.18:0; }, halo, core, cord };
  return g;
}

/* ---------- the Ark of the Covenant, covered in the cloth wholly of blue (Num 4:5-6) ---------- */
function makeArk(){
  const g=new THREE.Group(); const L=1.15, W=.69, H=.69; // 2.5 x 1.5 x 1.5 cubits (Ex 25:10)
  const gm=goldMat();
  // gold-overlaid chest base visible beneath the cloth's hem
  const base=new THREE.Mesh(new RoundedBoxGeometry(W,.12,L,2,.02),gm); base.position.y=.06; g.add(base);
  // cloth of blue draped over: subdivided box displaced into folds, cherubim silhouettes beneath (Ex 25:18-20)
  const cg=new THREE.BoxGeometry(W+.06,H+.06,L+.06,10,10,16); const p=cg.attributes.position; const N=makeNoise(77);
  for(let i=0;i<p.count;i++){ let x=p.getX(i), y=p.getY(i), z=p.getZ(i); const top=(y+ (H+.06)/2)/(H+.06);
    if(top>.98){ const ch=Math.max(0,1-Math.hypot(x/.16,(Math.abs(z)-.36)/.13)); y+=ch*.22; const crown=Math.max(0,1-Math.abs(Math.abs(x)-(W/2))*10)*.0; y+=crown; }
    const side=1-top; const fold=(N.n2(x*7+z*5,y*3)-.5)*.05*side+Math.sin((x+z)*22)*.008*side; const flare=Math.max(0,.25-top)*.25;
    const ax=Math.abs(x)>=(W+.06)/2-.001, az=Math.abs(z)>=(L+.06)/2-.001; if(ax) x+=Math.sign(x)*(fold+flare); if(az) z+=Math.sign(z)*(fold+flare);
    if(top<.02) y+= .02; p.setXYZ(i,x,y,z); }
  cg.computeVertexNormals(); const cloth=new THREE.Mesh(cg,pmat('wool',{color:0x1c3a8c,bump:.01,rep:2,key:'blue'})); cloth.position.y=.12+(H+.06)/2; g.add(cloth);
  // gold crown molding hint at the hem (Ex 25:11), four rings (25:12), staves of shittim wood overlaid with gold (25:13-15)
  const crown=new THREE.Mesh(new THREE.TorusGeometry(.5,.018,6,40),gm); crown.rotation.x=Math.PI/2; crown.scale.set(W/1.0+.08,L/1.0+.08,1); crown.position.y=.125; g.add(crown);
  for(const sx of [-1,1]) for(const sz of [-1,1]){ const r=new THREE.Mesh(cache('ring',()=>new THREE.TorusGeometry(.045,.012,8,18)),gm); r.position.set(sx*(W/2+.02),.08,sz*(L/2-.12)); r.rotation.y=Math.PI/2; g.add(r); }
  const poles=[]; for(const sx of [-1,1]){ const pl=new THREE.Mesh(cache('pole',()=>{ const c=new THREE.CylinderGeometry(.028,.028,3.3,12); c.rotateX(Math.PI/2); return c; }),gm); pl.position.set(sx*(W/2+.02),.08,0); g.add(pl); poles.push(pl); }
  g.userData={poles, poleX:W/2+.02}; return g;
}

/* =====================================================================
   THE KALEIDOSCOPE-TELESCOPE (v2): antique hammered gold, ribbed/beaded
   rings, faceted cut-crystal barrel sections, inlaid gem bands echoing the
   twelve stones of the breastplate (Ex 28:17-21), jewel mandala eyepiece.
   ===================================================================== */
function mandalaTex(){ return cache('mandala',()=>{ const S=256, c=document.createElement('canvas'); c.width=c.height=S; const g=c.getContext('2d'); g.translate(S/2,S/2);
  const cols=['#1e3fa8','#b01c2c','#1f8a4c','#d8a030','#7a3fa0','#e8f4ff','#2aa0a0','#d2691e']; const R=rng(12);
  g.fillStyle='#0a0806'; g.beginPath(); g.arc(0,0,S/2,0,7); g.fill();
  for(let ring=0;ring<7;ring++){ const r0=10+ring*16, r1=r0+18; const n=12;
    for(let k=0;k<n;k++){ for(const m of [1,-1]){ g.save(); g.rotate(k/n*Math.PI*2); g.scale(1,m); g.beginPath(); const w=(Math.PI/n)*(.4+R()*.5);
      g.moveTo(r0,0); g.lineTo(r1*Math.cos(w),r1*Math.sin(w)); g.lineTo(r1+6,0); g.closePath(); g.fillStyle=cols[(ring*3+k%2)%cols.length]; g.globalAlpha=.9; g.fill(); g.strokeStyle='rgba(200,160,60,.7)'; g.lineWidth=1; g.stroke(); g.restore(); } } }
  const gr=g.createRadialGradient(0,0,0,0,0,S/2); gr.addColorStop(0,'rgba(255,255,255,.5)'); gr.addColorStop(.25,'rgba(255,255,255,0)'); gr.addColorStop(.9,'rgba(0,0,0,0)'); gr.addColorStop(1,'rgba(0,0,0,.9)'); g.fillStyle=gr; g.beginPath(); g.arc(0,0,S/2,0,7); g.fill();
  const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; return t; }); }
function shardTex(){ return cache('shards',()=>{ const S=256, c=document.createElement('canvas'); c.width=c.height=S; const g=c.getContext('2d'); const R=rng(44); const cols=['#1e3fa8','#b01c2c','#1f8a4c','#d8a030','#7a3fa0','#e0f0ff','#2aa0a0'];
  g.fillStyle='#14100c'; g.fillRect(0,0,S,S); for(let i=0;i<140;i++){ g.beginPath(); const x=R()*S, y=R()*S, s=8+R()*26; g.moveTo(x,y); g.lineTo(x+s*(R()-.5)*2,y+s); g.lineTo(x+s*(R()-.5)*2,y-s*.4); g.closePath(); g.fillStyle=cols[(R()*cols.length)|0]; g.globalAlpha=.75; g.fill(); }
  const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.wrapS=t.wrapT=THREE.RepeatWrapping; return t; }); }
function buildScope(){
  const g=new THREE.Group(); const gold=goldMat();
  const crystal=Object.assign(new THREE.MeshStandardMaterial({color:0xeaf4ff,transparent:true,opacity:.42,roughness:.03,metalness:.1,flatShading:true,depthWrite:false}),{envMap:envTex(),envMapIntensity:2.2});
  const core=new THREE.MeshStandardMaterial({map:shardTex(),emissiveMap:shardTex(),emissive:0xffffff,emissiveIntensity:.55,roughness:.3});
  const ribbed=(r,w,ribs=7,depth=.0035)=>{ const pts=[]; const n=ribs*4; for(let i=0;i<=n;i++){ const t=i/n; pts.push(new THREE.Vector2(r+Math.abs(Math.sin(t*Math.PI*ribs))*depth+Math.sin(t*Math.PI)*.002, (t-.5)*w)); } const lg=new THREE.LatheGeometry(pts,36); lg.rotateX(Math.PI/2); return lg; };
  const beads=(r,z,n=26,br=.0034)=>{ const im=new THREE.InstancedMesh(cache('bead',()=>new THREE.SphereGeometry(1,8,6)),gold,n); const m=new THREE.Matrix4(); for(let i=0;i<n;i++){ const a=i/n*Math.PI*2; m.makeScale(br,br,br).setPosition(Math.cos(a)*r,Math.sin(a)*r,z); im.setMatrixAt(i,m); } g.add(im); return im; };
  // barrel: crystal sections between gold collars
  const secs=[[-.115,-.05],[-.03,.03],[.05,.115]];
  for(const [z0,z1] of secs){ const cs=new THREE.Mesh(new THREE.CylinderGeometry(.036,.036,z1-z0,10,1),crystal); cs.rotation.x=Math.PI/2; cs.position.z=(z0+z1)/2; g.add(cs);
    const cr=new THREE.Mesh(new THREE.CylinderGeometry(.024,.024,z1-z0,12,1),core); cr.rotation.x=Math.PI/2; cr.position.z=(z0+z1)/2; g.add(cr); }
  for(const z of [-.04,.04]){ const r=new THREE.Mesh(ribbed(.04,.02,5),gold); r.position.z=z; g.add(r); beads(.043,z-.011,28); beads(.043,z+.011,28);
    // inlaid gem band: twelve stones of the breastplate
    BREAST_GEMS.forEach((c,i)=>{ const a=i/12*Math.PI*2; const gm=new THREE.Mesh(cache('sgem',()=>{ const q=new THREE.OctahedronGeometry(.0065,0); q.scale(1,1.3,.55); return q; }),gemMat(c===0x1c1c1c?0x2a2a3a:c)); gm.position.set(Math.cos(a)*.0445,Math.sin(a)*.0445,z); gm.lookAt(gm.position.x*3,gm.position.y*3,z); g.add(gm); }); }
  // eyepiece: deeply ribbed gold cup, recessed jewel mandala
  const eye=new THREE.Mesh(ribbed(.042,.04,9,.004),gold); eye.position.z=.135; g.add(eye); beads(.045,.115,30); beads(.045,.155,30,.003);
  const cup=new THREE.Mesh(cache('cup',()=>{ const l=new THREE.LatheGeometry([[.0,.0],[.03,0],[.036,.012],[.04,.024]].map(([r,y])=>new THREE.Vector2(r,y)),28); l.rotateX(Math.PI/2); return l; }),gold); cup.position.z=.13; g.add(cup);
  const mand=new THREE.Mesh(cache('mandisc',()=>new THREE.CircleGeometry(.031,32)),new THREE.MeshBasicMaterial({map:mandalaTex(),toneMapped:false})); mand.position.z=.131; g.add(mand);
  // objective end: rotating gem chamber (turns with the kaleidoscope)
  const chamber=new THREE.Group(); chamber.position.z=-.15; g.add(chamber);
  const orim=new THREE.Mesh(ribbed(.046,.045,9,.005),gold); chamber.add(orim); 
  const lens=new THREE.Mesh(cache('lens',()=>{ const s=new THREE.SphereGeometry(.04,16,8,0,Math.PI*2,0,Math.PI*.35); s.rotateX(-Math.PI/2); return s; }),crystal); lens.position.z=-.008; chamber.add(lens);
  const omand=new THREE.Mesh(cache('omand',()=>new THREE.CircleGeometry(.038,32)),new THREE.MeshBasicMaterial({map:mandalaTex(),toneMapped:false,side:THREE.DoubleSide,transparent:true,opacity:.85})); omand.position.z=-.02; omand.rotation.y=Math.PI; chamber.add(omand);
  BREAST_GEMS.forEach((c,i)=>{ const a=i/12*Math.PI*2; const gm=new THREE.Mesh(cache('cgem',()=>{ const q=new THREE.OctahedronGeometry(.008,0); q.scale(1,1,.6); return q; }),gemMat(c===0x1c1c1c?0x2a2a3a:c)); gm.position.set(Math.cos(a)*.05,Math.sin(a)*.05,0); gm.lookAt(gm.position.x*3,gm.position.y*3,0); chamber.add(gm); });
  const bm=new THREE.InstancedMesh(cache('bead',()=>new THREE.SphereGeometry(1,8,6)),gold,32); { const m=new THREE.Matrix4(); for(let i=0;i<32;i++){ const a=i/32*Math.PI*2; m.makeScale(.0036,.0036,.0036).setPosition(Math.cos(a)*.05,Math.sin(a)*.05,-.022); bm.setMatrixAt(i,m); } } chamber.add(bm);
  // telescope draw-tubes (slide out from the objective end)
  const sleeves=[]; for(let i=0;i<2;i++){ const s=new THREE.Group(); const tube=new THREE.Mesh(new THREE.CylinderGeometry(.031-i*.005,.031-i*.005,.16,18),gold); tube.rotation.x=Math.PI/2; s.add(tube); const rr=new THREE.Mesh(ribbed(.033-i*.005,.012,3,.002),gold); rr.position.z=-.08; s.add(rr); s.position.z=-.05; g.add(s); sleeves.push(s); }
  g.scale.setScalar(.95);
  return {g, sleeves, chamber};
}
/* shimmering prismatic rainbow caustic rays fanning across the table */
function makeCaustics(w,d){
  const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{uTime:{value:0},uSrc:{value:new THREE.Vector2(.42,.5)},uK:{value:1}},
    vertexShader:`varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader:`varying vec2 vUv; uniform float uTime,uK; uniform vec2 uSrc;
      vec3 hue(float h){ return clamp(abs(mod(h*6.+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.); }
      float hs(float x){ return fract(sin(x*91.7)*43758.5); }
      void main(){ vec2 d=(vUv-uSrc)*vec2(${(w/d).toFixed(3)},1.); float r=length(d); float a=atan(d.y,d.x);
        float rays=0.; for(int i=0;i<3;i++){ float fi=float(i); float n=11.+fi*7.; float ph=uTime*(.15+fi*.07)+fi*2.1; float s=sin(a*n+ph+sin(a*3.+uTime*.3)*1.5); rays+=pow(max(s,0.),18.+fi*10.)*(.7-fi*.15); }
        float net=pow(abs(sin(d.x*90.+sin(d.y*70.+uTime*1.3)*2.)*sin(d.y*85.+sin(d.x*60.-uTime)*2.)),6.)*.5;
        float fall=smoothstep(.62,.05,r)*smoothstep(.0,.06,r);
        vec3 c=hue(a*.55+r*3.-uTime*.08)*rays*1.25 + hue(r*6.+uTime*.1)*net*smoothstep(.3,.04,r)*.7;
        c*= fall*(0.75+0.25*sin(uTime*3.1+r*20.));
        c+= vec3(1.,.9,.7)*smoothstep(.09,0.,r)*.25;
        gl_FragColor=vec4(c*uK,1.); }`});
  m.userData.swColor='caustic'; const pl=new THREE.Mesh(new THREE.PlaneGeometry(w,d),m); pl.rotation.x=-Math.PI/2; pl.userData.u=m.uniforms; return pl;
}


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
function closeScroll(){ $('scroll').style.display='none'; G.scrollOpen=false; focusGame(); }
$('sprev').onclick=e=>{e.stopPropagation(); scrollPage=(scrollPage+scrollPages.length-1)%scrollPages.length; renderScroll();};
$('snext').onclick=e=>{e.stopPropagation(); scrollPage=(scrollPage+1)%scrollPages.length; renderScroll();};
$('scroll').addEventListener('click',e=>{ if(e.target.id==='scroll') closeScroll(); });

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
  drag.on=true; drag.x=e.clientX; drag.y=e.clientY; drag.moved=0;
});
addEventListener('mouseup', e=>{ if(!drag.on || e.button!==0) return; drag.on=false;
  if(drag.moved<6 && !isTouch && lastPT!=='touch' && !G.choosing && !G.scrollOpen){ if(G.mode==='walk') interact(); lockPointer(); } });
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
addEventListener('pointerdown',e=>{ lastPT=e.pointerType||''; if(e.pointerType==='mouse' && isTouch && G.area!=='title' && !(e.target.closest && e.target.closest('#stick,#touch,#choices,#narr,#scroll,#ledger,#end,#cardp'))) disableTouchUI(); },{capture:true});
addEventListener('touchstart',()=>{ if(!document.body.classList.contains('touch')) enableTouchUI(); },{passive:true,capture:true});
// block page scroll / pinch / double-tap zoom (scrollable panels excepted)
document.addEventListener('touchmove',e=>{ if(!(e.target.closest && e.target.closest('#scroll .parch,#ledger .in'))) e.preventDefault(); },{passive:false});
['gesturestart','gesturechange','dblclick'].forEach(ev=>document.addEventListener(ev,e=>e.preventDefault(),{passive:false}));
if(isTouch) enableTouchUI();
{
  const stickHome=()=>{ const s=$('stick'); s.classList.remove('drag'); s.style.left=s.style.top=s.style.bottom=''; s.firstChild.style.transform=''; };
  const endMove=()=>{ touch.move=null; touch.mx=touch.mz=0; stickHome(); };
  const UI='#touch,#choices,#narr,#scroll,#ledger,#end,#title,#cardp';
  addEventListener('touchstart',e=>{ for(const t of e.changedTouches){ const tg=t.target; if(tg.closest && tg.closest(UI)) continue;
    const s=$('stick'); const inStick=tg.closest && tg.closest('#stick');
    if(!touch.move && (inStick || (t.clientX<innerWidth*.46 && t.clientY>innerHeight*.32))){
      if(inStick){ const r=s.getBoundingClientRect(); touch.move={id:t.identifier,x:r.left+r.width/2,y:r.top+r.height/2}; }
      else { touch.move={id:t.identifier,x:t.clientX,y:t.clientY}; s.classList.add('drag'); s.style.left=(t.clientX-54)+'px'; s.style.top=(t.clientY-54)+'px'; s.style.bottom='auto'; }
    }
    else if(!touch.look) touch.look={id:t.identifier,x:t.clientX,y:t.clientY}; } },{passive:true});
  addEventListener('touchmove',e=>{ for(const t of e.changedTouches){
    if(touch.move&&t.identifier===touch.move.id){ let dx=(t.clientX-touch.move.x)/42, dy=(t.clientY-touch.move.y)/42; const m=Math.hypot(dx,dy); if(m>1){ dx/=m; dy/=m; }
      const mm=Math.min(1,m); const k=mm<.1?0:(mm-.1)/.9/(mm||1); touch.mx=dx*k*(m>1?1:1); touch.mz=dy*k; $('stick').firstChild.style.transform=`translate(${dx*Math.min(1,m)*34}px,${dy*Math.min(1,m)*34}px)`; }
    if(touch.look&&t.identifier===touch.look.id){ const s=.0055/(G.mode==='scope'?G.zoom*.7:1); player.yaw-=(t.clientX-touch.look.x)*s; player.pitch=clamp(player.pitch-(t.clientY-touch.look.y)*s,-1.45,1.45); touch.look.x=t.clientX; touch.look.y=t.clientY; } } },{passive:true});
  addEventListener('touchend',e=>{ for(const t of e.changedTouches){ if(touch.move&&t.identifier===touch.move.id) endMove(); if(touch.look&&t.identifier===touch.look.id) touch.look=null; } });
  addEventListener('touchcancel',()=>{ endMove(); touch.look=null; });
  const hold={}; $('touch').querySelectorAll('button').forEach(b=>{ const k=b.dataset.k;
    const press=()=>{ if(G.area==='title') return; if(k==='use') interact(); if(k==='kal') toggleMode('kaleido'); if(k==='tel') toggleMode('scope');
      if(k==='scr'){ if(G.scrollOpen) closeScroll(); else if(G.readScroll||G.area==='stones') openScroll(G.area==='stones'?0:null); else ui.toast('The scroll of the Law lies on the lectern, past the corner.'); }
      if(k==='next'){ narrSkip&&narrSkip(); if(G.ledgerNext) G.ledgerNext(); } if(k==='c1'&&G.choosing) G.choosing(0); if(k==='c2'&&G.choosing) G.choosing(1); if(k==='l'||k==='r') hold[k]=true; };
    b.addEventListener('touchstart',e=>{ e.preventDefault(); e.stopPropagation(); press(); b.classList.add('on'); },{passive:false});
    b.addEventListener('touchend',e=>{ e.preventDefault(); e.stopPropagation(); hold[k]=false; b.classList.remove('on'); },{passive:false});
    b.addEventListener('touchcancel',()=>{ hold[k]=false; b.classList.remove('on'); });
    b.addEventListener('click',e=>{ e.stopPropagation(); if(!b._t) press(); setTimeout(()=>hold[k]=false,150); }); });
  touch.hold=hold;
  // the on-screen stick also works with a mouse, trackpad or pen
  const stick=$('stick'); let pid=null;
  const stickMove=(x,y)=>{ let dx=(x-touch.move.x)/42, dy=(y-touch.move.y)/42; const m=Math.hypot(dx,dy); if(m>1){ dx/=m; dy/=m; }
    const mm=Math.min(1,m); const k=mm<.1?0:(mm-.1)/.9/(mm||1); touch.mx=dx*k; touch.mz=dy*k; stick.firstChild.style.transform=`translate(${dx*mm*34}px,${dy*mm*34}px)`; };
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
  if(areaGroup && areaGroup!==hall.g) { areaGroup.removeFromParent(); areaGroup.traverse(o=>{ if(o.geometry && !o.geometry.userData.keep) o.geometry.dispose(); }); }
  hall.g.visible = name==='hall'; if(name!=='hall' && group){ scene.add(group); }
  areaGroup = name==='hall' ? hall.g : group; G.area=name; G.walk=walk; G.ground=ground; G.eye=eye; G.update=null; G.pick=[]; G.near=[]; G.frozen=false; G.sky=null; G.fx=[]; G.figs=[]; document.body.classList.toggle('cine', name!=='hall');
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
  headGleam(0,0);
  const done=Object.keys(G.done).length;
  Audio.mood({bpm:54+n*4+done*3, filter:320-Math.min(n,6)*25, wind:.025+n*.006, pitch:1-Math.min(n,8)*.015});
}

function enterHall(fromVision=false){
  setArea('hall', null, {walk:(x,z)=>inRects(HALL_RECTS,x,z)});
  applyLoop(G.loop);
  player.pos.set(0,0,.8); player.yaw=0; player.pitch=0; // G.merged persists once the four become one
  G.near=[
    {pos:()=>hall.table.position, r:2, can:()=>!G.hasScope, label:'E · take the kaleidoscope', act:takeScope},
    {pos:()=>hall.lectern.position, r:2.2, label:'E · read the scroll of the Law', act:()=>openScroll()},
    {pos:()=>new THREE.Vector3(0,1,1.9), r:1.6, label:'E · the door is shut', act:()=>{ Audio.thud(.4); ui.toast(G.loop>=2?'Red light under the door. It does not open from this side.':'It does not open.'); }},
  ];
  G.update=updateHall; ui.hud();
  if(G.loop===4) setTimeout(()=>Audio.whisper(),3000);
}
function takeScope(){
  G.hasScope=true; scopeObj.g.removeFromParent(); camera.add(scopeObj.g); scopeObj.g.rotation.set(0,0,0); hall.caustic.visible=false; hall.prism.visible=false; Audio.chime(440); ui.help();
  narrate([{lab:'',title:'The kaleidoscope',text:'Gold and cut crystal, cold, heavier than it looks. Turned, it shows stones. Drawn out, it shows what is far.'}]);
  ui.toast('Right-click or K: raise it to the eye. Scroll or Q/E: turn it.<br>T: draw it out as a telescope. Scroll: zoom.', 9000);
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
  if(G.frozen) return; G.frozen=true; setMode('walk'); narrClear(); Audio.thud(.5); await fade(1,600);
  if(G.attuned){ const v=G.attuned; G.attuned=null; startVision(v); }
  else { G.loop++; enterHall(); if(G.loop===1 && !G.merged) setTimeout(()=>ui.toast('The same hallway. Not quite the same.'),900); }
  await fade(0,900);
  if(G.merged && !G.attuned && !G.ended && G.area==='hall') ui.toast(byInput('The door only brings you back. Draw out the telescope (T) and look high in the corner of the hallway bend for the glowing stone.','The door only brings you back. Tap SCOPE and look high in the corner of the hallway bend for the glowing stone.'),10000);
}


/* ---------------- shared vision helpers ---------------- */
const smooth=(a,b,x)=>{ const t=clamp((x-a)/(b-a),0,1); return t*t*(3-2*t); };
let exitDoor=null;
function spawnExit(group, x, z, ry=0, y=0){ const d=makeArchDoor(); d.position.set(x,y,z); d.rotation.y=ry; group.add(d); exitDoor=d; ui.toast('A door stands where there was none.'); Audio.chime(330); }
function completeVision(id, outcome){ G.done[id]=outcome; Audio.chime(523); ui.hud(); }
async function returnFromVision(){ if(G.returning) return; G.returning=true; G.frozen=true; narrClear(); await fade(1,800); exitDoor=null; G.loop++; enterHall(true); G.returning=false;
  const n=Object.keys(G.done).length; await fade(0,900);
  ui.toast(n<4 ? `The hallway again. ${['','One mark','Two marks','Three marks'][n]} burn${n===1?'s':''} above the far door.` : 'Four marks burn above the far door. The loop has not broken.', 6000); }
function checkExit(){ if(!exitDoor || G.returning) return; const p=exitDoor.getWorldPosition(tmpV); if(Math.hypot(player.pos.x-p.x, player.pos.z-p.z)<.75) returnFromVision(); }
function groundMesh(w,d,seg,hf,colorFn){ const geo=new THREE.PlaneGeometry(w,d,seg,seg); geo.rotateX(-Math.PI/2); const p=geo.attributes.position; const col=new Float32Array(p.count*3); const c=new THREE.Color();
  for(let i=0;i<p.count;i++){ const x=p.getX(i), z=p.getZ(i); const y=hf(x,z); p.setY(i,y); colorFn(x,z,y,c); col.set([c.r,c.g,c.b],i*3); }
  geo.setAttribute('color',new THREE.BufferAttribute(col,3)); geo.computeVertexNormals(); return new THREE.Mesh(geo,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1,flatShading:true})); }
/* cinematic area dressing: sky dome, mist, lights; the frame loop follows camera + animates */
function dress(g,{sky,mist=[],rim}={}){ const s=makeSky(sky); g.add(s); G.sky=s; for(const m of mist){ const mm=makeMist(m); g.add(mm); G.fx.push(mm.userData.update); } overcastLights(g,rim||{}); return s; }
/* the waters which came down from above stood and rose up upon an heap (Josh 3:16) */
const heapMat=()=>new THREE.ShaderMaterial({uniforms:{uTime:{value:0}},transparent:true,side:THREE.DoubleSide,
  vertexShader:`varying vec2 vUv; varying vec3 vN; varying vec3 vW; uniform float uTime;
    float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
    void main(){ vUv=uv; vec3 p=position; float y=uv.y; 
      p.z += -pow(1.-y,2.)*3.2 + sin(p.x*.25)*.6*(1.-y);       // the wall leans over at its foot, a standing heap
      p.z += (n(vec2(p.x*.6, y*6.-uTime*1.4))-.5)*.7 + sin(p.x*1.7+uTime*1.1+y*9.)*.08;
      p.y += (n(vec2(p.x*.3,uTime*.3))-.5)*.4*y;
      vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*vec3(0.,.35,1.)); gl_Position=projectionMatrix*viewMatrix*w; }`,
  fragmentShader:`varying vec2 vUv; varying vec3 vW; varying vec3 vN; uniform float uTime;
    float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
    float fbm(vec2 p){ float s=0.,a=.5; for(int i=0;i<4;i++){ s+=a*n(p); p*=2.1; a*=.5; } return s; }
    void main(){ vec2 uv=vUv; float flow=fbm(vec2(uv.x*22., uv.y*5.-uTime*.9)); float streak=fbm(vec2(uv.x*60., uv.y*2.-uTime*1.6));
      vec3 deep=vec3(.025,.06,.07), mid=vec3(.08,.17,.19), lite=vec3(.42,.5,.52);
      vec3 c=mix(deep,mid,flow*.9+uv.y*.3);
      c+=lite*pow(streak,3.)*.9;                                  // ropes of water sliding down the face
      float foam=smoothstep(.55,.85,fbm(vec2(uv.x*30.,uv.y*14.-uTime*2.2)))*(smoothstep(.25,.0,uv.y)+smoothstep(.86,1.,uv.y)*.8);
      c=mix(c,vec3(.82,.86,.86),foam);
      vec3 V=normalize(cameraPosition-vW); float fr=pow(1.-max(dot(normalize(vN),V),0.),3.); c+=vec3(.5,.56,.6)*fr*.35;
      float a=.93*smoothstep(0.,.06,uv.y)*smoothstep(0.,.04,min(uv.x,1.-uv.x));
      gl_FragColor=vec4(c,a); }`});
const riverMat=()=>new THREE.ShaderMaterial({uniforms:{uTime:{value:0}},transparent:true,
  vertexShader:`varying vec2 vUv; varying vec3 vW; void main(){ vUv=uv; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
  fragmentShader:`varying vec2 vUv; varying vec3 vW; uniform float uTime; float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
    void main(){ vec2 p=vW.xz; float r=n(p*.9+vec2(0.,uTime*.6))*.6+n(p*2.3-vec2(uTime*.4,uTime*.9))*.4; vec3 c=mix(vec3(.03,.07,.08),vec3(.2,.27,.29),pow(r,2.)); c+=vec3(.8)*smoothstep(.82,.95,r)*.5; gl_FragColor=vec4(c,.92); }`});
/* ---------------- VISION 1: the Jordan crossing (Joshua 3-4) ---------------- */
function visionJordan(){
  const g=new THREE.Group(); const N=makeNoise(31);
  const hf=(x,z)=>{ const ax=Math.abs(x); const bank=smooth(5.5,10.5,ax+(N.n2(z*.12+9,1.7)-.5)*2.5); return bank*(1.05+N.fbm(x*.07+3,z*.07)*1.1) + (N.fbm(x*.35,z*.35)-.5)*.22*(1-bank) + Math.max(0,ax-12.5)*.3 + (N.n2(x*1.6,z*1.6)-.5)*.05; };
  // the riverbed: wet cobbles and silt in the bed, mud and scrub on the banks
  g.add(terrain({size:46, seg:IS_MOBILE?90:130, hf, kind:'cobbles', rep:22, bump:.05, colorFn:(x,z,y,c)=>{ const bed=1-smooth(.15,.9,y); const n=N.fbm(x*.2,z*.2); c.setRGB(.36+n*.12-bed*.14,.34+n*.1-bed*.12,.3+n*.08-bed*.1); }}));
  // standing pools in the hollows of the bed
  const pm=Object.assign(new THREE.MeshStandardMaterial({color:0x10181c,roughness:.04,metalness:.2,transparent:true,opacity:.85}),{envMap:envTex(),envMapIntensity:.9});
  const pr0=rng(91); for(let i=0;i<14;i++){ const x=(pr0()-.5)*9, z=-11+pr0()*22; if(Math.hypot(x,z+3)<2.2) continue; const p=new THREE.Mesh(cache('pool',()=>{ const c=new THREE.CircleGeometry(1,20); c.rotateX(-Math.PI/2); return c; }),pm); p.scale.set(.4+pr0()*.9,1,.25+pr0()*.6); p.rotation.y=pr0()*3; p.position.set(x,hf(x,z)+.02,z); g.add(p); }
  // the heap of the waters upstream (Josh 3:16), held back as a dark, foaming wall
  const wm=heapMat(); wm.userData.swColor='#24474e'; const heap=new THREE.Mesh(new THREE.PlaneGeometry(30,9,90,40),wm); heap.position.set(0,4.1,-15.5); g.add(heap);
  const rv=riverMat(); rv.userData.swColor='#18302f'; const up=new THREE.Mesh(new THREE.PlaneGeometry(30,40),rv); up.rotation.x=-Math.PI/2; up.position.set(0,8.5,-36); g.add(up);
  // mossy boulders and bank stones
  const br=rng(5); for(let i=0;i<34;i++){ const x=(br()<.5?-1:1)*(7+br()*8), z=-13+br()*28; const b=boulder(.35+br()*1.1,i*3+1,'moss',0xb8b8a8); b.position.set(x,hf(x,z)-.1,z); b.rotation.set(br()*.4,br()*6,br()*.4); g.add(b); }
  for(let i=0;i<26;i++){ const x=(br()-.5)*12, z=-12+br()*26; if(Math.hypot(x,z+3)<2.4) continue; const b=boulder(.12+br()*.3,i*5+2,'basalt',0x9a968e); b.position.set(x,hf(x,z)-.03,z); g.add(b); }
  // the ark of the covenant borne by four priests, standing firm on dry ground in the midst of Jordan (Josh 3:17)
  const ark=makeArk(); const gy=hf(0,-3); ark.position.set(0,gy+1.47-.08,-3); g.add(ark); const figs=[];
  const px=ark.userData.poleX;
  for(const sx of [-1,1]) for(const sz of [-1,1]){ const p=makePerson({dress:'linen', head:'turban', pose:'carry', poleX:-sx*.17, mud:true, seed:11+figs.length*3, beard:[0x2a1c12,0x3a2a1a,0x5a5048,0x1a1410][figs.length]});
    p.position.set(sx*(px+.17),hf(sx*(px+.17),-3+sz*1.15),-3+sz*1.15); g.add(p); figs.push(p); }
  // the people passing over on dry ground, carrying their goods
  const people=[]; const pr=rng(77); const wool=[0x9a7e60,0x86705a,0xa88a68,0x7a6a5a,0xb09878,0x8e7660];
  for(let i=0;i<10;i++){ const f=makePerson({dress:'wool', color:wool[i%6], head:'headcloth', hoodColor:[0xb8ad98,0x8a7a62,0xc8bca4][i%3], pose:i%3?'stand':'hold', seed:30+i, h:1.62+pr()*.2, beard:i%4===3?null:0x2a1c12}); f.userData.walk=true; f.userData.sp=.55+pr()*.35; f.position.set(-14+pr()*28,0,5.5+pr()*6.5); f.rotation.y=Math.PI/2; g.add(f); people.push(f); }
  // twelve stones out of the place where the priests' feet stood firm
  const stones=[]; const sr=rng(12);
  for(let i=0;i<12;i++){ const s=boulder(.17+sr()*.06,900+i,'basalt',0xa89c8a); const a=sr()*Math.PI*2, r=1.6+sr()*2.3; s.position.set(Math.cos(a)*r, 0, -3+Math.sin(a)*r); s.position.y=hf(s.position.x,s.position.z)+.1; g.add(s);
    s.userData.interact={label:'E · take up a stone upon the shoulder', can:()=>!G.carry&&!s.userData.placed, act:()=>carryStone(s)}; stones.push(s); }
  // Gilgal, the lodging place, on the far bank
  const gil=new THREE.Vector3(11.5,hf(11.5,0),0);
  const ring=new THREE.Mesh(new THREE.RingGeometry(1,1.15,40),new THREE.MeshBasicMaterial({color:0xe8d29a,transparent:true,opacity:.3,side:THREE.DoubleSide,fog:false})); ring.rotation.x=-Math.PI/2; ring.position.copy(gil).y+=.05; g.add(ring);
  const slots=[]; for(let i=0;i<7;i++){ const a=i/7*Math.PI*2; slots.push(new THREE.Vector3(Math.cos(a)*.5,.14,Math.sin(a)*.5)); } for(let i=0;i<4;i++){ const a=i/4*Math.PI*2+.3; slots.push(new THREE.Vector3(Math.cos(a)*.25,.42,Math.sin(a)*.25)); } slots.push(new THREE.Vector3(0,.68,0));
  let placed=0;
  setArea('jordan', g, {fog:new THREE.FogExp2(0x8e979b,.034), bg:0x8e979b, walk:(x,z)=>x>-14&&x<14&&z>-12.5&&z<14, ground:hf});
  dress(g,{sky:{top:0x4f5a63,hor:0x9aa3a7,cloud:0x6d767c,sun:[.5,.3,-1],shaft:.55},
    mist:[{count:22,radius:20,y:[.2,1.3],size:[6,12],opacity:.28},{count:20,center:[0,-13.6],spread:[28,3],y:[.3,3.5],size:[3,7],rise:.6,color:0xe4eaec,opacity:.45}],
    rim:{rimPos:[6,9,-14],hemi:1.25,rimI:1.8}});
  G.figs.push(...figs,...people);
  G.pick=stones;
  G.near=[{pos:()=>gil, r:2.6, can:()=>!!G.carry, label:'E · leave the stone in the lodging place', act:()=>{
    const s=dropCarry(); g.add(s); s.position.copy(gil).add(slots[placed]); s.userData.placed=true; placed++; Audio.thud(.7); $('count').textContent=`STONES ${placed} / 12`;
    if(placed===12) finish(); }}];
  $('count').textContent='STONES 0 / 12';
  player.pos.set(-3,0,4); player.yaw=-Math.PI*.12; player.pitch=-.05;
  Audio.mood({bpm:50,filter:600,wind:.05,pitch:1.1});
  G.update=(dt,t)=>{ wm.uniforms.uTime.value=t; rv.uniforms.uTime.value=t; for(const f of people){ f.position.x+=f.userData.sp*dt*.9; if(f.position.x>15) f.position.x=-15; f.position.y=hf(f.position.x,f.position.z); } checkExit(); };
  (async()=>{ await narrate([{lab:'SCENE',title:'Vision · The Jordan',text:'The river has stopped. The bed is dry under bare feet.'},T('Joshua.3.16'),T('Joshua.3.17'),T('Joshua.4.3'),T('Joshua.4.5')]);
    if(G.area==='jordan' && placed<12) ui.toast('Twelve stones lie where the priests stand. Carry each across to the lodging place on the far bank (the pale ring). Shift: hurry.',8000); })();
  async function finish(){ completeVision('jordan','memorial'); await narrate([T('Joshua.4.20'),T('Joshua.4.21'),T('Joshua.4.22'),T('Joshua.4.7')]); if(G.area==='jordan') spawnExit(g,13,4.5,-Math.PI/2,hf(13,4.5)); }
}

/* ---------------- VISION 2: the altar of whole stones (Exodus 20:25; Deut 27:5-6) ---------------- */
function visionAltar(){
  const g=new THREE.Group(); const N=makeNoise(57);
  const hf=(x,z)=>{ const d=Math.hypot(x,z+3); const far=smooth(9,30,d); return (N.fbm(x*.05+2,z*.05)-.5)*2.6*smooth(4,12,d) + N.ridge(x*.025+7,z*.025+1)*far*far*16 + (N.fbm(x*.4,z*.4)-.5)*.18; };
  g.add(terrain({size:90, seg:IS_MOBILE?100:140, hf, kind:'moss', rep:26, bump:.05, colorFn:(x,z,y,c)=>{ const n=N.fbm(x*.15,z*.15); const hi=smooth(2,10,y); c.setRGB(.55+n*.25+hi*.15,.56+n*.22+hi*.12,.5+n*.15+hi*.14); }}));
  // weathered outcrops of basalt in the moorland
  const br=rng(19); for(let i=0;i<46;i++){ const a=br()*Math.PI*2, r=8+br()*26; const x=Math.cos(a)*r, z=-3+Math.sin(a)*r; const b=boulder(.3+br()*(r>16?2.6:1.1),i*7+3,br()<.5?'moss':'basalt',0xa8a8a0); b.position.set(x,hf(x,z)-.15,z); b.rotation.set(br()*.5,br()*6,br()*.5); g.add(b); }
  const site=new THREE.Vector3(0,hf(0,-3),-3);
  const ring=new THREE.Mesh(new THREE.RingGeometry(.9,1.0,32),new THREE.MeshBasicMaterial({color:0xe8b07a,transparent:true,opacity:.3,side:THREE.DoubleSide})); ring.rotation.x=-Math.PI/2; ring.position.copy(site).y+=.04; g.add(ring);
  const slots=[[-.3,.2,-.25],[.3,.2,-.25],[-.3,.2,.25],[.3,.2,.25],[0,.55,0],[0,.85,0]].map(a=>new THREE.Vector3(...a));
  const sr=rng(33); const all=[];
  const scatter=(s)=>{ const a=sr()*Math.PI*2, r=3+sr()*9; s.position.set(Math.cos(a)*r, 0, -3+Math.sin(a)*r); s.position.y=hf(s.position.x,s.position.z)+.15; s.rotation.y=sr()*6; };
  for(let i=0;i<10;i++){ const s=boulder(.2+sr()*.06,1300+i,'basalt',0xb0a896); scatter(s); g.add(s); all.push(s); }
  for(let i=0;i<5;i++){ const s=hewnBlock(40+i); s.userData.hewn=true; scatter(s); g.add(s); all.push(s); }
  all.forEach(s=>s.userData.interact={label:s.userData.hewn?'E · lift the squared stone':'E · lift the stone', can:()=>!G.carry&&!s.userData.placed, act:()=>carryStone(s)});
  // the iron tool
  const tool=new THREE.Group(); const iron=Object.assign(new THREE.MeshStandardMaterial({color:0x7a7e84,metalness:.95,roughness:.32}),{envMap:envTex(),envMapIntensity:1});
  const blade=new THREE.Mesh(new THREE.LatheGeometry([[.0,.0],[.014,.01],[.016,.18],[.022,.26],[.002,.3]].map(([r,y])=>new THREE.Vector2(r,y)),6),iron); blade.scale.set(1.6,1,.45); blade.rotation.x=Math.PI/2; blade.position.z=0;
  const handle=new THREE.Mesh(new THREE.LatheGeometry([[.0,0],[.02,.01],[.022,.12],[.019,.22],[.024,.24],[.0,.25]].map(([r,y])=>new THREE.Vector2(r,y)),10),pmat('wood',{color:0x8a6a48,key:'tool'})); handle.rotation.x=-Math.PI/2; handle.position.z=0;
  tool.add(blade,handle); tool.position.set(2.2,hf(2.2,1)+.03,1); tool.rotation.y=.7; g.add(tool); const glint=new THREE.PointLight(0xc8d8ff,1.2,2.5); glint.position.set(2.2,.5,1); g.add(glint);
  tool.userData.interact={label:'E · take up the iron tool', act:()=>{ narrate([T('Deuteronomy.27.5')]); ui.toast('The tool stays where it lies.'); Audio.thud(.2); }};
  let placed=[]; const fire=flame(); fire.scale.setScalar(4); fire.visible=false; const fireL=new THREE.PointLight(0xff8040,0,8,1.6);
  setArea('altar', g, {fog:new THREE.FogExp2(0x7c858a,.03), bg:0x7c858a, walk:(x,z)=>Math.hypot(x,z+3)<14, ground:hf});
  dress(g,{sky:{top:0x454e57,hor:0x8a9397,cloud:0x5f686e,sun:[-.6,.28,-1],shaft:.6}, mist:[{count:30,radius:24,y:[.1,1.4],size:[7,14],opacity:.3,center:[0,-3]}], rim:{rimPos:[-8,8,-14],hemi:1.1,rimI:1.7}});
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
  (async()=>{ await narrate([{lab:'SCENE',title:'Vision · The Altar',text:'Grey ground. Stones everywhere, some broken by hands, some not. Something iron glints in the grass.'},T('Exodus.20.25'),T('Deuteronomy.27.5'),T('Deuteronomy.27.6')]);
    if(G.area==='altar' && placed.length<6) ui.toast('Build the altar on the pale ring from six whole stones. The telescope helps tell cut from uncut.',8000); })();
  async function finish(){ fire.position.copy(site).add(new THREE.Vector3(0,1.0,0)); fireL.position.copy(fire.position).y+=.5; fire.visible=true; g.add(fire,fireL); completeVision('altar','whole'); await narrate([T('Deuteronomy.27.6')]); if(G.area==='altar') spawnExit(g,0,-7.5,0,hf(0,-7.5)); }
}

/* ---------------- VISION 3: the plague in the stones of a house (Leviticus 14:33-48) ---------------- */
function visionHouse(){
  const g=new THREE.Group(); const W=3.5, bw=.78, bh=.6;
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(7,7),pmat('soil',{color:0xa89480,rep:3,key:'hfloor'})); fl.rotation.x=-Math.PI/2; g.add(fl);
  const roof=new THREE.Mesh(new THREE.PlaneGeometry(7.4,7.4),pmat('wood',{color:0x5a4430,rep:4,side:THREE.DoubleSide,key:'roof'})); roof.rotation.x=Math.PI/2; roof.position.y=3; g.add(roof);
  for(let i=-3;i<=3;i+=1.5){ const b=new THREE.Mesh(cache('beam',()=>{ const c=new THREE.CylinderGeometry(.1,.12,7.2,9,4); const p=c.attributes.position; for(let k=0;k<p.count;k++) p.setX(k,p.getX(k)*(1+Math.sin(p.getY(k)*3+k)*.04)); c.computeVertexNormals(); c.rotateZ(Math.PI/2); return c; }),pmat('wood',{color:0x6a5038,key:'beam'})); b.position.set(0,2.88,i); b.rotation.x=i; g.add(b); }
  const NO=makeNoise(5); const outside=terrain({size:46,seg:60,hf:(x,z)=>Math.max(-.01,(NO.fbm(x*.08,z*.08)-.45)*1.4*smooth(5,12,Math.hypot(x,z)))-.01,kind:'soil',rep:14}); g.add(outside);
  const blocks=[]; const br=rng(144); const geos=[0,1,2,3].map(v=>{ const q=new RoundedBoxGeometry(bw-.03,bh-.03,.34,3,.05); const p=q.attributes.position; const Nn=makeNoise(300+v);
    for(let i=0;i<p.count;i++){ const x=p.getX(i),y=p.getY(i),z=p.getZ(i); const d=(Nn.fbm(x*6+v*3,y*6+z*4)-.5)*.05; p.setXYZ(i,x*(1+d*.4),y*(1+d*.5),z+(z>0?d:0)); } q.computeVertexNormals(); q.userData.keep=false; return q; }); const geo=geos[0]; const blockM=[0,1,2,3].map(i=>pmat('block',{color:[0xe2dccf,0xd6cfc0,0xe8e2d4,0xccc4b4][i],bump:.03,key:'hb'+i})); const plasterM=pmat('plaster',{color:0xe8e0d2,bump:.02,key:'plas'}); const plagueM=pmat('mildew',{color:0xffffff,bump:.04,key:'plague'}); const replasterSick=pmat('mildew',{color:0xd8e8c8,bump:.03,key:'plague2'});
  const sides=[ {n:'N',pos:(u,y)=>[u,y,-W],ry:0}, {n:'S',pos:(u,y)=>[u,y,W],ry:Math.PI}, {n:'W',pos:(u,y)=>[-W,y,u],ry:Math.PI/2}, {n:'E',pos:(u,y)=>[W,y,u],ry:-Math.PI/2} ];
  for(const s of sides) for(let r=0;r<5;r++) for(let c=0;c<9;c++){
    const u=-W+bw/2+c*bw+(r%2?bw/2:0); if(u>W-.2) continue; const y=bh/2+r*bh;
    if(s.n==='S' && Math.abs(u)<.75 && r<4) continue; // doorway
    const m=new THREE.Mesh(geos[(br()*4)|0],blockM[(br()*4)|0]); const [x,yy,z]=s.pos(u,y); m.position.set(x,yy,z); m.rotation.y=s.ry; m.userData.side=s; m.userData.row=r; g.add(m); blocks.push(m); }
  // hollow strakes, greenish or reddish, lower than the wall (Lev 14:37)
  const cands=blocks.filter(b=>b.userData.row>=1&&b.userData.row<=3&&b.userData.side.n!=='S'); const infected=[];
  while(infected.length<5){ const b=cands[(br()*cands.length)|0]; if(infected.includes(b)) continue; infected.push(b); b.userData.infected=true;
    b.material=plagueM;
    const inward=new THREE.Vector3(0,0,-1).applyAxisAngle(new THREE.Vector3(0,1,0),b.rotation.y); b.position.addScaledVector(inward,-.06); }
  const lamp=new THREE.PointLight(0xffc890,7,9,1.5); lamp.position.set(0,2.3,0); g.add(lamp); const doorFill=new THREE.PointLight(0xffd8a8,2.6,4.5,1.6); doorFill.position.set(0,1.9,2.6); g.add(doorFill); const lf=flame(); lf.scale.setScalar(.5); lf.position.set(0,2.1,0); g.add(lf);
  const clay=new THREE.Mesh(new THREE.LatheGeometry([[0,0],[.07,.01],[.1,.04],[.09,.07],[.03,.08]].map(([r,y])=>new THREE.Vector2(r,y)),16),pmat('soil',{color:0xb07a50,key:'clay'})); clay.position.set(0,2.02,0); g.add(clay);
  for(const sx of [-1,1]){ const ch=new THREE.Mesh(cache('chain',()=>new THREE.CylinderGeometry(.004,.004,.86,4)),goldMat()); ch.position.set(sx*.05,2.45,0); g.add(ch); }
  g.add(new THREE.HemisphereLight(0x9a8a70,0x1a140e,.6)); const hsky=makeSky({top:0x46505a,hor:0x8a9296,shaft:.3}); g.add(hsky); { const mm=makeMist({count:14,radius:14,center:[0,12],y:[.2,1.2],opacity:.3}); g.add(mm); G._houseMist=mm; } const doorL=new THREE.PointLight(0xe8eef2,3.5,7,1.4); doorL.position.set(-.8,2.6,6.2); g.add(doorL);
  // Lev 14 names only "the priest"; dressed here in the high priest's garments of Ex 28 (switch dress:'linen' for an ordinary priest)
  const priest=makePerson({dress:'high', head:'turban', pose:'inspect', beard:0x8a8278, seed:7});
  priest.position.set(0,0,5); priest.rotation.y=Math.PI; g.add(priest);
  let stage='tell'; let removed=[]; const falling=[];
  setArea('house', g, {fog:new THREE.FogExp2(0x2a2c2c,.045), bg:0x2a2c2c, walk:(x,z)=>(Math.abs(x)<3.1&&Math.abs(z)<3.1)||(Math.abs(x)<.5&&z<6.2&&z>2.9)||(stage==='done'&&Math.abs(x)<5&&z>3.6&&z<9)});
  for(const b of blocks) b.userData.interact={label:'E · take out this stone', can:()=>stage==='remove'&&!b.userData.out, act:()=>{ b.userData.out=true; removed.push(b); Audio.thud(.6);
    const inward=new THREE.Vector3(0,0,1).applyAxisAngle(new THREE.Vector3(0,1,0),b.rotation.y); falling.push({b,v:inward.multiplyScalar(1.6),vy:1,t:0}); $('count').textContent=`STONES TAKEN OUT ${removed.length}`; }};
  G.sky=hsky; if(G._houseMist){ G.fx.push(G._houseMist.userData.update); G._houseMist=null; } G.figs.push(priest);
  G.pick=blocks;
  G.near=[{pos:()=>priest.position, r:2.4, can:()=>stage==='tell'||stage==='remove', label:'', act:()=>{ if(stage==='tell') tell(); else if(stage==='remove') callPriest(); }}];
  Object.defineProperty(G.near[0],'label',{get:()=>stage==='tell'?'E · tell the priest':'E · call the priest back to look'});
  player.pos.set(0,0,-1.5); player.yaw=Math.PI; player.pitch=0; Audio.mood({bpm:58,filter:280,wind:.02,pitch:.92});
  let pw=null; // priest walk target
  G.update=(dt,t)=>{ lamp.intensity=7+Math.sin(t*9)*.6+Math.sin(t*23)*.3;
    priest.userData.walk=!!pw; if(pw){ const d=pw.clone().sub(priest.position); d.y=0; const L=d.length(); if(L>.05){ priest.position.addScaledVector(d.normalize(),Math.min(L,dt*1.2)); priest.rotation.y=Math.atan2(d.x,d.z); } else pw=null; }
    for(const f of falling){ if(f.t>1.4){ f.b.visible=false; continue; } f.t+=dt; f.b.position.addScaledVector(f.v,dt); f.vy-=9*dt; f.b.position.y=Math.max(.17,f.b.position.y+f.vy*dt); f.b.rotation.x+=dt*2; }
    checkExit(); };
  (async()=>{ await narrate([{lab:'SCENE',title:'Vision · The House',text:'A house of stone, your own. Something is in the walls.'},T('Leviticus.14.34'),T('Leviticus.14.35')]);
    if(stage==='tell') ui.toast('The priest waits at the door.',6000); })();
  async function tell(){ stage='wait'; pw=new THREE.Vector3(0,0,.5);
    await narrate([T('Leviticus.14.37'),T('Leviticus.14.38')]); if(G.area!=='house') return; pw=new THREE.Vector3(0,0,5);
    await fade(1,900); $('toast').style.opacity=0; ui.toast('<span style="letter-spacing:.4em">SEVEN DAYS</span>',3000); await sleep(2200); await fade(0,900);
    await narrate([T('Leviticus.14.39'),T('Leviticus.14.40')]); if(G.area!=='house') return;
    stage='remove'; $('count').textContent='STONES TAKEN OUT 0';
    ui.toast('Find the stones with hollow strakes, greenish or reddish, lower than the wall. E takes a stone out.<br>The telescope (T) shows the walls up close. Call the priest back when the work is done.',10000); }
  async function callPriest(){ stage='judge'; pw=new THREE.Vector3(0,0,.5);
    await narrate([T('Leviticus.14.42')]); if(G.area!=='house') return;
    for(const b of removed){ const n=new THREE.Mesh(geo,plasterM); n.position.copy(b.userData.home||b.position); n.rotation.y=b.rotation.y; g.add(n); }
    for(const b of removed){ b.visible=false; }
    const missed=infected.filter(b=>!b.userData.out);
    // re-seat new stones where the old ones were
    removed.forEach(b=>{}); blocks.forEach(b=>{ if(!b.userData.out) b.material=b.userData.infected?replasterSick:plasterM; });
    await fade(1,800); ui.toast('<span style="letter-spacing:.4em">AFTER DAYS</span>',2600); await sleep(1800); await fade(0,800);
    if(missed.length){ for(const b of missed){ b.material=plagueM; } $('count').textContent=`MISSED ${missed.length} OF 5`;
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
    await narrate([{lab:'VISION',title:'Vision · The Stones',text:'Outside the city. Knees in the dust. A ring of faces, and every hand holds a stone. The charge is adultery, and the charge is true.'},T('Leviticus.20.10')]);
    if(G.area!=='stones') return;
    ui.toast('Look into each face: every light is a case from the Stonings tab. R opens the scroll of the Law.',8000);
    await sleep(5000); if(G.area!=='stones') return;
    const p1=await choose(['Ask for the witnesses (Deuteronomy 17:6–7)','Say nothing']);
    if(G.area!=='stones') return; $('cardp').style.display='none';
    if(p1===0){ for(const w of witnesses){ w.f.position.multiplyScalar(.6); w.f.position.y=hf(w.f.position.x,w.f.position.z); w.bulb.position.set(w.f.position.x,w.f.position.y+2.25,w.f.position.z); w.halo.scale.set(1.1,1.1,1); }
      await narrate([T('Deuteronomy.17.6'),{lab:'VISION',text:'Two witnesses step forward. The judges have heard the matter.'},T('Deuteronomy.17.9')]); }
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
    scene.fog.color.set(0xa09486); scene.background.set(0xa09486); G.skyOpen=sky; Audio.chime(392); player.pitch=.9;
    // the imagined vision, tied to Romans 6:23; then Stephen (Acts 7:54-60) in his own, separate beat
    const said=narrate([{lab:'VISION',text:'The stones still come. Above them, the heavens open — an imagined vision of a guilty sinner confessing under the Law\u2019s sentence, looking up for mercy.'},T('Romans.6.23'),
      {lab:'OBS',title:'Stephen · Acts 7:54–60',text:'In Scripture, the opened heavens belong to Stephen, an innocent witness stoned on the word of false witnesses (Acts 6:13). He sees Jesus, and prays for the men stoning him.'},
      T('Acts.7.55'),T('Acts.7.56'),T('Acts.7.59'),T('Acts.7.60')]);
    for(let i=0;i<crowd.length;i++){ throwFrom(crowd[(i*5+2)%crowd.length], i>9?.45:0); await sleep(700); }
    await said; if(G.area!=='stones') return; await sleep(1500); $('white').style.opacity=1; await sleep(2400);
    completeVision('stones','repent'); $('dark').style.opacity=0; await returnFromVision(); $('white').style.opacity=0; }
  async function refuse(){
    const mine=boulder(.1,555,'basalt',0x9a9286); carryStone(mine); await sleep(900);
    const target=looked||crowd[2]; dropCarry(); g.add(mine); const from=camera.getWorldPosition(new THREE.Vector3()); flying.push({m:mine,from,to:target.f.position.clone().setY(1.2),t:0,dur:.5,hit:false}); Audio.thud(.6);
    for(const cw of crowd){ cw.bulb.userData.setColor(0xff2a10); }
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
    await narrate([{lab:'SCENE',title:'The Stone Mason',text:'A cloaked figure turns a rough stone in its hands, the one the builders would not use.'},T('Psalms.118.22'),T('1 Peter.2.4'),T('1 Peter.2.5'),T('1 Peter.2.6'),T('1 Peter.2.7')]);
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
let focusT=0, focusOn=null, breakT=0; const HEAD_C={head:true}, FIG_C={fig:true}; // stable targets so the focus timer can build up
function updateScope(dt){
  $('zoom').textContent='×'+G.zoom.toFixed(1); if(G.area!=='hall'){ return; }
  camera.getWorldDirection(fwd); let best=null, bd=1e9;
  const cands=hall.clues.filter(c=>c.m.visible).map(c=>({o:c.m,c})); cands.push({o:hall.head,c:HEAD_C}); if(hall.fig.visible) cands.push({o:hall.fig,c:FIG_C});
  let headAim=false;
  for(const k of cands){ k.o.getWorldPosition(tmpV); if(k.c.fig) tmpV.y=1.4; const dist=tmpV.distanceTo(camera.position); tmpV.sub(camera.position).normalize(); const ang=Math.acos(clamp(tmpV.dot(fwd),-1,1));
    const lim = k.c.head ? Math.max(.04, Math.atan(.3/dist)*1.7) : Math.max(.015, Math.atan(.3/dist)*1.2); const need = k.c.head ? 2.5 : clamp(dist/2.2,1.5,8);
    if(k.c.head && ang<lim) headAim=true;
    if(ang<lim && G.zoom>=need && ang<bd){ bd=ang; best=k.c; } }
  // aimed at the glowing stone but not zoomed in enough yet: say so at once
  if(headAim && !best && G.merged && allDone()){ const now=performance.now(); if(now-(updateScope._zh||-1e9)>6000){ updateScope._zh=now;
    ui.toast(byInput('The stone at the head of the corner. Zoom in closer (scroll or E) and hold it in the glass…','The stone at the head of the corner. Zoom in closer (hold ▸) and hold it in the glass…'),5000); } }
  if(best!==focusOn){ focusOn=best; focusT=0; } else focusT+=dt;
  if(best && focusT>.5 && !best._shown){ best._shown=true; setTimeout(()=>best._shown=false,6000);
    if(best.fig) { ui.toast('A cloaked figure. It is holding something heavy, rough, unshaped. A stone.',5000); Audio.whisper(); }
    else if(best.head){ ui.toast(allDone()&&G.merged ? 'The stone at the head of the corner. Uncut. Hold it in the glass…' : 'High in the corner, one stone left rough. The builders passed it over.',5000); }
    else ui.toast(`“${best.text}”${best.ref?`<br><span class="ref">${best.ref}</span>`:''}`,6000); }
  if(best&&best.head&&allDone()&&G.merged){ breakT+=dt; if(breakT>2.4) beginEnding(); } else breakT=Math.max(0,breakT-dt);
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
  kMat.uniforms.uFold.value = 12;
  const kh=$('kh'); const name=kh.querySelector('.n'), ref=kh.querySelector('.r'), bar=kh.querySelector('i');
  if(lock>.5 && G.area==='hall'){ name.textContent = (best.id!=='merge'&&G.done[best.id]) ? best.name+' · SEEN' : best.name; ref.textContent=best.ref; }
  else { name.textContent=''; ref.textContent= G.area==='hall' ? touchText('scroll or Q/E to turn') : ''; }
  if(lock>.85 && avail){ kHold+=dt; bar.style.width=Math.min(100,kHold/1.3*100)+'%';
    if(kHold>1.3 && kLockId!==best.id){ kLockId=best.id; Audio.chime(best.id==='merge'?784:494);
      if(best.id==='merge'){ if(G.merged) ui.toast(byInput('Already one stone. Lower the kaleidoscope, draw out the telescope (T), and look high in the corner of the hallway bend for the glowing stone.','Already one stone. Lower the kaleidoscope, tap SCOPE, and look high in the corner of the hallway bend for the glowing stone.'),8000);
        else { G.merged=true; ui.hud(); ui.toast(byInput('The four patterns fold into one stone. Lower the kaleidoscope, draw out the telescope (T), and look high in the corner of the hallway bend for the glowing stone.','The four patterns fold into one stone. Lower the kaleidoscope, tap SCOPE, and look high in the corner of the hallway bend for the glowing stone.'),10000); } }
      else { G.attuned=best.id; ui.hud(); applyLoop(G.loop); ui.toast(`The pattern holds: ${best.name}. The door at the end of the hall leads there now.`,6000); } } }
  else { kHold=0; bar.style.width='0%'; if(lock<.3) kLockId=null; }
}


/* ---------------- main loop ---------------- */
const clock=new THREE.Clock(); const mv=new THREE.Vector3();
function frame(){
  requestAnimationFrame(frame);
  const rawDt=Math.min(clock.getDelta(),.25), dt=Math.min(rawDt,.05), t=clock.elapsedTime;
  adaptRes(rawDt);
  // movement
  if(G.area!=='title' && !G.frozen && !G.scrollOpen && !G.choosing){
    let f=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)-touch.mz, s=(keys.KeyD?1:0)-(keys.KeyA?1:0)+touch.mx;
    { const tr=(keys.ArrowRight||keys.KeyL?1:0)-(keys.ArrowLeft||keys.KeyJ?1:0); if(tr) player.yaw-=tr*rawDt*(G.mode==='scope'?.6/G.zoom:1.9); }
    if(G.mode==='kaleido'){ f*=.3; s*=.3; }
    let sp=(keys.ShiftLeft||keys.ShiftRight?4.4:2.5)*(G.area==='hall'?.9:1);
    if(touch.move){ const tm=Math.hypot(touch.mx,touch.mz); if(tm>.75) sp=lerp(sp, G.area==='hall'?2.7:3.6, Math.min(1,(tm-.75)/.25)); }
    const L=Math.hypot(f,s); if(L>1){ f/=L; s/=L; }
    // walking speed is independent of the frame rate (sub-stepped so collisions stay exact on slow machines)
    if(L>.01 && G.walk){ const cy=Math.cos(player.yaw), sy=Math.sin(player.yaw); const n=Math.max(1,Math.ceil(rawDt/.05)), h=rawDt/n;
      for(let i=0;i<n;i++){ const dx=(-sy*f+cy*s)*sp*h, dz=(-cy*f-sy*s)*sp*h;
        if(G.walk(player.pos.x+dx,player.pos.z)) player.pos.x+=dx; if(G.walk(player.pos.x,player.pos.z+dz)) player.pos.z+=dz; }
      player.bob+=Math.min(rawDt,.1)*sp*2.4; }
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
  if(G.sky){ G.sky.position.copy(camera.position); G.sky.userData.u.uTime.value=t; } if(G.fx) for(const f of G.fx) f(dt,t); if(G.figs) for(const f of G.figs) if(f.visible) f.userData.anim(t); if(G.area==='hall' && hall.fig.visible) hall.fig.userData.anim(t);
  // interaction prompt
  { let it=null; if(G.mode==='walk' && !G.frozen && !G.choosing){ it=currentTarget(); ui.prompt(it ? it.label : ''); } else ui.prompt('');
    if(isTouch){ const hl=!!it; if(hl!==frame._hl){ frame._hl=hl; const ub=document.querySelector('#touch button[data-k=use]'); if(ub) ub.classList.toggle('hl',hl); }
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
  enterHall(); G.loop=0; applyLoop(0); ui.hud(); focusGame(); await fade(0,1400);
  focusGame(); if(!document.pointerLockElement) lockPointer();
  await narrate([{lab:'',title:'Stoned',text:'A hallway of stone. A heartbeat that is not quite yours. At the far end, a door.'}]);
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
  $('ctl').innerHTML = isTouch ? 'Left side: drag to walk · right side: drag to look<br>USE · KALEID (kaleidoscope) · SCOPE (telescope) · TURN ◂ ▸ turns or zooms<br>NEXT continues the text · 1 / 2 choose · headphones recommended'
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
window.STONED = { G, player, camera, hall, start, startVision, beginEnding, setMode, takeScope, enterHall, applyLoop, openScroll, closeScroll, narrClear,
  lookAt(x,y,z){ const c=camera.position; const dx=x-c.x, dy=y-c.y, dz=z-c.z; player.yaw=Math.atan2(-dx,-dz); player.pitch=Math.atan2(dy,Math.hypot(dx,dz)); },
  look(yaw,pitch){ player.yaw=yaw; player.pitch=pitch; }, at(x,z){ player.pos.set(x,0,z); }, data:DATA, scrollPages };
