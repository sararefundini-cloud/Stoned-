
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
      case 'mildew': { const k=.62+f*.16; r=k*1.04; g=k*.99; b=k*.9; h=.55+f*.3; ro=.92;
        // thin downward mold in the cracks: deep moss green or rust red, darker in the fissure (Lev 14:37)
        const crack=Math.min(
          Math.abs((u*3+N.fbm(u*1.2,v*.4,P,3)*.25)%1-.5)*2,
          Math.abs((u*5.2+N.fbm(u*2,v*.8+4,P,3)*.2)%1-.5)*2);
        const seep=Math.max(0, 1-smooth(.0,.16,crack)) * (0.35+N.fbm(u*2,v*6,P,3)*.65) * (v*.85+.2);
        if(seep>.05){ const red=N.n2(u*.7+2,v*.2,P)>.5; const t=Math.min(1,seep*1.4);
          const core=t*t; // darker in the crack
          r=lerp(r, red?lerp(.16,.50,1-core):lerp(.05,.20,1-core), t);
          g=lerp(g, red?lerp(.06,.24,1-core):lerp(.08,.32,1-core), t);
          b=lerp(b, red?lerp(.04,.14,1-core):lerp(.04,.12,1-core), t);
          h-=t*.35; ro=lerp(ro,.98,t); }
        break; }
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
