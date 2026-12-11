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
    const R0=Math.min(W,H)*.5*.86, R1=Math.min(W,H)*.5; c.translate(W/2,H/2); const seg=Math.PI/6, half=seg/2;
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
