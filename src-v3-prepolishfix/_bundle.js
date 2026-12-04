(()=>{var Sa=(n,t,e)=>()=>{if(e)throw e[0];try{return n&&(t=n(n=0)),t}catch(i){throw e=[i],i}};var Od=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function jn(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]).toLowerCase()}function Ve(n,t,e){return Math.max(t,Math.min(e,n))}function Of(n,t){return(n%t+t)%t}function Da(n,t,e){return(1-e)*n+e*t}function vh(n){return(n&n-1)===0&&n!==0}function gc(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Jn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ce(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}function Pu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function To(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ff(){let n=To("canvas");return n.style.display="block",n}function or(n){n in Mh||(Mh[n]=!0,console.warn(n))}function bs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Na(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function Oa(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Ao.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Ha(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Pi.fromArray(n,r);let a=s.x*Math.abs(Pi.x)+s.y*Math.abs(Pi.y)+s.z*Math.abs(Pi.z),l=t.dot(Pi),c=e.dot(Pi),h=i.dot(Pi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function Ya(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}function Kf(n,t,e,i,s,r,o,a){let l;if(t.side===Be?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Nn,a),l===null)return null;ro.copy(a),ro.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ro);return c<e.near||c>e.far?null:{distance:c,point:ro.clone(),object:n}}function oo(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,cs),n.getVertexPosition(l,ls),n.getVertexPosition(c,hs);let h=Kf(n,t,e,i,cs,ls,hs,so);if(h){s&&(eo.fromBufferAttribute(s,a),no.fromBufferAttribute(s,l),io.fromBufferAttribute(s,c),h.uv=Oi.getInterpolation(so,cs,ls,hs,eo,no,io,new nt)),r&&(eo.fromBufferAttribute(r,a),no.fromBufferAttribute(r,l),io.fromBufferAttribute(r,c),h.uv1=Oi.getInterpolation(so,cs,ls,hs,eo,no,io,new nt),h.uv2=h.uv1),o&&(Uh.fromBufferAttribute(o,a),Nh.fromBufferAttribute(o,l),Oh.fromBufferAttribute(o,c),h.normal=Oi.getInterpolation(so,cs,ls,hs,Uh,Nh,Oh,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new L,materialIndex:0};Oi.getNormal(cs,ls,hs,u.normal),h.face=u}return h}function Rs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function en(n){let t={};for(let e=0;e<n.length;e++){let i=Rs(n[e]);for(let s in i)t[s]=i[s]}return t}function jf(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Iu(n){return n.getRenderTarget()===null?n.outputColorSpace:ae.workingColorSpace}function Du(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function sp(n,t){let e=t.isWebGL2,i=new WeakMap;function s(c,h){let u=c.array,d=c.usage,f=u.byteLength,g=n.createBuffer();n.bindBuffer(h,g),n.bufferData(h,u,d),c.onUploadCallback();let x;if(u instanceof Float32Array)x=n.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)x=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=n.SHORT;else if(u instanceof Uint32Array)x=n.UNSIGNED_INT;else if(u instanceof Int32Array)x=n.INT;else if(u instanceof Int8Array)x=n.BYTE;else if(u instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,h,u){let d=h.array,f=h._updateRange,g=h.updateRanges;if(n.bindBuffer(u,c),f.count===-1&&g.length===0&&n.bufferSubData(u,0,d),g.length!==0){for(let x=0,m=g.length;x<m;x++){let p=g[x];e?n.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):n.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}f.count!==-1&&(e?n.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):n.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);h&&(n.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=i.get(c);(!d||d.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=i.get(c);if(u===void 0)i.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}function H0(n,t,e,i,s,r,o){let a=new _t(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(m,p){let v=!1,_=p.isScene===!0?p.background:null;_&&_.isTexture&&(_=(p.backgroundBlurriness>0?e:t).get(_)),_===null?x(a,l):_&&_.isColor&&(x(_,1),v=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),_&&(_.isCubeTexture||_.mapping===$o)?(h===void 0&&(h=new tt(new Ie(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:Rs(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=ae.getTransfer(_.colorSpace)!==fe,(u!==_||d!==_.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=n.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new tt(new Re(2,2),new sn({name:"BackgroundMaterial",uniforms:Rs(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=ae.getTransfer(_.colorSpace)!==fe,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function x(m,p){m.getRGB(co,Iu(n)),i.buffers.color.setClear(co.r,co.g,co.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),l=p,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,x(a,l)},render:g}}function B0(n,t,e,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},l=m(null),c=l,h=!1;function u(C,B,D,O,F){let k=!1;if(o){let X=x(O,D,B);c!==X&&(c=X,f(c.object)),k=p(C,O,D,F),k&&v(C,O,D,F)}else{let X=B.wireframe===!0;(c.geometry!==O.id||c.program!==D.id||c.wireframe!==X)&&(c.geometry=O.id,c.program=D.id,c.wireframe=X,k=!0)}F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(k||h)&&(h=!1,A(C,B,D,O),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function d(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function f(C){return i.isWebGL2?n.bindVertexArray(C):r.bindVertexArrayOES(C)}function g(C){return i.isWebGL2?n.deleteVertexArray(C):r.deleteVertexArrayOES(C)}function x(C,B,D){let O=D.wireframe===!0,F=a[C.id];F===void 0&&(F={},a[C.id]=F);let k=F[B.id];k===void 0&&(k={},F[B.id]=k);let X=k[O];return X===void 0&&(X=m(d()),k[O]=X),X}function m(C){let B=[],D=[],O=[];for(let F=0;F<s;F++)B[F]=0,D[F]=0,O[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:D,attributeDivisors:O,object:C,attributes:{},index:null}}function p(C,B,D,O){let F=c.attributes,k=B.attributes,X=0,Z=D.getAttributes();for(let K in Z)if(Z[K].location>=0){let Y=F[K],it=k[K];if(it===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(it=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(it=C.instanceColor)),Y===void 0||Y.attribute!==it||it&&Y.data!==it.data)return!0;X++}return c.attributesNum!==X||c.index!==O}function v(C,B,D,O){let F={},k=B.attributes,X=0,Z=D.getAttributes();for(let K in Z)if(Z[K].location>=0){let Y=k[K];Y===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(Y=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(Y=C.instanceColor));let it={};it.attribute=Y,Y&&Y.data&&(it.data=Y.data),F[K]=it,X++}c.attributes=F,c.attributesNum=X,c.index=O}function _(){let C=c.newAttributes;for(let B=0,D=C.length;B<D;B++)C[B]=0}function E(C){S(C,0)}function S(C,B){let D=c.newAttributes,O=c.enabledAttributes,F=c.attributeDivisors;D[C]=1,O[C]===0&&(n.enableVertexAttribArray(C),O[C]=1),F[C]!==B&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](C,B),F[C]=B)}function b(){let C=c.newAttributes,B=c.enabledAttributes;for(let D=0,O=B.length;D<O;D++)B[D]!==C[D]&&(n.disableVertexAttribArray(D),B[D]=0)}function w(C,B,D,O,F,k,X){X===!0?n.vertexAttribIPointer(C,B,D,F,k):n.vertexAttribPointer(C,B,D,O,F,k)}function A(C,B,D,O){if(i.isWebGL2===!1&&(C.isInstancedMesh||O.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();let F=O.attributes,k=D.getAttributes(),X=B.defaultAttributeValues;for(let Z in k){let K=k[Z];if(K.location>=0){let V=F[Z];if(V===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(V=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(V=C.instanceColor)),V!==void 0){let Y=V.normalized,it=V.itemSize,ut=e.get(V);if(ut===void 0)continue;let ht=ut.buffer,Rt=ut.type,Lt=ut.bytesPerElement,bt=i.isWebGL2===!0&&(Rt===n.INT||Rt===n.UNSIGNED_INT||V.gpuType===vu);if(V.isInterleavedBufferAttribute){let St=V.data,N=St.stride,lt=V.offset;if(St.isInstancedInterleavedBuffer){for(let Q=0;Q<K.locationSize;Q++)S(K.location+Q,St.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Q=0;Q<K.locationSize;Q++)E(K.location+Q);n.bindBuffer(n.ARRAY_BUFFER,ht);for(let Q=0;Q<K.locationSize;Q++)w(K.location+Q,it/K.locationSize,Rt,Y,N*Lt,(lt+it/K.locationSize*Q)*Lt,bt)}else{if(V.isInstancedBufferAttribute){for(let St=0;St<K.locationSize;St++)S(K.location+St,V.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let St=0;St<K.locationSize;St++)E(K.location+St);n.bindBuffer(n.ARRAY_BUFFER,ht);for(let St=0;St<K.locationSize;St++)w(K.location+St,it/K.locationSize,Rt,Y,it*Lt,it/K.locationSize*St*Lt,bt)}}else if(X!==void 0){let Y=X[Z];if(Y!==void 0)switch(Y.length){case 2:n.vertexAttrib2fv(K.location,Y);break;case 3:n.vertexAttrib3fv(K.location,Y);break;case 4:n.vertexAttrib4fv(K.location,Y);break;default:n.vertexAttrib1fv(K.location,Y)}}}}b()}function y(){z();for(let C in a){let B=a[C];for(let D in B){let O=B[D];for(let F in O)g(O[F].object),delete O[F];delete B[D]}delete a[C]}}function M(C){if(a[C.id]===void 0)return;let B=a[C.id];for(let D in B){let O=B[D];for(let F in O)g(O[F].object),delete O[F];delete B[D]}delete a[C.id]}function I(C){for(let B in a){let D=a[B];if(D[C.id]===void 0)continue;let O=D[C.id];for(let F in O)g(O[F].object),delete O[F];delete D[C.id]}}function z(){G(),h=!0,c!==l&&(c=l,f(c.object))}function G(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:z,resetDefaultState:G,dispose:y,releaseStatesOfGeometry:M,releaseStatesOfProgram:I,initAttributes:_,enableAttribute:E,disableUnusedAttributes:b}}function z0(n,t,e,i){let s=i.isWebGL2,r;function o(h){r=h}function a(h,u){n.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,d){if(d===0)return;let f,g;if(s)f=n,g="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](r,h,u,d),e.update(u,r,d)}function c(h,u,d){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<d;g++)this.render(h[g],u[g]);else{f.multiDrawArraysWEBGL(r,h,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=u[x];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function k0(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext!="undefined"&&n.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),p=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=d>0,E=o||t.has("OES_texture_float"),S=_&&E,b=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:v,vertexTextures:_,floatFragmentTextures:E,floatVertexTextures:S,maxSamples:b}}function V0(n){let t=this,e=null,i=0,s=!1,r=!1,o=new $n,a=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:i,_=v*4,E=p.clippingState||null;l.value=E,E=h(g,d,_,f);for(let S=0;S!==_;++S)E[S]=e[S];p.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,E=f;_!==x;++_,E+=4)o.copy(u[_]).applyMatrix4(v,a),o.normal.toArray(m,E),m[E+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function G0(n){let t=new WeakMap;function e(o,a){return a===hc?o.mapping=ws:a===uc&&(o.mapping=Ts),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===hc||a===uc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new vc(l.height/2);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}function W0(n){let t=[],e=[],i=[],s=n,r=n-_s+1+Fh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-_s?l=Fh[o-n+_s-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*f),_=new Float32Array(m*g*f),E=new Float32Array(p*g*f);for(let b=0;b<f;b++){let w=b%3*2/3-1,A=b>2?0:-1,y=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];v.set(y,x*g*b),_.set(d,m*g*b);let M=[b,b,b,b,b,b];E.set(M,p*g*b)}let S=new ze;S.setAttribute("position",new Ge(v,x)),S.setAttribute("uv",new Ge(_,m)),S.setAttribute("faceIndex",new Ge(E,p)),t.push(S),s>_s&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function zh(n,t,e){let i=new ti(n,t,e);return i.texture.mapping=$o,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function lo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function X0(n,t,e){let i=new Float32Array(Ni),s=new L(0,1,0);return new sn({name:"SphericalGaussianBlur",defines:{n:Ni,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:el(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function kh(){return new sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:el(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Vh(){return new sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:el(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function el(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function q0(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===hc||l===uc,h=l===ws||l===Ts;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new Ps(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(c&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new Ps(n));let d=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Y0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Z0(n,t,e,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],n.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let v=f.array;x=f.version;for(let _=0,E=v.length;_<E;_+=3){let S=v[_+0],b=v[_+1],w=v[_+2];d.push(S,b,b,w,w,S)}}else if(g!==void 0){let v=g.array;x=g.version;for(let _=0,E=v.length/3-1;_<E;_+=3){let S=_+0,b=_+1,w=_+2;d.push(S,b,b,w,w,S)}}else return;let m=new(Pu(d)?Do:Io)(d,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function $0(n,t,e,i){let s=i.isWebGL2,r;function o(f){r=f}let a,l;function c(f){a=f.type,l=f.bytesPerElement}function h(f,g){n.drawElements(r,g,a,f*l),e.update(g,r,1)}function u(f,g,x){if(x===0)return;let m,p;if(s)m=n,p="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,a,f*l,x),e.update(g,r,x)}function d(f,g,x){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<x;p++)this.render(f[p]/l,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,a,f,0,x);let p=0;for(let v=0;v<x;v++)p+=g[v];e.update(p,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function J0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function K0(n,t){return n[0]-t[0]}function j0(n,t){return Math.abs(t[1])-Math.abs(n[1])}function Q0(n,t,e){let i={},s=new Float32Array(8),r=new WeakMap,o=new ye,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(t.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=f!==void 0?f.length:0,x=r.get(h);if(x===void 0||x.count!==g){let C=function(){z.dispose(),r.delete(h),h.removeEventListener("dispose",C)};x!==void 0&&x.texture.dispose();let v=h.morphAttributes.position!==void 0,_=h.morphAttributes.normal!==void 0,E=h.morphAttributes.color!==void 0,S=h.morphAttributes.position||[],b=h.morphAttributes.normal||[],w=h.morphAttributes.color||[],A=0;v===!0&&(A=1),_===!0&&(A=2),E===!0&&(A=3);let y=h.attributes.position.count*A,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let I=new Float32Array(y*M*4*g),z=new Co(I,y,M,g);z.type=fi,z.needsUpdate=!0;let G=A*4;for(let B=0;B<g;B++){let D=S[B],O=b[B],F=w[B],k=y*M*4*B;for(let X=0;X<D.count;X++){let Z=X*G;v===!0&&(o.fromBufferAttribute(D,X),I[k+Z+0]=o.x,I[k+Z+1]=o.y,I[k+Z+2]=o.z,I[k+Z+3]=0),_===!0&&(o.fromBufferAttribute(O,X),I[k+Z+4]=o.x,I[k+Z+5]=o.y,I[k+Z+6]=o.z,I[k+Z+7]=0),E===!0&&(o.fromBufferAttribute(F,X),I[k+Z+8]=o.x,I[k+Z+9]=o.y,I[k+Z+10]=o.z,I[k+Z+11]=F.itemSize===4?o.w:1)}}x={count:g,texture:z,size:new nt(y,M)},r.set(h,x),h.addEventListener("dispose",C)}let m=0;for(let v=0;v<d.length;v++)m+=d[v];let p=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(n,"morphTargetBaseInfluence",p),u.getUniforms().setValue(n,"morphTargetInfluences",d),u.getUniforms().setValue(n,"morphTargetsTexture",x.texture,e),u.getUniforms().setValue(n,"morphTargetsTextureSize",x.size)}else{let f=d===void 0?0:d.length,g=i[h.id];if(g===void 0||g.length!==f){g=[];for(let _=0;_<f;_++)g[_]=[_,0];i[h.id]=g}for(let _=0;_<f;_++){let E=g[_];E[0]=_,E[1]=d[_]}g.sort(j0);for(let _=0;_<8;_++)_<f&&g[_][1]?(a[_][0]=g[_][0],a[_][1]=g[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(K0);let x=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let _=0;_<8;_++){let E=a[_],S=E[0],b=E[1];S!==Number.MAX_SAFE_INTEGER&&b?(x&&h.getAttribute("morphTarget"+_)!==x[S]&&h.setAttribute("morphTarget"+_,x[S]),m&&h.getAttribute("morphNormal"+_)!==m[S]&&h.setAttribute("morphNormal"+_,m[S]),s[_]=b,p+=b):(x&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),m&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),s[_]=0)}let v=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(n,"morphTargetBaseInfluence",v),u.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function tg(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}function Fs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Gh[s];if(r===void 0&&(r=new Float32Array(s),Gh[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function De(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ue(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ko(n,t){let e=Wh[t];e===void 0&&(e=new Int32Array(t),Wh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function eg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function ng(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;n.uniform2fv(this.addr,t),Ue(e,t)}}function ig(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;n.uniform3fv(this.addr,t),Ue(e,t)}}function sg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;n.uniform4fv(this.addr,t),Ue(e,t)}}function rg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,i))return;Yh.set(i),n.uniformMatrix2fv(this.addr,!1,Yh),Ue(e,i)}}function og(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,i))return;qh.set(i),n.uniformMatrix3fv(this.addr,!1,qh),Ue(e,i)}}function ag(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,i))return;Xh.set(i),n.uniformMatrix4fv(this.addr,!1,Xh),Ue(e,i)}}function cg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function lg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;n.uniform2iv(this.addr,t),Ue(e,t)}}function hg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;n.uniform3iv(this.addr,t),Ue(e,t)}}function ug(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;n.uniform4iv(this.addr,t),Ue(e,t)}}function dg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function fg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;n.uniform2uiv(this.addr,t),Ue(e,t)}}function pg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;n.uniform3uiv(this.addr,t),Ue(e,t)}}function mg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;n.uniform4uiv(this.addr,t),Ue(e,t)}}function gg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?Nu:Uu;e.setTexture2D(t||r,s)}function xg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Fu,s)}function yg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Hu,s)}function _g(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Ou,s)}function vg(n){switch(n){case 5126:return eg;case 35664:return ng;case 35665:return ig;case 35666:return sg;case 35674:return rg;case 35675:return og;case 35676:return ag;case 5124:case 35670:return cg;case 35667:case 35671:return lg;case 35668:case 35672:return hg;case 35669:case 35673:return ug;case 5125:return dg;case 36294:return fg;case 36295:return pg;case 36296:return mg;case 35678:case 36198:case 36298:case 36306:case 35682:return gg;case 35679:case 36299:case 36307:return xg;case 35680:case 36300:case 36308:case 36293:return yg;case 36289:case 36303:case 36311:case 36292:return _g}}function Mg(n,t){n.uniform1fv(this.addr,t)}function Eg(n,t){let e=Fs(t,this.size,2);n.uniform2fv(this.addr,e)}function bg(n,t){let e=Fs(t,this.size,3);n.uniform3fv(this.addr,e)}function Sg(n,t){let e=Fs(t,this.size,4);n.uniform4fv(this.addr,e)}function wg(n,t){let e=Fs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Tg(n,t){let e=Fs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Ag(n,t){let e=Fs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Rg(n,t){n.uniform1iv(this.addr,t)}function Cg(n,t){n.uniform2iv(this.addr,t)}function Pg(n,t){n.uniform3iv(this.addr,t)}function Lg(n,t){n.uniform4iv(this.addr,t)}function Ig(n,t){n.uniform1uiv(this.addr,t)}function Dg(n,t){n.uniform2uiv(this.addr,t)}function Ug(n,t){n.uniform3uiv(this.addr,t)}function Ng(n,t){n.uniform4uiv(this.addr,t)}function Og(n,t,e){let i=this.cache,s=t.length,r=Ko(e,s);De(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Uu,r[o])}function Fg(n,t,e){let i=this.cache,s=t.length,r=Ko(e,s);De(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Fu,r[o])}function Hg(n,t,e){let i=this.cache,s=t.length,r=Ko(e,s);De(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Hu,r[o])}function Bg(n,t,e){let i=this.cache,s=t.length,r=Ko(e,s);De(i,r)||(n.uniform1iv(this.addr,r),Ue(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ou,r[o])}function zg(n){switch(n){case 5126:return Mg;case 35664:return Eg;case 35665:return bg;case 35666:return Sg;case 35674:return wg;case 35675:return Tg;case 35676:return Ag;case 5124:case 35670:return Rg;case 35667:case 35671:return Cg;case 35668:case 35672:return Pg;case 35669:case 35673:return Lg;case 5125:return Ig;case 36294:return Dg;case 36295:return Ug;case 36296:return Ng;case 35678:case 36198:case 36298:case 36306:case 35682:return Og;case 35679:case 36299:case 36307:return Fg;case 35680:case 36300:case 36308:case 36293:return Hg;case 36289:case 36303:case 36311:case 36292:return Bg}}function Zh(n,t){n.seq.push(t),n.map[t.id]=t}function kg(n,t,e){let i=n.name,s=i.length;for(ec.lastIndex=0;;){let r=ec.exec(i),o=ec.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Zh(e,c===void 0?new Mc(a,n,t):new Ec(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new bc(a),Zh(e,u)),e=u}}}function $h(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}function Wg(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function Xg(n){let t=ae.getPrimaries(ae.workingColorSpace),e=ae.getPrimaries(n),i;switch(t===e?i="":t===So&&e===bo?i="LinearDisplayP3ToLinearSRGB":t===bo&&e===So&&(i="LinearSRGBToLinearDisplayP3"),n){case Qn:case Jo:return[i,"LinearTransferOETF"];case pe:case tl:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Jh(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Wg(n.getShaderSource(t),o)}else return s}function qg(n,t){let e=Xg(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Yg(n,t){let e;switch(t){case df:e="Linear";break;case ff:e="Reinhard";break;case pf:e="OptimizedCineon";break;case jc:e="ACESFilmic";break;case gf:e="AgX";break;case mf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Zg(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(vs).join(`
`)}function $g(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(vs).join(`
`)}function Jg(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Kg(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function vs(n){return n!==""}function Kh(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function jh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Sc(n){return n.replace(jg,tx)}function tx(n,t){let e=Yt[t];if(e===void 0){let i=Qg.get(t);if(i!==void 0)e=Yt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Sc(e)}function Qh(n){return n.replace(ex,nx)}function nx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tu(n){let t="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function ix(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===xu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Bd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Zn&&(t="SHADOWMAP_TYPE_VSM"),t}function sx(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ws:case Ts:t="ENVMAP_TYPE_CUBE";break;case $o:t="ENVMAP_TYPE_CUBE_UV";break}return t}function rx(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ts&&(t="ENVMAP_MODE_REFRACTION"),t}function ox(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case yu:t="ENVMAP_BLENDING_MULTIPLY";break;case hf:t="ENVMAP_BLENDING_MIX";break;case uf:t="ENVMAP_BLENDING_ADD";break}return t}function ax(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function cx(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=ix(e),c=sx(e),h=rx(e),u=ox(e),d=ax(e),f=e.isWebGL2?"":Zg(e),g=$g(e),x=Jg(r),m=s.createProgram(),p,v,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(vs).join(`
`),p.length>0&&(p+=`
`),v=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(vs).join(`
`),v.length>0&&(v+=`
`)):(p=[tu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vs).join(`
`),v=[f,tu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mi?"#define TONE_MAPPING":"",e.toneMapping!==mi?Yt.tonemapping_pars_fragment:"",e.toneMapping!==mi?Yg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,qg("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vs).join(`
`)),o=Sc(o),o=Kh(o,e),o=jh(o,e),a=Sc(a),a=Kh(a,e),a=jh(a,e),o=Qh(o),a=Qh(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,v=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===_h?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let E=_+p+o,S=_+v+a,b=$h(s,s.VERTEX_SHADER,E),w=$h(s,s.FRAGMENT_SHADER,S);s.attachShader(m,b),s.attachShader(m,w),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function A(z){if(n.debug.checkShaderErrors){let G=s.getProgramInfoLog(m).trim(),C=s.getShaderInfoLog(b).trim(),B=s.getShaderInfoLog(w).trim(),D=!0,O=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,b,w);else{let F=Jh(s,b,"vertex"),k=Jh(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+G+`
`+F+`
`+k)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(C===""||B==="")&&(O=!1);O&&(z.diagnostics={runnable:D,programLog:G,vertexShader:{log:C,prefix:p},fragmentShader:{log:B,prefix:v}})}s.deleteShader(b),s.deleteShader(w),y=new Ss(s,m),M=Kg(s,m)}let y;this.getUniforms=function(){return y===void 0&&A(this),y};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,Vg)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=w,this}function hx(n,t,e,i,s,r,o){let a=new dr,l=new wc,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return y===0?"uv":`uv${y}`}function m(y,M,I,z,G){let C=z.fog,B=G.geometry,D=y.isMeshStandardMaterial?z.environment:null,O=(y.isMeshStandardMaterial?e:t).get(y.envMap||D),F=O&&O.mapping===$o?O.image.height:null,k=g[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let X=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Z=X!==void 0?X.length:0,K=0;B.morphAttributes.position!==void 0&&(K=1),B.morphAttributes.normal!==void 0&&(K=2),B.morphAttributes.color!==void 0&&(K=3);let V,Y,it,ut;if(k){let je=Un[k];V=je.vertexShader,Y=je.fragmentShader}else V=y.vertexShader,Y=y.fragmentShader,l.update(y),it=l.getVertexShaderID(y),ut=l.getFragmentShaderID(y);let ht=n.getRenderTarget(),Rt=G.isInstancedMesh===!0,Lt=G.isBatchedMesh===!0,bt=!!y.map,St=!!y.matcap,N=!!O,lt=!!y.aoMap,Q=!!y.lightMap,ct=!!y.bumpMap,et=!!y.normalMap,vt=!!y.displacementMap,pt=!!y.emissiveMap,R=!!y.metalnessMap,T=!!y.roughnessMap,q=y.anisotropy>0,at=y.clearcoat>0,rt=y.iridescence>0,st=y.sheen>0,At=y.transmission>0,mt=q&&!!y.anisotropyMap,Et=at&&!!y.clearcoatMap,Ut=at&&!!y.clearcoatNormalMap,Wt=at&&!!y.clearcoatRoughnessMap,ot=rt&&!!y.iridescenceMap,ie=rt&&!!y.iridescenceThicknessMap,Qt=st&&!!y.sheenColorMap,Vt=st&&!!y.sheenRoughnessMap,Dt=!!y.specularMap,wt=!!y.specularColorMap,qt=!!y.specularIntensityMap,se=At&&!!y.transmissionMap,Se=At&&!!y.thicknessMap,$t=!!y.gradientMap,dt=!!y.alphaMap,H=y.alphaTest>0,xt=!!y.alphaHash,yt=!!y.extensions,Bt=!!B.attributes.uv1,Nt=!!B.attributes.uv2,he=!!B.attributes.uv3,ue=mi;return y.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(ue=n.toneMapping),{isWebGL2:h,shaderID:k,shaderType:y.type,shaderName:y.name,vertexShader:V,fragmentShader:Y,defines:y.defines,customVertexShaderID:it,customFragmentShaderID:ut,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Lt,instancing:Rt,instancingColor:Rt&&G.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:ht===null?n.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Qn,map:bt,matcap:St,envMap:N,envMapMode:N&&O.mapping,envMapCubeUVHeight:F,aoMap:lt,lightMap:Q,bumpMap:ct,normalMap:et,displacementMap:d&&vt,emissiveMap:pt,normalMapObjectSpace:et&&y.normalMapType===Rf,normalMapTangentSpace:et&&y.normalMapType===Ru,metalnessMap:R,roughnessMap:T,anisotropy:q,anisotropyMap:mt,clearcoat:at,clearcoatMap:Et,clearcoatNormalMap:Ut,clearcoatRoughnessMap:Wt,iridescence:rt,iridescenceMap:ot,iridescenceThicknessMap:ie,sheen:st,sheenColorMap:Qt,sheenRoughnessMap:Vt,specularMap:Dt,specularColorMap:wt,specularIntensityMap:qt,transmission:At,transmissionMap:se,thicknessMap:Se,gradientMap:$t,opaque:y.transparent===!1&&y.blending===Es,alphaMap:dt,alphaTest:H,alphaHash:xt,combine:y.combine,mapUv:bt&&x(y.map.channel),aoMapUv:lt&&x(y.aoMap.channel),lightMapUv:Q&&x(y.lightMap.channel),bumpMapUv:ct&&x(y.bumpMap.channel),normalMapUv:et&&x(y.normalMap.channel),displacementMapUv:vt&&x(y.displacementMap.channel),emissiveMapUv:pt&&x(y.emissiveMap.channel),metalnessMapUv:R&&x(y.metalnessMap.channel),roughnessMapUv:T&&x(y.roughnessMap.channel),anisotropyMapUv:mt&&x(y.anisotropyMap.channel),clearcoatMapUv:Et&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:Ut&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Wt&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ot&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:Qt&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&x(y.sheenRoughnessMap.channel),specularMapUv:Dt&&x(y.specularMap.channel),specularColorMapUv:wt&&x(y.specularColorMap.channel),specularIntensityMapUv:qt&&x(y.specularIntensityMap.channel),transmissionMapUv:se&&x(y.transmissionMap.channel),thicknessMapUv:Se&&x(y.thicknessMap.channel),alphaMapUv:dt&&x(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(et||q),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,vertexUv1s:Bt,vertexUv2s:Nt,vertexUv3s:he,pointsUvs:G.isPoints===!0&&!!B.attributes.uv&&(bt||dt),fog:!!C,useFog:y.fog===!0,fogExp2:C&&C.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:G.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:K,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:ue,useLegacyLights:n._useLegacyLights,decodeVideoTexture:bt&&y.map.isVideoTexture===!0&&ae.getTransfer(y.map.colorSpace)===fe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Le,flipSided:y.side===Be,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:yt&&y.extensions.derivatives===!0,extensionFragDepth:yt&&y.extensions.fragDepth===!0,extensionDrawBuffers:yt&&y.extensions.drawBuffers===!0,extensionShaderTextureLOD:yt&&y.extensions.shaderTextureLOD===!0,extensionClipCullDistance:yt&&y.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()}}function p(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)M.push(I),M.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(v(M,y),_(M,y),M.push(n.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function v(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function _(y,M){a.disableAll(),M.isWebGL2&&a.enable(0),M.supportsVertexTextures&&a.enable(1),M.instancing&&a.enable(2),M.instancingColor&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.skinning&&a.enable(4),M.morphTargets&&a.enable(5),M.morphNormals&&a.enable(6),M.morphColors&&a.enable(7),M.premultipliedAlpha&&a.enable(8),M.shadowMapEnabled&&a.enable(9),M.useLegacyLights&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),y.push(a.mask)}function E(y){let M=g[y.type],I;if(M){let z=Un[M];I=Qf.clone(z.uniforms)}else I=y.uniforms;return I}function S(y,M){let I;for(let z=0,G=c.length;z<G;z++){let C=c[z];if(C.cacheKey===M){I=C,++I.usedTimes;break}}return I===void 0&&(I=new cx(n,M,y,r),c.push(I)),I}function b(y){if(--y.usedTimes===0){let M=c.indexOf(y);c[M]=c[c.length-1],c.pop(),y.destroy()}}function w(y){l.remove(y)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:E,acquireProgram:S,releaseProgram:b,releaseShaderCache:w,programs:c,dispose:A}}function ux(){let n=new WeakMap;function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function e(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function dx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function eu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function nu(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,f,g,x,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||dx),i.length>1&&i.sort(d||eu),s.length>1&&s.sort(d||eu)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function fx(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new nu,n.set(i,[o])):s>=r.length?(o=new nu,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function px(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new _t};break;case"SpotLight":e={position:new L,direction:new L,color:new _t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new _t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new _t,groundColor:new _t};break;case"RectAreaLight":e={color:new _t,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function mx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}function xx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function yx(n,t){let e=new px,i=mx(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new L);let r=new L,o=new re,a=new re;function l(h,u){let d=0,f=0,g=0;for(let z=0;z<9;z++)s.probe[z].set(0,0,0);let x=0,m=0,p=0,v=0,_=0,E=0,S=0,b=0,w=0,A=0,y=0;h.sort(xx);let M=u===!0?Math.PI:1;for(let z=0,G=h.length;z<G;z++){let C=h[z],B=C.color,D=C.intensity,O=C.distance,F=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)d+=B.r*D*M,f+=B.g*D*M,g+=B.b*D*M;else if(C.isLightProbe){for(let k=0;k<9;k++)s.probe[k].addScaledVector(C.sh.coefficients[k],D);y++}else if(C.isDirectionalLight){let k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity*M),C.castShadow){let X=C.shadow,Z=i.get(C);Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,s.directionalShadow[x]=Z,s.directionalShadowMap[x]=F,s.directionalShadowMatrix[x]=C.shadow.matrix,E++}s.directional[x]=k,x++}else if(C.isSpotLight){let k=e.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(B).multiplyScalar(D*M),k.distance=O,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,s.spot[p]=k;let X=C.shadow;if(C.map&&(s.spotLightMap[w]=C.map,w++,X.updateMatrices(C),C.castShadow&&A++),s.spotLightMatrix[p]=X.matrix,C.castShadow){let Z=i.get(C);Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,s.spotShadow[p]=Z,s.spotShadowMap[p]=F,b++}p++}else if(C.isRectAreaLight){let k=e.get(C);k.color.copy(B).multiplyScalar(D),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),s.rectArea[v]=k,v++}else if(C.isPointLight){let k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity*M),k.distance=C.distance,k.decay=C.decay,C.castShadow){let X=C.shadow,Z=i.get(C);Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,Z.shadowCameraNear=X.camera.near,Z.shadowCameraFar=X.camera.far,s.pointShadow[m]=Z,s.pointShadowMap[m]=F,s.pointShadowMatrix[m]=C.shadow.matrix,S++}s.point[m]=k,m++}else if(C.isHemisphereLight){let k=e.get(C);k.skyColor.copy(C.color).multiplyScalar(D*M),k.groundColor.copy(C.groundColor).multiplyScalar(D*M),s.hemi[_]=k,_++}}v>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ft.LTC_FLOAT_1,s.rectAreaLTC2=ft.LTC_FLOAT_2):(s.rectAreaLTC1=ft.LTC_HALF_1,s.rectAreaLTC2=ft.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ft.LTC_FLOAT_1,s.rectAreaLTC2=ft.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=ft.LTC_HALF_1,s.rectAreaLTC2=ft.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=f,s.ambient[2]=g;let I=s.hash;(I.directionalLength!==x||I.pointLength!==m||I.spotLength!==p||I.rectAreaLength!==v||I.hemiLength!==_||I.numDirectionalShadows!==E||I.numPointShadows!==S||I.numSpotShadows!==b||I.numSpotMaps!==w||I.numLightProbes!==y)&&(s.directional.length=x,s.spot.length=p,s.rectArea.length=v,s.point.length=m,s.hemi.length=_,s.directionalShadow.length=E,s.directionalShadowMap.length=E,s.pointShadow.length=S,s.pointShadowMap.length=S,s.spotShadow.length=b,s.spotShadowMap.length=b,s.directionalShadowMatrix.length=E,s.pointShadowMatrix.length=S,s.spotLightMatrix.length=b+w-A,s.spotLightMap.length=w,s.numSpotLightShadowsWithMaps=A,s.numLightProbes=y,I.directionalLength=x,I.pointLength=m,I.spotLength=p,I.rectAreaLength=v,I.hemiLength=_,I.numDirectionalShadows=E,I.numPointShadows=S,I.numSpotShadows=b,I.numSpotMaps=w,I.numLightProbes=y,s.version=gx++)}function c(h,u){let d=0,f=0,g=0,x=0,m=0,p=u.matrixWorldInverse;for(let v=0,_=h.length;v<_;v++){let E=h[v];if(E.isDirectionalLight){let S=s.directional[d];S.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(p),d++}else if(E.isSpotLight){let S=s.spot[g];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(p),g++}else if(E.isRectAreaLight){let S=s.rectArea[x];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(p),a.identity(),o.copy(E.matrixWorld),o.premultiply(p),a.extractRotation(o),S.halfWidth.set(E.width*.5,0,0),S.halfHeight.set(0,E.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(E.isPointLight){let S=s.point[f];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(p),f++}else if(E.isHemisphereLight){let S=s.hemi[m];S.direction.setFromMatrixPosition(E.matrixWorld),S.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:s}}function iu(n,t){let e=new yx(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function o(u){i.push(u)}function a(u){s.push(u)}function l(u){e.setup(i,u)}function c(u){e.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function _x(n,t){let e=new WeakMap;function i(r,o=0){let a=e.get(r),l;return a===void 0?(l=new iu(n,t),e.set(r,[l])):o>=a.length?(l=new iu(n,t),a.push(l)):l=a[o],l}function s(){e=new WeakMap}return{get:i,dispose:s}}function Ex(n,t,e){let i=new fr,s=new nt,r=new nt,o=new ye,a=new Ac({depthPacking:Af}),l=new Rc,c={},h=e.maxTextureSize,u={[Nn]:Be,[Be]:Nn,[Le]:Le},d=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:vx,fragmentShader:Mx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new ze;g.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new tt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xu;let p=this.type;this.render=function(b,w,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let y=n.getRenderTarget(),M=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),z=n.state;z.setBlending(pi),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let G=p!==Zn&&this.type===Zn,C=p===Zn&&this.type!==Zn;for(let B=0,D=b.length;B<D;B++){let O=b[B],F=O.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let k=F.getFrameExtents();if(s.multiply(k),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,F.mapSize.y=r.y)),F.map===null||G===!0||C===!0){let Z=this.type!==Zn?{minFilter:nn,magFilter:nn}:{};F.map!==null&&F.map.dispose(),F.map=new ti(s.x,s.y,Z),F.map.texture.name=O.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();let X=F.getViewportCount();for(let Z=0;Z<X;Z++){let K=F.getViewport(Z);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),z.viewport(o),F.updateMatrices(O,Z),i=F.getFrustum(),E(w,A,F.camera,O,this.type)}F.isPointLightShadow!==!0&&this.type===Zn&&v(F,A),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(y,M,I)};function v(b,w){let A=t.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new ti(s.x,s.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(w,null,A,d,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(w,null,A,f,x,null)}function _(b,w,A,y){let M=null,I=A.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)M=I;else if(M=A.isPointLight===!0?l:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let z=M.uuid,G=w.uuid,C=c[z];C===void 0&&(C={},c[z]=C);let B=C[G];B===void 0&&(B=M.clone(),C[G]=B,w.addEventListener("dispose",S)),M=B}if(M.visible=w.visible,M.wireframe=w.wireframe,y===Zn?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:u[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let z=n.properties.get(M);z.light=A}return M}function E(b,w,A,y,M){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===Zn)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,b.matrixWorld);let G=t.update(b),C=b.material;if(Array.isArray(C)){let B=G.groups;for(let D=0,O=B.length;D<O;D++){let F=B[D],k=C[F.materialIndex];if(k&&k.visible){let X=_(b,k,y,M);b.onBeforeShadow(n,b,w,A,G,X,F),n.renderBufferDirect(A,null,G,X,b,F),b.onAfterShadow(n,b,w,A,G,X,F)}}}else if(C.visible){let B=_(b,C,y,M);b.onBeforeShadow(n,b,w,A,G,B,null),n.renderBufferDirect(A,null,G,B,b,null),b.onAfterShadow(n,b,w,A,G,B,null)}}let z=b.children;for(let G=0,C=z.length;G<C;G++)E(z[G],w,A,y,M)}function S(b){b.target.removeEventListener("dispose",S);for(let A in c){let y=c[A],M=b.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}function bx(n,t,e){let i=e.isWebGL2;function s(){let H=!1,xt=new ye,yt=null,Bt=new ye(0,0,0,0);return{setMask:function(Nt){yt!==Nt&&!H&&(n.colorMask(Nt,Nt,Nt,Nt),yt=Nt)},setLocked:function(Nt){H=Nt},setClear:function(Nt,he,ue,Oe,je){je===!0&&(Nt*=Oe,he*=Oe,ue*=Oe),xt.set(Nt,he,ue,Oe),Bt.equals(xt)===!1&&(n.clearColor(Nt,he,ue,Oe),Bt.copy(xt))},reset:function(){H=!1,yt=null,Bt.set(-1,0,0,0)}}}function r(){let H=!1,xt=null,yt=null,Bt=null;return{setTest:function(Nt){Nt?Lt(n.DEPTH_TEST):bt(n.DEPTH_TEST)},setMask:function(Nt){xt!==Nt&&!H&&(n.depthMask(Nt),xt=Nt)},setFunc:function(Nt){if(yt!==Nt){switch(Nt){case nf:n.depthFunc(n.NEVER);break;case sf:n.depthFunc(n.ALWAYS);break;case rf:n.depthFunc(n.LESS);break;case _o:n.depthFunc(n.LEQUAL);break;case of:n.depthFunc(n.EQUAL);break;case af:n.depthFunc(n.GEQUAL);break;case cf:n.depthFunc(n.GREATER);break;case lf:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}yt=Nt}},setLocked:function(Nt){H=Nt},setClear:function(Nt){Bt!==Nt&&(n.clearDepth(Nt),Bt=Nt)},reset:function(){H=!1,xt=null,yt=null,Bt=null}}}function o(){let H=!1,xt=null,yt=null,Bt=null,Nt=null,he=null,ue=null,Oe=null,je=null;return{setTest:function(de){H||(de?Lt(n.STENCIL_TEST):bt(n.STENCIL_TEST))},setMask:function(de){xt!==de&&!H&&(n.stencilMask(de),xt=de)},setFunc:function(de,Qe,Dn){(yt!==de||Bt!==Qe||Nt!==Dn)&&(n.stencilFunc(de,Qe,Dn),yt=de,Bt=Qe,Nt=Dn)},setOp:function(de,Qe,Dn){(he!==de||ue!==Qe||Oe!==Dn)&&(n.stencilOp(de,Qe,Dn),he=de,ue=Qe,Oe=Dn)},setLocked:function(de){H=de},setClear:function(de){je!==de&&(n.clearStencil(de),je=de)},reset:function(){H=!1,xt=null,yt=null,Bt=null,Nt=null,he=null,ue=null,Oe=null,je=null}}}let a=new s,l=new r,c=new o,h=new WeakMap,u=new WeakMap,d={},f={},g=new WeakMap,x=[],m=null,p=!1,v=null,_=null,E=null,S=null,b=null,w=null,A=null,y=new _t(0,0,0),M=0,I=!1,z=null,G=null,C=null,B=null,D=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,k=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(X)[1]),F=k>=1):X.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),F=k>=2);let Z=null,K={},V=n.getParameter(n.SCISSOR_BOX),Y=n.getParameter(n.VIEWPORT),it=new ye().fromArray(V),ut=new ye().fromArray(Y);function ht(H,xt,yt,Bt){let Nt=new Uint8Array(4),he=n.createTexture();n.bindTexture(H,he),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ue=0;ue<yt;ue++)i&&(H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY)?n.texImage3D(xt,0,n.RGBA,1,1,Bt,0,n.RGBA,n.UNSIGNED_BYTE,Nt):n.texImage2D(xt+ue,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Nt);return he}let Rt={};Rt[n.TEXTURE_2D]=ht(n.TEXTURE_2D,n.TEXTURE_2D,1),Rt[n.TEXTURE_CUBE_MAP]=ht(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Rt[n.TEXTURE_2D_ARRAY]=ht(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Rt[n.TEXTURE_3D]=ht(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Lt(n.DEPTH_TEST),l.setFunc(_o),pt(!1),R(Hl),Lt(n.CULL_FACE),et(pi);function Lt(H){d[H]!==!0&&(n.enable(H),d[H]=!0)}function bt(H){d[H]!==!1&&(n.disable(H),d[H]=!1)}function St(H,xt){return f[H]!==xt?(n.bindFramebuffer(H,xt),f[H]=xt,i&&(H===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=xt),H===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=xt)),!0):!1}function N(H,xt){let yt=x,Bt=!1;if(H)if(yt=g.get(xt),yt===void 0&&(yt=[],g.set(xt,yt)),H.isWebGLMultipleRenderTargets){let Nt=H.texture;if(yt.length!==Nt.length||yt[0]!==n.COLOR_ATTACHMENT0){for(let he=0,ue=Nt.length;he<ue;he++)yt[he]=n.COLOR_ATTACHMENT0+he;yt.length=Nt.length,Bt=!0}}else yt[0]!==n.COLOR_ATTACHMENT0&&(yt[0]=n.COLOR_ATTACHMENT0,Bt=!0);else yt[0]!==n.BACK&&(yt[0]=n.BACK,Bt=!0);Bt&&(e.isWebGL2?n.drawBuffers(yt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(yt))}function lt(H){return m!==H?(n.useProgram(H),m=H,!0):!1}let Q={[Ui]:n.FUNC_ADD,[kd]:n.FUNC_SUBTRACT,[Vd]:n.FUNC_REVERSE_SUBTRACT};if(i)Q[kl]=n.MIN,Q[Vl]=n.MAX;else{let H=t.get("EXT_blend_minmax");H!==null&&(Q[kl]=H.MIN_EXT,Q[Vl]=H.MAX_EXT)}let ct={[Gd]:n.ZERO,[Wd]:n.ONE,[Xd]:n.SRC_COLOR,[cc]:n.SRC_ALPHA,[Kd]:n.SRC_ALPHA_SATURATE,[$d]:n.DST_COLOR,[Yd]:n.DST_ALPHA,[qd]:n.ONE_MINUS_SRC_COLOR,[lc]:n.ONE_MINUS_SRC_ALPHA,[Jd]:n.ONE_MINUS_DST_COLOR,[Zd]:n.ONE_MINUS_DST_ALPHA,[jd]:n.CONSTANT_COLOR,[Qd]:n.ONE_MINUS_CONSTANT_COLOR,[tf]:n.CONSTANT_ALPHA,[ef]:n.ONE_MINUS_CONSTANT_ALPHA};function et(H,xt,yt,Bt,Nt,he,ue,Oe,je,de){if(H===pi){p===!0&&(bt(n.BLEND),p=!1);return}if(p===!1&&(Lt(n.BLEND),p=!0),H!==zd){if(H!==v||de!==I){if((_!==Ui||b!==Ui)&&(n.blendEquation(n.FUNC_ADD),_=Ui,b=Ui),de)switch(H){case Es:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case un:n.blendFunc(n.ONE,n.ONE);break;case Bl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zl:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Es:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case un:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Bl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zl:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}E=null,S=null,w=null,A=null,y.set(0,0,0),M=0,v=H,I=de}return}Nt=Nt||xt,he=he||yt,ue=ue||Bt,(xt!==_||Nt!==b)&&(n.blendEquationSeparate(Q[xt],Q[Nt]),_=xt,b=Nt),(yt!==E||Bt!==S||he!==w||ue!==A)&&(n.blendFuncSeparate(ct[yt],ct[Bt],ct[he],ct[ue]),E=yt,S=Bt,w=he,A=ue),(Oe.equals(y)===!1||je!==M)&&(n.blendColor(Oe.r,Oe.g,Oe.b,je),y.copy(Oe),M=je),v=H,I=!1}function vt(H,xt){H.side===Le?bt(n.CULL_FACE):Lt(n.CULL_FACE);let yt=H.side===Be;xt&&(yt=!yt),pt(yt),H.blending===Es&&H.transparent===!1?et(pi):et(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),l.setFunc(H.depthFunc),l.setTest(H.depthTest),l.setMask(H.depthWrite),a.setMask(H.colorWrite);let Bt=H.stencilWrite;c.setTest(Bt),Bt&&(c.setMask(H.stencilWriteMask),c.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),c.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),q(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Lt(n.SAMPLE_ALPHA_TO_COVERAGE):bt(n.SAMPLE_ALPHA_TO_COVERAGE)}function pt(H){z!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),z=H)}function R(H){H!==Fd?(Lt(n.CULL_FACE),H!==G&&(H===Hl?n.cullFace(n.BACK):H===Hd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):bt(n.CULL_FACE),G=H}function T(H){H!==C&&(F&&n.lineWidth(H),C=H)}function q(H,xt,yt){H?(Lt(n.POLYGON_OFFSET_FILL),(B!==xt||D!==yt)&&(n.polygonOffset(xt,yt),B=xt,D=yt)):bt(n.POLYGON_OFFSET_FILL)}function at(H){H?Lt(n.SCISSOR_TEST):bt(n.SCISSOR_TEST)}function rt(H){H===void 0&&(H=n.TEXTURE0+O-1),Z!==H&&(n.activeTexture(H),Z=H)}function st(H,xt,yt){yt===void 0&&(Z===null?yt=n.TEXTURE0+O-1:yt=Z);let Bt=K[yt];Bt===void 0&&(Bt={type:void 0,texture:void 0},K[yt]=Bt),(Bt.type!==H||Bt.texture!==xt)&&(Z!==yt&&(n.activeTexture(yt),Z=yt),n.bindTexture(H,xt||Rt[H]),Bt.type=H,Bt.texture=xt)}function At(){let H=K[Z];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function mt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Et(){try{n.compressedTexImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ut(){try{n.texSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Wt(){try{n.texSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ot(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ie(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Qt(){try{n.texStorage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Vt(){try{n.texStorage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Dt(){try{n.texImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function wt(){try{n.texImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function qt(H){it.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),it.copy(H))}function se(H){ut.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),ut.copy(H))}function Se(H,xt){let yt=u.get(xt);yt===void 0&&(yt=new WeakMap,u.set(xt,yt));let Bt=yt.get(H);Bt===void 0&&(Bt=n.getUniformBlockIndex(xt,H.name),yt.set(H,Bt))}function $t(H,xt){let Bt=u.get(xt).get(H);h.get(xt)!==Bt&&(n.uniformBlockBinding(xt,Bt,H.__bindingPointIndex),h.set(xt,Bt))}function dt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},Z=null,K={},f={},g=new WeakMap,x=[],m=null,p=!1,v=null,_=null,E=null,S=null,b=null,w=null,A=null,y=new _t(0,0,0),M=0,I=!1,z=null,G=null,C=null,B=null,D=null,it.set(0,0,n.canvas.width,n.canvas.height),ut.set(0,0,n.canvas.width,n.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Lt,disable:bt,bindFramebuffer:St,drawBuffers:N,useProgram:lt,setBlending:et,setMaterial:vt,setFlipSided:pt,setCullFace:R,setLineWidth:T,setPolygonOffset:q,setScissorTest:at,activeTexture:rt,bindTexture:st,unbindTexture:At,compressedTexImage2D:mt,compressedTexImage3D:Et,texImage2D:Dt,texImage3D:wt,updateUBOMapping:Se,uniformBlockBinding:$t,texStorage2D:Qt,texStorage3D:Vt,texSubImage2D:Ut,texSubImage3D:Wt,compressedTexSubImage2D:ot,compressedTexSubImage3D:ie,scissor:qt,viewport:se,reset:dt}}function Sx(n,t,e,i,s,r,o){let a=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,T){return f?new OffscreenCanvas(R,T):To("canvas")}function x(R,T,q,at){let rt=1;if((R.width>at||R.height>at)&&(rt=at/Math.max(R.width,R.height)),rt<1||T===!0)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap){let st=T?gc:Math.floor,At=st(rt*R.width),mt=st(rt*R.height);u===void 0&&(u=g(At,mt));let Et=q?g(At,mt):u;return Et.width=At,Et.height=mt,Et.getContext("2d").drawImage(R,0,0,At,mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+At+"x"+mt+")."),Et}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),R;return R}function m(R){return vh(R.width)&&vh(R.height)}function p(R){return a?!1:R.wrapS!==wn||R.wrapT!==wn||R.minFilter!==nn&&R.minFilter!==gn}function v(R,T){return R.generateMipmaps&&T&&R.minFilter!==nn&&R.minFilter!==gn}function _(R){n.generateMipmap(R)}function E(R,T,q,at,rt=!1){if(a===!1)return T;if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let st=T;if(T===n.RED&&(q===n.FLOAT&&(st=n.R32F),q===n.HALF_FLOAT&&(st=n.R16F),q===n.UNSIGNED_BYTE&&(st=n.R8)),T===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(st=n.R8UI),q===n.UNSIGNED_SHORT&&(st=n.R16UI),q===n.UNSIGNED_INT&&(st=n.R32UI),q===n.BYTE&&(st=n.R8I),q===n.SHORT&&(st=n.R16I),q===n.INT&&(st=n.R32I)),T===n.RG&&(q===n.FLOAT&&(st=n.RG32F),q===n.HALF_FLOAT&&(st=n.RG16F),q===n.UNSIGNED_BYTE&&(st=n.RG8)),T===n.RGBA){let At=rt?Eo:ae.getTransfer(at);q===n.FLOAT&&(st=n.RGBA32F),q===n.HALF_FLOAT&&(st=n.RGBA16F),q===n.UNSIGNED_BYTE&&(st=At===fe?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(st=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(st=n.RGB5_A1)}return(st===n.R16F||st===n.R32F||st===n.RG16F||st===n.RG32F||st===n.RGBA16F||st===n.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function S(R,T,q){return v(R,q)===!0||R.isFramebufferTexture&&R.minFilter!==nn&&R.minFilter!==gn?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function b(R){return R===nn||R===Gl||R===wa?n.NEAREST:n.LINEAR}function w(R){let T=R.target;T.removeEventListener("dispose",w),y(T),T.isVideoTexture&&h.delete(T)}function A(R){let T=R.target;T.removeEventListener("dispose",A),I(T)}function y(R){let T=i.get(R);if(T.__webglInit===void 0)return;let q=R.source,at=d.get(q);if(at){let rt=at[T.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&M(R),Object.keys(at).length===0&&d.delete(q)}i.remove(R)}function M(R){let T=i.get(R);n.deleteTexture(T.__webglTexture);let q=R.source,at=d.get(q);delete at[T.__cacheKey],o.memory.textures--}function I(R){let T=R.texture,q=i.get(R),at=i.get(T);if(at.__webglTexture!==void 0&&(n.deleteTexture(at.__webglTexture),o.memory.textures--),R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(q.__webglFramebuffer[rt]))for(let st=0;st<q.__webglFramebuffer[rt].length;st++)n.deleteFramebuffer(q.__webglFramebuffer[rt][st]);else n.deleteFramebuffer(q.__webglFramebuffer[rt]);q.__webglDepthbuffer&&n.deleteRenderbuffer(q.__webglDepthbuffer[rt])}else{if(Array.isArray(q.__webglFramebuffer))for(let rt=0;rt<q.__webglFramebuffer.length;rt++)n.deleteFramebuffer(q.__webglFramebuffer[rt]);else n.deleteFramebuffer(q.__webglFramebuffer);if(q.__webglDepthbuffer&&n.deleteRenderbuffer(q.__webglDepthbuffer),q.__webglMultisampledFramebuffer&&n.deleteFramebuffer(q.__webglMultisampledFramebuffer),q.__webglColorRenderbuffer)for(let rt=0;rt<q.__webglColorRenderbuffer.length;rt++)q.__webglColorRenderbuffer[rt]&&n.deleteRenderbuffer(q.__webglColorRenderbuffer[rt]);q.__webglDepthRenderbuffer&&n.deleteRenderbuffer(q.__webglDepthRenderbuffer)}if(R.isWebGLMultipleRenderTargets)for(let rt=0,st=T.length;rt<st;rt++){let At=i.get(T[rt]);At.__webglTexture&&(n.deleteTexture(At.__webglTexture),o.memory.textures--),i.remove(T[rt])}i.remove(T),i.remove(R)}let z=0;function G(){z=0}function C(){let R=z;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),z+=1,R}function B(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function D(R,T){let q=i.get(R);if(R.isVideoTexture&&vt(R),R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){let at=R.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{it(q,R,T);return}}e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+T)}function O(R,T){let q=i.get(R);if(R.version>0&&q.__version!==R.version){it(q,R,T);return}e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+T)}function F(R,T){let q=i.get(R);if(R.version>0&&q.__version!==R.version){it(q,R,T);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+T)}function k(R,T){let q=i.get(R);if(R.version>0&&q.__version!==R.version){ut(q,R,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+T)}let X={[yi]:n.REPEAT,[wn]:n.CLAMP_TO_EDGE,[dc]:n.MIRRORED_REPEAT},Z={[nn]:n.NEAREST,[Gl]:n.NEAREST_MIPMAP_NEAREST,[wa]:n.NEAREST_MIPMAP_LINEAR,[gn]:n.LINEAR,[xf]:n.LINEAR_MIPMAP_NEAREST,[hr]:n.LINEAR_MIPMAP_LINEAR},K={[Cf]:n.NEVER,[Nf]:n.ALWAYS,[Pf]:n.LESS,[Cu]:n.LEQUAL,[Lf]:n.EQUAL,[Uf]:n.GEQUAL,[If]:n.GREATER,[Df]:n.NOTEQUAL};function V(R,T,q){if(q?(n.texParameteri(R,n.TEXTURE_WRAP_S,X[T.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,X[T.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,X[T.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Z[T.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Z[T.minFilter])):(n.texParameteri(R,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(R,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(T.wrapS!==wn||T.wrapT!==wn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(R,n.TEXTURE_MAG_FILTER,b(T.magFilter)),n.texParameteri(R,n.TEXTURE_MIN_FILTER,b(T.minFilter)),T.minFilter!==nn&&T.minFilter!==gn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),T.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,K[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let at=t.get("EXT_texture_filter_anisotropic");if(T.magFilter===nn||T.minFilter!==wa&&T.minFilter!==hr||T.type===fi&&t.has("OES_texture_float_linear")===!1||a===!1&&T.type===ur&&t.has("OES_texture_half_float_linear")===!1)return;(T.anisotropy>1||i.get(T).__currentAnisotropy)&&(n.texParameterf(R,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy)}}function Y(R,T){let q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",w));let at=T.source,rt=d.get(at);rt===void 0&&(rt={},d.set(at,rt));let st=B(T);if(st!==R.__cacheKey){rt[st]===void 0&&(rt[st]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),rt[st].usedTimes++;let At=rt[R.__cacheKey];At!==void 0&&(rt[R.__cacheKey].usedTimes--,At.usedTimes===0&&M(T)),R.__cacheKey=st,R.__webglTexture=rt[st].texture}return q}function it(R,T,q){let at=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(at=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(at=n.TEXTURE_3D);let rt=Y(R,T),st=T.source;e.bindTexture(at,R.__webglTexture,n.TEXTURE0+q);let At=i.get(st);if(st.version!==At.__version||rt===!0){e.activeTexture(n.TEXTURE0+q);let mt=ae.getPrimaries(ae.workingColorSpace),Et=T.colorSpace===xn?null:ae.getPrimaries(T.colorSpace),Ut=T.colorSpace===xn||mt===Et?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let Wt=p(T)&&m(T.image)===!1,ot=x(T.image,Wt,!1,s.maxTextureSize);ot=pt(T,ot);let ie=m(ot)||a,Qt=r.convert(T.format,T.colorSpace),Vt=r.convert(T.type),Dt=E(T.internalFormat,Qt,Vt,T.colorSpace,T.isVideoTexture);V(at,T,ie);let wt,qt=T.mipmaps,se=a&&T.isVideoTexture!==!0&&Dt!==Tu,Se=At.__version===void 0||rt===!0,$t=S(T,ot,ie);if(T.isDepthTexture)Dt=n.DEPTH_COMPONENT,a?T.type===fi?Dt=n.DEPTH_COMPONENT32F:T.type===di?Dt=n.DEPTH_COMPONENT24:T.type===Fi?Dt=n.DEPTH24_STENCIL8:Dt=n.DEPTH_COMPONENT16:T.type===fi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),T.format===Hi&&Dt===n.DEPTH_COMPONENT&&T.type!==Qc&&T.type!==di&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),T.type=di,Vt=r.convert(T.type)),T.format===As&&Dt===n.DEPTH_COMPONENT&&(Dt=n.DEPTH_STENCIL,T.type!==Fi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),T.type=Fi,Vt=r.convert(T.type))),Se&&(se?e.texStorage2D(n.TEXTURE_2D,1,Dt,ot.width,ot.height):e.texImage2D(n.TEXTURE_2D,0,Dt,ot.width,ot.height,0,Qt,Vt,null));else if(T.isDataTexture)if(qt.length>0&&ie){se&&Se&&e.texStorage2D(n.TEXTURE_2D,$t,Dt,qt[0].width,qt[0].height);for(let dt=0,H=qt.length;dt<H;dt++)wt=qt[dt],se?e.texSubImage2D(n.TEXTURE_2D,dt,0,0,wt.width,wt.height,Qt,Vt,wt.data):e.texImage2D(n.TEXTURE_2D,dt,Dt,wt.width,wt.height,0,Qt,Vt,wt.data);T.generateMipmaps=!1}else se?(Se&&e.texStorage2D(n.TEXTURE_2D,$t,Dt,ot.width,ot.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,ot.width,ot.height,Qt,Vt,ot.data)):e.texImage2D(n.TEXTURE_2D,0,Dt,ot.width,ot.height,0,Qt,Vt,ot.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){se&&Se&&e.texStorage3D(n.TEXTURE_2D_ARRAY,$t,Dt,qt[0].width,qt[0].height,ot.depth);for(let dt=0,H=qt.length;dt<H;dt++)wt=qt[dt],T.format!==Tn?Qt!==null?se?e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,wt.width,wt.height,ot.depth,Qt,wt.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,dt,Dt,wt.width,wt.height,ot.depth,0,wt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?e.texSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,wt.width,wt.height,ot.depth,Qt,Vt,wt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,dt,Dt,wt.width,wt.height,ot.depth,0,Qt,Vt,wt.data)}else{se&&Se&&e.texStorage2D(n.TEXTURE_2D,$t,Dt,qt[0].width,qt[0].height);for(let dt=0,H=qt.length;dt<H;dt++)wt=qt[dt],T.format!==Tn?Qt!==null?se?e.compressedTexSubImage2D(n.TEXTURE_2D,dt,0,0,wt.width,wt.height,Qt,wt.data):e.compressedTexImage2D(n.TEXTURE_2D,dt,Dt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?e.texSubImage2D(n.TEXTURE_2D,dt,0,0,wt.width,wt.height,Qt,Vt,wt.data):e.texImage2D(n.TEXTURE_2D,dt,Dt,wt.width,wt.height,0,Qt,Vt,wt.data)}else if(T.isDataArrayTexture)se?(Se&&e.texStorage3D(n.TEXTURE_2D_ARRAY,$t,Dt,ot.width,ot.height,ot.depth),e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,Qt,Vt,ot.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,Dt,ot.width,ot.height,ot.depth,0,Qt,Vt,ot.data);else if(T.isData3DTexture)se?(Se&&e.texStorage3D(n.TEXTURE_3D,$t,Dt,ot.width,ot.height,ot.depth),e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,Qt,Vt,ot.data)):e.texImage3D(n.TEXTURE_3D,0,Dt,ot.width,ot.height,ot.depth,0,Qt,Vt,ot.data);else if(T.isFramebufferTexture){if(Se)if(se)e.texStorage2D(n.TEXTURE_2D,$t,Dt,ot.width,ot.height);else{let dt=ot.width,H=ot.height;for(let xt=0;xt<$t;xt++)e.texImage2D(n.TEXTURE_2D,xt,Dt,dt,H,0,Qt,Vt,null),dt>>=1,H>>=1}}else if(qt.length>0&&ie){se&&Se&&e.texStorage2D(n.TEXTURE_2D,$t,Dt,qt[0].width,qt[0].height);for(let dt=0,H=qt.length;dt<H;dt++)wt=qt[dt],se?e.texSubImage2D(n.TEXTURE_2D,dt,0,0,Qt,Vt,wt):e.texImage2D(n.TEXTURE_2D,dt,Dt,Qt,Vt,wt);T.generateMipmaps=!1}else se?(Se&&e.texStorage2D(n.TEXTURE_2D,$t,Dt,ot.width,ot.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,Qt,Vt,ot)):e.texImage2D(n.TEXTURE_2D,0,Dt,Qt,Vt,ot);v(T,ie)&&_(at),At.__version=st.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function ut(R,T,q){if(T.image.length!==6)return;let at=Y(R,T),rt=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+q);let st=i.get(rt);if(rt.version!==st.__version||at===!0){e.activeTexture(n.TEXTURE0+q);let At=ae.getPrimaries(ae.workingColorSpace),mt=T.colorSpace===xn?null:ae.getPrimaries(T.colorSpace),Et=T.colorSpace===xn||At===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let Ut=T.isCompressedTexture||T.image[0].isCompressedTexture,Wt=T.image[0]&&T.image[0].isDataTexture,ot=[];for(let dt=0;dt<6;dt++)!Ut&&!Wt?ot[dt]=x(T.image[dt],!1,!0,s.maxCubemapSize):ot[dt]=Wt?T.image[dt].image:T.image[dt],ot[dt]=pt(T,ot[dt]);let ie=ot[0],Qt=m(ie)||a,Vt=r.convert(T.format,T.colorSpace),Dt=r.convert(T.type),wt=E(T.internalFormat,Vt,Dt,T.colorSpace),qt=a&&T.isVideoTexture!==!0,se=st.__version===void 0||at===!0,Se=S(T,ie,Qt);V(n.TEXTURE_CUBE_MAP,T,Qt);let $t;if(Ut){qt&&se&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Se,wt,ie.width,ie.height);for(let dt=0;dt<6;dt++){$t=ot[dt].mipmaps;for(let H=0;H<$t.length;H++){let xt=$t[H];T.format!==Tn?Vt!==null?qt?e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,H,0,0,xt.width,xt.height,Vt,xt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,H,wt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,H,0,0,xt.width,xt.height,Vt,Dt,xt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,H,wt,xt.width,xt.height,0,Vt,Dt,xt.data)}}}else{$t=T.mipmaps,qt&&se&&($t.length>0&&Se++,e.texStorage2D(n.TEXTURE_CUBE_MAP,Se,wt,ot[0].width,ot[0].height));for(let dt=0;dt<6;dt++)if(Wt){qt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,ot[dt].width,ot[dt].height,Vt,Dt,ot[dt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,wt,ot[dt].width,ot[dt].height,0,Vt,Dt,ot[dt].data);for(let H=0;H<$t.length;H++){let yt=$t[H].image[dt].image;qt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,H+1,0,0,yt.width,yt.height,Vt,Dt,yt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,H+1,wt,yt.width,yt.height,0,Vt,Dt,yt.data)}}else{qt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,Vt,Dt,ot[dt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,wt,Vt,Dt,ot[dt]);for(let H=0;H<$t.length;H++){let xt=$t[H];qt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,H+1,0,0,Vt,Dt,xt.image[dt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,H+1,wt,Vt,Dt,xt.image[dt])}}}v(T,Qt)&&_(n.TEXTURE_CUBE_MAP),st.__version=rt.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function ht(R,T,q,at,rt,st){let At=r.convert(q.format,q.colorSpace),mt=r.convert(q.type),Et=E(q.internalFormat,At,mt,q.colorSpace);if(!i.get(T).__hasExternalTextures){let Wt=Math.max(1,T.width>>st),ot=Math.max(1,T.height>>st);rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?e.texImage3D(rt,st,Et,Wt,ot,T.depth,0,At,mt,null):e.texImage2D(rt,st,Et,Wt,ot,0,At,mt,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),et(T)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,rt,i.get(q).__webglTexture,0,ct(T)):(rt===n.TEXTURE_2D||rt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,at,rt,i.get(q).__webglTexture,st),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Rt(R,T,q){if(n.bindRenderbuffer(n.RENDERBUFFER,R),T.depthBuffer&&!T.stencilBuffer){let at=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(q||et(T)){let rt=T.depthTexture;rt&&rt.isDepthTexture&&(rt.type===fi?at=n.DEPTH_COMPONENT32F:rt.type===di&&(at=n.DEPTH_COMPONENT24));let st=ct(T);et(T)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,st,at,T.width,T.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,st,at,T.width,T.height)}else n.renderbufferStorage(n.RENDERBUFFER,at,T.width,T.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,R)}else if(T.depthBuffer&&T.stencilBuffer){let at=ct(T);q&&et(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,at,n.DEPTH24_STENCIL8,T.width,T.height):et(T)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at,n.DEPTH24_STENCIL8,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,R)}else{let at=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let rt=0;rt<at.length;rt++){let st=at[rt],At=r.convert(st.format,st.colorSpace),mt=r.convert(st.type),Et=E(st.internalFormat,At,mt,st.colorSpace),Ut=ct(T);q&&et(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ut,Et,T.width,T.height):et(T)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ut,Et,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Et,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Lt(R,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(T.depthTexture).__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),D(T.depthTexture,0);let at=i.get(T.depthTexture).__webglTexture,rt=ct(T);if(T.depthTexture.format===Hi)et(T)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0);else if(T.depthTexture.format===As)et(T)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function bt(R){let T=i.get(R),q=R.isWebGLCubeRenderTarget===!0;if(R.depthTexture&&!T.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");Lt(T.__webglFramebuffer,R)}else if(q){T.__webglDepthbuffer=[];for(let at=0;at<6;at++)e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[at]),T.__webglDepthbuffer[at]=n.createRenderbuffer(),Rt(T.__webglDepthbuffer[at],R,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer=n.createRenderbuffer(),Rt(T.__webglDepthbuffer,R,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function St(R,T,q){let at=i.get(R);T!==void 0&&ht(at.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&bt(R)}function N(R){let T=R.texture,q=i.get(R),at=i.get(T);R.addEventListener("dispose",A),R.isWebGLMultipleRenderTargets!==!0&&(at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture()),at.__version=T.version,o.memory.textures++);let rt=R.isWebGLCubeRenderTarget===!0,st=R.isWebGLMultipleRenderTargets===!0,At=m(R)||a;if(rt){q.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(a&&T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer[mt]=[];for(let Et=0;Et<T.mipmaps.length;Et++)q.__webglFramebuffer[mt][Et]=n.createFramebuffer()}else q.__webglFramebuffer[mt]=n.createFramebuffer()}else{if(a&&T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer=[];for(let mt=0;mt<T.mipmaps.length;mt++)q.__webglFramebuffer[mt]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(st)if(s.drawBuffers){let mt=R.texture;for(let Et=0,Ut=mt.length;Et<Ut;Et++){let Wt=i.get(mt[Et]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&R.samples>0&&et(R)===!1){let mt=st?T:[T];q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Et=0;Et<mt.length;Et++){let Ut=mt[Et];q.__webglColorRenderbuffer[Et]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[Et]);let Wt=r.convert(Ut.format,Ut.colorSpace),ot=r.convert(Ut.type),ie=E(Ut.internalFormat,Wt,ot,Ut.colorSpace,R.isXRRenderTarget===!0),Qt=ct(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Qt,ie,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,q.__webglColorRenderbuffer[Et])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),Rt(q.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(rt){e.bindTexture(n.TEXTURE_CUBE_MAP,at.__webglTexture),V(n.TEXTURE_CUBE_MAP,T,At);for(let mt=0;mt<6;mt++)if(a&&T.mipmaps&&T.mipmaps.length>0)for(let Et=0;Et<T.mipmaps.length;Et++)ht(q.__webglFramebuffer[mt][Et],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Et);else ht(q.__webglFramebuffer[mt],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);v(T,At)&&_(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(st){let mt=R.texture;for(let Et=0,Ut=mt.length;Et<Ut;Et++){let Wt=mt[Et],ot=i.get(Wt);e.bindTexture(n.TEXTURE_2D,ot.__webglTexture),V(n.TEXTURE_2D,Wt,At),ht(q.__webglFramebuffer,R,Wt,n.COLOR_ATTACHMENT0+Et,n.TEXTURE_2D,0),v(Wt,At)&&_(n.TEXTURE_2D)}e.unbindTexture()}else{let mt=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(a?mt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(mt,at.__webglTexture),V(mt,T,At),a&&T.mipmaps&&T.mipmaps.length>0)for(let Et=0;Et<T.mipmaps.length;Et++)ht(q.__webglFramebuffer[Et],R,T,n.COLOR_ATTACHMENT0,mt,Et);else ht(q.__webglFramebuffer,R,T,n.COLOR_ATTACHMENT0,mt,0);v(T,At)&&_(mt),e.unbindTexture()}R.depthBuffer&&bt(R)}function lt(R){let T=m(R)||a,q=R.isWebGLMultipleRenderTargets===!0?R.texture:[R.texture];for(let at=0,rt=q.length;at<rt;at++){let st=q[at];if(v(st,T)){let At=R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,mt=i.get(st).__webglTexture;e.bindTexture(At,mt),_(At),e.unbindTexture()}}}function Q(R){if(a&&R.samples>0&&et(R)===!1){let T=R.isWebGLMultipleRenderTargets?R.texture:[R.texture],q=R.width,at=R.height,rt=n.COLOR_BUFFER_BIT,st=[],At=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=i.get(R),Et=R.isWebGLMultipleRenderTargets===!0;if(Et)for(let Ut=0;Ut<T.length;Ut++)e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let Ut=0;Ut<T.length;Ut++){st.push(n.COLOR_ATTACHMENT0+Ut),R.depthBuffer&&st.push(At);let Wt=mt.__ignoreDepthValues!==void 0?mt.__ignoreDepthValues:!1;if(Wt===!1&&(R.depthBuffer&&(rt|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&(rt|=n.STENCIL_BUFFER_BIT)),Et&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,mt.__webglColorRenderbuffer[Ut]),Wt===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[At]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[At])),Et){let ot=i.get(T[Ut]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ot,0)}n.blitFramebuffer(0,0,q,at,0,0,q,at,rt,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,st)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Et)for(let Ut=0;Ut<T.length;Ut++){e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,mt.__webglColorRenderbuffer[Ut]);let Wt=i.get(T[Ut]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,Wt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}}function ct(R){return Math.min(s.maxSamples,R.samples)}function et(R){let T=i.get(R);return a&&R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function vt(R){let T=o.render.frame;h.get(R)!==T&&(h.set(R,T),R.update())}function pt(R,T){let q=R.colorSpace,at=R.format,rt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||R.format===pc||q!==Qn&&q!==xn&&(ae.getTransfer(q)===fe?a===!1?t.has("EXT_sRGB")===!0&&at===Tn?(R.format=pc,R.minFilter=gn,R.generateMipmaps=!1):T=Ao.sRGBToLinear(T):(at!==Tn||rt!==gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),T}this.allocateTextureUnit=C,this.resetTextureUnits=G,this.setTexture2D=D,this.setTexture2DArray=O,this.setTexture3D=F,this.setTextureCube=k,this.rebindTextures=St,this.setupRenderTarget=N,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=et}function wx(n,t,e){let i=e.isWebGL2;function s(r,o=xn){let a,l=ae.getTransfer(o);if(r===gi)return n.UNSIGNED_BYTE;if(r===Mu)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Eu)return n.UNSIGNED_SHORT_5_5_5_1;if(r===yf)return n.BYTE;if(r===_f)return n.SHORT;if(r===Qc)return n.UNSIGNED_SHORT;if(r===vu)return n.INT;if(r===di)return n.UNSIGNED_INT;if(r===fi)return n.FLOAT;if(r===ur)return i?n.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===vf)return n.ALPHA;if(r===Tn)return n.RGBA;if(r===Mf)return n.LUMINANCE;if(r===Ef)return n.LUMINANCE_ALPHA;if(r===Hi)return n.DEPTH_COMPONENT;if(r===As)return n.DEPTH_STENCIL;if(r===pc)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===bf)return n.RED;if(r===bu)return n.RED_INTEGER;if(r===Sf)return n.RG;if(r===Su)return n.RG_INTEGER;if(r===wu)return n.RGBA_INTEGER;if(r===Ta||r===Aa||r===Ra||r===Ca)if(l===fe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Ta)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Aa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ra)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ca)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Ta)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Aa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ra)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ca)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Wl||r===Xl||r===ql||r===Yl)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Wl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Xl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===ql)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Yl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Tu)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Zl||r===$l)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Zl)return l===fe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===$l)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Jl||r===Kl||r===jl||r===Ql||r===th||r===eh||r===nh||r===ih||r===sh||r===rh||r===oh||r===ah||r===ch||r===lh)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Jl)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Kl)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===jl)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Ql)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===th)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===eh)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===nh)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===ih)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===sh)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===rh)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===oh)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===ah)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===ch)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===lh)return l===fe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Pa||r===hh||r===uh)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Pa)return l===fe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===hh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===uh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===wf||r===dh||r===fh||r===ph)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Pa)return a.COMPRESSED_RED_RGTC1_EXT;if(r===dh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===fh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===ph)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Fi?i?n.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}function Ax(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Iu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,_,E){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,E)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Be&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Be&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p).envMap;if(v&&(m.envMap.value=v,m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let _=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*_,e(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),t.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Be&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Rx(n,t,e,i){let s={},r={},o=[],a=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(v,_){let E=_.program;i.uniformBlockBinding(v,E)}function c(v,_){let E=s[v.id];E===void 0&&(g(v),E=h(v),s[v.id]=E,v.addEventListener("dispose",m));let S=_.program;i.updateUBOMapping(v,S);let b=t.render.frame;r[v.id]!==b&&(d(v),r[v.id]=b)}function h(v){let _=u();v.__bindingPointIndex=_;let E=n.createBuffer(),S=v.__size,b=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,S,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,E),E}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let _=s[v.id],E=v.uniforms,S=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let b=0,w=E.length;b<w;b++){let A=Array.isArray(E[b])?E[b]:[E[b]];for(let y=0,M=A.length;y<M;y++){let I=A[y];if(f(I,b,y,S)===!0){let z=I.__offset,G=Array.isArray(I.value)?I.value:[I.value],C=0;for(let B=0;B<G.length;B++){let D=G[B],O=x(D);typeof D=="number"||typeof D=="boolean"?(I.__data[0]=D,n.bufferSubData(n.UNIFORM_BUFFER,z+C,I.__data)):D.isMatrix3?(I.__data[0]=D.elements[0],I.__data[1]=D.elements[1],I.__data[2]=D.elements[2],I.__data[3]=0,I.__data[4]=D.elements[3],I.__data[5]=D.elements[4],I.__data[6]=D.elements[5],I.__data[7]=0,I.__data[8]=D.elements[6],I.__data[9]=D.elements[7],I.__data[10]=D.elements[8],I.__data[11]=0):(D.toArray(I.__data,C),C+=O.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(v,_,E,S){let b=v.value,w=_+"_"+E;if(S[w]===void 0)return typeof b=="number"||typeof b=="boolean"?S[w]=b:S[w]=b.clone(),!0;{let A=S[w];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return S[w]=b,!0}else if(A.equals(b)===!1)return A.copy(b),!0}return!1}function g(v){let _=v.uniforms,E=0,S=16;for(let w=0,A=_.length;w<A;w++){let y=Array.isArray(_[w])?_[w]:[_[w]];for(let M=0,I=y.length;M<I;M++){let z=y[M],G=Array.isArray(z.value)?z.value:[z.value];for(let C=0,B=G.length;C<B;C++){let D=G[C],O=x(D),F=E%S;F!==0&&S-F<O.boundary&&(E+=S-F),z.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=E,E+=O.storage}}}let b=E%S;return b>0&&(E+=S-b),v.__size=E,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function m(v){let _=v.target;_.removeEventListener("dispose",m);let E=o.indexOf(_.__bindingPointIndex);o.splice(E,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}function fo(n,t,e,i,s,r){xs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(er.x=r*xs.x-s*xs.y,er.y=s*xs.x+r*xs.y):er.copy(xs),n.copy(t),n.x+=er.x,n.y+=er.y,n.applyMatrix4(Bu)}function nl(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}function cu(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Px(n,t){let e=1-n;return e*e*t}function Lx(n,t){return 2*(1-n)*n*t}function Ix(n,t){return n*n*t}function cr(n,t,e,i){return Px(n,t)+Lx(n,e)+Ix(n,i)}function Dx(n,t){let e=1-n;return e*e*e*t}function Ux(n,t){let e=1-n;return 3*e*e*n*t}function Nx(n,t){return 3*(1-n)*n*n*t}function Ox(n,t){return n*n*n*t}function lr(n,t,e,i,s){return Dx(n,t)+Ux(n,e)+Nx(n,i)+Ox(n,s)}function zu(n,t,e,i,s){let r,o;if(s===Qx(n,t,e,i)>0)for(r=t;r<e;r+=i)o=lu(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=lu(r,n[r],n[r+1],o);return o&&jo(o,o.next)&&(vr(o),o=o.next),o}function Xi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(jo(e,e.next)||Ee(e.prev,e,e.next)===0)){if(vr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function yr(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Yx(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?Bx(n,i,s,r):Hx(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),vr(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=zx(Xi(n),t,e),yr(n,t,e,i,s,r,2)):o===2&&kx(n,t,e,i,s,r):yr(Xi(n),t,e,i,s,r,1);break}}}function Hx(n){let t=n.prev,e=n,i=n.next;if(Ee(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Ms(s,a,r,l,o,c,g.x,g.y)&&Ee(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Bx(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Ee(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,x=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=Fc(f,g,t,e,i),v=Fc(x,m,t,e,i),_=n.prevZ,E=n.nextZ;for(;_&&_.z>=p&&E&&E.z<=v;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Ms(a,h,l,u,c,d,_.x,_.y)&&Ee(_.prev,_,_.next)>=0||(_=_.prevZ,E.x>=f&&E.x<=x&&E.y>=g&&E.y<=m&&E!==s&&E!==o&&Ms(a,h,l,u,c,d,E.x,E.y)&&Ee(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Ms(a,h,l,u,c,d,_.x,_.y)&&Ee(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;E&&E.z<=v;){if(E.x>=f&&E.x<=x&&E.y>=g&&E.y<=m&&E!==s&&E!==o&&Ms(a,h,l,u,c,d,E.x,E.y)&&Ee(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function zx(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!jo(s,r)&&ku(s,i,i.next,r)&&_r(s,r)&&_r(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),vr(i),vr(i.next),i=n=r),i=i.next}while(i!==n);return Xi(i)}function kx(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Jx(o,a)){let l=Vu(o,a);o=Xi(o,o.next),l=Xi(l,l.next),yr(o,t,e,i,s,r,0),yr(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Vx(n,t,e,i){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=zu(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push($x(c));for(s.sort(Gx),r=0;r<s.length;r++)e=Wx(s[r],e);return e}function Gx(n,t){return n.x-t.x}function Wx(n,t){let e=Xx(n,t);if(!e)return t;let i=Vu(e,n);return Xi(i,i.next),Xi(e,e.next)}function Xx(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>i&&(i=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Ms(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),_r(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&qx(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function qx(n,t){return Ee(n.prev,n,t.prev)<0&&Ee(t.next,n,n.next)<0}function Yx(n,t,e,i){let s=n;do s.z===0&&(s.z=Fc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Zx(s)}function Zx(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function Fc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function $x(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Ms(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Jx(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Kx(n,t)&&(_r(n,t)&&_r(t,n)&&jx(n,t)&&(Ee(n.prev,n,t.prev)||Ee(n,t.prev,t))||jo(n,t)&&Ee(n.prev,n,n.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function jo(n,t){return n.x===t.x&&n.y===t.y}function ku(n,t,e,i){let s=xo(Ee(n,t,e)),r=xo(Ee(n,t,i)),o=xo(Ee(e,i,n)),a=xo(Ee(e,i,t));return!!(s!==r&&o!==a||s===0&&go(n,e,t)||r===0&&go(n,i,t)||o===0&&go(e,n,i)||a===0&&go(e,t,i))}function go(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function xo(n){return n>0?1:n<0?-1:0}function Kx(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&ku(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function _r(n,t){return Ee(n.prev,n,n.next)<0?Ee(n,t,n.next)>=0&&Ee(n,n.prev,t)>=0:Ee(n,t,n.prev)<0||Ee(n,n.next,t)<0}function jx(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Vu(n,t){let e=new Hc(n.i,n.x,n.y),i=new Hc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function lu(n,t,e,i){let s=new Hc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function vr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Hc(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Qx(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}function hu(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function uu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}function ey(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function ny(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}function yo(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function iy(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function mu(){return(typeof performance=="undefined"?Date:performance).now()}function gu(n,t){return n.distance-t.distance}function Kc(n,t,e,i){if(n.layers.test(t.layers)&&n.raycast(t,e),i===!0){let s=n.children;for(let r=0,o=s.length;r<o;r++)Kc(s[r],t,e,!0)}}var Fd,Hl,Hd,xu,Bd,Zn,Nn,Be,Le,pi,Es,un,Bl,zl,zd,Ui,kd,Vd,kl,Vl,Gd,Wd,Xd,qd,cc,lc,Yd,Zd,$d,Jd,Kd,jd,Qd,tf,ef,nf,sf,rf,_o,of,af,cf,lf,yu,hf,uf,mi,df,ff,pf,jc,mf,gf,_u,ws,Ts,hc,uc,$o,yi,wn,dc,nn,Gl,wa,gn,xf,hr,gi,yf,_f,Qc,vu,di,fi,ur,Mu,Eu,Fi,vf,Tn,Mf,Ef,Hi,As,bf,bu,Sf,Su,wu,Ta,Aa,Ra,Ca,Wl,Xl,ql,Yl,Tu,Zl,$l,Jl,Kl,jl,Ql,th,eh,nh,ih,sh,rh,oh,ah,ch,lh,Pa,hh,uh,wf,dh,fh,ph,vo,Mo,La,mh,gh,xh,Au,Bi,Tf,Af,Ru,Rf,xn,pe,Qn,tl,Jo,Eo,fe,bo,So,ji,yh,Cf,Pf,Lf,Cu,If,Df,Uf,Nf,fc,_h,pc,Kn,wo,_i,qe,Ia,mc,nt,Kt,Ua,Mh,Eh,bh,Vr,Hf,ae,Qi,Ao,Bf,Ro,zf,yn,ye,xc,ti,Co,yc,An,L,Fa,Sh,ei,Gn,En,Gr,ts,es,ns,ai,ci,Ci,Js,Wr,Xr,Pi,kf,Ks,Ba,zi,Wn,za,qr,li,ka,Yr,Va,Po,re,is,bn,Vf,Gf,hi,Zr,ln,wh,Th,Lo,dr,Wf,Ah,ss,Xn,$r,js,Xf,qf,Rh,Ch,Ph,Yf,Zf,$e,Sn,qn,Ga,Yn,rs,os,Lh,Wa,Xa,qa,Jr,Oi,Lu,ui,Kr,_t,Ye,$f,vi,Te,Pe,jr,Ge,Io,Do,jt,Jf,mn,Za,as,hn,Qs,He,ze,Ih,Li,Qr,Dh,cs,ls,hs,$a,to,eo,no,io,Uh,Nh,Oh,so,ro,tt,Ie,Qf,tp,ep,sn,Uo,Ze,us,ds,_c,No,vc,Ja,np,ip,$n,Ii,ao,fr,Re,rp,op,ap,cp,lp,hp,up,dp,fp,pp,mp,gp,xp,yp,_p,vp,Mp,Ep,bp,Sp,wp,Tp,Ap,Rp,Cp,Pp,Lp,Ip,Dp,Up,Np,Op,Fp,Hp,Bp,zp,kp,Vp,Gp,Wp,Xp,qp,Yp,Zp,$p,Jp,Kp,jp,Qp,tm,em,nm,im,sm,rm,om,am,cm,lm,hm,um,dm,fm,pm,mm,gm,xm,ym,_m,vm,Mm,Em,bm,Sm,wm,Tm,Am,Rm,Cm,Pm,Lm,Im,Dm,Um,Nm,Om,Fm,Hm,Bm,zm,km,Vm,Gm,Wm,Xm,qm,Ym,Zm,$m,Jm,Km,jm,Qm,t0,e0,n0,i0,s0,r0,o0,a0,c0,l0,h0,u0,d0,f0,p0,m0,g0,x0,y0,_0,v0,M0,E0,b0,S0,w0,T0,A0,R0,C0,P0,L0,I0,D0,U0,N0,O0,F0,Yt,ft,Un,co,Cs,_s,Fh,Ni,Ka,Hh,ja,Qa,tc,Di,fs,Bh,Ps,Oo,Uu,Nu,Ou,Fu,Hu,Gh,Wh,Xh,qh,Yh,Mc,Ec,bc,ec,Ss,Vg,Gg,jg,Qg,ex,lx,wc,Tc,gx,Ac,Rc,vx,Mx,Cc,te,Tx,ar,Pc,ki,Lc,ni,Vi,Ic,tn,Fo,Mi,ps,tr,ms,gs,xs,er,Bu,ho,nr,uo,su,nc,ru,Gi,Ho,ys,ou,po,au,Cx,ir,sr,pr,On,_n,mr,Dc,mo,ic,sc,rc,Ls,Bo,Uc,zo,Nc,ko,Vo,Wi,Go,Oc,Ei,We,gr,Is,Ne,xr,Wo,bi,Fx,xi,Mr,ty,Ds,qi,Er,Xo,dn,ii,br,ne,Us,Bc,zc,kc,Rn,Yi,Vc,Gc,Wc,Sr,Zi,Xc,qc,sy,Yc,wr,Ns,oc,du,fu,qo,pu,rr,ac,Zc,ke,$c,Os,Yo,il,ry,sl,oy,ay,cy,ly,hy,uy,dy,Jc,xe,r_,Zo,Qo=Sa(()=>{Fd=0,Hl=1,Hd=2,xu=1,Bd=2,Zn=3,Nn=0,Be=1,Le=2,pi=0,Es=1,un=2,Bl=3,zl=4,zd=5,Ui=100,kd=101,Vd=102,kl=103,Vl=104,Gd=200,Wd=201,Xd=202,qd=203,cc=204,lc=205,Yd=206,Zd=207,$d=208,Jd=209,Kd=210,jd=211,Qd=212,tf=213,ef=214,nf=0,sf=1,rf=2,_o=3,of=4,af=5,cf=6,lf=7,yu=0,hf=1,uf=2,mi=0,df=1,ff=2,pf=3,jc=4,mf=5,gf=6,_u=300,ws=301,Ts=302,hc=303,uc=304,$o=306,yi=1e3,wn=1001,dc=1002,nn=1003,Gl=1004,wa=1005,gn=1006,xf=1007,hr=1008,gi=1009,yf=1010,_f=1011,Qc=1012,vu=1013,di=1014,fi=1015,ur=1016,Mu=1017,Eu=1018,Fi=1020,vf=1021,Tn=1023,Mf=1024,Ef=1025,Hi=1026,As=1027,bf=1028,bu=1029,Sf=1030,Su=1031,wu=1033,Ta=33776,Aa=33777,Ra=33778,Ca=33779,Wl=35840,Xl=35841,ql=35842,Yl=35843,Tu=36196,Zl=37492,$l=37496,Jl=37808,Kl=37809,jl=37810,Ql=37811,th=37812,eh=37813,nh=37814,ih=37815,sh=37816,rh=37817,oh=37818,ah=37819,ch=37820,lh=37821,Pa=36492,hh=36494,uh=36495,wf=36283,dh=36284,fh=36285,ph=36286,vo=2300,Mo=2301,La=2302,mh=2400,gh=2401,xh=2402,Au=3e3,Bi=3001,Tf=3200,Af=3201,Ru=0,Rf=1,xn="",pe="srgb",Qn="srgb-linear",tl="display-p3",Jo="display-p3-linear",Eo="linear",fe="srgb",bo="rec709",So="p3",ji=7680,yh=519,Cf=512,Pf=513,Lf=514,Cu=515,If=516,Df=517,Uf=518,Nf=519,fc=35044,_h="300 es",pc=1035,Kn=2e3,wo=2001,_i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ia=Math.PI/180,mc=180/Math.PI;nt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kt=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],x=s[0],m=s[3],p=s[6],v=s[1],_=s[4],E=s[7],S=s[2],b=s[5],w=s[8];return r[0]=o*x+a*v+l*S,r[3]=o*m+a*_+l*b,r[6]=o*p+a*E+l*w,r[1]=c*x+h*v+u*S,r[4]=c*m+h*_+u*b,r[7]=c*p+h*E+u*w,r[2]=d*x+f*v+g*S,r[5]=d*m+f*_+g*b,r[8]=d*p+f*E+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ua.makeScale(t,e)),this}rotate(t){return this.premultiply(Ua.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ua.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ua=new Kt;Mh={};Eh=new Kt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),bh=new Kt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Vr={[Qn]:{transfer:Eo,primaries:bo,toReference:n=>n,fromReference:n=>n},[pe]:{transfer:fe,primaries:bo,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Jo]:{transfer:Eo,primaries:So,toReference:n=>n.applyMatrix3(bh),fromReference:n=>n.applyMatrix3(Eh)},[tl]:{transfer:fe,primaries:So,toReference:n=>n.convertSRGBToLinear().applyMatrix3(bh),fromReference:n=>n.applyMatrix3(Eh).convertLinearToSRGB()}},Hf=new Set([Qn,Jo]),ae={enabled:!0,_workingColorSpace:Qn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Hf.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=Vr[t].toReference,s=Vr[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return Vr[n].primaries},getTransfer:function(n){return n===xn?Eo:Vr[n].transfer}};Ao=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Qi===void 0&&(Qi=To("canvas")),Qi.width=t.width,Qi.height=t.height;let i=Qi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Qi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=To("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=bs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(bs(e[i]/255)*255):e[i]=bs(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Bf=0,Ro=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=jn(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Oa(s[o].image)):r.push(Oa(s[o]))}else r=Oa(s);i.url=r}return e||(t.images[this.uuid]=i),i}};zf=0,yn=class n extends _i{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=wn,s=wn,r=gn,o=hr,a=Tn,l=gi,c=n.DEFAULT_ANISOTROPY,h=xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=jn(),this.name="",this.source=new Ro(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(or("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Bi?pe:xn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_u)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yi:t.x=t.x-Math.floor(t.x);break;case wn:t.x=t.x<0?0:1;break;case dc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yi:t.y=t.y-Math.floor(t.y);break;case wn:t.y=t.y<0?0:1;break;case dc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return or("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===pe?Bi:Au}set encoding(t){or("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Bi?pe:xn}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=_u;yn.DEFAULT_ANISOTROPY=1;ye=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,E=(f+1)/2,S=(p+1)/2,b=(h+d)/4,w=(u+x)/4,A=(g+m)/4;return _>E&&_>S?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=b/i,r=w/i):E>S?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=b/s,r=A/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=w/r,s=A/r),this.set(i,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xc=class extends _i{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e);let s={width:t,height:e,depth:1};i.encoding!==void 0&&(or("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Bi?pe:xn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new yn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,e,i=1){(this.width!==t||this.height!==e||this.depth!==i)&&(this.width=t,this.height=e,this.depth=i,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ro(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ti=class extends xc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Co=class extends yn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yc=class extends yn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},An=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*x,v=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let S=Math.sqrt(_),b=Math.atan2(S,p*v);m=Math.sin(m*b)/S,a=Math.sin(a*b)/S}let E=a*v;if(l=l*m+d*E,c=c*m+f*E,h=h*m+g*E,u=u*m+x*E,m===1-a){let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ve(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=Math.random(),e=Math.sqrt(1-t),i=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),i*Math.sin(r),i*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Fa.copy(this).projectOnVector(t),this.sub(Fa)}reflect(t){return this.sub(Fa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(e),this.y=i*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fa=new L,Sh=new An,ei=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(En.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(En.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=En.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,En):En.fromBufferAttribute(r,o),En.applyMatrix4(t.matrixWorld),this.expandByPoint(En);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Gr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Gr.copy(i.boundingBox)),Gr.applyMatrix4(t.matrixWorld),this.union(Gr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,En),En.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Js),Wr.subVectors(this.max,Js),ts.subVectors(t.a,Js),es.subVectors(t.b,Js),ns.subVectors(t.c,Js),ai.subVectors(es,ts),ci.subVectors(ns,es),Ci.subVectors(ts,ns);let e=[0,-ai.z,ai.y,0,-ci.z,ci.y,0,-Ci.z,Ci.y,ai.z,0,-ai.x,ci.z,0,-ci.x,Ci.z,0,-Ci.x,-ai.y,ai.x,0,-ci.y,ci.x,0,-Ci.y,Ci.x,0];return!Ha(e,ts,es,ns,Wr)||(e=[1,0,0,0,1,0,0,0,1],!Ha(e,ts,es,ns,Wr))?!1:(Xr.crossVectors(ai,ci),e=[Xr.x,Xr.y,Xr.z],Ha(e,ts,es,ns,Wr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,En).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(En).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Gn=[new L,new L,new L,new L,new L,new L,new L,new L],En=new L,Gr=new ei,ts=new L,es=new L,ns=new L,ai=new L,ci=new L,Ci=new L,Js=new L,Wr=new L,Xr=new L,Pi=new L;kf=new ei,Ks=new L,Ba=new L,zi=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):kf.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ks.subVectors(t,this.center);let e=Ks.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ks,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ba.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ks.copy(t.center).add(Ba)),this.expandByPoint(Ks.copy(t.center).sub(Ba))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Wn=new L,za=new L,qr=new L,li=new L,ka=new L,Yr=new L,Va=new L,Po=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wn.copy(this.origin).addScaledVector(this.direction,e),Wn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){za.copy(t).add(e).multiplyScalar(.5),qr.copy(e).sub(t).normalize(),li.copy(this.origin).sub(za);let r=t.distanceTo(e)*.5,o=-this.direction.dot(qr),a=li.dot(this.direction),l=-li.dot(qr),c=li.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(za).addScaledVector(qr,d),f}intersectSphere(t,e){Wn.subVectors(t.center,this.origin);let i=Wn.dot(this.direction),s=Wn.dot(Wn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Wn)!==null}intersectTriangle(t,e,i,s,r){ka.subVectors(e,t),Yr.subVectors(i,t),Va.crossVectors(ka,Yr);let o=this.direction.dot(Va),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;li.subVectors(this.origin,t);let l=a*this.direction.dot(Yr.crossVectors(li,Yr));if(l<0)return null;let c=a*this.direction.dot(ka.cross(li));if(c<0||l+c>o)return null;let h=-a*li.dot(Va);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},re=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,d,f,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,d,f,g,x,m)}set(t,e,i,s,r,o,a,l,c,h,u,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/is.setFromMatrixColumn(t,0).length(),r=1/is.setFromMatrixColumn(t,1).length(),o=1/is.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vf,t,Gf)}lookAt(t,e,i){let s=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),hi.crossVectors(i,ln),hi.lengthSq()===0&&(Math.abs(i.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),hi.crossVectors(i,ln)),hi.normalize(),Zr.crossVectors(ln,hi),s[0]=hi.x,s[4]=Zr.x,s[8]=ln.x,s[1]=hi.y,s[5]=Zr.y,s[9]=ln.y,s[2]=hi.z,s[6]=Zr.z,s[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],v=i[3],_=i[7],E=i[11],S=i[15],b=s[0],w=s[4],A=s[8],y=s[12],M=s[1],I=s[5],z=s[9],G=s[13],C=s[2],B=s[6],D=s[10],O=s[14],F=s[3],k=s[7],X=s[11],Z=s[15];return r[0]=o*b+a*M+l*C+c*F,r[4]=o*w+a*I+l*B+c*k,r[8]=o*A+a*z+l*D+c*X,r[12]=o*y+a*G+l*O+c*Z,r[1]=h*b+u*M+d*C+f*F,r[5]=h*w+u*I+d*B+f*k,r[9]=h*A+u*z+d*D+f*X,r[13]=h*y+u*G+d*O+f*Z,r[2]=g*b+x*M+m*C+p*F,r[6]=g*w+x*I+m*B+p*k,r[10]=g*A+x*z+m*D+p*X,r[14]=g*y+x*G+m*O+p*Z,r[3]=v*b+_*M+E*C+S*F,r[7]=v*w+_*I+E*B+S*k,r[11]=v*A+_*z+E*D+S*X,r[15]=v*y+_*G+E*O+S*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*f-i*l*f)+x*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*o*u-i*o*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],v=u*m*c-x*d*c+x*l*f-a*m*f-u*l*p+a*d*p,_=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,E=h*x*c-g*u*c+g*a*f-o*x*f-h*a*p+o*u*p,S=g*u*l-h*x*l-g*a*d+o*x*d+h*a*m-o*u*m,b=e*v+i*_+s*E+r*S;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/b;return t[0]=v*w,t[1]=(x*d*r-u*m*r-x*s*f+i*m*f+u*s*p-i*d*p)*w,t[2]=(a*m*r-x*l*r+x*s*c-i*m*c-a*s*p+i*l*p)*w,t[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*f-i*l*f)*w,t[4]=_*w,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*w,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*w,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*w,t[8]=E*w,t[9]=(g*u*r-h*x*r-g*i*f+e*x*f+h*i*p-e*u*p)*w,t[10]=(o*x*r-g*a*r+g*i*c-e*x*c-o*i*p+e*a*p)*w,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*f-e*a*f)*w,t[12]=S*w,t[13]=(h*x*s-g*u*s+g*i*d-e*x*d-h*i*m+e*u*m)*w,t[14]=(g*a*s-o*x*s-g*i*l+e*x*l+o*i*m-e*a*m)*w,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*d+e*a*d)*w,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,x=o*h,m=o*u,p=a*u,v=l*c,_=l*h,E=l*u,S=i.x,b=i.y,w=i.z;return s[0]=(1-(x+p))*S,s[1]=(f+E)*S,s[2]=(g-_)*S,s[3]=0,s[4]=(f-E)*b,s[5]=(1-(d+p))*b,s[6]=(m+v)*b,s[7]=0,s[8]=(g+_)*w,s[9]=(m-v)*w,s[10]=(1-(d+x))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=is.set(s[0],s[1],s[2]).length(),o=is.set(s[4],s[5],s[6]).length(),a=is.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],bn.copy(this);let c=1/r,h=1/o,u=1/a;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=u,bn.elements[9]*=u,bn.elements[10]*=u,e.setFromRotationMatrix(bn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Kn){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),f,g;if(a===Kn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===wo)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Kn){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(o-r),d=(e+t)*c,f=(i+s)*h,g,x;if(a===Kn)g=(o+r)*u,x=-2*u;else if(a===wo)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},is=new L,bn=new re,Vf=new L(0,0,0),Gf=new L(1,1,1),hi=new L,Zr=new L,ln=new L,wh=new re,Th=new An,Lo=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ve(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return wh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Th.setFromEuler(this),this.setFromQuaternion(Th,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Lo.DEFAULT_ORDER="XYZ";dr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Wf=0,Ah=new L,ss=new An,Xn=new re,$r=new L,js=new L,Xf=new L,qf=new An,Rh=new L(1,0,0),Ch=new L(0,1,0),Ph=new L(0,0,1),Yf={type:"added"},Zf={type:"removed"},$e=class n extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new L,e=new Lo,i=new An,s=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new Kt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.multiply(ss),this}rotateOnWorldAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.premultiply(ss),this}rotateX(t){return this.rotateOnAxis(Rh,t)}rotateY(t){return this.rotateOnAxis(Ch,t)}rotateZ(t){return this.rotateOnAxis(Ph,t)}translateOnAxis(t,e){return Ah.copy(t).applyQuaternion(this.quaternion),this.position.add(Ah.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rh,t)}translateY(t){return this.translateOnAxis(Ch,t)}translateZ(t){return this.translateOnAxis(Ph,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?$r.copy(t):$r.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(js,$r,this.up):Xn.lookAt($r,js,this.up),this.quaternion.setFromRotationMatrix(Xn),s&&(Xn.extractRotation(s.matrixWorld),ss.setFromRotationMatrix(Xn),this.quaternion.premultiply(ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Yf)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zf)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,t,Xf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,qf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};$e.DEFAULT_UP=new L(0,1,0);$e.DEFAULT_MATRIX_AUTO_UPDATE=!0;$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Sn=new L,qn=new L,Ga=new L,Yn=new L,rs=new L,os=new L,Lh=new L,Wa=new L,Xa=new L,qa=new L,Jr=!1,Oi=class n{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Sn.subVectors(t,e),s.cross(Sn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Sn.subVectors(s,e),qn.subVectors(i,e),Ga.subVectors(t,e);let o=Sn.dot(Sn),a=Sn.dot(qn),l=Sn.dot(Ga),c=qn.dot(qn),h=qn.dot(Ga),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getUV(t,e,i,s,r,o,a,l){return Jr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Jr=!0),this.getInterpolation(t,e,i,s,r,o,a,l)}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yn.x),l.addScaledVector(o,Yn.y),l.addScaledVector(a,Yn.z),l)}static isFrontFacing(t,e,i,s){return Sn.subVectors(i,e),qn.subVectors(t,e),Sn.cross(qn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Sn.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),Sn.cross(qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,i,s,r){return Jr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Jr=!0),n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;rs.subVectors(s,i),os.subVectors(r,i),Wa.subVectors(t,i);let l=rs.dot(Wa),c=os.dot(Wa);if(l<=0&&c<=0)return e.copy(i);Xa.subVectors(t,s);let h=rs.dot(Xa),u=os.dot(Xa);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(rs,o);qa.subVectors(t,r);let f=rs.dot(qa),g=os.dot(qa);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(os,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Lh.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Lh,a);let p=1/(m+x+d);return o=x*p,a=d*p,e.copy(i).addScaledVector(rs,o).addScaledVector(os,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Lu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},Kr={h:0,s:0,l:0};_t=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,ae.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ae.workingColorSpace){if(t=Of(t,1),e=Ve(e,0,1),i=Ve(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Ya(o,r,t+1/3),this.g=Ya(o,r,t),this.b=Ya(o,r,t-1/3)}return ae.toWorkingColorSpace(this,s),this}setStyle(t,e=pe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pe){let i=Lu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bs(t.r),this.g=bs(t.g),this.b=bs(t.b),this}copyLinearToSRGB(t){return this.r=Na(t.r),this.g=Na(t.g),this.b=Na(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pe){return ae.fromWorkingColorSpace(Ye.copy(this),t),Math.round(Ve(Ye.r*255,0,255))*65536+Math.round(Ve(Ye.g*255,0,255))*256+Math.round(Ve(Ye.b*255,0,255))}getHexString(t=pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.fromWorkingColorSpace(Ye.copy(this),e);let i=Ye.r,s=Ye.g,r=Ye.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.fromWorkingColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=pe){ae.fromWorkingColorSpace(Ye.copy(this),t);let e=Ye.r,i=Ye.g,s=Ye.b;return t!==pe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ui),this.setHSL(ui.h+t,ui.s+e,ui.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ui),t.getHSL(Kr);let i=Da(ui.h,Kr.h,e),s=Da(ui.s,Kr.s,e),r=Da(ui.l,Kr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ye=new _t;_t.NAMES=Lu;$f=0,vi=class extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=jn(),this.name="",this.type="Material",this.blending=Es,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cc,this.blendDst=lc,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=_o,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ji,this.stencilZFail=ji,this.stencilZPass=ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Es&&(i.blending=this.blending),this.side!==Nn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==cc&&(i.blendSrc=this.blendSrc),this.blendDst!==lc&&(i.blendDst=this.blendDst),this.blendEquation!==Ui&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==_o&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ji&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ji&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ji&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Te=class extends vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=yu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Pe=new L,jr=new nt,Ge=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=fc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)jr.fromBufferAttribute(this,e),jr.applyMatrix3(t),this.setXY(e,jr.x,jr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Jn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ce(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Jn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Jn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Jn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Jn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array),s=ce(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array),s=ce(s,this.array),r=ce(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==fc&&(t.usage=this.usage),t}},Io=class extends Ge{constructor(t,e,i){super(new Uint16Array(t),e,i)}},Do=class extends Ge{constructor(t,e,i){super(new Uint32Array(t),e,i)}},jt=class extends Ge{constructor(t,e,i){super(new Float32Array(t),e,i)}},Jf=0,mn=new re,Za=new $e,as=new L,hn=new ei,Qs=new ei,He=new L,ze=class n extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=jn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pu(t)?Do:Io)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return mn.makeRotationFromQuaternion(t),this.applyMatrix4(mn),this}rotateX(t){return mn.makeRotationX(t),this.applyMatrix4(mn),this}rotateY(t){return mn.makeRotationY(t),this.applyMatrix4(mn),this}rotateZ(t){return mn.makeRotationZ(t),this.applyMatrix4(mn),this}translate(t,e,i){return mn.makeTranslation(t,e,i),this.applyMatrix4(mn),this}scale(t,e,i){return mn.makeScale(t,e,i),this.applyMatrix4(mn),this}lookAt(t){return Za.lookAt(t),Za.updateMatrix(),this.applyMatrix4(Za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(as).negate(),this.translate(as.x,as.y,as.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new jt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(He.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(He),He.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(He)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Qs.setFromBufferAttribute(a),this.morphTargetsRelative?(He.addVectors(hn.min,Qs.min),hn.expandByPoint(He),He.addVectors(hn.max,Qs.max),hn.expandByPoint(He)):(hn.expandByPoint(Qs.min),hn.expandByPoint(Qs.max))}hn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)He.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(He));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)He.fromBufferAttribute(a,c),l&&(as.fromBufferAttribute(t,c),He.add(as)),s=Math.max(s,i.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ge(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let M=0;M<a;M++)c[M]=new L,h[M]=new L;let u=new L,d=new L,f=new L,g=new nt,x=new nt,m=new nt,p=new L,v=new L;function _(M,I,z){u.fromArray(s,M*3),d.fromArray(s,I*3),f.fromArray(s,z*3),g.fromArray(o,M*2),x.fromArray(o,I*2),m.fromArray(o,z*2),d.sub(u),f.sub(u),x.sub(g),m.sub(g);let G=1/(x.x*m.y-m.x*x.y);isFinite(G)&&(p.copy(d).multiplyScalar(m.y).addScaledVector(f,-x.y).multiplyScalar(G),v.copy(f).multiplyScalar(x.x).addScaledVector(d,-m.x).multiplyScalar(G),c[M].add(p),c[I].add(p),c[z].add(p),h[M].add(v),h[I].add(v),h[z].add(v))}let E=this.groups;E.length===0&&(E=[{start:0,count:i.length}]);for(let M=0,I=E.length;M<I;++M){let z=E[M],G=z.start,C=z.count;for(let B=G,D=G+C;B<D;B+=3)_(i[B+0],i[B+1],i[B+2])}let S=new L,b=new L,w=new L,A=new L;function y(M){w.fromArray(r,M*3),A.copy(w);let I=c[M];S.copy(I),S.sub(w.multiplyScalar(w.dot(I))).normalize(),b.crossVectors(A,I);let G=b.dot(h[M])<0?-1:1;l[M*4]=S.x,l[M*4+1]=S.y,l[M*4+2]=S.z,l[M*4+3]=G}for(let M=0,I=E.length;M<I;++M){let z=E[M],G=z.start,C=z.count;for(let B=G,D=G+C;B<D;B+=3)y(i[B+0]),y(i[B+1]),y(i[B+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)He.fromBufferAttribute(t,e),He.normalize(),t.setXYZ(e,He.x,He.y,He.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Ge(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ih=new re,Li=new Po,Qr=new zi,Dh=new L,cs=new L,ls=new L,hs=new L,$a=new L,to=new L,eo=new nt,no=new nt,io=new nt,Uh=new L,Nh=new L,Oh=new L,so=new L,ro=new L,tt=class extends $e{constructor(t=new ze,e=new Te){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){to.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&($a.fromBufferAttribute(u,t),o?to.addScaledVector($a,h):to.addScaledVector($a.sub(e),h))}e.add(to)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Qr.copy(i.boundingSphere),Qr.applyMatrix4(r),Li.copy(t.ray).recast(t.near),!(Qr.containsPoint(Li.origin)===!1&&(Li.intersectSphere(Qr,Dh)===null||Li.origin.distanceToSquared(Dh)>(t.far-t.near)**2))&&(Ih.copy(r).invert(),Li.copy(t.ray).applyMatrix4(Ih),!(i.boundingBox!==null&&Li.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Li)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),_=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let E=v,S=_;E<S;E+=3){let b=a.getX(E),w=a.getX(E+1),A=a.getX(E+2);s=oo(this,p,t,i,c,h,u,b,w,A),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),_=a.getX(m+1),E=a.getX(m+2);s=oo(this,o,t,i,c,h,u,v,_,E),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let E=v,S=_;E<S;E+=3){let b=E,w=E+1,A=E+2;s=oo(this,p,t,i,c,h,u,b,w,A),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=m,_=m+1,E=m+2;s=oo(this,o,t,i,c,h,u,v,_,E),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};Ie=class n extends ze{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(u,2));function g(x,m,p,v,_,E,S,b,w,A,y){let M=E/w,I=S/A,z=E/2,G=S/2,C=b/2,B=w+1,D=A+1,O=0,F=0,k=new L;for(let X=0;X<D;X++){let Z=X*I-G;for(let K=0;K<B;K++){let V=K*M-z;k[x]=V*v,k[m]=Z*_,k[p]=C,c.push(k.x,k.y,k.z),k[x]=0,k[m]=0,k[p]=b>0?1:-1,h.push(k.x,k.y,k.z),u.push(K/w),u.push(1-X/A),O+=1}}for(let X=0;X<A;X++)for(let Z=0;Z<w;Z++){let K=d+Z+B*X,V=d+Z+B*(X+1),Y=d+(Z+1)+B*(X+1),it=d+(Z+1)+B*X;l.push(K,V,it),l.push(V,Y,it),F+=6}a.addGroup(f,F,y),f+=F,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};Qf={clone:Rs,merge:en},tp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ep=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sn=class extends vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tp,this.fragmentShader=ep,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rs(t.uniforms),this.uniformsGroups=jf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Uo=class extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Kn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ze=class extends Uo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=mc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ia*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return mc*2*Math.atan(Math.tan(Ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ia*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},us=-90,ds=1,_c=class extends $e{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ze(us,ds,t,e);s.layers=this.layers,this.add(s);let r=new Ze(us,ds,t,e);r.layers=this.layers,this.add(r);let o=new Ze(us,ds,t,e);o.layers=this.layers,this.add(o);let a=new Ze(us,ds,t,e);a.layers=this.layers,this.add(a);let l=new Ze(us,ds,t,e);l.layers=this.layers,this.add(l);let c=new Ze(us,ds,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Kn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===wo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},No=class extends yn{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ws,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},vc=class extends ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];e.encoding!==void 0&&(or("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Bi?pe:xn),this.texture=new No(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:gn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ie(5,5,5),r=new sn({name:"CubemapFromEquirect",uniforms:Rs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Be,blending:pi});r.uniforms.tEquirect.value=e;let o=new tt(s,r),a=e.minFilter;return e.minFilter===hr&&(e.minFilter=gn),new _c(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Ja=new L,np=new L,ip=new Kt,$n=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ja.subVectors(i,e).cross(np.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Ja),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||ip.getNormalMatrix(t),s=this.coplanarPoint(Ja).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ii=new zi,ao=new L,fr=class{constructor(t=new $n,e=new $n,i=new $n,s=new $n,r=new $n,o=new $n){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Kn){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],v=s[13],_=s[14],E=s[15];if(i[0].setComponents(l-r,d-c,m-f,E-p).normalize(),i[1].setComponents(l+r,d+c,m+f,E+p).normalize(),i[2].setComponents(l+o,d+h,m+g,E+v).normalize(),i[3].setComponents(l-o,d-h,m-g,E-v).normalize(),i[4].setComponents(l-a,d-u,m-x,E-_).normalize(),e===Kn)i[5].setComponents(l+a,d+u,m+x,E+_).normalize();else if(e===wo)i[5].setComponents(a,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(t){return Ii.center.set(0,0,0),Ii.radius=.7071067811865476,Ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ao.x=s.normal.x>0?t.max.x:t.min.x,ao.y=s.normal.y>0?t.max.y:t.min.y,ao.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ao)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};Re=class n extends ze{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let v=p*d-o;for(let _=0;_<c;_++){let E=_*u-r;g.push(E,-v,0),x.push(0,0,1),m.push(_/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let _=v+c*p,E=v+c*(p+1),S=v+1+c*(p+1),b=v+1+c*p;f.push(_,E,b),f.push(E,S,b)}this.setIndex(f),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(x,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},rp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,op=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,ap=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lp=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,hp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,up=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,dp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fp=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,pp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,mp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,yp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,_p=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Ap=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Rp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Cp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Pp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Lp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ip=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Up=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Np="gl_FragColor = linearToOutputTexel( gl_FragColor );",Op=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Fp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Hp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,zp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Vp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Yp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Zp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$p=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,jp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Qp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,em=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,im=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,sm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,rm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,om=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,am=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,um=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,dm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,mm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ym=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_m=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,vm=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Mm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Em=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,bm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Am=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Rm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Im=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Um=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Om=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,km=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Vm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Gm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Wm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,qm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ym=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Zm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$m=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Km=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,jm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Qm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,t0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,e0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,n0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,i0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,s0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,r0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,u0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,d0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,f0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,p0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,m0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,x0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,y0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,_0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,v0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,M0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,E0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,b0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,S0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,w0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,T0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,A0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,R0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,C0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,P0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,L0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,I0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,D0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,U0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,N0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,O0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,F0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Yt={alphahash_fragment:rp,alphahash_pars_fragment:op,alphamap_fragment:ap,alphamap_pars_fragment:cp,alphatest_fragment:lp,alphatest_pars_fragment:hp,aomap_fragment:up,aomap_pars_fragment:dp,batching_pars_vertex:fp,batching_vertex:pp,begin_vertex:mp,beginnormal_vertex:gp,bsdfs:xp,iridescence_fragment:yp,bumpmap_pars_fragment:_p,clipping_planes_fragment:vp,clipping_planes_pars_fragment:Mp,clipping_planes_pars_vertex:Ep,clipping_planes_vertex:bp,color_fragment:Sp,color_pars_fragment:wp,color_pars_vertex:Tp,color_vertex:Ap,common:Rp,cube_uv_reflection_fragment:Cp,defaultnormal_vertex:Pp,displacementmap_pars_vertex:Lp,displacementmap_vertex:Ip,emissivemap_fragment:Dp,emissivemap_pars_fragment:Up,colorspace_fragment:Np,colorspace_pars_fragment:Op,envmap_fragment:Fp,envmap_common_pars_fragment:Hp,envmap_pars_fragment:Bp,envmap_pars_vertex:zp,envmap_physical_pars_fragment:jp,envmap_vertex:kp,fog_vertex:Vp,fog_pars_vertex:Gp,fog_fragment:Wp,fog_pars_fragment:Xp,gradientmap_pars_fragment:qp,lightmap_fragment:Yp,lightmap_pars_fragment:Zp,lights_lambert_fragment:$p,lights_lambert_pars_fragment:Jp,lights_pars_begin:Kp,lights_toon_fragment:Qp,lights_toon_pars_fragment:tm,lights_phong_fragment:em,lights_phong_pars_fragment:nm,lights_physical_fragment:im,lights_physical_pars_fragment:sm,lights_fragment_begin:rm,lights_fragment_maps:om,lights_fragment_end:am,logdepthbuf_fragment:cm,logdepthbuf_pars_fragment:lm,logdepthbuf_pars_vertex:hm,logdepthbuf_vertex:um,map_fragment:dm,map_pars_fragment:fm,map_particle_fragment:pm,map_particle_pars_fragment:mm,metalnessmap_fragment:gm,metalnessmap_pars_fragment:xm,morphcolor_vertex:ym,morphnormal_vertex:_m,morphtarget_pars_vertex:vm,morphtarget_vertex:Mm,normal_fragment_begin:Em,normal_fragment_maps:bm,normal_pars_fragment:Sm,normal_pars_vertex:wm,normal_vertex:Tm,normalmap_pars_fragment:Am,clearcoat_normal_fragment_begin:Rm,clearcoat_normal_fragment_maps:Cm,clearcoat_pars_fragment:Pm,iridescence_pars_fragment:Lm,opaque_fragment:Im,packing:Dm,premultiplied_alpha_fragment:Um,project_vertex:Nm,dithering_fragment:Om,dithering_pars_fragment:Fm,roughnessmap_fragment:Hm,roughnessmap_pars_fragment:Bm,shadowmap_pars_fragment:zm,shadowmap_pars_vertex:km,shadowmap_vertex:Vm,shadowmask_pars_fragment:Gm,skinbase_vertex:Wm,skinning_pars_vertex:Xm,skinning_vertex:qm,skinnormal_vertex:Ym,specularmap_fragment:Zm,specularmap_pars_fragment:$m,tonemapping_fragment:Jm,tonemapping_pars_fragment:Km,transmission_fragment:jm,transmission_pars_fragment:Qm,uv_pars_fragment:t0,uv_pars_vertex:e0,uv_vertex:n0,worldpos_vertex:i0,background_vert:s0,background_frag:r0,backgroundCube_vert:o0,backgroundCube_frag:a0,cube_vert:c0,cube_frag:l0,depth_vert:h0,depth_frag:u0,distanceRGBA_vert:d0,distanceRGBA_frag:f0,equirect_vert:p0,equirect_frag:m0,linedashed_vert:g0,linedashed_frag:x0,meshbasic_vert:y0,meshbasic_frag:_0,meshlambert_vert:v0,meshlambert_frag:M0,meshmatcap_vert:E0,meshmatcap_frag:b0,meshnormal_vert:S0,meshnormal_frag:w0,meshphong_vert:T0,meshphong_frag:A0,meshphysical_vert:R0,meshphysical_frag:C0,meshtoon_vert:P0,meshtoon_frag:L0,points_vert:I0,points_frag:D0,shadow_vert:U0,shadow_frag:N0,sprite_vert:O0,sprite_frag:F0},ft={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Un={basic:{uniforms:en([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:en([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new _t(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:en([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:en([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:en([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new _t(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:en([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:en([ft.points,ft.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:en([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:en([ft.common,ft.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:en([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:en([ft.sprite,ft.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:en([ft.common,ft.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:en([ft.lights,ft.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Un.physical={uniforms:en([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};co={r:0,b:0,g:0};Cs=class extends Uo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},_s=4,Fh=[.125,.215,.35,.446,.526,.582],Ni=20,Ka=new Cs,Hh=new _t,ja=null,Qa=0,tc=0,Di=(1+Math.sqrt(5))/2,fs=1/Di,Bh=[new L(1,1,1),new L(-1,1,1),new L(1,1,-1),new L(-1,1,-1),new L(0,Di,fs),new L(0,Di,-fs),new L(fs,0,Di),new L(-fs,0,Di),new L(Di,fs,0),new L(-Di,fs,0)],Ps=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){ja=this._renderer.getRenderTarget(),Qa=this._renderer.getActiveCubeFace(),tc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ja,Qa,tc),t.scissorTest=!1,lo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ws||t.mapping===Ts?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ja=this._renderer.getRenderTarget(),Qa=this._renderer.getActiveCubeFace(),tc=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:ur,format:Tn,colorSpace:Qn,depthBuffer:!1},s=zh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zh(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=W0(r)),this._blurMaterial=X0(r,t,e)}return s}_compileMaterial(t){let e=new tt(this._lodPlanes[0],t);this._renderer.compile(e,Ka)}_sceneToCubeUV(t,e,i,s){let a=new Ze(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Hh),h.toneMapping=mi,h.autoClear=!1;let f=new Te({name:"PMREM.Background",side:Be,depthWrite:!1,depthTest:!1}),g=new tt(new Ie,f),x=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(Hh),x=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):v===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let _=this._cubeSize;lo(s,v*_,p>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===ws||t.mapping===Ts;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new tt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;lo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Ka)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Bh[(s-1)%Bh.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new tt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ni-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Ni;m>Ni&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ni}`);let p=[],v=0;for(let w=0;w<Ni;++w){let A=w/x,y=Math.exp(-A*A/2);p.push(y),w===0?v+=y:w<m&&(v+=2*y)}for(let w=0;w<p.length;w++)p[w]=p[w]/v;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-i;let E=this._sizeLods[s],S=3*E*(s>_-_s?s-_+_s:0),b=4*(this._cubeSize-E);lo(e,S,b,3*E,2*E),l.setRenderTarget(e),l.render(u,Ka)}};Oo=class extends yn{constructor(t,e,i,s,r,o,a,l,c,h){if(h=h!==void 0?h:Hi,h!==Hi&&h!==As)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Hi&&(i=di),i===void 0&&h===As&&(i=Fi),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:nn,this.minFilter=l!==void 0?l:nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Uu=new yn,Nu=new Oo(1,1);Nu.compareFunction=Cu;Ou=new Co,Fu=new yc,Hu=new No,Gh=[],Wh=[],Xh=new Float32Array(16),qh=new Float32Array(9),Yh=new Float32Array(4);Mc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=vg(e.type)}},Ec=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=zg(e.type)}},bc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},ec=/(\w+)(\])?(\[|\.)?/g;Ss=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);kg(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};Vg=37297,Gg=0;jg=/^[ \t]*#include +<([\w\d./]+)>/gm;Qg=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);ex=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;lx=0,wc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Tc(t),e.set(t,i)),i}},Tc=class{constructor(t){this.id=lx++,this.code=t,this.usedTimes=0}};gx=0;Ac=class extends vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Rc=class extends vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},vx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;Cc=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},te=class extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tx={type:"move"},ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Tx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new te;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Pc=class extends _i{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=e.getContextAttributes(),m=null,p=null,v=[],_=[],E=new nt,S=null,b=new Ze;b.layers.enable(1),b.viewport=new ye;let w=new Ze;w.layers.enable(2),w.viewport=new ye;let A=[b,w],y=new Cc;y.layers.enable(1),y.layers.enable(2);let M=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let Y=v[V];return Y===void 0&&(Y=new ar,v[V]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(V){let Y=v[V];return Y===void 0&&(Y=new ar,v[V]=Y),Y.getGripSpace()},this.getHand=function(V){let Y=v[V];return Y===void 0&&(Y=new ar,v[V]=Y),Y.getHandSpace()};function z(V){let Y=_.indexOf(V.inputSource);if(Y===-1)return;let it=v[Y];it!==void 0&&(it.update(V.inputSource,V.frame,c||o),it.dispatchEvent({type:V.type,data:V.inputSource}))}function G(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",C);for(let V=0;V<v.length;V++){let Y=_[V];Y!==null&&(_[V]=null,v[V].disconnect(Y))}M=null,I=null,t.setRenderTarget(m),f=null,d=null,u=null,s=null,p=null,K.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",G),s.addEventListener("inputsourceschange",C),x.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(E),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let Y={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Y),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new ti(f.framebufferWidth,f.framebufferHeight,{format:Tn,type:gi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let Y=null,it=null,ut=null;x.depth&&(ut=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Y=x.stencil?As:Hi,it=x.stencil?Fi:di);let ht={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(ht),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),p=new ti(d.textureWidth,d.textureHeight,{format:Tn,type:gi,depthTexture:new Oo(d.textureWidth,d.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0});let Rt=t.properties.get(p);Rt.__ignoreDepthValues=d.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),K.setContext(s),K.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function C(V){for(let Y=0;Y<V.removed.length;Y++){let it=V.removed[Y],ut=_.indexOf(it);ut>=0&&(_[ut]=null,v[ut].disconnect(it))}for(let Y=0;Y<V.added.length;Y++){let it=V.added[Y],ut=_.indexOf(it);if(ut===-1){for(let Rt=0;Rt<v.length;Rt++)if(Rt>=_.length){_.push(it),ut=Rt;break}else if(_[Rt]===null){_[Rt]=it,ut=Rt;break}if(ut===-1)break}let ht=v[ut];ht&&ht.connect(it)}}let B=new L,D=new L;function O(V,Y,it){B.setFromMatrixPosition(Y.matrixWorld),D.setFromMatrixPosition(it.matrixWorld);let ut=B.distanceTo(D),ht=Y.projectionMatrix.elements,Rt=it.projectionMatrix.elements,Lt=ht[14]/(ht[10]-1),bt=ht[14]/(ht[10]+1),St=(ht[9]+1)/ht[5],N=(ht[9]-1)/ht[5],lt=(ht[8]-1)/ht[0],Q=(Rt[8]+1)/Rt[0],ct=Lt*lt,et=Lt*Q,vt=ut/(-lt+Q),pt=vt*-lt;Y.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(pt),V.translateZ(vt),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert();let R=Lt+vt,T=bt+vt,q=ct-pt,at=et+(ut-pt),rt=St*bt/T*R,st=N*bt/T*R;V.projectionMatrix.makePerspective(q,at,rt,st,R,T),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}function F(V,Y){Y===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(Y.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;y.near=w.near=b.near=V.near,y.far=w.far=b.far=V.far,(M!==y.near||I!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),M=y.near,I=y.far);let Y=V.parent,it=y.cameras;F(y,Y);for(let ut=0;ut<it.length;ut++)F(it[ut],Y);it.length===2?O(y,b,w):y.projectionMatrix.copy(b.projectionMatrix),k(V,y,Y)};function k(V,Y,it){it===null?V.matrix.copy(Y.matrixWorld):(V.matrix.copy(it.matrixWorld),V.matrix.invert(),V.matrix.multiply(Y.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(Y.projectionMatrix),V.projectionMatrixInverse.copy(Y.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=mc*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(V){l=V,d!==null&&(d.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)};let X=null;function Z(V,Y){if(h=Y.getViewerPose(c||o),g=Y,h!==null){let it=h.views;f!==null&&(t.setRenderTargetFramebuffer(p,f.framebuffer),t.setRenderTarget(p));let ut=!1;it.length!==y.cameras.length&&(y.cameras.length=0,ut=!0);for(let ht=0;ht<it.length;ht++){let Rt=it[ht],Lt=null;if(f!==null)Lt=f.getViewport(Rt);else{let St=u.getViewSubImage(d,Rt);Lt=St.viewport,ht===0&&(t.setRenderTargetTextures(p,St.colorTexture,d.ignoreDepthValues?void 0:St.depthStencilTexture),t.setRenderTarget(p))}let bt=A[ht];bt===void 0&&(bt=new Ze,bt.layers.enable(ht),bt.viewport=new ye,A[ht]=bt),bt.matrix.fromArray(Rt.transform.matrix),bt.matrix.decompose(bt.position,bt.quaternion,bt.scale),bt.projectionMatrix.fromArray(Rt.projectionMatrix),bt.projectionMatrixInverse.copy(bt.projectionMatrix).invert(),bt.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),ht===0&&(y.matrix.copy(bt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ut===!0&&y.cameras.push(bt)}}for(let it=0;it<v.length;it++){let ut=_[it],ht=v[it];ut!==null&&ht!==void 0&&ht.update(ut,Y,c||o)}X&&X(V,Y),Y.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Y}),g=null}let K=new Du;K.setAnimationLoop(Z),this.setAnimationLoop=function(V){X=V},this.dispose=function(){}}};ki=class{constructor(t={}){let{canvas:e=Ff(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=o;let f=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,p=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=pe,this._useLegacyLights=!1,this.toneMapping=mi,this.toneMappingExposure=1;let _=this,E=!1,S=0,b=0,w=null,A=-1,y=null,M=new ye,I=new ye,z=null,G=new _t(0),C=0,B=e.width,D=e.height,O=1,F=null,k=null,X=new ye(0,0,B,D),Z=new ye(0,0,B,D),K=!1,V=new fr,Y=!1,it=!1,ut=null,ht=new re,Rt=new nt,Lt=new L,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function St(){return w===null?O:1}let N=i;function lt(P,W){for(let J=0;J<P.length;J++){let j=P[J],$=e.getContext(j,W);if($!==null)return $}return null}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",H,!1),e.addEventListener("webglcontextcreationerror",xt,!1),N===null){let W=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&W.shift(),N=lt(W,P),N===null)throw lt(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&N instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),N.getShaderPrecisionFormat===void 0&&(N.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Q,ct,et,vt,pt,R,T,q,at,rt,st,At,mt,Et,Ut,Wt,ot,ie,Qt,Vt,Dt,wt,qt,se;function Se(){Q=new Y0(N),ct=new k0(N,Q,t),Q.init(ct),wt=new wx(N,Q,ct),et=new bx(N,Q,ct),vt=new J0(N),pt=new ux,R=new Sx(N,Q,et,pt,ct,wt,vt),T=new G0(_),q=new q0(_),at=new sp(N,ct),qt=new B0(N,Q,at,ct),rt=new Z0(N,at,vt,qt),st=new tg(N,rt,at,vt),Qt=new Q0(N,ct,R),Wt=new V0(pt),At=new hx(_,T,q,Q,ct,qt,Wt),mt=new Ax(_,pt),Et=new fx,Ut=new _x(Q,ct),ie=new H0(_,T,q,et,st,d,l),ot=new Ex(_,st,ct),se=new Rx(N,vt,ct,et),Vt=new z0(N,Q,vt,ct),Dt=new $0(N,Q,vt,ct),vt.programs=At.programs,_.capabilities=ct,_.extensions=Q,_.properties=pt,_.renderLists=Et,_.shadowMap=ot,_.state=et,_.info=vt}Se();let $t=new Pc(_,N);this.xr=$t,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let P=Q.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Q.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(P){P!==void 0&&(O=P,this.setSize(B,D,!1))},this.getSize=function(P){return P.set(B,D)},this.setSize=function(P,W,J=!0){if($t.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=P,D=W,e.width=Math.floor(P*O),e.height=Math.floor(W*O),J===!0&&(e.style.width=P+"px",e.style.height=W+"px"),this.setViewport(0,0,P,W)},this.getDrawingBufferSize=function(P){return P.set(B*O,D*O).floor()},this.setDrawingBufferSize=function(P,W,J){B=P,D=W,O=J,e.width=Math.floor(P*J),e.height=Math.floor(W*J),this.setViewport(0,0,P,W)},this.getCurrentViewport=function(P){return P.copy(M)},this.getViewport=function(P){return P.copy(X)},this.setViewport=function(P,W,J,j){P.isVector4?X.set(P.x,P.y,P.z,P.w):X.set(P,W,J,j),et.viewport(M.copy(X).multiplyScalar(O).floor())},this.getScissor=function(P){return P.copy(Z)},this.setScissor=function(P,W,J,j){P.isVector4?Z.set(P.x,P.y,P.z,P.w):Z.set(P,W,J,j),et.scissor(I.copy(Z).multiplyScalar(O).floor())},this.getScissorTest=function(){return K},this.setScissorTest=function(P){et.setScissorTest(K=P)},this.setOpaqueSort=function(P){F=P},this.setTransparentSort=function(P){k=P},this.getClearColor=function(P){return P.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor.apply(ie,arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha.apply(ie,arguments)},this.clear=function(P=!0,W=!0,J=!0){let j=0;if(P){let $=!1;if(w!==null){let Mt=w.texture.format;$=Mt===wu||Mt===Su||Mt===bu}if($){let Mt=w.texture.type,Pt=Mt===gi||Mt===di||Mt===Qc||Mt===Fi||Mt===Mu||Mt===Eu,Ot=ie.getClearColor(),zt=ie.getClearAlpha(),Zt=Ot.r,Gt=Ot.g,Xt=Ot.b;Pt?(f[0]=Zt,f[1]=Gt,f[2]=Xt,f[3]=zt,N.clearBufferuiv(N.COLOR,0,f)):(g[0]=Zt,g[1]=Gt,g[2]=Xt,g[3]=zt,N.clearBufferiv(N.COLOR,0,g))}else j|=N.COLOR_BUFFER_BIT}W&&(j|=N.DEPTH_BUFFER_BIT),J&&(j|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",H,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Et.dispose(),Ut.dispose(),pt.dispose(),T.dispose(),q.dispose(),st.dispose(),qt.dispose(),se.dispose(),At.dispose(),$t.dispose(),$t.removeEventListener("sessionstart",je),$t.removeEventListener("sessionend",de),ut&&(ut.dispose(),ut=null),Qe.stop()};function dt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function H(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let P=vt.autoReset,W=ot.enabled,J=ot.autoUpdate,j=ot.needsUpdate,$=ot.type;Se(),vt.autoReset=P,ot.enabled=W,ot.autoUpdate=J,ot.needsUpdate=j,ot.type=$}function xt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function yt(P){let W=P.target;W.removeEventListener("dispose",yt),Bt(W)}function Bt(P){Nt(P),pt.remove(P)}function Nt(P){let W=pt.get(P).programs;W!==void 0&&(W.forEach(function(J){At.releaseProgram(J)}),P.isShaderMaterial&&At.releaseShaderCache(P))}this.renderBufferDirect=function(P,W,J,j,$,Mt){W===null&&(W=bt);let Pt=$.isMesh&&$.matrixWorld.determinant()<0,Ot=Id(P,W,J,j,$);et.setMaterial(j,Pt);let zt=J.index,Zt=1;if(j.wireframe===!0){if(zt=rt.getWireframeAttribute(J),zt===void 0)return;Zt=2}let Gt=J.drawRange,Xt=J.attributes.position,Ae=Gt.start*Zt,cn=(Gt.start+Gt.count)*Zt;Mt!==null&&(Ae=Math.max(Ae,Mt.start*Zt),cn=Math.min(cn,(Mt.start+Mt.count)*Zt)),zt!==null?(Ae=Math.max(Ae,0),cn=Math.min(cn,zt.count)):Xt!=null&&(Ae=Math.max(Ae,0),cn=Math.min(cn,Xt.count));let Fe=cn-Ae;if(Fe<0||Fe===1/0)return;qt.setup($,j,Ot,J,zt);let Vn,Me=Vt;if(zt!==null&&(Vn=at.get(zt),Me=Dt,Me.setIndex(Vn)),$.isMesh)j.wireframe===!0?(et.setLineWidth(j.wireframeLinewidth*St()),Me.setMode(N.LINES)):Me.setMode(N.TRIANGLES);else if($.isLine){let Jt=j.linewidth;Jt===void 0&&(Jt=1),et.setLineWidth(Jt*St()),$.isLineSegments?Me.setMode(N.LINES):$.isLineLoop?Me.setMode(N.LINE_LOOP):Me.setMode(N.LINE_STRIP)}else $.isPoints?Me.setMode(N.POINTS):$.isSprite&&Me.setMode(N.TRIANGLES);if($.isBatchedMesh)Me.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else if($.isInstancedMesh)Me.renderInstances(Ae,Fe,$.count);else if(J.isInstancedBufferGeometry){let Jt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,va=Math.min(J.instanceCount,Jt);Me.renderInstances(Ae,Fe,va)}else Me.render(Ae,Fe)};function he(P,W,J){P.transparent===!0&&P.side===Le&&P.forceSinglePass===!1?(P.side=Be,P.needsUpdate=!0,kr(P,W,J),P.side=Nn,P.needsUpdate=!0,kr(P,W,J),P.side=Le):kr(P,W,J)}this.compile=function(P,W,J=null){J===null&&(J=P),m=Ut.get(J),m.init(),v.push(m),J.traverseVisible(function($){$.isLight&&$.layers.test(W.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),P!==J&&P.traverseVisible(function($){$.isLight&&$.layers.test(W.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),m.setupLights(_._useLegacyLights);let j=new Set;return P.traverse(function($){let Mt=$.material;if(Mt)if(Array.isArray(Mt))for(let Pt=0;Pt<Mt.length;Pt++){let Ot=Mt[Pt];he(Ot,J,$),j.add(Ot)}else he(Mt,J,$),j.add(Mt)}),v.pop(),m=null,j},this.compileAsync=function(P,W,J=null){let j=this.compile(P,W,J);return new Promise($=>{function Mt(){if(j.forEach(function(Pt){pt.get(Pt).currentProgram.isReady()&&j.delete(Pt)}),j.size===0){$(P);return}setTimeout(Mt,10)}Q.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let ue=null;function Oe(P){ue&&ue(P)}function je(){Qe.stop()}function de(){Qe.start()}let Qe=new Du;Qe.setAnimationLoop(Oe),typeof self!="undefined"&&Qe.setContext(self),this.setAnimationLoop=function(P){ue=P,$t.setAnimationLoop(P),P===null?Qe.stop():Qe.start()},$t.addEventListener("sessionstart",je),$t.addEventListener("sessionend",de),this.render=function(P,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),$t.enabled===!0&&$t.isPresenting===!0&&($t.cameraAutoUpdate===!0&&$t.updateCamera(W),W=$t.getCamera()),P.isScene===!0&&P.onBeforeRender(_,P,W,w),m=Ut.get(P,v.length),m.init(),v.push(m),ht.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),V.setFromProjectionMatrix(ht),it=this.localClippingEnabled,Y=Wt.init(this.clippingPlanes,it),x=Et.get(P,p.length),x.init(),p.push(x),Dn(P,W,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(F,k),this.info.render.frame++,Y===!0&&Wt.beginShadows();let J=m.state.shadowsArray;if(ot.render(J,P,W),Y===!0&&Wt.endShadows(),this.info.autoReset===!0&&this.info.reset(),ie.render(x,P),m.setupLights(_._useLegacyLights),W.isArrayCamera){let j=W.cameras;for(let $=0,Mt=j.length;$<Mt;$++){let Pt=j[$];Il(x,P,Pt,Pt.viewport)}}else Il(x,P,W);w!==null&&(R.updateMultisampleRenderTarget(w),R.updateRenderTargetMipmap(w)),P.isScene===!0&&P.onAfterRender(_,P,W),qt.resetDefaultState(),A=-1,y=null,v.pop(),v.length>0?m=v[v.length-1]:m=null,p.pop(),p.length>0?x=p[p.length-1]:x=null};function Dn(P,W,J,j){if(P.visible===!1)return;if(P.layers.test(W.layers)){if(P.isGroup)J=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(W);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||V.intersectsSprite(P)){j&&Lt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(ht);let Pt=st.update(P),Ot=P.material;Ot.visible&&x.push(P,Pt,Ot,J,Lt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||V.intersectsObject(P))){let Pt=st.update(P),Ot=P.material;if(j&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Lt.copy(P.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),Lt.copy(Pt.boundingSphere.center)),Lt.applyMatrix4(P.matrixWorld).applyMatrix4(ht)),Array.isArray(Ot)){let zt=Pt.groups;for(let Zt=0,Gt=zt.length;Zt<Gt;Zt++){let Xt=zt[Zt],Ae=Ot[Xt.materialIndex];Ae&&Ae.visible&&x.push(P,Pt,Ae,J,Lt.z,Xt)}}else Ot.visible&&x.push(P,Pt,Ot,J,Lt.z,null)}}let Mt=P.children;for(let Pt=0,Ot=Mt.length;Pt<Ot;Pt++)Dn(Mt[Pt],W,J,j)}function Il(P,W,J,j){let $=P.opaque,Mt=P.transmissive,Pt=P.transparent;m.setupLightsView(J),Y===!0&&Wt.setGlobalState(_.clippingPlanes,J),Mt.length>0&&Ld($,Mt,W,J),j&&et.viewport(M.copy(j)),$.length>0&&zr($,W,J),Mt.length>0&&zr(Mt,W,J),Pt.length>0&&zr(Pt,W,J),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function Ld(P,W,J,j){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;let Mt=ct.isWebGL2;ut===null&&(ut=new ti(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")?ur:gi,minFilter:hr,samples:Mt?4:0})),_.getDrawingBufferSize(Rt),Mt?ut.setSize(Rt.x,Rt.y):ut.setSize(gc(Rt.x),gc(Rt.y));let Pt=_.getRenderTarget();_.setRenderTarget(ut),_.getClearColor(G),C=_.getClearAlpha(),C<1&&_.setClearColor(16777215,.5),_.clear();let Ot=_.toneMapping;_.toneMapping=mi,zr(P,J,j),R.updateMultisampleRenderTarget(ut),R.updateRenderTargetMipmap(ut);let zt=!1;for(let Zt=0,Gt=W.length;Zt<Gt;Zt++){let Xt=W[Zt],Ae=Xt.object,cn=Xt.geometry,Fe=Xt.material,Vn=Xt.group;if(Fe.side===Le&&Ae.layers.test(j.layers)){let Me=Fe.side;Fe.side=Be,Fe.needsUpdate=!0,Dl(Ae,J,j,cn,Fe,Vn),Fe.side=Me,Fe.needsUpdate=!0,zt=!0}}zt===!0&&(R.updateMultisampleRenderTarget(ut),R.updateRenderTargetMipmap(ut)),_.setRenderTarget(Pt),_.setClearColor(G,C),_.toneMapping=Ot}function zr(P,W,J){let j=W.isScene===!0?W.overrideMaterial:null;for(let $=0,Mt=P.length;$<Mt;$++){let Pt=P[$],Ot=Pt.object,zt=Pt.geometry,Zt=j===null?Pt.material:j,Gt=Pt.group;Ot.layers.test(J.layers)&&Dl(Ot,W,J,zt,Zt,Gt)}}function Dl(P,W,J,j,$,Mt){P.onBeforeRender(_,W,J,j,$,Mt),P.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),$.onBeforeRender(_,W,J,j,P,Mt),$.transparent===!0&&$.side===Le&&$.forceSinglePass===!1?($.side=Be,$.needsUpdate=!0,_.renderBufferDirect(J,W,j,$,P,Mt),$.side=Nn,$.needsUpdate=!0,_.renderBufferDirect(J,W,j,$,P,Mt),$.side=Le):_.renderBufferDirect(J,W,j,$,P,Mt),P.onAfterRender(_,W,J,j,$,Mt)}function kr(P,W,J){W.isScene!==!0&&(W=bt);let j=pt.get(P),$=m.state.lights,Mt=m.state.shadowsArray,Pt=$.state.version,Ot=At.getParameters(P,$.state,Mt,W,J),zt=At.getProgramCacheKey(Ot),Zt=j.programs;j.environment=P.isMeshStandardMaterial?W.environment:null,j.fog=W.fog,j.envMap=(P.isMeshStandardMaterial?q:T).get(P.envMap||j.environment),Zt===void 0&&(P.addEventListener("dispose",yt),Zt=new Map,j.programs=Zt);let Gt=Zt.get(zt);if(Gt!==void 0){if(j.currentProgram===Gt&&j.lightsStateVersion===Pt)return Nl(P,Ot),Gt}else Ot.uniforms=At.getUniforms(P),P.onBuild(J,Ot,_),P.onBeforeCompile(Ot,_),Gt=At.acquireProgram(Ot,zt),Zt.set(zt,Gt),j.uniforms=Ot.uniforms;let Xt=j.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Xt.clippingPlanes=Wt.uniform),Nl(P,Ot),j.needsLights=Ud(P),j.lightsStateVersion=Pt,j.needsLights&&(Xt.ambientLightColor.value=$.state.ambient,Xt.lightProbe.value=$.state.probe,Xt.directionalLights.value=$.state.directional,Xt.directionalLightShadows.value=$.state.directionalShadow,Xt.spotLights.value=$.state.spot,Xt.spotLightShadows.value=$.state.spotShadow,Xt.rectAreaLights.value=$.state.rectArea,Xt.ltc_1.value=$.state.rectAreaLTC1,Xt.ltc_2.value=$.state.rectAreaLTC2,Xt.pointLights.value=$.state.point,Xt.pointLightShadows.value=$.state.pointShadow,Xt.hemisphereLights.value=$.state.hemi,Xt.directionalShadowMap.value=$.state.directionalShadowMap,Xt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Xt.spotShadowMap.value=$.state.spotShadowMap,Xt.spotLightMatrix.value=$.state.spotLightMatrix,Xt.spotLightMap.value=$.state.spotLightMap,Xt.pointShadowMap.value=$.state.pointShadowMap,Xt.pointShadowMatrix.value=$.state.pointShadowMatrix),j.currentProgram=Gt,j.uniformsList=null,Gt}function Ul(P){if(P.uniformsList===null){let W=P.currentProgram.getUniforms();P.uniformsList=Ss.seqWithValue(W.seq,P.uniforms)}return P.uniformsList}function Nl(P,W){let J=pt.get(P);J.outputColorSpace=W.outputColorSpace,J.batching=W.batching,J.instancing=W.instancing,J.instancingColor=W.instancingColor,J.skinning=W.skinning,J.morphTargets=W.morphTargets,J.morphNormals=W.morphNormals,J.morphColors=W.morphColors,J.morphTargetsCount=W.morphTargetsCount,J.numClippingPlanes=W.numClippingPlanes,J.numIntersection=W.numClipIntersection,J.vertexAlphas=W.vertexAlphas,J.vertexTangents=W.vertexTangents,J.toneMapping=W.toneMapping}function Id(P,W,J,j,$){W.isScene!==!0&&(W=bt),R.resetTextureUnits();let Mt=W.fog,Pt=j.isMeshStandardMaterial?W.environment:null,Ot=w===null?_.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Qn,zt=(j.isMeshStandardMaterial?q:T).get(j.envMap||Pt),Zt=j.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Gt=!!J.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Xt=!!J.morphAttributes.position,Ae=!!J.morphAttributes.normal,cn=!!J.morphAttributes.color,Fe=mi;j.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Fe=_.toneMapping);let Vn=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Me=Vn!==void 0?Vn.length:0,Jt=pt.get(j),va=m.state.lights;if(Y===!0&&(it===!0||P!==y)){let pn=P===y&&j.id===A;Wt.setState(j,P,pn)}let we=!1;j.version===Jt.__version?(Jt.needsLights&&Jt.lightsStateVersion!==va.state.version||Jt.outputColorSpace!==Ot||$.isBatchedMesh&&Jt.batching===!1||!$.isBatchedMesh&&Jt.batching===!0||$.isInstancedMesh&&Jt.instancing===!1||!$.isInstancedMesh&&Jt.instancing===!0||$.isSkinnedMesh&&Jt.skinning===!1||!$.isSkinnedMesh&&Jt.skinning===!0||$.isInstancedMesh&&Jt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Jt.instancingColor===!1&&$.instanceColor!==null||Jt.envMap!==zt||j.fog===!0&&Jt.fog!==Mt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==Wt.numPlanes||Jt.numIntersection!==Wt.numIntersection)||Jt.vertexAlphas!==Zt||Jt.vertexTangents!==Gt||Jt.morphTargets!==Xt||Jt.morphNormals!==Ae||Jt.morphColors!==cn||Jt.toneMapping!==Fe||ct.isWebGL2===!0&&Jt.morphTargetsCount!==Me)&&(we=!0):(we=!0,Jt.__version=j.version);let Ai=Jt.currentProgram;we===!0&&(Ai=kr(j,W,$));let Ol=!1,$s=!1,Ma=!1,Xe=Ai.getUniforms(),Ri=Jt.uniforms;if(et.useProgram(Ai.program)&&(Ol=!0,$s=!0,Ma=!0),j.id!==A&&(A=j.id,$s=!0),Ol||y!==P){Xe.setValue(N,"projectionMatrix",P.projectionMatrix),Xe.setValue(N,"viewMatrix",P.matrixWorldInverse);let pn=Xe.map.cameraPosition;pn!==void 0&&pn.setValue(N,Lt.setFromMatrixPosition(P.matrixWorld)),ct.logarithmicDepthBuffer&&Xe.setValue(N,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Xe.setValue(N,"isOrthographic",P.isOrthographicCamera===!0),y!==P&&(y=P,$s=!0,Ma=!0)}if($.isSkinnedMesh){Xe.setOptional(N,$,"bindMatrix"),Xe.setOptional(N,$,"bindMatrixInverse");let pn=$.skeleton;pn&&(ct.floatVertexTextures?(pn.boneTexture===null&&pn.computeBoneTexture(),Xe.setValue(N,"boneTexture",pn.boneTexture,R)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}$.isBatchedMesh&&(Xe.setOptional(N,$,"batchingTexture"),Xe.setValue(N,"batchingTexture",$._matricesTexture,R));let Ea=J.morphAttributes;if((Ea.position!==void 0||Ea.normal!==void 0||Ea.color!==void 0&&ct.isWebGL2===!0)&&Qt.update($,J,Ai),($s||Jt.receiveShadow!==$.receiveShadow)&&(Jt.receiveShadow=$.receiveShadow,Xe.setValue(N,"receiveShadow",$.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Ri.envMap.value=zt,Ri.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),$s&&(Xe.setValue(N,"toneMappingExposure",_.toneMappingExposure),Jt.needsLights&&Dd(Ri,Ma),Mt&&j.fog===!0&&mt.refreshFogUniforms(Ri,Mt),mt.refreshMaterialUniforms(Ri,j,O,D,ut),Ss.upload(N,Ul(Jt),Ri,R)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Ss.upload(N,Ul(Jt),Ri,R),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Xe.setValue(N,"center",$.center),Xe.setValue(N,"modelViewMatrix",$.modelViewMatrix),Xe.setValue(N,"normalMatrix",$.normalMatrix),Xe.setValue(N,"modelMatrix",$.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let pn=j.uniformsGroups;for(let ba=0,Nd=pn.length;ba<Nd;ba++)if(ct.isWebGL2){let Fl=pn[ba];se.update(Fl,Ai),se.bind(Fl,Ai)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ai}function Dd(P,W){P.ambientLightColor.needsUpdate=W,P.lightProbe.needsUpdate=W,P.directionalLights.needsUpdate=W,P.directionalLightShadows.needsUpdate=W,P.pointLights.needsUpdate=W,P.pointLightShadows.needsUpdate=W,P.spotLights.needsUpdate=W,P.spotLightShadows.needsUpdate=W,P.rectAreaLights.needsUpdate=W,P.hemisphereLights.needsUpdate=W}function Ud(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(P,W,J){pt.get(P.texture).__webglTexture=W,pt.get(P.depthTexture).__webglTexture=J;let j=pt.get(P);j.__hasExternalTextures=!0,j.__hasExternalTextures&&(j.__autoAllocateDepthBuffer=J===void 0,j.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(P,W){let J=pt.get(P);J.__webglFramebuffer=W,J.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(P,W=0,J=0){w=P,S=W,b=J;let j=!0,$=null,Mt=!1,Pt=!1;if(P){let zt=pt.get(P);zt.__useDefaultFramebuffer!==void 0?(et.bindFramebuffer(N.FRAMEBUFFER,null),j=!1):zt.__webglFramebuffer===void 0?R.setupRenderTarget(P):zt.__hasExternalTextures&&R.rebindTextures(P,pt.get(P.texture).__webglTexture,pt.get(P.depthTexture).__webglTexture);let Zt=P.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Pt=!0);let Gt=pt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Gt[W])?$=Gt[W][J]:$=Gt[W],Mt=!0):ct.isWebGL2&&P.samples>0&&R.useMultisampledRTT(P)===!1?$=pt.get(P).__webglMultisampledFramebuffer:Array.isArray(Gt)?$=Gt[J]:$=Gt,M.copy(P.viewport),I.copy(P.scissor),z=P.scissorTest}else M.copy(X).multiplyScalar(O).floor(),I.copy(Z).multiplyScalar(O).floor(),z=K;if(et.bindFramebuffer(N.FRAMEBUFFER,$)&&ct.drawBuffers&&j&&et.drawBuffers(P,$),et.viewport(M),et.scissor(I),et.setScissorTest(z),Mt){let zt=pt.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+W,zt.__webglTexture,J)}else if(Pt){let zt=pt.get(P.texture),Zt=W||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,zt.__webglTexture,J||0,Zt)}A=-1},this.readRenderTargetPixels=function(P,W,J,j,$,Mt,Pt){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=pt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Pt!==void 0&&(Ot=Ot[Pt]),Ot){et.bindFramebuffer(N.FRAMEBUFFER,Ot);try{let zt=P.texture,Zt=zt.format,Gt=zt.type;if(Zt!==Tn&&wt.convert(Zt)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Xt=Gt===ur&&(Q.has("EXT_color_buffer_half_float")||ct.isWebGL2&&Q.has("EXT_color_buffer_float"));if(Gt!==gi&&wt.convert(Gt)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Gt===fi&&(ct.isWebGL2||Q.has("OES_texture_float")||Q.has("WEBGL_color_buffer_float")))&&!Xt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=P.width-j&&J>=0&&J<=P.height-$&&N.readPixels(W,J,j,$,wt.convert(Zt),wt.convert(Gt),Mt)}finally{let zt=w!==null?pt.get(w).__webglFramebuffer:null;et.bindFramebuffer(N.FRAMEBUFFER,zt)}}},this.copyFramebufferToTexture=function(P,W,J=0){let j=Math.pow(2,-J),$=Math.floor(W.image.width*j),Mt=Math.floor(W.image.height*j);R.setTexture2D(W,0),N.copyTexSubImage2D(N.TEXTURE_2D,J,0,0,P.x,P.y,$,Mt),et.unbindTexture()},this.copyTextureToTexture=function(P,W,J,j=0){let $=W.image.width,Mt=W.image.height,Pt=wt.convert(J.format),Ot=wt.convert(J.type);R.setTexture2D(J,0),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,J.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,J.unpackAlignment),W.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,j,P.x,P.y,$,Mt,Pt,Ot,W.image.data):W.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,j,P.x,P.y,W.mipmaps[0].width,W.mipmaps[0].height,Pt,W.mipmaps[0].data):N.texSubImage2D(N.TEXTURE_2D,j,P.x,P.y,Pt,Ot,W.image),j===0&&J.generateMipmaps&&N.generateMipmap(N.TEXTURE_2D),et.unbindTexture()},this.copyTextureToTexture3D=function(P,W,J,j,$=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Mt=P.max.x-P.min.x+1,Pt=P.max.y-P.min.y+1,Ot=P.max.z-P.min.z+1,zt=wt.convert(j.format),Zt=wt.convert(j.type),Gt;if(j.isData3DTexture)R.setTexture3D(j,0),Gt=N.TEXTURE_3D;else if(j.isDataArrayTexture||j.isCompressedArrayTexture)R.setTexture2DArray(j,0),Gt=N.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,j.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,j.unpackAlignment);let Xt=N.getParameter(N.UNPACK_ROW_LENGTH),Ae=N.getParameter(N.UNPACK_IMAGE_HEIGHT),cn=N.getParameter(N.UNPACK_SKIP_PIXELS),Fe=N.getParameter(N.UNPACK_SKIP_ROWS),Vn=N.getParameter(N.UNPACK_SKIP_IMAGES),Me=J.isCompressedTexture?J.mipmaps[$]:J.image;N.pixelStorei(N.UNPACK_ROW_LENGTH,Me.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Me.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,P.min.x),N.pixelStorei(N.UNPACK_SKIP_ROWS,P.min.y),N.pixelStorei(N.UNPACK_SKIP_IMAGES,P.min.z),J.isDataTexture||J.isData3DTexture?N.texSubImage3D(Gt,$,W.x,W.y,W.z,Mt,Pt,Ot,zt,Zt,Me.data):J.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),N.compressedTexSubImage3D(Gt,$,W.x,W.y,W.z,Mt,Pt,Ot,zt,Me.data)):N.texSubImage3D(Gt,$,W.x,W.y,W.z,Mt,Pt,Ot,zt,Zt,Me),N.pixelStorei(N.UNPACK_ROW_LENGTH,Xt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ae),N.pixelStorei(N.UNPACK_SKIP_PIXELS,cn),N.pixelStorei(N.UNPACK_SKIP_ROWS,Fe),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Vn),$===0&&j.generateMipmaps&&N.generateMipmap(Gt),et.unbindTexture()},this.initTexture=function(P){P.isCubeTexture?R.setTextureCube(P,0):P.isData3DTexture?R.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?R.setTexture2DArray(P,0):R.setTexture2D(P,0),et.unbindTexture()},this.resetState=function(){S=0,b=0,w=null,et.reset(),qt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===tl?"display-p3":"srgb",e.unpackColorSpace=ae.workingColorSpace===Jo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===pe?Bi:Au}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Bi?pe:Qn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Lc=class extends ki{};Lc.prototype.isWebGL1Renderer=!0;ni=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new _t(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Vi=class extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},Ic=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=fc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=jn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},tn=new L,Fo=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Jn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Jn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Jn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Jn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array),s=ce(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array),s=ce(s,this.array),r=ce(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Mi=class extends vi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new _t(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},tr=new L,ms=new L,gs=new L,xs=new nt,er=new nt,Bu=new re,ho=new L,nr=new L,uo=new L,su=new nt,nc=new nt,ru=new nt,Gi=class extends $e{constructor(t=new Mi){if(super(),this.isSprite=!0,this.type="Sprite",ps===void 0){ps=new ze;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ic(e,5);ps.setIndex([0,1,2,0,2,3]),ps.setAttribute("position",new Fo(i,3,0,!1)),ps.setAttribute("uv",new Fo(i,2,3,!1))}this.geometry=ps,this.material=t,this.center=new nt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ms.setFromMatrixScale(this.matrixWorld),Bu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),gs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ms.multiplyScalar(-gs.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;fo(ho.set(-.5,-.5,0),gs,o,ms,s,r),fo(nr.set(.5,-.5,0),gs,o,ms,s,r),fo(uo.set(.5,.5,0),gs,o,ms,s,r),su.set(0,0),nc.set(1,0),ru.set(1,1);let a=t.ray.intersectTriangle(ho,nr,uo,!1,tr);if(a===null&&(fo(nr.set(-.5,.5,0),gs,o,ms,s,r),nc.set(0,1),a=t.ray.intersectTriangle(ho,uo,nr,!1,tr),a===null))return;let l=t.ray.origin.distanceTo(tr);l<t.near||l>t.far||e.push({distance:l,point:tr.clone(),uv:Oi.getInterpolation(tr,ho,nr,uo,su,nc,ru,new nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};Ho=class extends Ge{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ys=new re,ou=new re,po=[],au=new ei,Cx=new re,ir=new tt,sr=new zi,pr=class extends tt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ho(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Cx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ys),au.copy(t.boundingBox).applyMatrix4(ys),this.boundingBox.union(au)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ys),sr.copy(t.boundingSphere).applyMatrix4(ys),this.boundingSphere.union(sr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ir.geometry=this.geometry,ir.material=this.material,ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sr.copy(this.boundingSphere),sr.applyMatrix4(i),t.ray.intersectsSphere(sr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ys),ou.multiplyMatrices(i,ys),ir.matrixWorld=ou,ir.raycast(t,po);for(let o=0,a=po.length;o<a;o++){let l=po[o];l.instanceId=r,l.object=this,e.push(l)}po.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ho(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends yn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},_n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new nt:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new L,s=[],r=[],o=[],a=new L,l=new re;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ve(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ve(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},mr=class extends _n{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e){let i=e||new nt,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Dc=class extends mr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};mo=new L,ic=new nl,sc=new nl,rc=new nl,Ls=class extends _n{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new L){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(mo.subVectors(s[0],s[1]).add(s[0]),c=mo);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(mo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=mo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),ic.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),sc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),rc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(ic.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),sc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),rc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(ic.calc(l),sc.calc(l),rc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Bo=class extends _n{constructor(t=new nt,e=new nt,i=new nt,s=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new nt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(lr(t,s.x,r.x,o.x,a.x),lr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Uc=class extends _n{constructor(t=new L,e=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(lr(t,s.x,r.x,o.x,a.x),lr(t,s.y,r.y,o.y,a.y),lr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zo=class extends _n{constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nc=class extends _n{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ko=class extends _n{constructor(t=new nt,e=new nt,i=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new nt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(cr(t,s.x,r.x,o.x),cr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vo=class extends _n{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(cr(t,s.x,r.x,o.x),cr(t,s.y,r.y,o.y),cr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wi=class extends _n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(cu(a,l.x,c.x,h.x,u.x),cu(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new nt().fromArray(s))}return this}},Go=Object.freeze({__proto__:null,ArcCurve:Dc,CatmullRomCurve3:Ls,CubicBezierCurve:Bo,CubicBezierCurve3:Uc,EllipseCurve:mr,LineCurve:zo,LineCurve3:Nc,QuadraticBezierCurve:ko,QuadraticBezierCurve3:Vo,SplineCurve:Wi}),Oc=class extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Go[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Go[s.type]().fromJSON(s))}return this}},Ei=class extends Oc{constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new zo(this.currentPoint.clone(),new nt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ko(this.currentPoint.clone(),new nt(t,e),new nt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Bo(this.currentPoint.clone(),new nt(t,e),new nt(i,s),new nt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Wi(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new mr(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},We=class n extends ze{constructor(t=[new nt(0,-.5),new nt(.5,0),new nt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ve(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new L,d=new nt,f=new L,g=new L,x=new L,m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let v=0;v<=e;v++){let _=i+v*h*s,E=Math.sin(_),S=Math.cos(_);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*E,u.y=t[b].y,u.z=t[b].x*S,o.push(u.x,u.y,u.z),d.x=v/e,d.y=b/(t.length-1),a.push(d.x,d.y);let w=l[3*b+0]*E,A=l[3*b+1],y=l[3*b+0]*S;c.push(w,A,y)}}for(let v=0;v<e;v++)for(let _=0;_<t.length-1;_++){let E=_+v*t.length,S=E,b=E+t.length,w=E+t.length+1,A=E+1;r.push(S,b,A),r.push(w,A,b)}this.setIndex(r),this.setAttribute("position",new jt(o,3)),this.setAttribute("uv",new jt(a,2)),this.setAttribute("normal",new jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},gr=class n extends We{constructor(t=1,e=1,i=4,s=8){let r=new Ei;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}},Is=class n extends ze{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new L,h=new nt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new jt(o,3)),this.setAttribute("normal",new jt(a,3)),this.setAttribute("uv",new jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ne=class n extends ze{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=i/2,p=0;v(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(d,3)),this.setAttribute("uv",new jt(f,2));function v(){let E=new L,S=new L,b=0,w=(e-t)/i;for(let A=0;A<=r;A++){let y=[],M=A/r,I=M*(e-t)+t;for(let z=0;z<=s;z++){let G=z/s,C=G*l+a,B=Math.sin(C),D=Math.cos(C);S.x=I*B,S.y=-M*i+m,S.z=I*D,u.push(S.x,S.y,S.z),E.set(B,w,D).normalize(),d.push(E.x,E.y,E.z),f.push(G,1-M),y.push(g++)}x.push(y)}for(let A=0;A<s;A++)for(let y=0;y<r;y++){let M=x[y][A],I=x[y+1][A],z=x[y+1][A+1],G=x[y][A+1];h.push(M,I,G),h.push(I,z,G),b+=6}c.addGroup(p,b,0),p+=b}function _(E){let S=g,b=new nt,w=new L,A=0,y=E===!0?t:e,M=E===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;let I=g;for(let z=0;z<=s;z++){let C=z/s*l+a,B=Math.cos(C),D=Math.sin(C);w.x=y*D,w.y=m*M,w.z=y*B,u.push(w.x,w.y,w.z),d.push(0,M,0),b.x=B*.5+.5,b.y=D*.5*M+.5,f.push(b.x,b.y),g++}for(let z=0;z<s;z++){let G=S+z,C=I+z;E===!0?h.push(C,C+1,G):h.push(C+1,C,G),A+=3}c.addGroup(p,A,E===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xr=class n extends Ne{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wo=class n extends ze{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new jt(r,3)),this.setAttribute("normal",new jt(r.slice(),3)),this.setAttribute("uv",new jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let _=new L,E=new L,S=new L;for(let b=0;b<e.length;b+=3)f(e[b+0],_),f(e[b+1],E),f(e[b+2],S),l(_,E,S,v)}function l(v,_,E,S){let b=S+1,w=[];for(let A=0;A<=b;A++){w[A]=[];let y=v.clone().lerp(E,A/b),M=_.clone().lerp(E,A/b),I=b-A;for(let z=0;z<=I;z++)z===0&&A===b?w[A][z]=y:w[A][z]=y.clone().lerp(M,z/I)}for(let A=0;A<b;A++)for(let y=0;y<2*(b-A)-1;y++){let M=Math.floor(y/2);y%2===0?(d(w[A][M+1]),d(w[A+1][M]),d(w[A][M])):(d(w[A][M+1]),d(w[A+1][M+1]),d(w[A+1][M]))}}function c(v){let _=new L;for(let E=0;E<r.length;E+=3)_.x=r[E+0],_.y=r[E+1],_.z=r[E+2],_.normalize().multiplyScalar(v),r[E+0]=_.x,r[E+1]=_.y,r[E+2]=_.z}function h(){let v=new L;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let E=m(v)/2/Math.PI+.5,S=p(v)/Math.PI+.5;o.push(E,1-S)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){let _=o[v+0],E=o[v+2],S=o[v+4],b=Math.max(_,E,S),w=Math.min(_,E,S);b>.9&&w<.1&&(_<.2&&(o[v+0]+=1),E<.2&&(o[v+2]+=1),S<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,_){let E=v*3;_.x=t[E+0],_.y=t[E+1],_.z=t[E+2]}function g(){let v=new L,_=new L,E=new L,S=new L,b=new nt,w=new nt,A=new nt;for(let y=0,M=0;y<r.length;y+=9,M+=6){v.set(r[y+0],r[y+1],r[y+2]),_.set(r[y+3],r[y+4],r[y+5]),E.set(r[y+6],r[y+7],r[y+8]),b.set(o[M+0],o[M+1]),w.set(o[M+2],o[M+3]),A.set(o[M+4],o[M+5]),S.copy(v).add(_).add(E).divideScalar(3);let I=m(S);x(b,M+0,v,I),x(w,M+2,_,I),x(A,M+4,E,I)}}function x(v,_,E,S){S<0&&v.x===1&&(o[_]=v.x-1),E.x===0&&E.z===0&&(o[_]=S/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},bi=class extends Ei{constructor(t){super(t),this.uuid=jn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ei().fromJSON(s))}return this}},Fx={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=zu(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,f;if(i&&(r=Vx(n,t,r,e)),n.length>80*e){a=c=n[0],l=h=n[1];for(let g=e;g<s;g+=e)u=n[g],d=n[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return yr(r,o,e,a,l,f,0),o}};xi=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];hu(t),uu(i,t);let o=t.length;e.forEach(hu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,uu(i,e[l]);let a=Fx.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};Mr=class n extends ze{constructor(t=new bi([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new jt(s,3)),this.setAttribute("uv",new jt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:ty,_,E=!1,S,b,w,A;p&&(_=p.getSpacedPoints(h),E=!0,d=!1,S=p.computeFrenetFrames(h,!1),b=new L,w=new L,A=new L),d||(m=0,f=0,g=0,x=0);let y=a.extractPoints(c),M=y.shape,I=y.holes;if(!xi.isClockWise(M)){M=M.reverse();for(let N=0,lt=I.length;N<lt;N++){let Q=I[N];xi.isClockWise(Q)&&(I[N]=Q.reverse())}}let G=xi.triangulateShape(M,I),C=M;for(let N=0,lt=I.length;N<lt;N++){let Q=I[N];M=M.concat(Q)}function B(N,lt,Q){return lt||console.error("THREE.ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(lt,Q)}let D=M.length,O=G.length;function F(N,lt,Q){let ct,et,vt,pt=N.x-lt.x,R=N.y-lt.y,T=Q.x-N.x,q=Q.y-N.y,at=pt*pt+R*R,rt=pt*q-R*T;if(Math.abs(rt)>Number.EPSILON){let st=Math.sqrt(at),At=Math.sqrt(T*T+q*q),mt=lt.x-R/st,Et=lt.y+pt/st,Ut=Q.x-q/At,Wt=Q.y+T/At,ot=((Ut-mt)*q-(Wt-Et)*T)/(pt*q-R*T);ct=mt+pt*ot-N.x,et=Et+R*ot-N.y;let ie=ct*ct+et*et;if(ie<=2)return new nt(ct,et);vt=Math.sqrt(ie/2)}else{let st=!1;pt>Number.EPSILON?T>Number.EPSILON&&(st=!0):pt<-Number.EPSILON?T<-Number.EPSILON&&(st=!0):Math.sign(R)===Math.sign(q)&&(st=!0),st?(ct=-R,et=pt,vt=Math.sqrt(at)):(ct=pt,et=R,vt=Math.sqrt(at/2))}return new nt(ct/vt,et/vt)}let k=[];for(let N=0,lt=C.length,Q=lt-1,ct=N+1;N<lt;N++,Q++,ct++)Q===lt&&(Q=0),ct===lt&&(ct=0),k[N]=F(C[N],C[Q],C[ct]);let X=[],Z,K=k.concat();for(let N=0,lt=I.length;N<lt;N++){let Q=I[N];Z=[];for(let ct=0,et=Q.length,vt=et-1,pt=ct+1;ct<et;ct++,vt++,pt++)vt===et&&(vt=0),pt===et&&(pt=0),Z[ct]=F(Q[ct],Q[vt],Q[pt]);X.push(Z),K=K.concat(Z)}for(let N=0;N<m;N++){let lt=N/m,Q=f*Math.cos(lt*Math.PI/2),ct=g*Math.sin(lt*Math.PI/2)+x;for(let et=0,vt=C.length;et<vt;et++){let pt=B(C[et],k[et],ct);ht(pt.x,pt.y,-Q)}for(let et=0,vt=I.length;et<vt;et++){let pt=I[et];Z=X[et];for(let R=0,T=pt.length;R<T;R++){let q=B(pt[R],Z[R],ct);ht(q.x,q.y,-Q)}}}let V=g+x;for(let N=0;N<D;N++){let lt=d?B(M[N],K[N],V):M[N];E?(w.copy(S.normals[0]).multiplyScalar(lt.x),b.copy(S.binormals[0]).multiplyScalar(lt.y),A.copy(_[0]).add(w).add(b),ht(A.x,A.y,A.z)):ht(lt.x,lt.y,0)}for(let N=1;N<=h;N++)for(let lt=0;lt<D;lt++){let Q=d?B(M[lt],K[lt],V):M[lt];E?(w.copy(S.normals[N]).multiplyScalar(Q.x),b.copy(S.binormals[N]).multiplyScalar(Q.y),A.copy(_[N]).add(w).add(b),ht(A.x,A.y,A.z)):ht(Q.x,Q.y,u/h*N)}for(let N=m-1;N>=0;N--){let lt=N/m,Q=f*Math.cos(lt*Math.PI/2),ct=g*Math.sin(lt*Math.PI/2)+x;for(let et=0,vt=C.length;et<vt;et++){let pt=B(C[et],k[et],ct);ht(pt.x,pt.y,u+Q)}for(let et=0,vt=I.length;et<vt;et++){let pt=I[et];Z=X[et];for(let R=0,T=pt.length;R<T;R++){let q=B(pt[R],Z[R],ct);E?ht(q.x,q.y+_[h-1].y,_[h-1].x+Q):ht(q.x,q.y,u+Q)}}}Y(),it();function Y(){let N=s.length/3;if(d){let lt=0,Q=D*lt;for(let ct=0;ct<O;ct++){let et=G[ct];Rt(et[2]+Q,et[1]+Q,et[0]+Q)}lt=h+m*2,Q=D*lt;for(let ct=0;ct<O;ct++){let et=G[ct];Rt(et[0]+Q,et[1]+Q,et[2]+Q)}}else{for(let lt=0;lt<O;lt++){let Q=G[lt];Rt(Q[2],Q[1],Q[0])}for(let lt=0;lt<O;lt++){let Q=G[lt];Rt(Q[0]+D*h,Q[1]+D*h,Q[2]+D*h)}}i.addGroup(N,s.length/3-N,0)}function it(){let N=s.length/3,lt=0;ut(C,lt),lt+=C.length;for(let Q=0,ct=I.length;Q<ct;Q++){let et=I[Q];ut(et,lt),lt+=et.length}i.addGroup(N,s.length/3-N,1)}function ut(N,lt){let Q=N.length;for(;--Q>=0;){let ct=Q,et=Q-1;et<0&&(et=N.length-1);for(let vt=0,pt=h+m*2;vt<pt;vt++){let R=D*vt,T=D*(vt+1),q=lt+ct+R,at=lt+et+R,rt=lt+et+T,st=lt+ct+T;Lt(q,at,rt,st)}}}function ht(N,lt,Q){l.push(N),l.push(lt),l.push(Q)}function Rt(N,lt,Q){bt(N),bt(lt),bt(Q);let ct=s.length/3,et=v.generateTopUV(i,s,ct-3,ct-2,ct-1);St(et[0]),St(et[1]),St(et[2])}function Lt(N,lt,Q,ct){bt(N),bt(lt),bt(ct),bt(lt),bt(Q),bt(ct);let et=s.length/3,vt=v.generateSideWallUV(i,s,et-6,et-3,et-2,et-1);St(vt[0]),St(vt[1]),St(vt[3]),St(vt[1]),St(vt[2]),St(vt[3])}function bt(N){s.push(l[N*3+0]),s.push(l[N*3+1]),s.push(l[N*3+2])}function St(N){r.push(N.x),r.push(N.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return ey(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Go[s.type]().fromJSON(s)),new n(i,t.options)}},ty={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new nt(r,o),new nt(a,l),new nt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new nt(o,1-l),new nt(c,1-u),new nt(d,1-g),new nt(x,1-p)]:[new nt(a,1-l),new nt(h,1-u),new nt(f,1-g),new nt(m,1-p)]}};Ds=class n extends Wo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},qi=class n extends Wo{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Er=class n extends ze{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new L,g=new nt;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let p=r+m/i*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){let m=x*(i+1);for(let p=0;p<i;p++){let v=p+m,_=v,E=v+i+1,S=v+i+2,b=v+1;a.push(_,E,b),a.push(E,S,b)}}this.setIndex(a),this.setAttribute("position",new jt(l,3)),this.setAttribute("normal",new jt(c,3)),this.setAttribute("uv",new jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Xo=class n extends ze{constructor(t=new bi([new nt(0,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new jt(s,3)),this.setAttribute("normal",new jt(r,3)),this.setAttribute("uv",new jt(o,2));function c(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,g=d.holes;xi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let v=g[m];xi.isClockWise(v)===!0&&(g[m]=v.reverse())}let x=xi.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let v=g[m];f=f.concat(v)}for(let m=0,p=f.length;m<p;m++){let v=f[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,p=x.length;m<p;m++){let v=x[m],_=v[0]+u,E=v[1]+u,S=v[2]+u;i.push(_,E,S),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return ny(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};dn=class n extends ze{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new L,d=new L,f=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let v=[],_=p/i,E=0;p===0&&o===0?E=.5/e:p===i&&l===Math.PI&&(E=-.5/e);for(let S=0;S<=e;S++){let b=S/e;u.x=-t*Math.cos(s+b*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+b*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(b+E,1-_),v.push(c++)}h.push(v)}for(let p=0;p<i;p++)for(let v=0;v<e;v++){let _=h[p][v+1],E=h[p][v],S=h[p+1][v],b=h[p+1][v+1];(p!==0||o>0)&&f.push(_,E,b),(p!==i-1||l<Math.PI)&&f.push(E,S,b)}this.setIndex(f),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(x,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ii=class n extends ze{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new L,u=new L,d=new L;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,v=(s+1)*f+g;o.push(x,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new jt(a,3)),this.setAttribute("normal",new jt(l,3)),this.setAttribute("uv",new jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},br=class n extends ze{constructor(t=new Vo(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,c=new nt,h=new L,u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(d,3)),this.setAttribute("uv",new jt(f,2));function x(){for(let _=0;_<e;_++)m(_);m(r===!1?e:0),v(),p()}function m(_){h=t.getPointAt(_/e,h);let E=o.normals[_],S=o.binormals[_];for(let b=0;b<=s;b++){let w=b/s*Math.PI*2,A=Math.sin(w),y=-Math.cos(w);l.x=y*E.x+A*S.x,l.y=y*E.y+A*S.y,l.z=y*E.z+A*S.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=e;_++)for(let E=1;E<=s;E++){let S=(s+1)*(_-1)+(E-1),b=(s+1)*_+(E-1),w=(s+1)*_+E,A=(s+1)*(_-1)+E;g.push(S,b,A),g.push(b,w,A)}}function v(){for(let _=0;_<=e;_++)for(let E=0;E<=s;E++)c.x=_/e,c.y=E/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Go[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},ne=class extends vi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new _t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ru,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};Us=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Bc=class extends Us{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mh,endingEnd:mh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case gh:r=t,a=2*e-i;break;case xh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case gh:o=t,l=2*i-e;break;case xh:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,_=(-1-f)*m+(1.5+f)*x+.5*g,E=f*m-f*x;for(let S=0;S!==a;++S)r[S]=p*o[h+S]+v*o[c+S]+_*o[l+S]+E*o[u+S];return r}},zc=class extends Us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},kc=class extends Us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Rn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=yo(e,this.TimeBufferType),this.values=yo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:yo(t.times,Array),values:yo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new kc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new zc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Bc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case vo:e=this.InterpolantFactoryMethodDiscrete;break;case Mo:e=this.InterpolantFactoryMethodLinear;break;case La:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vo;case this.InterpolantFactoryMethodLinear:return Mo;case this.InterpolantFactoryMethodSmooth:return La}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&iy(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===La,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=Mo;Yi=class extends Rn{};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=vo;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;Vc=class extends Rn{};Vc.prototype.ValueTypeName="color";Gc=class extends Rn{};Gc.prototype.ValueTypeName="number";Wc=class extends Us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)An.slerpFlat(r,0,o,c-a,o,c,l);return r}},Sr=class extends Rn{InterpolantFactoryMethodLinear(t){return new Wc(this.times,this.values,this.getValueSize(),t)}};Sr.prototype.ValueTypeName="quaternion";Sr.prototype.DefaultInterpolation=Mo;Sr.prototype.InterpolantFactoryMethodSmooth=void 0;Zi=class extends Rn{};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=vo;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;Xc=class extends Rn{};Xc.prototype.ValueTypeName="vector";qc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},sy=new qc,Yc=class{constructor(t){this.manager=t!==void 0?t:sy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Yc.DEFAULT_MATERIAL_NAME="__DEFAULT";wr=class extends $e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new _t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Ns=class extends wr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},oc=new re,du=new L,fu=new L,qo=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fr,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;du.setFromMatrixPosition(t.matrixWorld),e.position.copy(du),fu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fu),e.updateMatrixWorld(),oc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(oc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},pu=new re,rr=new L,ac=new L,Zc=class extends qo{constructor(){super(new Ze(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new nt(4,2),this._viewportCount=6,this._viewports=[new ye(2,1,1,1),new ye(0,1,1,1),new ye(3,1,1,1),new ye(1,1,1,1),new ye(3,0,1,1),new ye(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),rr.setFromMatrixPosition(t.matrixWorld),i.position.copy(rr),ac.copy(i.position),ac.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(ac),i.updateMatrixWorld(),s.makeTranslation(-rr.x,-rr.y,-rr.z),pu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pu)}},ke=class extends wr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Zc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},$c=class extends qo{constructor(){super(new Cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Os=class extends wr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new $c}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Yo=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=mu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=mu();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};il="\\[\\]\\.:\\/",ry=new RegExp("["+il+"]","g"),sl="[^"+il+"]",oy="[^"+il.replace("\\.","")+"]",ay=/((?:WC+[\/:])*)/.source.replace("WC",sl),cy=/(WCOD+)?/.source.replace("WCOD",oy),ly=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sl),hy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sl),uy=new RegExp("^"+ay+cy+ly+hy+"$"),dy=["material","materials","bones","map"],Jc=class{constructor(t,e,i){let s=i||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},xe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ry,"")}static parseTrackName(t){let e=uy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);dy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=Jc;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];r_=new Float32Array(1),Zo=class{constructor(t,e,i=0,s=1/0){this.ray=new Po(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,i=[]){return Kc(t,this,i,e),i.sort(gu),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Kc(t[s],this,i,e);return i.sort(gu),i}};typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160")});function Hs(n){let t=new Te;return t.color.setScalar(n),t}var ta,Gu=Sa(()=>{Qo();ta=class extends Vi{constructor(t=null){super();let e=new Ie;e.deleteAttribute("uv");let i=new ne({side:Be}),s=new ne,r=5;t!==null&&t._useLegacyLights===!1&&(r=900);let o=new ke(16777215,r,28,2);o.position.set(.418,16.199,.3),this.add(o);let a=new tt(e,i);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let l=new tt(e,s);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let c=new tt(e,s);c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),this.add(c);let h=new tt(e,s);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let u=new tt(e,s);u.position.set(-2.017,.018,6.124),u.rotation.set(0,.333,0),u.scale.set(2.002,4.566,2.064),this.add(u);let d=new tt(e,s);d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),this.add(d);let f=new tt(e,s);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let g=new tt(e,Hs(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let x=new tt(e,Hs(50));x.position.set(-16.109,18.021,-8.207),x.scale.set(.1,2.425,2.751),this.add(x);let m=new tt(e,Hs(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let p=new tt(e,Hs(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let v=new tt(e,Hs(20));v.position.set(3.235,11.486,-12.541),v.scale.set(2.5,2,.1),this.add(v);let _=new tt(e,Hs(100));_.position.set(0,20,0),_.scale.set(1,.1,1),this.add(_)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}}});function vn(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Tr.copy(t),Tr[i]=0,Tr.normalize();let c=.5*o/(o+a),h=1-Tr.angleTo(n)/l;return Math.sign(Tr[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Tr,Si,Wu=Sa(()=>{Qo();Tr=new L;Si=class extends Ie{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new L,l=new L,c=new L(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,g=new L,x=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*r,h[m+1]=c.y*Math.sign(a.y)+l.y*r,h[m+2]=c.z*Math.sign(a.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/f)){case 0:g.set(1,0,0),d[p+0]=vn(g,l,"z","y",r,i),d[p+1]=1-vn(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),d[p+0]=1-vn(g,l,"z","y",r,i),d[p+1]=1-vn(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),d[p+0]=1-vn(g,l,"x","z",r,t),d[p+1]=vn(g,l,"z","x",r,i);break;case 3:g.set(0,-1,0),d[p+0]=1-vn(g,l,"x","z",r,t),d[p+1]=1-vn(g,l,"z","x",r,i);break;case 4:g.set(0,0,1),d[p+0]=1-vn(g,l,"x","y",r,t),d[p+1]=1-vn(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),d[p+0]=vn(g,l,"x","y",r,t),d[p+1]=1-vn(g,l,"y","x",r,e);break}}}});var i_=Od(()=>{Qo();Gu();Wu();var Xu=["#0b2aa8","#a8081c","#077a3a","#078288","#ff9e14","#6614a8","#1a48d8","#f2f6ff"],py={hall:"#120c08",jordan:"#4a4a46",altar:"#3a4034",house:"#3a3026",stones:"#6a5a4a",ending:"#4a4640"},h_=new _t,ea=new _t,my=n=>n<=.0031308?n*12.92:1.055*Math.pow(n,1/2.4)-.055;function Ce(n,t){let e=o=>(o=Math.round(255*Math.min(1,my(Math.max(0,o)))),isFinite(o)?o:0),i=e(n.r),s=e(n.g),r=e(n.b);return t!==void 0&&!isFinite(t)&&(t=0),t===void 0?`rgb(${i},${s},${r})`:`rgba(${i},${s},${r},${t})`}function qu(n){if(!n)return null;if(n.userData.swAvg)return n.userData.swAvg;let t=n.image,e=new _t(1,1,1);try{if(t&&t.width){let i=document.createElement("canvas");i.width=i.height=6;let s=i.getContext("2d");s.drawImage(t,0,0,6,6);let r=s.getImageData(0,0,6,6).data,o=0,a=0,l=0;for(let h=0;h<r.length;h+=4)o+=r[h],a+=r[h+1],l+=r[h+2];let c=r.length/4;e=new _t().setRGB(o/c/255,a/c/255,l/c/255,pe)}}catch{}return n.userData.swAvg=e,e}function gy(n){if(n.userData.swVC)return n.userData.swVC;let t=n.attributes.color,e=new _t(1,1,1);if(t){let i=0,s=0,r=0,o=Math.max(1,Math.floor(t.count/400)),a=0;for(let l=0;l<t.count;l+=o)i+=t.getX(l),s+=t.getY(l),r+=t.getZ(l),a++;e=new _t(i/a,s/a,r/a)}return n.userData.swVC=e,e}var xy=[[0,1,3,2,[-1,0,0]],[4,6,7,5,[1,0,0]],[0,4,5,1,[0,-1,0]],[2,3,7,6,[0,1,0]],[0,2,6,4,[0,0,-1]],[1,5,7,3,[0,0,1]]],fl=class{constructor(){this.domElement=document.createElement("canvas"),this.ctx=this.domElement.getContext("2d"),this.isSoftware=!0,this.autoClear=!0,this.outputColorSpace="srgb",this.toneMapping=0,this.toneMappingExposure=1,this.pr=1,this.w=300,this.h=150,this.info={render:{frame:0}},this.VM=new re,this.MV=new re,this.v=new L,this.items=[],this.lights=[]}setPixelRatio(t){this.pr=Math.min(t||1,1)}getPixelRatio(){return this.pr}setSize(t,e){this.w=t,this.h=e,this.domElement.width=Math.max(1,Math.round(t*this.pr)),this.domElement.height=Math.max(1,Math.round(e*this.pr)),this.domElement.style.width=t+"px",this.domElement.style.height=e+"px"}getSize(t){return t?t.set(this.w,this.h):{width:this.w,height:this.h}}setClearColor(){}dispose(){}compile(){}render(t,e){if(this.info.render.frame++,typeof la!="undefined"&&t===la)return this.drawKaleido();this.drawScene(t,e)}proj(t){let e=this.P,i=this.W2,s=this.H2,r=e[0]*t.x+e[8]*t.z,o=e[5]*t.y+e[9]*t.z,a=-t.z;return[i+r/a*i,s-o/a*s]}clipNear(t){let e=-this.near,i=[];for(let s=0;s<t.length;s++){let r=t[s],o=t[(s+1)%t.length],a=r.z<=e,l=o.z<=e;if(a&&i.push(r),a!==l){let c=(e-r.z)/(o.z-r.z);i.push(new L(r.x+(o.x-r.x)*c,r.y+(o.y-r.y)*c,e))}}return i}fogK(t){let e=this.fog;if(!e)return 0;if(e.isFogExp2){let i=e.density*t;return 1-Math.exp(-i*i)}return Math.min(1,Math.max(0,(t-e.near)/(e.far-e.near)))}shade(t,e,i,s,r,o){var h;let a=this.amb.r,l=this.amb.g,c=this.amb.b;if(i)for(let u of this.lights)if(u.dir){let d=Math.max(0,i.x*u.dir.x+i.y*u.dir.y+i.z*u.dir.z)*u.i;a+=u.c.r*d,l+=u.c.g*d,c+=u.c.b*d}else{let d=u.p.x-s.x,f=u.p.y-s.y,g=u.p.z-s.z,x=Math.hypot(d,f,g)+.001;if(u.dist&&x>u.dist)continue;let m=Math.max(.25,(i.x*d+i.y*f+i.z*g)/x),p=u.i/Math.max(.6,Math.pow(x,u.decay||2));if(u.dist){let v=1-Math.pow(x/u.dist,4);p*=v*v}p*=m,a+=u.c.r*p,l+=u.c.g*p,c+=u.c.b*p}else a+=this.dirSum.r,l+=this.dirSum.g,c+=this.dirSum.b;if((r.isMeshBasicMaterial||r.isSpriteMaterial)&&(a=l=c=1),t.setRGB(e.r*a,e.g*l,e.b*c),r.emissive){let u=(h=r.emissiveIntensity)!=null?h:1;t.r+=r.emissive.r*u,t.g+=r.emissive.g*u,t.b+=r.emissive.b*u}if(r.toneMapped!==!1){let u=this.ex;t.r=t.r*u/(1+t.r*u)*1.15,t.g=t.g*u/(1+t.g*u)*1.15,t.b=t.b*u/(1+t.b*u)*1.15}if(r.fog!==!1&&this.fog){let u=this.fogK(o);t.lerp(this.fogC,u)}return t}albedo(t,e){let i=new _t().copy(e.color||ea.setRGB(1,1,1));if(e.map){let s=qu(e.map);i.r*=s.r,i.g*=s.g,i.b*=s.b}if(e.vertexColors&&t.geometry.attributes.color){let s=gy(t.geometry);i.r*=s.r,i.g*=s.g,i.b*=s.b}return t.userData.infected&&!t.userData.out&&i.lerp(ea.setRGB(.16,.32,.08),.7),i}background(t,e){let i=this.ctx,s=this.W,r=this.H,o=e.getWorldPosition(new L),a=e.getWorldDirection(new L);a.y=0,a.lengthSq()<1e-6&&a.set(0,0,-1),a.normalize();let l=this.v.copy(o).addScaledVector(a,400).applyMatrix4(this.VM),c=r/2;l.z<0&&(c=this.proj(l)[1]),this.hy=c;let h=typeof U!="undefined"&&U.area||"hall",u=typeof U!="undefined"&&U.sky&&U.sky.userData.u,d=this.fogC;if(h==="hall"||!u){let A=i.createLinearGradient(0,c-r,0,c+r);A.addColorStop(0,"#050302"),A.addColorStop(.5,Ce(d.clone().multiplyScalar(1.5))),A.addColorStop(1,"#080504"),i.fillStyle=A,i.fillRect(0,0,s,r);return}let f=u.uTop.value,g=u.uHor.value,x=u.uOpen.value,m=u.uShaft.value,p=i.createLinearGradient(0,Math.min(c-r*.9,0),0,c);p.addColorStop(0,Ce(f)),p.addColorStop(.75,Ce(g.clone().lerp(d,.3))),p.addColorStop(1,Ce(d)),i.fillStyle=p,i.fillRect(0,0,s,Math.max(0,c)+1);let v=u.uTime.value;i.save(),i.globalAlpha=.18;for(let A=0;A<7;A++){let y=(A*s*.37+v*6*(1+A%3))%(s*1.6)-s*.3,M=c-r*(.12+.09*(A%4)),I=i.createRadialGradient(y,M,0,y,M,s*.28);I.addColorStop(0,Ce(u.uCloud.value.clone().multiplyScalar(1.3))),I.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=I,i.fillRect(y-s*.3,M-s*.3,s*.6,s*.6)}i.restore();let _=u.uSun.value,E=this.v.copy(o).addScaledVector(_,400).applyMatrix4(this.VM),S=Math.min(1,m*.45+x*.9);if(S>.05){let A=s/2,y=-r*.3;E.z<0&&([A,y]=this.proj(E)),i.save(),i.beginPath(),i.rect(0,0,s,Math.max(0,c+r*.04)),i.clip(),i.globalCompositeOperation="lighter";let M=u.uLit.value;for(let I=0;I<16;I++){let z=Math.PI*.5+(I/15-.5)*2.4+Math.sin(v*.07+I*1.7)*.03,G=.025+.02*(I*7%3),C=r*1.8;i.beginPath(),i.moveTo(A,y),i.lineTo(A+Math.cos(z-G)*C,y+Math.sin(z-G)*C),i.lineTo(A+Math.cos(z+G)*C,y+Math.sin(z+G)*C),i.closePath();let B=i.createRadialGradient(A,y,0,A,y,C*.8);B.addColorStop(0,Ce(M,.22*S)),B.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=B,i.fill()}if(x>.02){let I=i.createLinearGradient(0,0,0,c);I.addColorStop(0,`rgba(255,246,222,${.75*x})`),I.addColorStop(1,"rgba(255,246,222,0)"),i.fillStyle=I,i.fillRect(0,0,s,c)}i.restore()}let b=new _t(py[h]||"#3a3530"),w=i.createLinearGradient(0,c,0,r+Math.max(0,r-c));w.addColorStop(0,Ce(d)),w.addColorStop(.35,Ce(b.clone().lerp(d,.35))),w.addColorStop(1,Ce(b.multiplyScalar(.7))),i.fillStyle=w,i.fillRect(0,Math.max(0,c),s,r)}drawScene(t,e){let i=this.ctx;this.W=this.domElement.width,this.H=this.domElement.height,this.W2=this.W/2,this.H2=this.H/2,t.updateMatrixWorld(),e.updateMatrixWorld(),this.VM.copy(e.matrixWorldInverse),this.P=e.projectionMatrix.elements,this.near=Math.max(.02,e.near),this.fog=t.fog,this.fogC=this.fog?this.fog.color.clone():t.background&&t.background.isColor?t.background.clone():new _t(0),this.ex=(this.toneMappingExposure||1)*1.25,this.autoClear&&(i.setTransform(1,0,0,1,0,0),i.globalAlpha=1,i.globalCompositeOperation="source-over",this.background(t,e)),this.lights=[],this.amb=new _t(.03,.03,.03),this.dirSum=new _t(0,0,0),t.traverseVisible(c=>{if(!c.isLight)return;let h=c.color.clone(),u=c.intensity;if(!(u<=0))if(c.isHemisphereLight)this.amb.r+=(c.color.r*.6+c.groundColor.r*.4)*u*.55,this.amb.g+=(c.color.g*.6+c.groundColor.g*.4)*u*.55,this.amb.b+=(c.color.b*.6+c.groundColor.b*.4)*u*.55;else if(c.isAmbientLight)this.amb.r+=h.r*u,this.amb.g+=h.g*u,this.amb.b+=h.b*u;else if(c.isDirectionalLight){let d=c.getWorldPosition(new L),f=c.target.getWorldPosition(new L),g=d.sub(f).normalize();this.lights.push({dir:g,c:h,i:u*.8}),this.dirSum.r+=h.r*u*.4,this.dirSum.g+=h.g*u*.4,this.dirSum.b+=h.b*u*.4}else(c.isPointLight||c.isSpotLight)&&this.lights.push({p:c.getWorldPosition(new L),c:h,i:u,dist:c.distance,decay:c.decay})});let s=[],r=e.getWorldPosition(new L),o=[],a=[];for(let c=0;c<8;c++)o.push(new L),a.push(new L);let l=c=>this.fog&&this.fogK(c)>.992;t.traverseVisible(c=>{if(c.isSprite){let C=c.material;if(!C.visible||C.opacity<=.01)return;let B=c.getWorldPosition(new L),D=B.distanceTo(r);if(l(D))return;let O=B.clone().applyMatrix4(this.VM);if(O.z>-this.near)return;let F=new L;c.matrixWorld.decompose(new L,new An,F);let k=Math.abs(F.x)*.5*this.P[5]/-O.z*this.H2;if(k<.6)return;let[X,Z]=this.proj(O),K=C.color.clone();if(C.map&&!C.blending){let V=qu(C.map);K.multiply(V)}this.fog&&C.fog!==!1&&K.lerp(this.fogC,this.fogK(D)*.8),s.push({z:O.z,k:"spr",x:X,y:Z,r:k,ry:k*Math.abs(F.y/F.x||1),col:Ce(K),a:C.opacity*(C.blending===un?.8:.55),add:C.blending===un});return}if(!c.isMesh||c.isInstancedMesh)return;let h=Array.isArray(c.material)?c.material[0]:c.material;if(!h||h.visible===!1)return;let u=c.geometry;if(u.userData.terrain||c.userData.swSkip)return;let d=null;if((h.isShaderMaterial||h.isRawShaderMaterial)&&(d=h.userData.swColor,!d)||h.transparent&&h.opacity<=.02)return;u.boundingBox||u.computeBoundingBox();let f=u.boundingBox;if(!isFinite(f.min.x))return;let g=f.getCenter(new L).applyMatrix4(c.matrixWorld),x=f.getSize(new L),m=c.matrixWorld.getMaxScaleOnAxis(),p=x.length()*.5*m;if(p>120)return;let v=Math.max(0,g.distanceTo(r)-p);if(l(v))return;this.MV.multiplyMatrices(this.VM,c.matrixWorld);let _=g.clone().applyMatrix4(this.VM);if(_.z-p>-this.near||-_.z>0&&p*this.P[5]/-_.z*this.H2<.7)return;let E=h.transparent?h.opacity:1,S=h.blending===un;if(d==="caustic"){let[C,B]=this.proj(_),D=p*this.P[5]/Math.max(.05,-_.z)*this.H2*.75;s.push({z:_.z-p,k:"caustic",x:C,y:B,r:D,t:h.uniforms.uTime.value});return}let b=d?new _t(d):this.albedo(c,h),w=u.type,A=g.distanceTo(r),y=/Sphere|Icosahedron|Octahedron|Dodecahedron|Torus/.test(w)||w==="CapsuleGeometry"||w==="LatheGeometry"&&x.x*m<.42&&x.y*m<.42&&x.z*m<.42,M=/Cylinder|Lathe|Cone|Capsule/.test(w)&&!y;if(y||M&&x.x*m<.25&&x.z*m<.25&&x.y*m<.25){let C=Math.max(x.x,x.z)*.5,B=x.y*.5,D=new L;c.matrixWorld.decompose(new L,new An,D);let O=this.P[5]/-_.z*this.H2,[F,k]=this.proj(_),X=r.clone().sub(g).normalize();X.y+=.5,X.normalize();let Z=this.shade(new _t,b,X,g,h,A),K=Z.clone().multiplyScalar(1.45).addScalar(.03),V=Z.clone().multiplyScalar(.45);s.push({z:_.z,k:"ball",x:F,y:k,rx:Math.max(.6,C*Math.max(Math.abs(D.x),Math.abs(D.z))*O),ry:Math.max(.6,B*Math.abs(D.y)*O),hi:Ce(K),mid:Ce(Z),lo:Ce(V),a:E,add:S});return}if(M){let C=[x.x,x.y,x.z],B=[[0,1,2],[0,2,1],[1,2,0]],D=B[0],O=1e9;for(let vt of B){let pt=Math.abs(C[vt[0]]-C[vt[1]])/(C[vt[0]]+C[vt[1]]+1e-6);pt<O&&(O=pt,D=vt)}let F=D[2],k=f.getCenter(new L),X=k.clone(),Z=k.clone();X.setComponent(F,f.min.getComponent(F)),Z.setComponent(F,f.max.getComponent(F));let K=(C[D[0]]+C[D[1]])*.25*m,V=X.clone().applyMatrix4(this.MV),Y=Z.clone().applyMatrix4(this.MV),it=-this.near;if(V.z>it&&Y.z>it)return;V.z>it&&V.lerp(Y,(V.z-it)/(V.z-Y.z)+.001),Y.z>it&&Y.lerp(V,(Y.z-it)/(Y.z-V.z)+.001);let ut=this.proj(V),ht=this.proj(Y),Rt=K*this.P[5]/-V.z*this.H2,Lt=K*this.P[5]/-Y.z*this.H2,bt=ht[0]-ut[0],St=ht[1]-ut[1],N=Math.hypot(bt,St)||1,lt=-St/N,Q=bt/N,ct=r.clone().sub(g).normalize(),et=this.shade(new _t,b,ct,g,h,A);s.push({z:(V.z+Y.z)/2,k:"tube",pts:[[ut[0]+lt*Rt,ut[1]+Q*Rt],[ht[0]+lt*Lt,ht[1]+Q*Lt],[ht[0]-lt*Lt,ht[1]-Q*Lt],[ut[0]-lt*Rt,ut[1]-Q*Rt]],mid:Ce(et),lo:Ce(et.clone().multiplyScalar(.5)),hi:Ce(et.clone().multiplyScalar(1.3)),a:E,add:S});return}for(let C=0;C<8;C++)o[C].set(C&4?f.max.x:f.min.x,C&2?f.max.y:f.min.y,C&1?f.max.z:f.min.z),a[C].copy(o[C]).applyMatrix4(this.MV),o[C].applyMatrix4(c.matrixWorld);let I=[x.x,x.y,x.z].map(C=>C*m<1e-4),z=I.some(Boolean),G=w==="PlaneGeometry"&&h.map&&h.map.image&&h.map.image.width&&h.map.repeat.x===1&&h.map.repeat.y===1&&I[2]?h.map.image:null;for(let C of xy){let B=C[4];if(z){let St=B[0]?0:B[1]?1:2;if(!I[St]||B[0]+B[1]+B[2]<0)continue}let D=[a[C[0]],a[C[1]],a[C[2]],a[C[3]]],O=D[1].clone().sub(D[0]),F=D[3].clone().sub(D[0]),k=O.cross(F);if(!z&&k.dot(D[0])>=0)continue;let X=o[C[1]].clone().sub(o[C[0]]).cross(o[C[3]].clone().sub(o[C[0]])),Z=X.length();if(Z<1e-8)continue;X.multiplyScalar(1/Z),z&&X.dot(r.clone().sub(o[C[0]]))<0&&X.negate();let K=o[C[0]],V=o[C[1]],Y=o[C[3]],it=V.distanceTo(K),ut=Y.distanceTo(K),ht=G?1:Math.min(12,Math.max(1,Math.ceil(it/1.4))),Rt=G?1:Math.min(12,Math.max(1,Math.ceil(ut/1.4))),Lt=(St,N,lt)=>{let Q=N/ht,ct=lt/Rt,et=St[0].clone().lerp(St[1],Q),vt=St[3].clone().lerp(St[2],Q);return et.lerp(vt,ct)},bt=[o[C[0]],o[C[1]],o[C[2]],o[C[3]]];for(let St=0;St<ht;St++)for(let N=0;N<Rt;N++){let lt=ht===1&&Rt===1?D:[Lt(D,St,N),Lt(D,St+1,N),Lt(D,St+1,N+1),Lt(D,St,N+1)],Q=this.clipNear(lt);if(Q.length<3)continue;let ct=ht===1&&Rt===1?o[C[0]].clone().add(o[C[2]]).multiplyScalar(.5):Lt(bt,St+.5,N+.5),et=this.shade(new _t,b,X,ct,h,ct.distanceTo(r)),vt=0,pt=0;for(let T of Q)vt+=T.z,pt=Math.min(pt,T.z);vt/=Q.length,(Z*m*m>1.5||ht*Rt>1)&&(vt=pt);let R={z:vt,k:"poly",pts:Q.map(T=>this.proj(T)),col:Ce(et),a:E,add:S};G&&Q.length===4&&D.every(T=>T.z<-this.near)&&(R.img=G,R.uv=C,R.fade=this.fog?this.fogK(A):0,R.fcol=Ce(this.fogC)),s.push(R)}}}),s.sort((c,h)=>c.z-h.z);for(let c of s)this.drawItem(i,c);i.globalAlpha=1,i.globalCompositeOperation="source-over"}drawItem(t,e){var i;if(t.globalAlpha=Math.max(0,Math.min(1,(i=e.a)!=null?i:1)),t.globalCompositeOperation=e.add?"lighter":"source-over",e.k==="poly"){t.beginPath(),t.moveTo(e.pts[0][0],e.pts[0][1]);for(let s=1;s<e.pts.length;s++)t.lineTo(e.pts[s][0],e.pts[s][1]);t.closePath(),t.fillStyle=e.col,t.fill(),!e.add&&e.a>=.99&&(t.strokeStyle=e.col,t.lineWidth=.8,t.stroke()),e.img&&this.texQuad(t,e);return}if(e.k==="ball"){let s=t.createRadialGradient(e.x-e.rx*.3,e.y-e.ry*.35,0,e.x,e.y,Math.max(e.rx,e.ry));s.addColorStop(0,e.hi),s.addColorStop(.55,e.mid),s.addColorStop(1,e.lo),t.fillStyle=s,t.beginPath(),t.ellipse(e.x,e.y,e.rx,e.ry,0,0,Math.PI*2),t.fill();return}if(e.k==="tube"){let s=e.pts,r=t.createLinearGradient(s[0][0],s[0][1],s[3][0],s[3][1]);r.addColorStop(0,e.lo),r.addColorStop(.35,e.hi),r.addColorStop(.6,e.mid),r.addColorStop(1,e.lo),t.fillStyle=r,t.beginPath(),t.moveTo(s[0][0],s[0][1]);for(let o=1;o<4;o++)t.lineTo(s[o][0],s[o][1]);t.closePath(),t.fill();return}if(e.k==="spr"){let s=Math.max(e.r,e.ry),r=t.createRadialGradient(e.x,e.y,0,e.x,e.y,s);r.addColorStop(0,e.col),r.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=r,t.save(),t.translate(e.x,e.y),t.scale(1,e.ry/s||1),t.translate(-e.x,-e.y),t.fillRect(e.x-s,e.y-s,s*2,s*2),t.restore();return}if(e.k==="caustic"){t.globalCompositeOperation="lighter",t.globalAlpha=.55;let s;try{s=t.createConicGradient(e.t*.3,e.x,e.y);for(let o=0;o<=12;o++)s.addColorStop(o/12,`hsla(${o*97%360},100%,60%,${o%2?0:.9})`)}catch{s=null}t.save(),t.beginPath(),t.ellipse(e.x,e.y,e.r,e.r*.45,0,0,Math.PI*2),t.clip(),s&&(t.fillStyle=s,t.fillRect(e.x-e.r,e.y-e.r,e.r*2,e.r*2));let r=t.createRadialGradient(e.x,e.y,0,e.x,e.y,e.r);r.addColorStop(0,"rgba(255,240,210,.5)"),r.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=r,t.fillRect(e.x-e.r,e.y-e.r,e.r*2,e.r*2),t.restore()}}texQuad(t,e){var u;let i=e.img,s=i.width,r=i.height,o=e.pts,a=e.uv,l=d=>[(d&4?1:0)*s,(d&2?0:1)*r],c=[l(a[0]),l(a[1]),l(a[2]),l(a[3])],h=(d,f,g)=>{let[x,m]=o[d],[p,v]=o[f],[_,E]=o[g],[S,b]=c[d],[w,A]=c[f],[y,M]=c[g],I=(w-S)*(M-b)-(y-S)*(A-b);if(Math.abs(I)<1e-6)return;let z=((p-x)*(M-b)-(_-x)*(A-b))/I,G=((_-x)*(w-S)-(p-x)*(y-S))/I,C=((v-m)*(M-b)-(E-m)*(A-b))/I,B=((E-m)*(w-S)-(v-m)*(y-S))/I;t.save(),t.beginPath(),t.moveTo(x,m),t.lineTo(p,v),t.lineTo(_,E),t.closePath(),t.clip(),t.setTransform(z,C,G,B,x-z*S-G*b,m-C*S-B*b),t.drawImage(i,0,0),t.restore()};t.globalAlpha=Math.max(0,Math.min(1,((u=e.a)!=null?u:1)*(1-e.fade*.85))),t.globalCompositeOperation="source-over",h(0,1,2),h(0,2,3)}drawKaleido(){let t=Pn.uniforms,e=this.ctx,i=this.domElement.width,s=this.domElement.height,r=t.uRaise.value;if(r<=.01)return;let o=t.uTurn.value,a=t.uTime.value,l=t.uLock.value,c=t.uTint.value,h=t.uMerge.value*l,u=t.uDots.value;if(!this.shards){let b=ge(1212);this.shards=[];for(let w=0;w<46;w++)this.shards.push({r:Math.sqrt(b())*.98,a:b(),s:.05+b()*.13,ci:b()*Xu.length|0,rot:b()*6.3,spin:(b()-.5)*2,spd:.4+b()*.9,dia:b()<.4})}e.save(),e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-over",e.globalAlpha=Math.min(1,r),e.fillStyle="#000",e.fillRect(0,0,i,s);let d=s*.5*.86,f=s*.5;e.translate(i/2,s/2);let g=Math.PI/6,x=g/2,m=new _t,p=Xu.map(b=>{let w=new _t(b);return w.lerp(w.clone().multiply(c).multiplyScalar(1.25).addScalar(.06),l*.38),w.lerp(ea.setRGB(1,.97,.92),h*.85),Ce(w)}),v=Ce(m.setRGB(.36,.25,.06).lerp(ea.setRGB(.9,.85,.7),h*.6));for(let b=0;b<12;b++)for(let w of[1,-1]){e.save(),e.rotate(b*g),e.scale(1,w),e.beginPath(),e.moveTo(0,0),e.arc(0,0,d,-.002,x+.004),e.closePath(),e.clip(),e.fillStyle="#120c06",e.fillRect(0,0,d,d);for(let A of this.shards){let y=(A.a*x*2+o*.55*A.spd)%(x*2);y<0&&(y+=x*2),y>x&&(y=x*2-y);let M=A.r*d,I=Math.cos(y)*M,z=Math.sin(y)*M,G=A.s*d*(.7+.3*A.r),C=A.rot+o*A.spin;if(e.beginPath(),A.dia)e.moveTo(I+Math.cos(C)*G,z+Math.sin(C)*G),e.lineTo(I+Math.cos(C+1.57)*G*.5,z+Math.sin(C+1.57)*G*.5),e.lineTo(I-Math.cos(C)*G,z-Math.sin(C)*G),e.lineTo(I-Math.cos(C+1.57)*G*.5,z-Math.sin(C+1.57)*G*.5);else for(let B=0;B<3;B++){let D=C+B*2.094;B?e.lineTo(I+Math.cos(D)*G,z+Math.sin(D)*G):e.moveTo(I+Math.cos(D)*G,z+Math.sin(D)*G)}e.closePath(),e.fillStyle=p[A.ci],e.globalAlpha=Math.min(1,r)*.88,e.fill(),e.globalAlpha=Math.min(1,r),e.strokeStyle=v,e.lineWidth=Math.max(1,d*.006),e.stroke()}for(let A=0;A<6;A++){let y=Math.pow(Math.max(0,Math.sin(A*7.3+o*9+a*1.5)),30);if(y<.05)continue;let M=(.15+A*.14)*d,I=A*.37%x;e.fillStyle=`rgba(255,250,235,${y})`,e.beginPath(),e.arc(Math.cos(I)*M,Math.sin(I)*M,d*.012,0,7),e.fill()}e.restore()}if(u>.5&&l>.05){let b=Math.round(u);e.fillStyle=Ce(c.clone().multiplyScalar(1.3),l*.55);for(let w=0;w<b;w++){let A=w/b*Math.PI*2+a*.06;e.beginPath(),e.arc(Math.cos(A)*d*.6,Math.sin(A)*d*.6,d*.035,0,7),e.fill()}}let _=e.createRadialGradient(0,0,0,0,0,d*(.25+h*.6));_.addColorStop(0,`rgba(255,250,240,${.35+h*.65})`),_.addColorStop(1,"rgba(255,250,240,0)"),e.fillStyle=_,e.beginPath(),e.arc(0,0,d,0,7),e.fill();let E=e.createRadialGradient(0,0,d*.7,0,0,d);E.addColorStop(0,"rgba(0,0,0,0)"),E.addColorStop(1,"rgba(0,0,0,.45)"),e.fillStyle=E,e.beginPath(),e.arc(0,0,d,0,7),e.fill();let S=e.createRadialGradient(0,0,d,0,0,f);S.addColorStop(0,"#5a3c10"),S.addColorStop(.35,"#e0b058"),S.addColorStop(.6,"#9a6a20"),S.addColorStop(.85,"#f0c870"),S.addColorStop(1,"#3a260a"),e.fillStyle=S,e.beginPath(),e.arc(0,0,f,0,Math.PI*2),e.arc(0,0,d,Math.PI*2,0,!0),e.fill(),e.fillStyle="#ffe6a8";for(let b=0;b<64;b++){let w=b/64*Math.PI*2;e.beginPath(),e.arc(Math.cos(w)*f*.93,Math.sin(w)*f*.93,f*.012,0,7),e.fill()}e.strokeStyle="rgba(60,36,8,.8)",e.lineWidth=2,e.beginPath(),e.arc(0,0,d,0,7),e.stroke(),e.restore()}},Ji=JSON.parse(document.getElementById("stoning-data").textContent),yy=JSON.parse(document.getElementById("extra-data").textContent),_y=new URLSearchParams(location.search),Nr=_y.has("fast")?.15:1;function zs(n){let t=Ji.verses[n]||yy[n];return t||(console.warn("verse not in data:",n),{ref:n,text:""})}function Yu(n){return Ji.cards.find(t=>t.id===n)}var It=n=>({lab:"TEXT",id:n}),ve=n=>String(n).replace(/[&<>]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[t]);function ge(n){return function(){n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var u_=ge(7),oi=(n,t,e)=>Math.max(t,Math.min(e,n)),Ke=(n,t,e)=>n+(t-n)*e,Je=n=>new Promise(t=>setTimeout(t,n*Nr)),gt=n=>document.getElementById(n),vy=new URLSearchParams(location.search),In=vy.has("2d"),Zu=In?"requested with ?2d":"",My=()=>{try{let n=document.createElement("canvas");return!!(n.getContext("webgl2")||n.getContext("webgl",{failIfMajorPerformanceCaveat:!1})||n.getContext("experimental-webgl"))}catch{return!1}},le=null;if(!In)if(!My())Zu="WebGL is not available in this browser";else for(let n of[()=>new ki({antialias:!0,powerPreference:"high-performance"}),()=>new ki({antialias:!1,failIfMajorPerformanceCaveat:!1,powerPreference:"default"}),()=>{let t=document.createElement("canvas"),e={failIfMajorPerformanceCaveat:!1,antialias:!1},i=t.getContext("webgl",e)||t.getContext("experimental-webgl",e);if(!i)throw new Error("no WebGL1 context");return new ki({canvas:t,context:i})}])try{if(le=n(),le&&le.getContext&&le.getContext())break;le=null}catch(t){Zu=String(t&&t.message||t),le=null}le||(In=!0,le=new fl);window.NO_WEBGL=In;In||(le.domElement.addEventListener("webglcontextlost",n=>{n.preventDefault();try{Ht.toast("The graphics context was lost. Restoring\u2026",4e3)}catch{}},!1),le.domElement.addEventListener("webglcontextrestored",()=>{try{Ht.toast("Graphics restored.",2e3)}catch{}},!1));var pl="",ua=!1;if(!In)try{let n=le.getContext(),t=n.getExtension("WEBGL_debug_renderer_info");pl=String(t&&n.getParameter(t.UNMASKED_RENDERER_WEBGL)||n.getParameter(n.RENDERER)||""),ua=/swiftshader|llvmpipe|softpipe|software|basic render/i.test(pl)}catch{}var aa=Math.min(devicePixelRatio||1,2),$u=In?1:.5,Fn=ua?Math.min(aa,.6):aa;window.STONED_GFX={get renderer(){return pl},get soft(){return ua},get pr(){return Fn}};le.setPixelRatio(Fn);le.setSize(innerWidth,innerHeight);le.outputColorSpace=pe;le.toneMapping=jc;le.toneMappingExposure=1.15;document.body.prepend(le.domElement);var Hn=new Vi,me=new Ze(70,innerWidth/innerHeight,.03,300);Hn.add(me);addEventListener("resize",()=>{le.setSize(innerWidth,innerHeight),me.aspect=innerWidth/innerHeight,me.updateProjectionMatrix(),Pn.uniforms.uRes.value.set(innerWidth,innerHeight)});function Ir(n,t=[1,1]){let e=new On(n);return e.colorSpace=pe,e.wrapS=e.wrapT=yi,e.repeat.set(t[0],t[1]),e.anisotropy=4,e}function El({w:n=512,h:t=512,base:e=[74,66,58],vary:i=28,rows:s=6,mortar:r="#120d0a",seed:o=1,minW:a=60,maxW:l=150,gap:c=4,tint:h=null}={}){let u=document.createElement("canvas");u.width=n,u.height=t;let d=u.getContext("2d"),f=ge(o);d.fillStyle=r,d.fillRect(0,0,n,t);let g=t/s;for(let x=0;x<s;x++){let m=-f()*l;for(;m<n;){let p=a+f()*(l-a),v=(f()-.5)*i,_=`rgb(${e[0]+v|0},${e[1]+v*.95|0},${e[2]+v*.9|0})`;for(let E of[0,n,-n]){d.fillStyle=_,d.beginPath();let S=()=>(f()-.5)*c*1.4;d.moveTo(m+E+c+S(),x*g+c+S()),d.lineTo(m+E+p-c+S(),x*g+c+S()),d.lineTo(m+E+p-c+S(),(x+1)*g-c+S()),d.lineTo(m+E+c+S(),(x+1)*g-c+S()),d.closePath(),d.fill()}m+=p}}for(let x=0;x<n*t/22;x++){let m=f();d.fillStyle=m<.5?`rgba(0,0,0,${f()*.22})`:`rgba(255,240,220,${f()*.06})`,d.fillRect(f()*n,f()*t,1+f()*2.5,1+f()*2.5)}return h&&(d.fillStyle=h,d.fillRect(0,0,n,t)),u}function Ju(n,{w:t=512,h:e=160,size:i=34,color:s="rgba(215,200,170,.75)",font:r="italic"}={}){let o=document.createElement("canvas");o.width=t,o.height=e;let a=o.getContext("2d"),l=ge(n.join("").length);return a.font=`${r} ${i}px Georgia, serif`,a.textAlign="center",a.textBaseline="middle",n.forEach((c,h)=>{let u=e/2+(h-(n.length-1)/2)*i*1.25;for(let d=0;d<3;d++)a.fillStyle=d<2?"rgba(0,0,0,.35)":s,a.fillText(c,t/2+(d<2?(l()-.5)*3:0),u+(d<2?2:0))}),o}var Ey=Ir(El({seed:3}),[2,1]),rl=Ir(El({seed:11,rows:4,minW:110,maxW:200,base:[58,52,46],vary:20}),[1,6]),by=Ir(El({seed:5,rows:12,minW:400,maxW:500,base:[44,30,20],vary:10,gap:1,mortar:"#0b0705"}),[1,1]);function Sy(n,t,e=.75){let i=new Ds(n,1),s=i.attributes.position,r=ge(t),o=new Map;for(let a=0;a<s.count;a++){let l=s.getX(a).toFixed(3)+","+s.getY(a).toFixed(3)+","+s.getZ(a).toFixed(3),c=o.get(l);c===void 0&&(c=.72+r()*.5,o.set(l,c)),s.setXYZ(a,s.getX(a)*c*1.15,s.getY(a)*c*e,s.getZ(a)*c)}return i.computeVertexNormals(),i}var pd=new ne({color:9076592,roughness:.95,flatShading:!0});function ml(n=.25,t=1,e=null){let i=new tt(Sy(n,t),e?new ne({color:e,roughness:.95,flatShading:!0}):pd);return i.userData.r=n,i}function Ku(n=2759184){let t=new te,e=new ne({color:n,roughness:.8}),i=new tt(new Ie(.15,2.3,.2),e);i.position.set(-.6,1.15,0);let s=i.clone();s.position.x=.6;let r=new tt(new Ie(1.35,.15,.2),e);r.position.y=2.3;let o=new tt(new Re(1.05,2.25),new Te({color:0}));o.position.set(0,1.12,-.02);let a=new tt(new Re(1.05,.03),new Te({color:16767392}));return a.position.set(0,.02,.01),t.add(i,s,r,o,a),t}function ca(){let n=new te,t=new Te({color:16752704,transparent:!0,opacity:.9,blending:un,depthWrite:!1}),e=new tt(new xr(.07,.26,6),t);e.position.y=.13;let i=new tt(new xr(.04,.16,6),new Te({color:16773280,transparent:!0,opacity:.9,blending:un,depthWrite:!1}));return i.position.y=.09,n.add(e,i),n.userData.f=e,n}var ee={ctx:null,bpm:54,next:0,beatGain:.55,start(){if(this.ctx){try{this.ctx.resume&&this.ctx.resume()}catch{}return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;let t;try{t=this.ctx=new n}catch{return}try{let u=t.resume&&t.resume();u&&u.catch&&u.catch(()=>{})}catch{}try{let u=t.createBufferSource();u.buffer=t.createBuffer(1,1,22050),u.connect(t.destination),u.start(0)}catch{}this.master=t.createGain(),this.master.gain.value=.7,this.master.connect(t.destination);let e=this.lp=t.createBiquadFilter();e.type="lowpass",e.frequency.value=320,e.Q.value=4;let i=this.drone=t.createGain();i.gain.value=.11,e.connect(i),i.connect(this.master),this.oscs=[55,55.35,82.6,41.2].map((u,d)=>{let f=t.createOscillator();return f.type=d==3?"sine":"sawtooth",f.frequency.value=u,f.connect(e),f.start(),f});let s=t.createOscillator();s.frequency.value=.07;let r=t.createGain();r.gain.value=140,s.connect(r),r.connect(e.frequency),s.start();let o=t.createBuffer(1,t.sampleRate*2,t.sampleRate),a=o.getChannelData(0);for(let u=0;u<a.length;u++)a[u]=Math.random()*2-1;this.noiseBuf=o;let l=t.createBufferSource();l.buffer=o,l.loop=!0;let c=this.wind=t.createBiquadFilter();c.type="bandpass",c.frequency.value=500,c.Q.value=.6;let h=this.windG=t.createGain();h.gain.value=.025,l.connect(c),c.connect(h),h.connect(this.master),l.start(),this.next=t.currentTime+.5,setInterval(()=>this.tick(),50),document.addEventListener("visibilitychange",()=>{if(!document.hidden)try{t.resume()}catch{}})},tick(){let n=this.ctx;if(n)for(;this.next<n.currentTime+.2;)this.beat(this.next,1),this.beat(this.next+.26,.7),this.next+=60/this.bpm},beat(n,t){let e=this.ctx,i=e.createOscillator(),s=e.createGain();i.type="sine",i.frequency.setValueAtTime(62,n),i.frequency.exponentialRampToValueAtTime(34,n+.14),s.gain.setValueAtTime(1e-4,n),s.gain.exponentialRampToValueAtTime(this.beatGain*t,n+.02),s.gain.exponentialRampToValueAtTime(1e-4,n+.2),i.connect(s),s.connect(this.master),i.start(n),i.stop(n+.25)},thud(n=1){let t=this.ctx;if(!t)return;let e=t.currentTime,i=t.createBufferSource();i.buffer=this.noiseBuf;let s=t.createBiquadFilter();s.type="lowpass",s.frequency.value=260;let r=t.createGain();r.gain.setValueAtTime(.9*n,e),r.gain.exponentialRampToValueAtTime(.001,e+.35),i.connect(s),s.connect(r),r.connect(this.master),i.start(e),i.stop(e+.4);let o=t.createOscillator();o.frequency.setValueAtTime(90,e),o.frequency.exponentialRampToValueAtTime(40,e+.2);let a=t.createGain();a.gain.setValueAtTime(.5*n,e),a.gain.exponentialRampToValueAtTime(.001,e+.25),o.connect(a),a.connect(this.master),o.start(e),o.stop(e+.3)},chime(n=660){let t=this.ctx;if(!t)return;let e=t.currentTime;[1,1.5,2.01].forEach((i,s)=>{let r=t.createOscillator();r.type="sine",r.frequency.value=n*i;let o=t.createGain();o.gain.setValueAtTime(1e-4,e),o.gain.exponentialRampToValueAtTime(.12/(s+1),e+.02),o.gain.exponentialRampToValueAtTime(1e-4,e+2.5),r.connect(o),o.connect(this.master),r.start(e),r.stop(e+2.6)})},whisper(){let n=this.ctx;if(!n)return;let t=n.currentTime,e=n.createBufferSource();e.buffer=this.noiseBuf;let i=n.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(1800,t),i.frequency.linearRampToValueAtTime(900,t+1.5),i.Q.value=8;let s=n.createGain();s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(.18,t+.4),s.gain.linearRampToValueAtTime(1e-4,t+1.6);let r=n.createStereoPanner?n.createStereoPanner():null;e.connect(i),r?(r.pan.value=Math.random()*2-1,i.connect(r),r.connect(s)):i.connect(s),s.connect(this.master),e.start(t),e.stop(t+1.7)},mood({bpm:n=54,filter:t=320,wind:e=.025,pitch:i=1,beat:s=.55}={}){if(this.bpm=n,this.beatGain=s,!this.ctx)return;let r=this.ctx.currentTime;this.lp.frequency.setTargetAtTime(t,r,1.5),this.windG.gain.setTargetAtTime(e,r,1.5),this.oscs.forEach((o,a)=>o.frequency.setTargetAtTime([55,55.35,82.6,41.2][a]*i,r,2))}},gl=!0,xl=n=>document.body.classList.contains("touch")?String(n).replace("Right-click or K: raise it to the eye. Scroll or Q/E: turn it.<br>T: draw it out as a telescope. Scroll: zoom.","KALEID: raise it to the eye. TURN \u25C2 \u25B8: turn it.<br>SCOPE: draw it out as a telescope. TURN \u25C2 \u25B8: zoom.").replace(" Shift: hurry.","").replace("E takes a stone out.","USE takes a stone out.").replace("The telescope (T)","The telescope (SCOPE)").replace("R opens the scroll","SCROLL opens the scroll").replace(/^E · /,"USE \xB7 ").replace("scroll or Q/E to turn","TURN \u25C2 \u25B8"):n,ks=(n,t)=>document.body.classList.contains("touch")?t:n,Ht={toastT:0,toast(n,t=4500){let e=gt("toast");e.innerHTML=xl(n),e.style.opacity=1,clearTimeout(this.toastT),this.toastT=setTimeout(()=>e.style.opacity=0,t*Math.max(Nr,.4))},prompt(n){let t=gt("prompt");t._s!==n&&(t._s=n,t.textContent=xl(n||""),t.style.opacity=n?1:0)},hud(){let n=["jordan","altar","house","stones"],t={jordan:"JORDAN",altar:"ALTAR",house:"HOUSE",stones:"STONES"};gt("hud").innerHTML=`LOOP ${String(U.loop).padStart(2,"0")}<br>`+n.map(e=>`<span class="m ${U.done[e]?"on":""}"></span>${U.done[e]?t[e]:"\xB7 \xB7 \xB7"}`).join("<br>")+(U.attuned&&U.area==="hall"?`<br><span style="color:#e8d29a">THE DOOR: ${t[U.attuned]}</span>`:"")},cue(){let n="";try{U.area==="hall"&&!U.ended&&U.hasScope&&U.mode!=="scope"&&(U.merged?n=ks("USE TELESCOPE (T) \xB7 LOOK HIGH IN THE CORNER","TAP SCOPE \xB7 LOOK HIGH IN THE CORNER"):Lr()&&(n=ks("4 / 4 \xB7 TURN KALEIDOSCOPE (K) TO FOUR BECOME ONE","4 / 4 \xB7 TURN KALEIDOSCOPE TO FOUR BECOME ONE")))}catch{}let t=gt("cue");t&&t._c!==n&&(t._c=n,n&&(t.textContent=n),t.style.opacity=n?.8:0)},help(){gt("help").style.display=gl?"block":"none",gt("help").innerHTML=U.hasScope?"WASD / arrow keys move \xB7 mouse or drag to look \xB7 E use<br>Right-click / K kaleidoscope \xB7 scroll or Q/E turn<br>T telescope \xB7 scroll or Q/E zoom \xB7 R scroll of the Law \xB7 H hide":"WASD / arrow keys move (\u2190/\u2192 turn) \xB7 mouse or drag to look \xB7 E use \xB7 H hide hints"}};function md(n){if(n.lab==="TEXT"){let e=zs(n.id);return`<div><span class="lab TEXT">TEXT</span><span class="ref">${ve(e.ref)}</span><div class="vt kjv">${ve(e.text)}</div></div>`}let t=n.lab==="SARA"?`<span class="lab SARA">${ve(n.labText||"SARA'S READING")}</span>`:`<span class="lab ${n.lab}">${{OBS:"OBSERVATION",VISION:"IMAGINED VISION"}[n.lab]||n.lab}</span>`;return`<div>${n.title?`<div class="title">${ve(n.title)}</div>`:""}${n.lab?t:""}<div class="vt">${ve(n.text)}</div></div>`}var zn=null,ju=!1,ra=0;async function be(n,{hold:t=!1}={}){let e=ra;ju=!0;let i=gt("narr"),s=i.querySelector(".c");for(let r of n){if(e!==ra)break;s.innerHTML=md(r),i.style.opacity=1;let o=r.lab==="TEXT"?zs(r.id).text.length:(r.text||"").length,a=oi(2600+o*48,4200,15e3);await new Promise(l=>{let c=!1,h=()=>{c||(c=!0,zn=null,l())};zn=h,setTimeout(h,a*Nr)})}return t||(i.style.opacity=0),ju=!1,e===ra}function Or(){document.body.classList.remove("choosing"),ra++,gt("narr").style.opacity=0,zn&&zn(),gt("choices").style.display="none",document.querySelectorAll("#touch .ch").forEach(n=>n.style.display="none")}gt("narr").addEventListener("click",n=>{n.stopPropagation(),zn&&zn()});function Qu(n){return new Promise(t=>{let e=gt("choices");e.innerHTML="",document.body.classList.add("choosing"),U.choosing=i=>{n[i]&&(document.body.classList.remove("choosing"),e.style.display="none",document.querySelectorAll("#touch .ch").forEach(s=>s.style.display="none"),U.choosing=null,typeof Ws=="function"&&Ws(),t(i))},n.forEach((i,s)=>{let r=document.createElement("button");r.innerHTML=`<b>${s+1}</b>${ve(i)}`,r.onclick=o=>{o.stopPropagation(),U.choosing&&U.choosing(s)},e.appendChild(r)}),e.style.display="flex",document.querySelectorAll("#touch .ch").forEach((i,s)=>i.style.display=s<n.length?"inline-block":"none"),ma()})}async function Ln(n=1,t=700){gt("fade").style.transition=`opacity ${t*Nr}ms`,gt("fade").style.opacity=n,await Je(t+50)}var U=window.G={area:"title",loop:0,done:{},attuned:null,hasScope:!1,mode:"walk",turn:0,zoom:1,merged:!1,ended:!1,carry:null,pick:[],near:[],update:null,walk:null,ground:()=>0,eye:1.62,frozen:!1,readScroll:!1,choosing:null,outcomeStones:null},Ct={pos:new L(0,0,0),yaw:0,pitch:0,bob:0},Fr=/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)||(navigator.maxTouchPoints||0)>1,wy=Fr?256:512;function Mn(n){let t=ge(n),e=new Uint8Array(512),i=[...Array(256).keys()];for(let c=255;c>0;c--){let h=t()*(c+1)|0;[i[c],i[h]]=[i[h],i[c]]}for(let c=0;c<512;c++)e[c]=i[c&255];let s=(c,h,u)=>(c=(c%u+u)%u,h=(h%u+u)%u,e[e[c&255]+(h&255)&511]/255),r=(c,h,u=4096)=>{let d=Math.floor(c),f=Math.floor(h),g=c-d,x=h-f,m=g*g*(3-2*g),p=x*x*(3-2*x),v=s(d,f,u),_=s(d+1,f,u),E=s(d,f+1,u),S=s(d+1,f+1,u);return v+(_-v)*m+(E-v)*p+(v-_-E+S)*m*p};return{n2:r,fbm:(c,h,u=4096,d=5)=>{let f=0,g=.5,x=1,m=0;for(let p=0;p<d;p++)f+=g*r(c*x,h*x,u*x),m+=g,g*=.5,x*=2;return f/m},ridge:(c,h,u=4096,d=4)=>{let f=0,g=.5,x=1,m=0;for(let p=0;p<d;p++)f+=g*(1-Math.abs(r(c*x,h*x,u*x)*2-1)),m+=g,g*=.5,x*=2;return f/m},vor:(c,h,u)=>{let d=Math.floor(c),f=Math.floor(h),g=9,x=9,m=0;for(let p=-1;p<=1;p++)for(let v=-1;v<=1;v++){let _=d+v,E=f+p,S=s(_*7+3,E*13+1,u*20),b=s(_*11+5,E*3+7,u*20),w=_+S-c,A=E+b-h,y=Math.sqrt(w*w+A*A);y<g?(x=g,g=y,m=s(_*5+1,E*9+2,u*20)):y<x&&(x=y)}return[g,x,m]}}}var p_=Mn(2026),ol={};function Ty(n){if(ol[n])return ol[n];let t=wy,e=Mn(n.length*97+n.charCodeAt(0)),i=()=>{let d=document.createElement("canvas");return d.width=d.height=t,d},s=i(),r=i(),o=i(),a=s.getContext("2d").createImageData(t,t),l=r.getContext("2d").createImageData(t,t),c=o.getContext("2d").createImageData(t,t),h=8;for(let d=0;d<t;d++)for(let f=0;f<t;f++){let g=f/t*h,x=d/t*h,m=.5,p=.5,v=.5,_=.5,E=.8,S=e.fbm(g,x,h,5),b=e.fbm(g*2+5,x*2+3,h*2,4);switch(n){case"basalt":{let y=e.ridge(g*1.5,x*1.5,h*1.5,4);_=S*.7+(1-y)*.3;let M=.2+S*.16;m=M*.95,p=M,v=M*1.08,y>.93&&(m*=.5,p*=.5,v*=.5,_-=.2),E=.45+b*.35;break}case"cobbles":{let[y,M,I]=e.vor(g*2.2,x*2.2,h*2.2),z=M-y,G=Math.min(1,z*3.2);_=G*.8+b*.2;let C=(.24+I*.12+S*.08)*(.8+.2*G);m=C*1,p=C*.98,v=C*.95,z<.07?(m=.07,p=.06,v=.05,_=0,E=.35):E=.3+(1-G)*.4+b*.2;break}case"soil":{_=S;let y=.22+S*.13;m=y*1.15,p=y*.95,v=y*.75,E=.7+b*.25,b>.62&&(m*=.85,p*=.85,v*=.85,E=.88);break}case"moss":{let y=e.fbm(g*.7+9,x*.7+4,h*.7,4);_=S*.8+b*.2;let M=.14+S*.14;if(m=M,p=M*1.02,v=M*.98,y>.52){let I=Math.min(1,(y-.52)*6);m=Ke(m,.12,I),p=Ke(p,.2+b*.08,I),v=Ke(v,.09,I),E=Ke(.75,.95,I)}else E=.55+b*.3;break}case"wall":{let y=Math.floor(x*1.5),M=y%2*.5,I=(g*.9+M)%1,z=x*1.5%1,G=Math.min(I,1-I)*1.8,C=Math.min(z,1-z)*1.8,B=Math.min(G,C)<.06+b*.04;_=B?.1:.55+S*.45;let D=B?.12:.3+S*.18;m=D*1.04,p=D*.98,v=D*.9,!B&&b>.66&&(m*=.85,p*=.9,v*=.8),E=.85+b*.1;break}case"block":{_=S*.8+b*.2;let y=.52+S*.2;m=y*1.05,p=y*.98,v=y*.88,e.ridge(g*2,x*2,h*2,3)>.92&&(m*=.6,p*=.6,v*=.6,_-=.25),E=.88;break}case"plaster":{_=.6+S*.2;let y=.7+S*.12;if(m=y,p=y*.97,v=y*.9,e.ridge(g*1.3,x*1.3,h*1.3,3)>.95&&(m*=.55,p*=.55,v*=.55,_=.2),b>.6){let I=(b-.6)*2;m-=I*.15,p-=I*.13,v-=I*.16}E=.92;break}case"mildew":{let y=.32+S*.15;m=y*1.03,p=y*.97,v=y*.88,_=.55+S*.3;let M=Math.abs(Math.sin(g*2.2+e.fbm(g,x*.5,h,3)*6)),I=Math.pow(1-M,6)*(b>.42?1:0);if(I>.05){let z=e.n2(g*.5,x*.5,h*.5)>.5;m=Ke(m,z?.38:.16,I),p=Ke(p,z?.14:.3,I),v=Ke(v,.12,I),_-=I*.45}E=.9;break}case"linen":{let y=(Math.sin(f*Math.PI*.9)*.5+.5)*(Math.sin(d*Math.PI*.9+1)*.5+.5);_=.5+y*.3+S*.2;let M=.8+y*.08+S*.08;m=M,p=M*.985,v=M*.95,E=.9;break}case"wool":{let y=e.fbm(g*6,x*1.5,h*6,3);_=y*.6+S*.4;let M=.55+y*.25+S*.15;m=M,p=M,v=M,E=.97;break}case"wood":{let y=e.fbm(g*.6,x*9,h*.6,4),M=Math.sin(y*28)*.5+.5;_=M*.5+S*.5;let I=.24+M*.1+S*.06;m=I*1.25,p=I*.95,v=I*.65,E=.75;break}case"gold":{let[y,M]=e.vor(g*3,x*3,h*3),I=Math.min(1,y*1.6);_=I*.7+S*.3;let z=.78+I*.18-S*.1;m=z,p=z*.78,v=z*.38,E=.22+(1-I)*.18+b*.1;break}case"skin":{_=S;let y=.86+S*.12;m=y,p=y,v=y,E=.6;break}}let w=(d*t+f)*4,A=y=>Math.max(0,Math.min(255,y*255));a.data[w]=A(m),a.data[w+1]=A(p),a.data[w+2]=A(v),a.data[w+3]=255,l.data[w]=l.data[w+1]=l.data[w+2]=A(_),l.data[w+3]=255,c.data[w]=c.data[w+1]=c.data[w+2]=A(E),c.data[w+3]=255}s.getContext("2d").putImageData(a,0,0),r.getContext("2d").putImageData(l,0,0),o.getContext("2d").putImageData(c,0,0);let u=(d,f)=>{let g=new On(d);return f&&(g.colorSpace=pe),g.wrapS=g.wrapT=yi,g.anisotropy=4,g};return ol[n]={map:u(s,!0),bump:u(r,!1),rough:u(o,!1)}}var al={};function oe(n,{color:t=16777215,rep:e=1,bump:i=.03,metal:s=0,env:r=!1,envI:o=.8,side:a=Nn,vc:l=!1,key:c=""}={}){let h=[n,t,e,i,s,r,a,l,c].join("|");if(al[h])return al[h];let u=Ty(n),d=g=>{if(e===1)return g;let x=g.clone();return x.needsUpdate=!0,x.repeat.set(e,e),x},f=new ne({map:d(u.map),bumpMap:d(u.bump),bumpScale:i,roughnessMap:d(u.rough),roughness:1,metalness:s,color:t,side:a,vertexColors:l});return r&&(f.envMap=qs(),f.envMapIntensity=o),al[h]=f}var na=null;function qs(){if(In)return null;if(na)return na;let n=new Ps(le);return na=n.fromScene(new ta(le),.04).texture,n.dispose(),na}function gd({top:n=6121072,hor:t=10988976,sun:e=[.3,.25,-1],shaft:i=.35,cloud:s=8226188,lit:r=15265007}={}){let o=new sn({side:Be,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uTop:{value:new _t(n)},uHor:{value:new _t(t)},uCloud:{value:new _t(s)},uLit:{value:new _t(r)},uSun:{value:new L(...e).normalize()},uShaft:{value:i},uOpen:{value:0}},vertexShader:"varying vec3 vD; void main(){ vD=normalize(position); vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position=p.xyww; }",fragmentShader:`varying vec3 vD; uniform float uTime,uShaft,uOpen; uniform vec3 uTop,uHor,uCloud,uLit,uSun;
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
        gl_FragColor=vec4(col,1.); }`}),a=new tt(new dn(160,32,16),o);return a.frustumCulled=!1,a.renderOrder=-1,a.userData.u=o.uniforms,a}var ia=null;function Ay(){if(ia)return ia;let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=ge(5);for(let i=0;i<18;i++){let s=30+e()*68,r=40+e()*48,o=20+e()*34,a=t.createRadialGradient(s,r,0,s,r,o);a.addColorStop(0,"rgba(255,255,255,.22)"),a.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=a,t.fillRect(0,0,128,128)}return ia=new On(n),ia}var sa=null;function yl(){if(sa)return sa;let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(255,255,255,.45)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),sa=new On(n),sa}function xd({count:n=26,radius:t=22,y:e=[.2,1.6],size:i=[6,12],color:s=13160146,opacity:r=.35,center:o=[0,0],rise:a=0,spread:l=null}={}){let c=new te,h=ge(n*13+t),u=[];for(let d=0;d<n;d++){let f=new Mi({map:Ay(),color:s,transparent:!0,opacity:r*(.5+h()*.5),depthWrite:!1}),g=new Gi(f),x=h()*Math.PI*2,m=Math.sqrt(h())*t,p=l?l[0]*(h()-.5):Math.cos(x)*m,v=l?l[1]*(h()-.5):Math.sin(x)*m;g.position.set(o[0]+p,e[0]+h()*(e[1]-e[0]),o[1]+v);let _=i[0]+h()*(i[1]-i[0]);g.scale.set(_,_*.45,1),g.material.rotation=h()*6,g.userData={vx:(h()-.5)*.25,vz:(h()-.5)*.15,base:g.position.clone(),ph:h()*6,op:g.material.opacity,rise:a*(.5+h())},c.add(g),u.push(g)}return c.userData.update=(d,f)=>{for(let g of u){let x=g.userData;if(g.position.x+=x.vx*d,g.position.z+=x.vz*d,x.rise){g.position.y+=x.rise*d;let m=(g.position.y-x.base.y)/6;g.material.opacity=x.op*Math.max(0,1-m),g.scale.x+=d*.6,g.scale.y+=d*.3,m>1&&(g.position.copy(x.base),g.scale.set(4,2,1))}else Math.hypot(g.position.x-x.base.x,g.position.z-x.base.z)>6&&(x.vx*=-1,x.vz*=-1),g.material.opacity=x.op*(.75+.25*Math.sin(f*.3+x.ph));g.material.rotation+=d*.01}},c}function Hr({size:n=80,seg:t=110,hf:e,kind:i="soil",rep:s=10,colorFn:r=null,bump:o=.05}){let a=new Re(n,n,t,t);a.rotateX(-Math.PI/2);let l=a.attributes.position,c=a.attributes.uv,h=new Float32Array(l.count*3),u=new _t;for(let f=0;f<l.count;f++){let g=l.getX(f),x=l.getZ(f),m=e(g,x);l.setY(f,m),c.setXY(f,g/n*s,x/n*s),u.setRGB(1,1,1),r&&r(g,x,m,u),h.set([u.r,u.g,u.b],f*3)}a.setAttribute("color",new Ge(h,3)),a.computeVertexNormals(),a.userData.terrain=!0;let d=new tt(a,oe(i,{vc:!0,bump:o,key:"ter"}));return d.receiveShadow=!1,d}var cl={};function Ry(n,t=.72,e=2){let i=n+"|"+t+"|"+e;if(cl[i])return cl[i];let s=new Ds(1,e),r=s.attributes.position,o=Mn(n),a=new L;for(let l=0;l<r.count;l++){a.fromBufferAttribute(r,l);let c=o.fbm(a.x*1.3+4,a.y*1.3+a.z*1.1+7,4096,4),h=Math.max(.78,1-Math.max(0,a.y*-1-.55)*.8),u=(.74+c*.55)*h;a.multiplyScalar(u),a.x*=1.12,a.y*=t,r.setXYZ(l,a.x,a.y,a.z)}return s.computeVertexNormals(),s.userData.keep=!0,cl[i]=s}function on(n=.25,t=1,e="basalt",i=16777215){let s=new tt(Ry(t%23),oe(e,{color:i,bump:.02}));return s.scale.setScalar(n),s.userData.r=n,s.rotation.y=t*1.7,s}function yd(n){let t=new Si(.5,.32,.36,2,.025),e=new tt(t,oe("block",{color:14997696,bump:.015,key:"hewn"}));e.userData.r=.3;let i=t.attributes.position;for(let s=0;s<i.count;s++){let r=i.getY(s),o=i.getX(s);i.setY(s,r+Math.sin(o*90+n)*.002)}return t.computeVertexNormals(),e}function Cy(){let n=new te,t=new bi;t.moveTo(-.95,0),t.lineTo(.95,0),t.lineTo(.95,2.9),t.lineTo(-.95,2.9),t.lineTo(-.95,0);let e=new Ei;e.moveTo(-.55,0),e.lineTo(-.55,1.75),e.absarc(0,1.75,.55,Math.PI,0,!0),e.lineTo(.55,0),e.lineTo(-.55,0),t.holes.push(e);let i=new Mr(t,{depth:.5,bevelEnabled:!0,bevelSize:.04,bevelThickness:.04,bevelSegments:2,curveSegments:16});i.translate(0,0,-.25);let s=i.attributes.uv;for(let c=0;c<s.count;c++)s.setXY(c,s.getX(c)*.5,s.getY(c)*.5);let r=new tt(i,oe("wall",{color:10130828,bump:.04}));n.add(r);let o=new bi;o.moveTo(-.55,0),o.lineTo(-.55,1.75),o.absarc(0,1.75,.55,Math.PI,0,!0),o.lineTo(.55,0),o.lineTo(-.55,0);let a=new tt(new Xo(o,16),new Te({color:0,side:Le}));n.add(a);let l=new tt(new Re(1.1,.04),new Te({color:16767392}));return l.position.set(0,.02,.26),n.add(l),n}(()=>{let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createImageData(128,128);for(let o=0;o<e.data.length;o+=4){let a=Math.random()*255;e.data[o]=e.data[o+1]=e.data[o+2]=a,e.data[o+3]=255}t.putImageData(e,0,0);let i=document.createElement("style");i.textContent=`#grain{position:fixed;inset:-50%;z-index:4;pointer-events:none;opacity:0;transition:opacity 1s;background-image:url(${n.toDataURL()});mix-blend-mode:overlay;animation:grain .5s steps(4) infinite}
  body.cine #grain{opacity:.16} #vig{position:fixed;inset:0;z-index:4;pointer-events:none;opacity:0;transition:opacity 1s;background:radial-gradient(ellipse at center,rgba(0,0,0,0) 55%,rgba(0,0,0,.55) 100%)} body.cine #vig{opacity:1}
  @keyframes grain{0%{transform:translate(0,0)}25%{transform:translate(-7%,5%)}50%{transform:translate(4%,-8%)}75%{transform:translate(-3%,9%)}100%{transform:translate(6%,-2%)}}`,document.head.appendChild(i);let s=document.createElement("div");s.id="grain";let r=document.createElement("div");r.id="vig",document.body.appendChild(s),document.body.appendChild(r)})();function Py(n,{sky:t=12108488,ground:e=2763302,hemi:i=1.15,rim:s=14673642,rimI:r=1.6,rimPos:o=[-6,9,-12],fill:a=.75}={}){n.add(new Ns(t,e,i));let l=new Os(s,r);l.position.set(...o),n.add(l);let c=new Os(13159632,a);return c.position.set(4,5,8),n.add(c),l}var ll={},kt=(n,t)=>{if(ll[n])return ll[n];let e=t();return e&&e.isBufferGeometry&&(e.userData.keep=!0),ll[n]=e},td=[12093534,11041362,12751464,10120262,11567704];function ed(n,t,e){return kt("robe"+n+t+e,()=>{let i=n==="cloak"?[[.37,.02],[.36,.1],[.33,.45],[.29,.85],[.265,1.1],[.26,1.3],[.24,1.42],[.17,1.5],[.09,1.545]]:n==="overrobe"?[[.305,.24],[.295,.32],[.268,.55],[.228,.82],[.186,.98],[.2,1.12],[.21,1.26],[.225,1.37],[.198,1.435],[.125,1.485],[.068,1.505]]:[[.29,.09],[.285,.16],[.262,.45],[.22,.8],[.178,.98],[.192,1.12],[.202,1.26],[.216,1.37],[.192,1.432],[.122,1.482],[.066,1.502]],s=new Wi(i.map(([c,h])=>new nt(c,h))).getPoints(30),r=new We(s,44),o=r.attributes.position,a=Mn(t+3),l=new Float32Array(o.count*3);for(let c=0;c<o.count;c++){let h=o.getX(c),u=o.getY(c),d=o.getZ(c),f=Math.atan2(h,d),g=Math.hypot(h,d),x=Math.max(0,1-u/1),m=(Math.sin(f*9+t)*.6+Math.sin(f*5+t*2.3)*.4)*.024*Math.pow(x,1.25)+(a.n2(f*2.5+9,u*3.5)-.5)*.022*x;g+=u<1?m:(a.n2(f*4,u*9)-.5)*.006;let p=.74;u>1.3&&(p=.74-(u-1.3)*.9),o.setXYZ(c,Math.sin(f)*g,u,Math.cos(f)*g*p);let v=1;e&&u<.3&&(v=.45+.55*Math.min(1,(u-.08)/.22)+(a.n2(f*6,u*20)-.5)*.15),l.set([v,v*.96,v*.9],c*3)}return r.setAttribute("color",new Ge(l,3)),r.computeVertexNormals(),r})}function Ly(n){return kt("head"+n,()=>{let t=new dn(.1,30,24),e=t.attributes.position,i=new L;for(let s=0;s<e.count;s++){i.fromBufferAttribute(e,s);let{x:r,y:o,z:a}=i;if(o*=1.2,r*=.86,a*=1,o<-.02){let c=Math.min(1,(-.02-o)/.1);r*=1-.3*c,a*=1-.1*c}a>.05&&o>.018&&o<.05&&(a+=.009*Math.max(0,1-Math.abs(r)/.06));let l=Math.abs(r)/.017;a>.06&&l<1&&o>-.04&&o<.035&&(a+=.024*(1-l*l)*Math.max(0,1-Math.abs(o+.004)/.038)*(o<-.025?.7:1)),a>.06&&Math.abs(Math.abs(r)-.034)<.015&&o>0&&o<.028&&(a-=.007),a>.05&&Math.abs(r)<.03&&o<-.05&&o>-.075&&(a+=.004),a<-.02&&o>-.02&&(a*=1.06),e.setXYZ(s,r,o,a)}return t.computeVertexNormals(),t})}function nd(n,t,e,i=0){let s=new Ls(n),r=12,o=10,a=new br(s,r,1,o,!1),l=a.attributes.position,c=new L,h=new L;for(let u=0;u<=r;u++){s.getPointAt(u/r,c);let d=u/r,f=Ke(t,e,d)+Math.max(0,d-.75)*i;for(let g=0;g<=o;g++){let x=u*(o+1)+g;h.fromBufferAttribute(l,x).sub(c).multiplyScalar(f).add(c),l.setXYZ(x,h.x,h.y,h.z)}}return a.computeVertexNormals(),a}function hl(n,t=!1){let e="stripe"+n.join()+t;return kt(e,()=>{let i=document.createElement("canvas");i.width=i.height=64;let s=i.getContext("2d");n.forEach((o,a)=>{s.fillStyle="#"+o.toString(16).padStart(6,"0"),t?s.fillRect(a*64/n.length,0,64/n.length+1,64):s.fillRect(0,a*64/n.length,64,64/n.length+1)});for(let o=0;o<900;o++)s.fillStyle=`rgba(${Math.random()<.5?0:255},${Math.random()<.5?0:255},${Math.random()<.5?0:200},.08)`,s.fillRect(Math.random()*64,Math.random()*64,1,2);let r=new On(i);return r.colorSpace=pe,r.wrapS=r.wrapT=yi,r})}var _l=[10691100,14204992,9112094,2067020,1982376,15267071,13789470,9075562,8011680,7321768,1842204,11549230],id={},Pr=n=>id[n]||(id[n]=Object.assign(new ne({color:n,emissive:n,emissiveIntensity:.28,roughness:.08,metalness:.25,flatShading:!0}),{envMap:qs(),envMapIntensity:1.4})),si=()=>oe("gold",{color:16777215,metal:1,env:!0,envI:1.1,bump:.004,key:"gold"}),Iy=n=>oe("skin",{color:n,bump:.003,key:"skin"});function Vs({dress:n="wool",color:t=9075300,h:e=1.75,head:i="headcloth",beard:s=2759698,skin:r=null,pose:o="stand",poleX:a=.2,mud:l=!1,seed:c=1,bent:h=0,sash:u=null,hoodColor:d=null}={}){let f=ge(c*31+7),g=new te,x=new te;g.add(x);let m=e/1.75;g.scale.setScalar(m);let p=r!=null?r:td[c%td.length],v=Iy(p),_=n==="cloak"?"cloak":"tunic",E=n==="linen"||n==="high"?oe("linen",{color:15920868,vc:!0,bump:.004,rep:3,key:"robe"}):n==="cloak"?oe("wool",{color:t,vc:!0,bump:.006,rep:3,key:"robe"}):oe("wool",{color:t,vc:!0,bump:.006,rep:3,key:"robe"}),S=new tt(ed(_,c%5,l),E);if(x.add(S),n!=="cloak")for(let D of[-1,1]){let O=new tt(kt("foot",()=>{let k=new gr(.032,.11,4,10);return k.rotateX(Math.PI/2),k.scale(1,.62,1),k}),v);O.position.set(D*.075,.022,.08),O.rotation.y=D*.12,x.add(O);let F=new tt(kt("ankle",()=>new Ne(.03,.034,.13,10)),v);F.position.set(D*.075,.08,.01),x.add(F)}if(n==="high"){let D=new tt(ed("overrobe",c%5,!1),oe("wool",{color:2244486,bump:.006,rep:3,vc:!0,key:"meil"}));x.add(D);let O=[3035056,6957706,11542560];for(let K=0;K<36;K++){let V=K/36*Math.PI*2,Y=.312,it=new L(Math.sin(V)*Y,.225,Math.cos(V)*Y*.74);if(K%2===0){let ut=new tt(kt("pom",()=>{let ht=new dn(.017,8,6);return ht.scale(1,1.15,1),ht}),Pr(O[K/2%3]));ut.position.copy(it),x.add(ut)}else{let ut=new tt(kt("bell",()=>new We([new nt(0,0),new nt(.016,0),new nt(.012,.018),new nt(.004,.03)],10)),si());ut.position.copy(it).y-=.012,x.add(ut)}}let F=new Wi([[.205,.8],[.188,.95],[.205,1.12],[.214,1.26],[.229,1.37],[.205,1.43]].map(([K,V])=>new nt(K+.012,V))).getPoints(16),k=new tt(kt("ephod",()=>{let K=new We(F,40),V=K.attributes.position;for(let Y=0;Y<V.count;Y++){let it=V.getY(Y);V.setZ(Y,V.getZ(Y)*(it>1.3?.74-(it-1.3)*.9:.74))}return K.computeVertexNormals(),K}),new ne({map:hl([13213746,2244486,5909114,10492956,13213746,15789280],!0),roughness:.7,metalness:.25}));x.add(k);for(let K of[-1,1]){let V=new tt(kt("onyx",()=>{let it=new dn(.022,12,8);return it.scale(1.2,.5,1),it}),Pr(1450524));V.position.set(K*.135,1.43,.01),x.add(V);let Y=new tt(kt("onyxset",()=>new ii(.026,.005,6,16)),si());Y.rotation.x=Math.PI/2,Y.position.copy(V.position),x.add(Y)}let X=new te;X.position.set(0,1.2,.158),X.rotation.x=-.1,x.add(X);let Z=new tt(kt("bpf",()=>new Si(.2,.23,.014,2,.006)),si());X.add(Z),_l.forEach((K,V)=>{let Y=Math.floor(V/3),it=V%3,ut=new tt(kt("bgem",()=>{let ht=new qi(.02,0);return ht.scale(1,1.15,.55),ht}),Pr(K));ut.position.set((it-1)*.058,.08-Y*.054,.011),X.add(ut)});for(let K of[-1,1]){let V=new tt(nd([new L(K*.09,1.31,.16),new L(K*.12,1.38,.12),new L(K*.135,1.43,.02)],.003,.003),si());x.add(V)}u=[15789280,2244486,5909114,10492956]}if(u||n==="linen"){let D=u||[15789280,2244486,5909114,10492956,15789280],O=new ne({map:hl(D),roughness:.85}),F=new tt(kt("sash",()=>{let k=new We([[.183,.9],[.196,.95],[.196,1],[.186,1.04]].map(([Z,K])=>new nt(Z,K)),40),X=k.attributes.position;for(let Z=0;Z<X.count;Z++)X.setZ(Z,X.getZ(Z)*.76);return k.computeVertexNormals(),k}),O);x.add(F);for(let[k,X,Z]of[[-.05,.42,.04],[-.015,.36,-.03]]){let K=new tt(kt("sashend"+X,()=>{let V=new Re(.045,X,1,6);V.translate(0,-X/2,0);let Y=V.attributes.position;for(let it=0;it<Y.count;it++){let ut=Y.getY(it);Y.setZ(it,Math.sin(ut*9)*.01-ut*.06)}return V.computeVertexNormals(),V}),new ne({map:hl(D),roughness:.85,side:Le}));K.position.set(k,.96,.152),K.rotation.z=Z,x.add(K)}}else if(n==="wool"){let D=new tt(kt("belt",()=>{let O=new ii(.186,.016,6,36);return O.rotateX(Math.PI/2),O.scale(1,1,.76),O}),oe("wool",{color:4864554,key:"belt"}));D.position.y=.97,x.add(D)}let b=new tt(kt("neck",()=>new Ne(.045,.055,.12,12)),v);b.position.y=1.53,x.add(b);let w=new te;if(w.position.set(0,1.66,.005),x.add(w),w.add(new tt(Ly(c%4),v)),s!==null){let D=oe("wool",{color:s,bump:.008,key:"beard"}),O=new tt(kt("beard"+c%3,()=>{let k=.11+c%3*.03,X=new We([[.083,.01],[.088,-.035],[.075,-.08],[.05,-.08-k*.5],[.022,-.08-k],[0,-.085-k]].map(([K,V])=>new nt(K,V)),18,-Math.PI*.5,Math.PI),Z=X.attributes.position;for(let K=0;K<Z.count;K++)Z.setX(K,Z.getX(K)*.92);return X.computeVertexNormals(),X}),D);O.position.z=.012,w.add(O);let F=new tt(kt("hair",()=>{let k=new dn(.104,20,14,0,Math.PI*2,0,Math.PI*.55);return k.scale(.9,1.2,1.04),k}),D);F.position.set(0,.012,-.006),i==="bare"&&w.add(F)}if(i==="turban"||n==="high"){let D=oe("linen",{color:16184298,bump:.006,rep:2,key:"turban"});for(let F=0;F<5;F++){let k=new tt(kt("turb"+F,()=>{let X=new ii(.094-F*.004,.03,10,28);return X.rotateX(Math.PI/2),X}),D);k.position.y=.045+F*.03,k.rotation.z=F%2?.12:-.1,k.rotation.x=F%2?-.08:.1,w.add(k)}let O=new tt(kt("turbtop",()=>{let F=new dn(.098,18,10,0,Math.PI*2,0,Math.PI/2);return F.scale(1,.55,1),F}),D);if(O.position.y=.165,w.add(O),n==="high"){let F=new tt(kt("plate",()=>new Si(.075,.026,.006,1,.003)),si());F.position.set(0,.09,.118),F.rotation.x=-.12,w.add(F)}}else if(i==="headcloth"||i==="hood"){let D=oe("wool",{color:d!=null?d:i==="hood"?t:12103064,bump:.006,side:Le,rep:2,key:"hc"+i}),O=new tt(kt("hc"+i,()=>{let F=i==="hood"?1.25:1,k=new We([[0,.14],[.06,.135],[.11,.09],[.122,.02],[.125,-.06],[.15,-.13],[.2,-.18]].map(([K,V])=>new nt(K*F,V*F+(F-1)*.03)),26,Math.PI*.3,Math.PI*1.4),X=k.attributes.position,Z=Mn(9);for(let K=0;K<X.count;K++){let V=X.getX(K),Y=X.getY(K),it=X.getZ(K),ut=Math.atan2(V,it),ht=(Z.n2(ut*3,Y*8)-.5)*.02*Math.max(0,-Y*4);X.setXYZ(K,V*(1+ht),Y,it*(1+ht))}return k.computeVertexNormals(),k}),D);if(O.position.y=.008,w.add(O),i==="headcloth"){let F=new tt(kt("cord",()=>{let k=new ii(.112,.01,6,24);return k.rotateX(Math.PI/2),k}),oe("wool",{color:2760728,key:"cord"}));F.position.y=.075,w.add(F)}}let A=n==="cloak"?[.07,.085,.06]:[.052,.064,.05],y=n==="high"?oe("wool",{color:2244486,bump:.006,key:"meilarm"}):n==="linen"?oe("linen",{color:15920868,bump:.004,rep:3,key:"arm"}):oe("wool",{color:t,bump:.006,rep:3,key:"arm"}),M=(D,O,F)=>{let k=new te,X=new L(D*.2,1.37,0);k.position.copy(X),x.add(k);let Z=new L(...O).sub(X),K=Z.clone().multiplyScalar(.5).add(new L(...F)),V=new tt(nd([new L(0,0,0),new L(0,0,0).lerp(K,.5),K,Z.clone().multiplyScalar(.92)],A[0],A[1],A[2]),y);k.add(V);let Y=new tt(kt("hand",()=>{let it=new gr(.027,.055,4,8);return it.scale(1,1,.62),it}),v);return Y.position.copy(Z),Y.quaternion.setFromUnitVectors(new L(0,1,0),Z.clone().sub(K).normalize()),k.add(Y),k.userData={hand:Z.clone(),bx:0,by:0,bz:0},k},I={stand:[[.26,.84,.07],[.03,-.02,.03],[-.26,.84,.07],[-.03,-.02,.03]],carry:[[a,1.46,.24],[a*.4+.05,-.14,.12],[a,1.46,.1],[-a*.2-.1,-.16,.2]],raise:[[.24,1.98,-.04],[.12,.06,-.06],[-.26,.86,.08],[-.03,-.02,.03]],hold:[[.08,1.08,.27],[.1,-.06,.03],[-.08,1.08,.27],[-.1,-.06,.03]],inspect:[[.2,1.3,.36],[.06,-.12,.05],[-.24,.86,.08],[-.03,-.02,.03]]}[o],z=M(1,I[0],I[1]),G=M(-1,I[2],I[3]),C=null;o==="raise"&&(C=on(.085,c+40,"basalt",10130054),C.position.copy(z.userData.hand).add(new L(0,.07,0)),z.add(C)),o==="hold"&&(C=on(.15,4242,"block",14208180),C.position.set(0,1.12,.31),x.add(C)),x.rotation.x=h;let B=f()*6;return g.userData={up:x,body:x,ra:z,la:G,head:w,stone:C,walk:!1,sp:1,anim(D){let O=Math.sin(D*1.5+B);if(x.scale.y=1+O*.005,x.rotation.z=Math.sin(D*.45+B)*.012,w.rotation.y=Math.sin(D*.23+B)*.12,g.userData.walk){let F=D*4.2*g.userData.sp+B;x.position.y=Math.abs(Math.sin(F))*.025,x.rotation.z=Math.sin(F)*.03,S.rotation.y=Math.sin(F)*.05,G.rotation.x=Math.sin(F)*.3,z.rotation.x=-Math.sin(F)*.3}}},g}function Dy(n){let t=new te,e=new tt(kt("bulb",()=>new We([[0,0],[.022,.003],[.042,.022],[.052,.05],[.05,.08],[.038,.105],[.022,.125],[.019,.15],[.019,.16]].map(([c,h])=>new nt(c,h)),24)),Object.assign(new ne({color:16774888,transparent:!0,opacity:.26,roughness:.04,metalness:0,depthWrite:!1,emissive:n,emissiveIntensity:.18}),{envMap:qs(),envMapIntensity:1.6}));t.add(e);let i=new Te({color:n,toneMapped:!1}),s=new tt(kt("fil",()=>{let c=[];for(let h=0;h<=16;h++){let u=h/16*Math.PI*2;c.push(new L(Math.cos(u)*.022,.055+Math.sin(h*1.9)*.012+h%2*.01,Math.sin(u)*.022))}return new br(new Ls(c,!0),64,.0018,4,!0)}),i);t.add(s);for(let c of[-1,1]){let h=new tt(kt("wire",()=>new Ne(9e-4,9e-4,.09,4)),new Te({color:5917242}));h.position.set(c*.012,.105,0),h.rotation.z=c*.12,t.add(h)}let r=new tt(kt("cap",()=>{let c=[];for(let h=0;h<=12;h++){let u=.155+h*.0045;c.push(new nt(.021+Math.sin(h*1.6)*.0025,u))}return c.push(new nt(.008,.21)),new We(c,16)}),si());t.add(r);let o=new tt(kt("cord3",()=>{let c=new Ne(.0035,.0035,4,5);return c.translate(0,2.2,0),c}),new ne({color:1709586,roughness:.8}));t.add(o);let a=new Gi(new Mi({map:yl(),color:n,transparent:!0,opacity:.55,blending:un,depthWrite:!1}));a.scale.set(.55,.55,1),a.position.y=.065,t.add(a);let l=new Gi(new Mi({map:yl(),color:16777215,transparent:!0,opacity:.7,blending:un,depthWrite:!1}));return l.scale.set(.11,.11,1),l.position.y=.065,t.add(l),t.scale.setScalar(1.6),t.userData={setColor(c){i.color.set(c),a.material.color.set(c),e.material.emissive.set(c)},setOn(c){s.visible=c,a.visible=c,l.visible=c,e.material.emissiveIntensity=c?.18:0},halo:a,core:l,cord:o},t}function Uy(){let n=new te,t=1.15,e=.69,i=.69,s=si(),r=new tt(new Si(e,.12,t,2,.02),s);r.position.y=.06,n.add(r);let o=new Ie(e+.06,i+.06,t+.06,10,10,16),a=o.attributes.position,l=Mn(77);for(let d=0;d<a.count;d++){let f=a.getX(d),g=a.getY(d),x=a.getZ(d),m=(g+(i+.06)/2)/(i+.06);if(m>.98){let b=Math.max(0,1-Math.hypot(f/.16,(Math.abs(x)-.36)/.13));g+=b*.22;let w=Math.max(0,1-Math.abs(Math.abs(f)-e/2)*10)*0;g+=w}let p=1-m,v=(l.n2(f*7+x*5,g*3)-.5)*.05*p+Math.sin((f+x)*22)*.008*p,_=Math.max(0,.25-m)*.25,E=Math.abs(f)>=(e+.06)/2-.001,S=Math.abs(x)>=(t+.06)/2-.001;E&&(f+=Math.sign(f)*(v+_)),S&&(x+=Math.sign(x)*(v+_)),m<.02&&(g+=.02),a.setXYZ(d,f,g,x)}o.computeVertexNormals();let c=new tt(o,oe("wool",{color:1849996,bump:.01,rep:2,key:"blue"}));c.position.y=.12+(i+.06)/2,n.add(c);let h=new tt(new ii(.5,.018,6,40),s);h.rotation.x=Math.PI/2,h.scale.set(e/1+.08,t/1+.08,1),h.position.y=.125,n.add(h);for(let d of[-1,1])for(let f of[-1,1]){let g=new tt(kt("ring",()=>new ii(.045,.012,8,18)),s);g.position.set(d*(e/2+.02),.08,f*(t/2-.12)),g.rotation.y=Math.PI/2,n.add(g)}let u=[];for(let d of[-1,1]){let f=new tt(kt("pole",()=>{let g=new Ne(.028,.028,3.3,12);return g.rotateX(Math.PI/2),g}),s);f.position.set(d*(e/2+.02),.08,0),n.add(f),u.push(f)}return n.userData={poles:u,poleX:e/2+.02},n}function sd(){return kt("mandala",()=>{let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d");e.translate(256/2,256/2);let i=["#1e3fa8","#b01c2c","#1f8a4c","#d8a030","#7a3fa0","#e8f4ff","#2aa0a0","#d2691e"],s=ge(12);e.fillStyle="#0a0806",e.beginPath(),e.arc(0,0,256/2,0,7),e.fill();for(let a=0;a<7;a++){let l=10+a*16,c=l+18,h=12;for(let u=0;u<h;u++)for(let d of[1,-1]){e.save(),e.rotate(u/h*Math.PI*2),e.scale(1,d),e.beginPath();let f=Math.PI/h*(.4+s()*.5);e.moveTo(l,0),e.lineTo(c*Math.cos(f),c*Math.sin(f)),e.lineTo(c+6,0),e.closePath(),e.fillStyle=i[(a*3+u%2)%i.length],e.globalAlpha=.9,e.fill(),e.strokeStyle="rgba(200,160,60,.7)",e.lineWidth=1,e.stroke(),e.restore()}}let r=e.createRadialGradient(0,0,0,0,0,256/2);r.addColorStop(0,"rgba(255,255,255,.5)"),r.addColorStop(.25,"rgba(255,255,255,0)"),r.addColorStop(.9,"rgba(0,0,0,0)"),r.addColorStop(1,"rgba(0,0,0,.9)"),e.fillStyle=r,e.beginPath(),e.arc(0,0,256/2,0,7),e.fill();let o=new On(t);return o.colorSpace=pe,o})}function rd(){return kt("shards",()=>{let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d"),i=ge(44),s=["#1e3fa8","#b01c2c","#1f8a4c","#d8a030","#7a3fa0","#e0f0ff","#2aa0a0"];e.fillStyle="#14100c",e.fillRect(0,0,256,256);for(let o=0;o<140;o++){e.beginPath();let a=i()*256,l=i()*256,c=8+i()*26;e.moveTo(a,l),e.lineTo(a+c*(i()-.5)*2,l+c),e.lineTo(a+c*(i()-.5)*2,l-c*.4),e.closePath(),e.fillStyle=s[i()*s.length|0],e.globalAlpha=.75,e.fill()}let r=new On(t);return r.colorSpace=pe,r.wrapS=r.wrapT=yi,r})}function Ny(){let n=new te,t=si(),e=Object.assign(new ne({color:15398143,transparent:!0,opacity:.42,roughness:.03,metalness:.1,flatShading:!0,depthWrite:!1}),{envMap:qs(),envMapIntensity:2.2}),i=new ne({map:rd(),emissiveMap:rd(),emissive:16777215,emissiveIntensity:.55,roughness:.3}),s=(m,p,v=7,_=.0035)=>{let E=[],S=v*4;for(let w=0;w<=S;w++){let A=w/S;E.push(new nt(m+Math.abs(Math.sin(A*Math.PI*v))*_+Math.sin(A*Math.PI)*.002,(A-.5)*p))}let b=new We(E,36);return b.rotateX(Math.PI/2),b},r=(m,p,v=26,_=.0034)=>{let E=new pr(kt("bead",()=>new dn(1,8,6)),t,v),S=new re;for(let b=0;b<v;b++){let w=b/v*Math.PI*2;S.makeScale(_,_,_).setPosition(Math.cos(w)*m,Math.sin(w)*m,p),E.setMatrixAt(b,S)}return n.add(E),E},o=[[-.115,-.05],[-.03,.03],[.05,.115]];for(let[m,p]of o){let v=new tt(new Ne(.036,.036,p-m,10,1),e);v.rotation.x=Math.PI/2,v.position.z=(m+p)/2,n.add(v);let _=new tt(new Ne(.024,.024,p-m,12,1),i);_.rotation.x=Math.PI/2,_.position.z=(m+p)/2,n.add(_)}for(let m of[-.04,.04]){let p=new tt(s(.04,.02,5),t);p.position.z=m,n.add(p),r(.043,m-.011,28),r(.043,m+.011,28),_l.forEach((v,_)=>{let E=_/12*Math.PI*2,S=new tt(kt("sgem",()=>{let b=new qi(.0065,0);return b.scale(1,1.3,.55),b}),Pr(v===1842204?2763322:v));S.position.set(Math.cos(E)*.0445,Math.sin(E)*.0445,m),S.lookAt(S.position.x*3,S.position.y*3,m),n.add(S)})}let a=new tt(s(.042,.04,9,.004),t);a.position.z=.135,n.add(a),r(.045,.115,30),r(.045,.155,30,.003);let l=new tt(kt("cup",()=>{let m=new We([[0,0],[.03,0],[.036,.012],[.04,.024]].map(([p,v])=>new nt(p,v)),28);return m.rotateX(Math.PI/2),m}),t);l.position.z=.13,n.add(l);let c=new tt(kt("mandisc",()=>new Is(.031,32)),new Te({map:sd(),toneMapped:!1}));c.position.z=.131,n.add(c);let h=new te;h.position.z=-.15,n.add(h);let u=new tt(s(.046,.045,9,.005),t);h.add(u);let d=new tt(kt("lens",()=>{let m=new dn(.04,16,8,0,Math.PI*2,0,Math.PI*.35);return m.rotateX(-Math.PI/2),m}),e);d.position.z=-.008,h.add(d);let f=new tt(kt("omand",()=>new Is(.038,32)),new Te({map:sd(),toneMapped:!1,side:Le,transparent:!0,opacity:.85}));f.position.z=-.02,f.rotation.y=Math.PI,h.add(f),_l.forEach((m,p)=>{let v=p/12*Math.PI*2,_=new tt(kt("cgem",()=>{let E=new qi(.008,0);return E.scale(1,1,.6),E}),Pr(m===1842204?2763322:m));_.position.set(Math.cos(v)*.05,Math.sin(v)*.05,0),_.lookAt(_.position.x*3,_.position.y*3,0),h.add(_)});let g=new pr(kt("bead",()=>new dn(1,8,6)),t,32);{let m=new re;for(let p=0;p<32;p++){let v=p/32*Math.PI*2;m.makeScale(.0036,.0036,.0036).setPosition(Math.cos(v)*.05,Math.sin(v)*.05,-.022),g.setMatrixAt(p,m)}}h.add(g);let x=[];for(let m=0;m<2;m++){let p=new te,v=new tt(new Ne(.031-m*.005,.031-m*.005,.16,18),t);v.rotation.x=Math.PI/2,p.add(v);let _=new tt(s(.033-m*.005,.012,3,.002),t);_.position.z=-.08,p.add(_),p.position.z=-.05,n.add(p),x.push(p)}return n.scale.setScalar(.95),{g:n,sleeves:x,chamber:h}}function Oy(n,t){let e=new sn({transparent:!0,depthWrite:!1,blending:un,uniforms:{uTime:{value:0},uSrc:{value:new nt(.42,.5)},uK:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 vUv; uniform float uTime,uK; uniform vec2 uSrc;
      vec3 hue(float h){ return clamp(abs(mod(h*6.+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.); }
      float hs(float x){ return fract(sin(x*91.7)*43758.5); }
      void main(){ vec2 d=(vUv-uSrc)*vec2(${(n/t).toFixed(3)},1.); float r=length(d); float a=atan(d.y,d.x);
        float rays=0.; for(int i=0;i<3;i++){ float fi=float(i); float n=11.+fi*7.; float ph=uTime*(.15+fi*.07)+fi*2.1; float s=sin(a*n+ph+sin(a*3.+uTime*.3)*1.5); rays+=pow(max(s,0.),18.+fi*10.)*(.7-fi*.15); }
        float net=pow(abs(sin(d.x*90.+sin(d.y*70.+uTime*1.3)*2.)*sin(d.y*85.+sin(d.x*60.-uTime)*2.)),6.)*.5;
        float fall=smoothstep(.62,.05,r)*smoothstep(.0,.06,r);
        vec3 c=hue(a*.55+r*3.-uTime*.08)*rays*1.25 + hue(r*6.+uTime*.1)*net*smoothstep(.3,.04,r)*.7;
        c*= fall*(0.75+0.25*sin(uTime*3.1+r*20.));
        c+= vec3(1.,.9,.7)*smoothstep(.09,0.,r)*.25;
        gl_FragColor=vec4(c*uK,1.); }`});e.userData.swColor="caustic";let i=new tt(new Re(n,t),e);return i.rotation.x=-Math.PI/2,i.userData.u=e.uniforms,i}var Ti=Ny(),la=new Vi,Fy=new Cs(-1,1,1,-1,0,1),Pn=new sn({depthTest:!1,depthWrite:!1,transparent:!0,uniforms:{uTime:{value:0},uTurn:{value:0},uFold:{value:12},uLock:{value:0},uTint:{value:new _t(1,1,1)},uDots:{value:0},uMerge:{value:0},uRes:{value:new nt(innerWidth,innerHeight)},uRaise:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`precision highp float; varying vec2 vUv; uniform float uTime,uTurn,uFold,uLock,uDots,uMerge,uRaise; uniform vec3 uTint; uniform vec2 uRes;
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
    gl_FragColor=vec4(col,uRaise); }`});la.add(new tt(new Re(2,2),Pn));var da=[{id:"jordan",a:Math.PI*.25,name:"THE JORDAN",ref:"Joshua 3\u20134 \xB7 twelve stones",tint:new _t(.35,.6,1),dots:12},{id:"altar",a:Math.PI*.75,name:"THE ALTAR",ref:"Exodus 20:25 \xB7 Deuteronomy 27:5\u20136",tint:new _t(1,.55,.25),dots:6},{id:"house",a:Math.PI*1.25,name:"THE HOUSE",ref:"Leviticus 14:33\u201348",tint:new _t(.45,.9,.4),dots:7},{id:"stones",a:Math.PI*1.75,name:"THE STONES",ref:"Leviticus 20:10 \xB7 Deuteronomy 17:6\u20137 \xB7 Romans 6:23",tint:new _t(1,.25,.2),dots:3}],Hy={id:"merge",a:0,name:"FOUR BECOME ONE",ref:"",tint:new _t(1,.92,.7),dots:0},Lr=()=>da.every(n=>U.done[n.id]),By=(n,t)=>{let e=((n-t)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI;return Math.abs(e)},Cr=0,oa=null,Ar=0,Gs=(()=>{let n=[],e=Ji.intro_interpretation.split(". ").find(r=>r.startsWith("The LORD gave the command"));n.push({title:"The order of judgment",sub:"The LORD \xB7 the judges \xB7 the witnesses \xB7 the people",items:[It("Leviticus.24.13"),It("Leviticus.24.14"),It("Deuteronomy.17.8"),It("Deuteronomy.17.9"),It("Deuteronomy.17.6"),It("Deuteronomy.17.7"),{lab:"INFERENCE",text:e?e.replace(/\.?$/,"."):""}]});let i=Yu("blasphemer_lev24");n.push({title:"Leviticus 24",sub:i.title,items:[{lab:"OBS",text:i.law_observation},It("Leviticus.24.14"),It("Leviticus.24.16")]});let s=Yu("woman_adultery_john8");n.push({title:"The charge in John 8",sub:s.title,items:[{lab:"OBS",text:s.law_observation},...s.law_ids.filter(r=>!/Deuteronomy\.17/.test(r)).map(It)]});for(let r of Ji.cards.filter(o=>/^What the Law said/.test(o.group))){let o=r.law_ids.filter(a=>!/Deuteronomy\.17\.[67]$/.test(a)||r.id==="idolater_deut17");n.push({title:r.title,sub:`${r.outcome}`,items:[{lab:"OBS",text:r.law_observation},...o.map(It)],note:r.law_ids.length!==o.length?"With the witness rule, Deuteronomy 17:6\u20137 (page 1).":""})}return n})(),Ki=0;function bl(){let n=Gs[Ki];gt("scroll").querySelector(".pg").innerHTML=`<h2>${ve(n.title)}</h2><div class="sub">${ve(n.sub||"")}</div>`+n.items.map(t=>`<div class="v">${md(t)}</div>`).join("")+(n.note?`<div style="font-size:12px;opacity:.7">${ve(n.note)}</div>`:""),gt("snum").textContent=`THE SCROLL OF THE LAW \xB7 ${Ki+1} / ${Gs.length}`}function fa(n=null){n!==null&&(Ki=n),bl(),gt("scroll").style.display="flex",U.scrollOpen=!0,U.readScroll=!0,ma()}function pa(){gt("scroll").style.display="none",U.scrollOpen=!1,Ws()}gt("sprev").onclick=n=>{n.stopPropagation(),Ki=(Ki+Gs.length-1)%Gs.length,bl()};gt("snext").onclick=n=>{n.stopPropagation(),Ki=(Ki+1)%Gs.length,bl()};gt("scroll").addEventListener("click",n=>{n.target.id==="scroll"&&pa()});var _e={},$i=n=>{try{return!!(window.matchMedia&&matchMedia(n).matches)}catch{return!1}},zy=!!window.matchMedia&&($i("(pointer:coarse)")||$i("(pointer:fine)")||$i("(pointer:none)")),fn=zy?$i("(pointer:coarse)")&&!$i("(any-pointer:fine)")||$i("(hover:none)")&&$i("(pointer:coarse)"):"ontouchstart"in window&&!/Windows NT|Macintosh|X11|CrOS/.test(navigator.userAgent);function Sl(){if(!fn)try{let n=kn.requestPointerLock&&kn.requestPointerLock();n&&n.catch&&n.catch(()=>{})}catch{}}function ma(){try{document.pointerLockElement&&document.exitPointerLock&&document.exitPointerLock()}catch{}}var _d={w:"KeyW",a:"KeyA",s:"KeyS",d:"KeyD",e:"KeyE",q:"KeyQ",k:"KeyK",t:"KeyT",r:"KeyR",h:"KeyH",j:"KeyJ",l:"KeyL",arrowup:"ArrowUp",arrowdown:"ArrowDown",arrowleft:"ArrowLeft",arrowright:"ArrowRight",up:"ArrowUp",down:"ArrowDown",left:"ArrowLeft",right:"ArrowRight",shift:"ShiftLeft",enter:"Enter"," ":"Space",spacebar:"Space",escape:"Escape",esc:"Escape"};for(let n=1;n<=9;n++)_d[String(n)]="Digit"+n;var wl=n=>_d[String(n.key||"").toLowerCase()]||"",Tl=n=>n.code&&n.code!=="Unidentified"?n.code:wl(n),od=/^(KeyW|KeyA|KeyS|KeyD|Arrow(Up|Down|Left|Right)|KeyJ|KeyL)$/;function vd(){for(let n in _e)_e[n]=!1}function Ws(){try{window.focus()}catch{}try{kn.focus({preventScroll:!0})}catch{try{kn.focus()}catch{}}}addEventListener("keydown",n=>{if(U.area==="title")return;let t=Tl(n);if(!t)return;_e[t]=!0;let e=wl(n);e&&(_e[e]=!0);let i=n.target;if(!(i&&(i.tagName==="INPUT"||i.tagName==="TEXTAREA"||i.isContentEditable))&&!U.scrollOpen&&(/^Arrow/.test(t)||t==="Space")&&n.preventDefault(),fn&&(od.test(t)||od.test(e))&&Ed(),U.scrollOpen){(t==="KeyR"||t==="Escape")&&pa(),(t==="KeyA"||t==="ArrowLeft")&&gt("sprev").click(),(t==="KeyD"||t==="ArrowRight")&&gt("snext").click();return}if(U.choosing&&/^Digit[1-9]$/.test(t)){U.choosing(+t.slice(5)-1);return}(t==="Enter"||t==="Space")&&(zn&&zn(),U.ledgerNext&&U.ledgerNext()),t==="KeyH"&&(gl=!gl,Ht.help()),t==="KeyK"&&Dr("kaleido"),t==="KeyT"&&Dr("scope"),t==="Escape"&&U.mode!=="walk"&&Ys("walk"),t==="KeyR"&&(U.readScroll||U.area==="stones"?fa(U.area==="stones"?0:null):Ht.toast("The scroll of the Law lies on the lectern, past the corner.")),t==="KeyE"&&U.mode==="walk"&&ga()});addEventListener("keyup",n=>{let t=Tl(n);t&&(_e[t]=!1);let e=wl(n);e&&(_e[e]=!1),(/^Shift/.test(t)||e==="ShiftLeft")&&(_e.ShiftLeft=_e.ShiftRight=!1)});addEventListener("blur",()=>{vd();try{rn.on=!1}catch{}});document.addEventListener("visibilitychange",()=>{document.hidden&&vd()});var kn=le.domElement;kn.tabIndex=0;kn.style.outline="none";kn.addEventListener("contextmenu",n=>n.preventDefault());var rn={on:!1,x:0,y:0,moved:0};kn.addEventListener("mousedown",n=>{if(U.area!=="title"){if(Ws(),n.button===2){Dr("kaleido");return}if(n.button===0){if(document.pointerLockElement===kn){U.mode==="walk"&&ga();return}rn.on=!0,rn.x=n.clientX,rn.y=n.clientY,rn.moved=0}}});addEventListener("mouseup",n=>{!rn.on||n.button!==0||(rn.on=!1,rn.moved<6&&!fn&&Md!=="touch"&&!U.choosing&&!U.scrollOpen&&(U.mode==="walk"&&ga(),Sl()))});addEventListener("mousemove",n=>{if(document.pointerLockElement===kn){let s=.0022/(U.mode==="scope"?U.zoom*.7:1);Ct.yaw-=n.movementX*s,Ct.pitch=oi(Ct.pitch-n.movementY*s,-1.45,1.45);return}if(!rn.on)return;let t=n.clientX-rn.x,e=n.clientY-rn.y;if(rn.x=n.clientX,rn.y=n.clientY,rn.moved+=Math.abs(t)+Math.abs(e),rn.moved<6)return;let i=.0045/(U.mode==="scope"?U.zoom*.7:1);Ct.yaw-=t*i,Ct.pitch=oi(Ct.pitch-e*i,-1.45,1.45)});addEventListener("wheel",n=>{let t=Math.sign(n.deltaY);U.mode==="kaleido"?U.turn+=t*.045:U.mode==="scope"&&(U.zoom=oi(U.zoom*(t<0?1.18:1/1.18),1,12))},{passive:!0});var Tt={move:null,look:null,mx:0,mz:0},Md="";function Al(){fn=!0,document.body.classList.add("touch"),gt("touch").style.display="flex",typeof wi=="function"&&(wi._pl=void 0),typeof Ur=="function"&&Ur()}function Ed(){fn&&(fn=!1,document.body.classList.remove("touch","playing"),gt("touch").style.display="none",Tt.move=null,Tt.mx=Tt.mz=0,typeof Ur=="function"&&Ur())}addEventListener("pointerdown",n=>{Md=n.pointerType||"",n.pointerType==="mouse"&&fn&&U.area!=="title"&&!(n.target.closest&&n.target.closest("#stick,#touch,#choices,#narr,#scroll,#ledger,#end,#cardp"))&&Ed()},{capture:!0});addEventListener("touchstart",()=>{document.body.classList.contains("touch")||Al()},{passive:!0,capture:!0});document.addEventListener("touchmove",n=>{n.target.closest&&n.target.closest("#scroll .parch,#ledger .in")||n.preventDefault()},{passive:!1});["gesturestart","gesturechange","dblclick"].forEach(n=>document.addEventListener(n,t=>t.preventDefault(),{passive:!1}));fn&&Al();{let n=()=>{let c=gt("stick");c.classList.remove("drag"),c.style.left=c.style.top=c.style.bottom="",c.firstChild.style.transform=""},t=()=>{Tt.move=null,Tt.mx=Tt.mz=0,n()},e="#touch,#choices,#narr,#scroll,#ledger,#end,#title,#cardp";addEventListener("touchstart",c=>{for(let h of c.changedTouches){let u=h.target;if(u.closest&&u.closest(e))continue;let d=gt("stick"),f=u.closest&&u.closest("#stick");if(!Tt.move&&(f||h.clientX<innerWidth*.46&&h.clientY>innerHeight*.32))if(f){let g=d.getBoundingClientRect();Tt.move={id:h.identifier,x:g.left+g.width/2,y:g.top+g.height/2}}else Tt.move={id:h.identifier,x:h.clientX,y:h.clientY},d.classList.add("drag"),d.style.left=h.clientX-54+"px",d.style.top=h.clientY-54+"px",d.style.bottom="auto";else Tt.look||(Tt.look={id:h.identifier,x:h.clientX,y:h.clientY})}},{passive:!0}),addEventListener("touchmove",c=>{for(let h of c.changedTouches){if(Tt.move&&h.identifier===Tt.move.id){let u=(h.clientX-Tt.move.x)/42,d=(h.clientY-Tt.move.y)/42,f=Math.hypot(u,d);f>1&&(u/=f,d/=f);let g=Math.min(1,f),x=g<.1?0:(g-.1)/.9/(g||1);Tt.mx=u*x*(f>1,1),Tt.mz=d*x,gt("stick").firstChild.style.transform=`translate(${u*Math.min(1,f)*34}px,${d*Math.min(1,f)*34}px)`}if(Tt.look&&h.identifier===Tt.look.id){let u=.0055/(U.mode==="scope"?U.zoom*.7:1);Ct.yaw-=(h.clientX-Tt.look.x)*u,Ct.pitch=oi(Ct.pitch-(h.clientY-Tt.look.y)*u,-1.45,1.45),Tt.look.x=h.clientX,Tt.look.y=h.clientY}}},{passive:!0}),addEventListener("touchend",c=>{for(let h of c.changedTouches)Tt.move&&h.identifier===Tt.move.id&&t(),Tt.look&&h.identifier===Tt.look.id&&(Tt.look=null)}),addEventListener("touchcancel",()=>{t(),Tt.look=null});let i={};gt("touch").querySelectorAll("button").forEach(c=>{let h=c.dataset.k,u=()=>{U.area!=="title"&&(h==="use"&&ga(),h==="kal"&&Dr("kaleido"),h==="tel"&&Dr("scope"),h==="scr"&&(U.scrollOpen?pa():U.readScroll||U.area==="stones"?fa(U.area==="stones"?0:null):Ht.toast("The scroll of the Law lies on the lectern, past the corner.")),h==="next"&&(zn&&zn(),U.ledgerNext&&U.ledgerNext()),h==="c1"&&U.choosing&&U.choosing(0),h==="c2"&&U.choosing&&U.choosing(1),(h==="l"||h==="r")&&(i[h]=!0))};c.addEventListener("touchstart",d=>{d.preventDefault(),d.stopPropagation(),u(),c.classList.add("on")},{passive:!1}),c.addEventListener("touchend",d=>{d.preventDefault(),d.stopPropagation(),i[h]=!1,c.classList.remove("on")},{passive:!1}),c.addEventListener("touchcancel",()=>{i[h]=!1,c.classList.remove("on")}),c.addEventListener("click",d=>{d.stopPropagation(),c._t||u(),setTimeout(()=>i[h]=!1,150)})}),Tt.hold=i;let s=gt("stick"),r=null,o=(c,h)=>{let u=(c-Tt.move.x)/42,d=(h-Tt.move.y)/42,f=Math.hypot(u,d);f>1&&(u/=f,d/=f);let g=Math.min(1,f),x=g<.1?0:(g-.1)/.9/(g||1);Tt.mx=u*x,Tt.mz=d*x,s.firstChild.style.transform=`translate(${u*g*34}px,${d*g*34}px)`},a=(c,h,u)=>{if(U.area==="title"||Tt.move)return!1;let d=s.getBoundingClientRect();return Tt.move={id:u,x:d.left+d.width/2,y:d.top+d.height/2,mouse:!0},o(c,h),!0};s.addEventListener("pointerdown",c=>{if(c.pointerType!=="touch"&&a(c.clientX,c.clientY,"p"+c.pointerId)){r=c.pointerId,c.preventDefault(),c.stopPropagation();try{s.setPointerCapture(c.pointerId)}catch{}}}),addEventListener("pointermove",c=>{r!==null&&c.pointerId===r&&Tt.move&&Tt.move.mouse&&o(c.clientX,c.clientY)});let l=c=>{r!==null&&c.pointerId===r&&(r=null,Tt.move&&Tt.move.mouse&&t())};addEventListener("pointerup",l),addEventListener("pointercancel",l),s.addEventListener("mousedown",c=>{if(c.stopPropagation(),r!==null||Tt.move||!a(c.clientX,c.clientY,"m"))return;c.preventDefault();let h=d=>{Tt.move&&Tt.move.id==="m"&&o(d.clientX,d.clientY)},u=()=>{removeEventListener("mousemove",h),removeEventListener("mouseup",u),Tt.move&&Tt.move.id==="m"&&t()};addEventListener("mousemove",h),addEventListener("mouseup",u)}),addEventListener("blur",()=>{Tt.move&&Tt.move.mouse&&(r=null,t())})}function Ys(n){if(n!=="walk"&&!U.hasScope){Ht.toast("Nothing is in your hands yet.");return}n==="kaleido"&&U.area!=="hall"&&Ht.toast("Here the kaleidoscope shows only stones. It turns in the hallway."),U.mode=n,document.body.classList.toggle("using-scope",n==="kaleido"||n==="scope"),gt("scope").style.display=n==="scope"?"block":"none",gt("kh").style.display=n==="kaleido"?"block":"none",gt("cross").style.display=n==="walk"?"block":"none",n!=="scope"&&(U.zoom=1),n!=="kaleido"&&(Cr=0,oa=null),n==="kaleido"&&ee.chime(220)}function Dr(n){Ys(U.mode===n?"walk":n)}var ul=new Zo,ky=new nt(0,0),an=new L,ri=new L;function bd(){if(me.getWorldDirection(ri),U.pick.length){ul.setFromCamera(ky,me),ul.far=2.8;let e=ul.intersectObjects(U.pick.filter(i=>i.visible&&i.userData.interact&&(!i.userData.interact.can||i.userData.interact.can())),!0);if(e.length){let i=e[0].object;for(;i&&!i.userData.interact;)i=i.parent;if(i)return i.userData.interact}}let n=null,t=.82;for(let e of U.near){if(e.can&&!e.can())continue;let i=e.pos();an.copy(i).sub(me.position);let s=Math.hypot(an.x,an.z);if(s>(e.r||2.2))continue;let r=Math.hypot(ri.x,ri.z)||1,o=s<.3?1:(an.x*ri.x+an.z*ri.z)/(s*r);o>t&&(t=o,n=e)}return n}function ga(){if(U.frozen||U.choosing)return;let n=bd();n&&n.act()}function Rl(n){U.carry=n,n.removeFromParent(),me.add(n),n.position.set(0,-.38,-.62),n.rotation.set(.3,.2,0),ee.thud(.3)}function xa(){let n=U.carry;return U.carry=null,n&&n.removeFromParent(),n}var Rr=null;function Zs(n,t,{fog:e,bg:i,walk:s,ground:r=()=>0,eye:o=1.62}={}){Rr&&Rr!==Ft.g&&(Rr.removeFromParent(),Rr.traverse(a=>{a.geometry&&!a.geometry.userData.keep&&a.geometry.dispose()})),Ft.g.visible=n==="hall",n!=="hall"&&t&&Hn.add(t),Rr=n==="hall"?Ft.g:t,U.area=n,U.walk=s,U.ground=r,U.eye=o,U.update=null,U.pick=[],U.near=[],U.frozen=!1,U.sky=null,U.fx=[],U.figs=[],document.body.classList.toggle("cine",n!=="hall"),Hn.fog=e||null,Hn.background=i!==void 0?new _t(i):new _t(0),gt("cardp").style.display="none",gt("count").textContent="",Ht.hud()}var Vy=(n,t,e)=>n.some(i=>t>=i[0]&&t<=i[1]&&e>=i[2]&&e<=i[3]),Ft=(()=>{let n=new te,t=3.2,e={},i=y=>{let M=Ey.clone();return M.needsUpdate=!0,M.repeat.set(y/3.2,1),new ne({map:M,bumpMap:M,bumpScale:.04,roughness:.95,color:13616824})},s=(y,M,I,z)=>{let G=new tt(new Re(y,t),i(y));return G.position.set(M,t/2,I),G.rotation.y=z,n.add(G),G};e.walls=[s(23,1.5,-9.5,-Math.PI/2),s(20,-1.5,-8,Math.PI/2),s(3,0,2,Math.PI),s(13.5,-5.25,-21,0),s(10.5,-6.75,-18,Math.PI),s(3,-12,-19.5,Math.PI/2)];let r=new tt(new Re(13.5,23),new ne({map:rl,bumpMap:rl,bumpScale:.03,roughness:.9}));r.rotation.x=-Math.PI/2,r.position.set(-5.25,0,-9.5),rl.repeat.set(4,7),n.add(r);let o=new tt(new Re(13.5,23),new ne({color:1708556,roughness:1}));o.rotation.x=Math.PI/2,o.position.set(-5.25,t,-9.5),n.add(o);let a=new ne({map:by,color:9071184,roughness:.9});for(let y=0;y>-21;y-=2.6){let M=new tt(new Ie(3,.22,.25),a);M.position.set(0,t-.11,y),n.add(M)}for(let y=-2.6;y>-12;y-=2.6){let M=new tt(new Ie(.25,.22,3),a);M.position.set(y,t-.11,-19.5),n.add(M)}let l=ge(21);for(let y=0;y<30;y++){let M=ml(.08+l()*.1,100+y),I=l()<.65;M.position.set(I?l()<.5?-1.4:1.4:-1.5-l()*10,.04,I?-l()*20:l()<.5?-18.1:-20.9),M.rotation.y=l()*6,n.add(M)}e.torches=[];let c=(y,M,I)=>{let z=new te,G=new tt(new Ne(.03,.05,.4,6),new ne({color:2234384,metalness:.5,roughness:.6}));G.rotation.z=.5,z.add(G);let C=ca();C.position.set(.1,.2,0),z.add(C);let B=new ke(16751189,9,11,1.7);B.position.set(.15,.35,0),z.add(B),z.position.set(y,2,M),z.rotation.y=I,n.add(z),e.torches.push({t:z,f:C,l:B,base:9})};c(1.38,-5,Math.PI),c(-1.38,-12.5,0),c(.2,-20.85,Math.PI/2),c(-7.5,-20.85,Math.PI/2),e.amb=new Ns(5917242,657414,.5),n.add(e.amb),e.doorPivot=new te,e.doorPivot.position.set(-.62,0,1.96),n.add(e.doorPivot);let h=new ne({color:3810326,roughness:.8}),u=new tt(new Ie(1.24,2.3,.08),h);u.position.set(.62,1.15,0),e.doorPivot.add(u);let d=new tt(new dn(.035,8,6),new ne({color:11570519,metalness:.9,roughness:.3}));d.position.set(1.1,1.05,-.06),e.doorPivot.add(d);let f=Ku(2364941);f.position.set(0,0,1.99),f.rotation.y=Math.PI,f.children[3].visible=!1,f.children[4].visible=!1,n.add(f),e.redLight=new ke(16722448,0,6,2),e.redLight.position.set(0,1.2,2.6),n.add(e.redLight),e.endDoor=Ku(),e.endDoor.position.set(-11.98,0,-19.5),e.endDoor.rotation.y=Math.PI/2,n.add(e.endDoor),e.marks=da.map((y,M)=>{let I=new tt(new qi(.06,0),new ne({color:3353120,emissive:y.tint,emissiveIntensity:0,roughness:.5}));return I.position.set(-11.9,2.65,-19.95+M*.3),n.add(I),I});let g=new ne({color:3021840,roughness:.85}),x=new tt(new Ie(.6,.05,.9),g);x.position.set(1.05,.82,-3),n.add(x);for(let[y,M]of[[-.25,-.4],[.25,-.4],[-.25,.4],[.25,.4]]){let I=new tt(new Ie(.05,.8,.05),g);I.position.set(1.05+y,.4,-3+M),n.add(I)}e.table=x,Ti.g.position.set(1,.889,-3),Ti.g.rotation.set(0,.4,0),n.add(Ti.g),e.caustic=Oy(.56,.86),e.caustic.position.set(1.05,.8455,-3),n.add(e.caustic),e.prism=new ke(16773852,.6,1.4,2),e.prism.position.set(1,1.05,-3),n.add(e.prism);let m=new tt(new Ne(.025,.025,.12,8),new ne({color:14208432}));m.position.set(1.15,.905,-3.3),n.add(m);let p=ca();p.scale.setScalar(.35),p.position.set(1.15,.97,-3.3),n.add(p),e.candleL=new ke(16756848,2.2,4,1.6),e.candleL.position.set(1.1,1.15,-3.2),n.add(e.candleL),e.pebbles=new te,e.pebbles.position.set(1.12,.845,-2.7),n.add(e.pebbles);let v=new te,_=new tt(new Ne(.06,.14,1,6),g);_.position.y=.5,v.add(_);let E=new tt(new Ie(.6,.04,.42),g);E.position.y=1.04,E.rotation.x=-.35,v.add(E);let S=new tt(new Re(.46,.3),new ne({map:Ir(Ju(["THE LAW","Deut. 17:6-7 \xB7 Lev. 24"],{w:256,h:160,size:22,color:"rgba(60,35,15,.9)",font:"bold"})),color:15259824,roughness:.9}));S.position.set(0,1.065,0),S.rotation.x=-Math.PI/2+.35,S.position.z+=0,v.add(S);for(let y of[-1,1]){let M=new tt(new Ne(.025,.025,.36,8),new ne({color:5913120}));M.rotation.x=Math.PI/2,M.rotation.z=Math.PI/2,M.position.set(y*.24,1.08,0),v.add(M)}v.position.set(-4.5,0,-20.55),n.add(v),e.lectern=v;let b=new ke(16760960,2.5,4,1.6);b.position.set(-4.5,1.7,-20.1),n.add(b),e.head=ml(.26,4242,10129020),e.head.position.set(1.22,2.82,-20.72),n.add(e.head),e.head.material.emissive=new _t(16767120),e.head.material.emissiveIntensity=0,e.headHalo=new Gi(new Mi({map:yl(),color:16770736,transparent:!0,opacity:0,blending:un,depthWrite:!1,fog:!1})),e.headHalo.scale.set(1.1,1.1,1),e.headHalo.position.set(1.1,2.8,-20.6),e.headHalo.visible=!1,n.add(e.headHalo);let w=new ke(16763024,3.2,4,1.5);w.position.set(.6,2.2,-20.2),n.add(w),e.headGlow=new ke(16769184,0,3,2),e.headGlow.position.set(.9,2.6,-20.4),n.add(e.headGlow),e.clues=[];let A=(y,M,I,z,G,{w:C=.42,ref:B="",vid:D=null,minLoop:O=0,minDone:F=0}={})=>{C*=1.3;let k=new tt(new Re(C,C*.31),new Te({map:Ir(Ju(y)),transparent:!0,depthWrite:!1,opacity:.9,fog:!1}));k.position.set(M,I,z),k.rotation.y=G,n.add(k);let X={m:k,text:y.join(" "),ref:B,vid:D,minLoop:O,minDone:F};return e.clues.push(X),X};return A(["the stone which the builders refused"],1.49,1.55,-11,-Math.PI/2,{ref:"Psalm 118:22",vid:"Psalms.118.22"}),A(["What mean these stones?"],-1.49,1.3,-7,Math.PI/2,{ref:"Joshua 4:21",vid:"Joshua.4.21"}),A(["no iron tool"],1.49,.6,-15.5,-Math.PI/2,{w:.3,ref:"Deuteronomy 27:5",vid:"Deuteronomy.27.5"}),A(["hollow strakes, greenish or reddish"],-2.2,.9,-20.99,0,{ref:"Leviticus 14:37",vid:"Leviticus.14.37"}),A(["He that is without sin among you"],-1.49,2.4,-15.5,Math.PI/2,{ref:"John 8:7",vid:"John.8.7"}),A(["four become one"],-10.4,2.45,-20.99,0,{w:.3,minDone:1}),A(["then look up, to the head of the corner"],-3.2,.35,-18.01,Math.PI,{w:.45,minDone:2}),A(["turn it until the pattern is still"],1.49,1,-1.2,-Math.PI/2,{w:.4,minLoop:1}),e.fig=Vs({dress:"cloak",color:789001,head:"hood",beard:null,skin:1709330,h:1.85,seed:3}),e.fig.position.set(-11.2,0,-19.5),e.fig.rotation.y=Math.PI/2,n.add(e.fig),e.fig.visible=!1,e.cairn=new te,e.cairn.position.set(.3,0,-9.5),n.add(e.cairn),Hn.add(n),n.visible=!1,{g:n,...e}})(),Gy=[[-1.2,1.2,-20.7,1.7],[-11.9,1.2,-20.7,-18.3]];function ya(n){let t=ge(1e3+n*31);Ft.torches.forEach((o,a)=>{o.base=9,o.l.color.set(16751189),o.f.visible=!0}),Ft.doorPivot.rotation.y=0,Ft.redLight.intensity=0,Ft.fig.visible=!1,Ft.amb.intensity=.5;let e=.075,i=460036;n>=1&&(Ft.torches[1].base=5),n>=2&&(Ft.doorPivot.rotation.y=-.35,Ft.redLight.intensity=6),n>=3&&n%2===1&&(Ft.torches.forEach((o,a)=>{a!==2&&(o.base=0,o.f.visible=!1)}),Ft.amb.intensity=.32,e=.1),n>=3&&n%2===0&&Ft.torches.forEach(o=>o.l.color.set(13656128)),n>=2&&(n%3===2||Object.keys(U.done).length>=2)&&(Ft.fig.visible=!0);let s={jordan:660512,altar:1314828,house:529418,stones:1706502}[U.attuned];for(s&&(i=s,e+=.02),Hn.fog=new ni(i,e),Hn.background=new _t(i);Ft.cairn.children.length<Math.min(n,14);){let o=Ft.cairn.children.length,a=ml(.09+t()*.05,500+o),l=o*2.4;a.position.set(Math.cos(l)*.25*(o>6?.5:1),.06+(o>6?.13:0)+(o>11?.12:0),Math.sin(l)*.25*(o>6?.5:1)),Ft.cairn.add(a)}for(;Ft.pebbles.children.length<Math.min(n,10);){let o=Ft.pebbles.children.length,a=new tt(new Ds(.012,0),pd);a.position.set(o%5*.03,0,Math.floor(o/5)*.03),Ft.pebbles.add(a)}Ft.marks.forEach((o,a)=>{o.material.emissiveIntensity=U.done[da[a].id]?2.2:0}),Ft.clues.forEach(o=>{o.m.visible=n>=o.minLoop&&Object.keys(U.done).length>=o.minDone}),wd(0,0);let r=Object.keys(U.done).length;ee.mood({bpm:54+n*4+r*3,filter:320-Math.min(n,6)*25,wind:.025+n*.006,pitch:1-Math.min(n,8)*.015})}function Br(n=!1){Zs("hall",null,{walk:(t,e)=>Vy(Gy,t,e)}),ya(U.loop),Ct.pos.set(0,0,.8),Ct.yaw=0,Ct.pitch=0,U.near=[{pos:()=>Ft.table.position,r:2,can:()=>!U.hasScope,label:"E \xB7 take the kaleidoscope",act:Sd},{pos:()=>Ft.lectern.position,r:2.2,label:"E \xB7 read the scroll of the Law",act:()=>fa()},{pos:()=>new L(0,1,1.9),r:1.6,label:"E \xB7 the door is shut",act:()=>{ee.thud(.4),Ht.toast(U.loop>=2?"Red light under the door. It does not open from this side.":"It does not open.")}}],U.update=Wy,Ht.hud(),U.loop===4&&setTimeout(()=>ee.whisper(),3e3)}function Sd(){U.hasScope=!0,Ti.g.removeFromParent(),me.add(Ti.g),Ti.g.rotation.set(0,0,0),Ft.caustic.visible=!1,Ft.prism.visible=!1,ee.chime(440),Ht.help(),be([{lab:"",title:"The kaleidoscope",text:"Gold and cut crystal, cold, heavier than it looks. Turned, it shows stones. Drawn out, it shows what is far."}]),Ht.toast("Right-click or K: raise it to the eye. Scroll or Q/E: turn it.<br>T: draw it out as a telescope. Scroll: zoom.",9e3)}function Wy(n,t){if(Ct.pos.x<-11.25){Td();return}Ft.fig.visible&&(Ft.fig.rotation.y=Math.PI/2+Math.sin(t*.3)*.05,Math.hypot(Ct.pos.x-Ft.fig.position.x,Ct.pos.z-Ft.fig.position.z)<6.5&&U.mode!=="scope"&&(Ft.fig.visible=!1,ee.whisper(),ee.bpm+=10)),Ft.caustic.visible&&(Ft.caustic.userData.u.uTime.value=t,Ti.chamber.rotation.z=t*.05),wd(t,typeof Bs=="number"?Bs:0)}function wd(n,t){let e=!!U.merged,i=Math.sin(n*3);if(Ft.headGlow.intensity=e?2+i*.8+t*6:0,Ft.head.material.emissiveIntensity=e?.45+i*.2+t*.5:0,Ft.headHalo.visible=e,e){Ft.headHalo.material.opacity=Math.min(1,.45+i*.15+t*.2);let s=1.1+i*.08+t*.35;Ft.headHalo.scale.set(s,s,1)}}async function Td(){if(!U.frozen){if(U.frozen=!0,Ys("walk"),Or(),ee.thud(.5),await Ln(1,600),U.attuned){let n=U.attuned;U.attuned=null,Ad(n)}else U.loop++,Br(),U.loop===1&&!U.merged&&setTimeout(()=>Ht.toast("The same hallway. Not quite the same."),900);await Ln(0,900),U.merged&&!U.attuned&&!U.ended&&U.area==="hall"&&Ht.toast(ks("The door only brings you back. Draw out the telescope (T) and look high in the corner of the hallway bend for the glowing stone.","The door only brings you back. Tap SCOPE and look high in the corner of the hallway bend for the glowing stone."),1e4)}}var Bn=(n,t,e)=>{let i=oi((e-n)/(t-n),0,1);return i*i*(3-2*i)},ha=null;function Cl(n,t,e,i=0,s=0){let r=Cy();r.position.set(t,s,e),r.rotation.y=i,n.add(r),ha=r,Ht.toast("A door stands where there was none."),ee.chime(330)}function Xs(n,t){U.done[n]=t,ee.chime(523),Ht.hud()}async function vl(){if(U.returning)return;U.returning=!0,U.frozen=!0,Or(),await Ln(1,800),ha=null,U.loop++,Br(!0),U.returning=!1;let n=Object.keys(U.done).length;await Ln(0,900),Ht.toast(n<4?`The hallway again. ${["","One mark","Two marks","Three marks"][n]} burn${n===1?"s":""} above the far door.`:"Four marks burn above the far door. The loop has not broken.",6e3)}function Pl(){if(!ha||U.returning)return;let n=ha.getWorldPosition(an);Math.hypot(Ct.pos.x-n.x,Ct.pos.z-n.z)<.75&&vl()}function _a(n,{sky:t,mist:e=[],rim:i}={}){let s=gd(t);n.add(s),U.sky=s;for(let r of e){let o=xd(r);n.add(o),U.fx.push(o.userData.update)}return Py(n,i||{}),s}var Xy=()=>new sn({uniforms:{uTime:{value:0}},transparent:!0,side:Le,vertexShader:`varying vec2 vUv; varying vec3 vN; varying vec3 vW; uniform float uTime;
    float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
    void main(){ vUv=uv; vec3 p=position; float y=uv.y; 
      p.z += -pow(1.-y,2.)*3.2 + sin(p.x*.25)*.6*(1.-y);       // the wall leans over at its foot, a standing heap
      p.z += (n(vec2(p.x*.6, y*6.-uTime*1.4))-.5)*.7 + sin(p.x*1.7+uTime*1.1+y*9.)*.08;
      p.y += (n(vec2(p.x*.3,uTime*.3))-.5)*.4*y;
      vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*vec3(0.,.35,1.)); gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`varying vec2 vUv; varying vec3 vW; varying vec3 vN; uniform float uTime;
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
      gl_FragColor=vec4(c,a); }`}),qy=()=>new sn({uniforms:{uTime:{value:0}},transparent:!0,vertexShader:"varying vec2 vUv; varying vec3 vW; void main(){ vUv=uv; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec2 vUv; varying vec3 vW; uniform float uTime; float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
    void main(){ vec2 p=vW.xz; float r=n(p*.9+vec2(0.,uTime*.6))*.6+n(p*2.3-vec2(uTime*.4,uTime*.9))*.4; vec3 c=mix(vec3(.03,.07,.08),vec3(.2,.27,.29),pow(r,2.)); c+=vec3(.8)*smoothstep(.82,.95,r)*.5; gl_FragColor=vec4(c,.92); }`});function Yy(){let n=new te,t=Mn(31),e=(A,y)=>{let M=Math.abs(A),I=Bn(5.5,10.5,M+(t.n2(y*.12+9,1.7)-.5)*2.5);return I*(1.05+t.fbm(A*.07+3,y*.07)*1.1)+(t.fbm(A*.35,y*.35)-.5)*.22*(1-I)+Math.max(0,M-12.5)*.3+(t.n2(A*1.6,y*1.6)-.5)*.05};n.add(Hr({size:46,seg:Fr?90:130,hf:e,kind:"cobbles",rep:22,bump:.05,colorFn:(A,y,M,I)=>{let z=1-Bn(.15,.9,M),G=t.fbm(A*.2,y*.2);I.setRGB(.36+G*.12-z*.14,.34+G*.1-z*.12,.3+G*.08-z*.1)}}));let i=Object.assign(new ne({color:1054748,roughness:.04,metalness:.2,transparent:!0,opacity:.85}),{envMap:qs(),envMapIntensity:.9}),s=ge(91);for(let A=0;A<14;A++){let y=(s()-.5)*9,M=-11+s()*22;if(Math.hypot(y,M+3)<2.2)continue;let I=new tt(kt("pool",()=>{let z=new Is(1,20);return z.rotateX(-Math.PI/2),z}),i);I.scale.set(.4+s()*.9,1,.25+s()*.6),I.rotation.y=s()*3,I.position.set(y,e(y,M)+.02,M),n.add(I)}let r=Xy();r.userData.swColor="#24474e";let o=new tt(new Re(30,9,90,40),r);o.position.set(0,4.1,-15.5),n.add(o);let a=qy();a.userData.swColor="#18302f";let l=new tt(new Re(30,40),a);l.rotation.x=-Math.PI/2,l.position.set(0,8.5,-36),n.add(l);let c=ge(5);for(let A=0;A<34;A++){let y=(c()<.5?-1:1)*(7+c()*8),M=-13+c()*28,I=on(.35+c()*1.1,A*3+1,"moss",12105896);I.position.set(y,e(y,M)-.1,M),I.rotation.set(c()*.4,c()*6,c()*.4),n.add(I)}for(let A=0;A<26;A++){let y=(c()-.5)*12,M=-12+c()*26;if(Math.hypot(y,M+3)<2.4)continue;let I=on(.12+c()*.3,A*5+2,"basalt",10131086);I.position.set(y,e(y,M)-.03,M),n.add(I)}let h=Uy(),u=e(0,-3);h.position.set(0,u+1.47-.08,-3),n.add(h);let d=[],f=h.userData.poleX;for(let A of[-1,1])for(let y of[-1,1]){let M=Vs({dress:"linen",head:"turban",pose:"carry",poleX:-A*.17,mud:!0,seed:11+d.length*3,beard:[2759698,3811866,5918792,1709072][d.length]});M.position.set(A*(f+.17),e(A*(f+.17),-3+y*1.15),-3+y*1.15),n.add(M),d.push(M)}let g=[],x=ge(77),m=[10124896,8810586,11045480,8022618,11573368,9336416];for(let A=0;A<10;A++){let y=Vs({dress:"wool",color:m[A%6],head:"headcloth",hoodColor:[12103064,9075298,13155492][A%3],pose:A%3?"stand":"hold",seed:30+A,h:1.62+x()*.2,beard:A%4===3?null:2759698});y.userData.walk=!0,y.userData.sp=.55+x()*.35,y.position.set(-14+x()*28,0,5.5+x()*6.5),y.rotation.y=Math.PI/2,n.add(y),g.push(y)}let p=[],v=ge(12);for(let A=0;A<12;A++){let y=on(.17+v()*.06,900+A,"basalt",11050122),M=v()*Math.PI*2,I=1.6+v()*2.3;y.position.set(Math.cos(M)*I,0,-3+Math.sin(M)*I),y.position.y=e(y.position.x,y.position.z)+.1,n.add(y),y.userData.interact={label:"E \xB7 take up a stone upon the shoulder",can:()=>!U.carry&&!y.userData.placed,act:()=>Rl(y)},p.push(y)}let _=new L(11.5,e(11.5,0),0),E=new tt(new Er(1,1.15,40),new Te({color:15258266,transparent:!0,opacity:.3,side:Le,fog:!1}));E.rotation.x=-Math.PI/2,E.position.copy(_).y+=.05,n.add(E);let S=[];for(let A=0;A<7;A++){let y=A/7*Math.PI*2;S.push(new L(Math.cos(y)*.5,.14,Math.sin(y)*.5))}for(let A=0;A<4;A++){let y=A/4*Math.PI*2+.3;S.push(new L(Math.cos(y)*.25,.42,Math.sin(y)*.25))}S.push(new L(0,.68,0));let b=0;Zs("jordan",n,{fog:new ni(9344923,.034),bg:9344923,walk:(A,y)=>A>-14&&A<14&&y>-12.5&&y<14,ground:e}),_a(n,{sky:{top:5200483,hor:10134439,cloud:7173756,sun:[.5,.3,-1],shaft:.55},mist:[{count:22,radius:20,y:[.2,1.3],size:[6,12],opacity:.28},{count:20,center:[0,-13.6],spread:[28,3],y:[.3,3.5],size:[3,7],rise:.6,color:15002348,opacity:.45}],rim:{rimPos:[6,9,-14],hemi:1.25,rimI:1.8}}),U.figs.push(...d,...g),U.pick=p,U.near=[{pos:()=>_,r:2.6,can:()=>!!U.carry,label:"E \xB7 leave the stone in the lodging place",act:()=>{let A=xa();n.add(A),A.position.copy(_).add(S[b]),A.userData.placed=!0,b++,ee.thud(.7),gt("count").textContent=`STONES ${b} / 12`,b===12&&w()}}],gt("count").textContent="STONES 0 / 12",Ct.pos.set(-3,0,4),Ct.yaw=-Math.PI*.12,Ct.pitch=-.05,ee.mood({bpm:50,filter:600,wind:.05,pitch:1.1}),U.update=(A,y)=>{r.uniforms.uTime.value=y,a.uniforms.uTime.value=y;for(let M of g)M.position.x+=M.userData.sp*A*.9,M.position.x>15&&(M.position.x=-15),M.position.y=e(M.position.x,M.position.z);Pl()},(async()=>(await be([{lab:"SCENE",title:"Vision \xB7 The Jordan",text:"The river has stopped. The bed is dry under bare feet."},It("Joshua.3.16"),It("Joshua.3.17"),It("Joshua.4.3"),It("Joshua.4.5")]),U.area==="jordan"&&b<12&&Ht.toast("Twelve stones lie where the priests stand. Carry each across to the lodging place on the far bank (the pale ring). Shift: hurry.",8e3)))();async function w(){Xs("jordan","memorial"),await be([It("Joshua.4.20"),It("Joshua.4.21"),It("Joshua.4.22"),It("Joshua.4.7")]),U.area==="jordan"&&Cl(n,13,4.5,-Math.PI/2,e(13,4.5))}}function Zy(){let n=new te,t=Mn(57),e=(_,E)=>{let S=Math.hypot(_,E+3),b=Bn(9,30,S);return(t.fbm(_*.05+2,E*.05)-.5)*2.6*Bn(4,12,S)+t.ridge(_*.025+7,E*.025+1)*b*b*16+(t.fbm(_*.4,E*.4)-.5)*.18};n.add(Hr({size:90,seg:Fr?100:140,hf:e,kind:"moss",rep:26,bump:.05,colorFn:(_,E,S,b)=>{let w=t.fbm(_*.15,E*.15),A=Bn(2,10,S);b.setRGB(.55+w*.25+A*.15,.56+w*.22+A*.12,.5+w*.15+A*.14)}}));let i=ge(19);for(let _=0;_<46;_++){let E=i()*Math.PI*2,S=8+i()*26,b=Math.cos(E)*S,w=-3+Math.sin(E)*S,A=on(.3+i()*(S>16?2.6:1.1),_*7+3,i()<.5?"moss":"basalt",11053216);A.position.set(b,e(b,w)-.15,w),A.rotation.set(i()*.5,i()*6,i()*.5),n.add(A)}let s=new L(0,e(0,-3),-3),r=new tt(new Er(.9,1,32),new Te({color:15249530,transparent:!0,opacity:.3,side:Le}));r.rotation.x=-Math.PI/2,r.position.copy(s).y+=.04,n.add(r);let o=[[-.3,.2,-.25],[.3,.2,-.25],[-.3,.2,.25],[.3,.2,.25],[0,.55,0],[0,.85,0]].map(_=>new L(..._)),a=ge(33),l=[],c=_=>{let E=a()*Math.PI*2,S=3+a()*9;_.position.set(Math.cos(E)*S,0,-3+Math.sin(E)*S),_.position.y=e(_.position.x,_.position.z)+.15,_.rotation.y=a()*6};for(let _=0;_<10;_++){let E=on(.2+a()*.06,1300+_,"basalt",11577494);c(E),n.add(E),l.push(E)}for(let _=0;_<5;_++){let E=yd(40+_);E.userData.hewn=!0,c(E),n.add(E),l.push(E)}l.forEach(_=>_.userData.interact={label:_.userData.hewn?"E \xB7 lift the squared stone":"E \xB7 lift the stone",can:()=>!U.carry&&!_.userData.placed,act:()=>Rl(_)});let h=new te,u=Object.assign(new ne({color:8027780,metalness:.95,roughness:.32}),{envMap:qs(),envMapIntensity:1}),d=new tt(new We([[0,0],[.014,.01],[.016,.18],[.022,.26],[.002,.3]].map(([_,E])=>new nt(_,E)),6),u);d.scale.set(1.6,1,.45),d.rotation.x=Math.PI/2,d.position.z=0;let f=new tt(new We([[0,0],[.02,.01],[.022,.12],[.019,.22],[.024,.24],[0,.25]].map(([_,E])=>new nt(_,E)),10),oe("wood",{color:9071176,key:"tool"}));f.rotation.x=-Math.PI/2,f.position.z=0,h.add(d,f),h.position.set(2.2,e(2.2,1)+.03,1),h.rotation.y=.7,n.add(h);let g=new ke(13162751,1.2,2.5);g.position.set(2.2,.5,1),n.add(g),h.userData.interact={label:"E \xB7 take up the iron tool",act:()=>{be([It("Deuteronomy.27.5")]),Ht.toast("The tool stays where it lies."),ee.thud(.2)}};let x=[],m=ca();m.scale.setScalar(4),m.visible=!1;let p=new ke(16744512,0,8,1.6);Zs("altar",n,{fog:new ni(8160650,.03),bg:8160650,walk:(_,E)=>Math.hypot(_,E+3)<14,ground:e}),_a(n,{sky:{top:4542039,hor:9081751,cloud:6252654,sun:[-.6,.28,-1],shaft:.6},mist:[{count:30,radius:24,y:[.1,1.4],size:[7,14],opacity:.3,center:[0,-3]}],rim:{rimPos:[-8,8,-14],hemi:1.1,rimI:1.7}}),U.pick=[...l,h],U.near=[{pos:()=>s,r:2.4,can:()=>!!U.carry,label:"E \xB7 set the stone on the altar",act:async()=>{let _=xa();if(n.add(_),ee.thud(.8),_.userData.hewn){_.position.copy(s).add(o[Math.min(x.length,5)]),Ht.toast("The cut face catches the light."),await be([It("Exodus.20.25")]);for(let E of[...x,_])E.userData.placed=!1,c(E);_.visible=!1,_.userData.placed=!0,x=[],gt("count").textContent="WHOLE STONES 0 / 6",ee.thud(1),Ht.toast("The altar falls apart. Begin again with whole stones.");return}_.position.copy(s).add(o[x.length]),_.userData.placed=!0,x.push(_),gt("count").textContent=`WHOLE STONES ${x.length} / 6`,x.length===6&&v()}}],gt("count").textContent="WHOLE STONES 0 / 6",Ct.pos.set(0,0,3.5),Ct.yaw=0,Ct.pitch=-.1,ee.mood({bpm:52,filter:420,wind:.07,pitch:.95}),U.update=(_,E)=>{g.intensity=1+Math.sin(E*5)*.6,m.visible&&(m.userData.f.scale.y=1+Math.sin(E*14)*.15,p.intensity=14+Math.sin(E*11)*4),Pl()},(async()=>(await be([{lab:"SCENE",title:"Vision \xB7 The Altar",text:"Grey ground. Stones everywhere, some broken by hands, some not. Something iron glints in the grass."},It("Exodus.20.25"),It("Deuteronomy.27.5"),It("Deuteronomy.27.6")]),U.area==="altar"&&x.length<6&&Ht.toast("Build the altar on the pale ring from six whole stones. The telescope helps tell cut from uncut.",8e3)))();async function v(){m.position.copy(s).add(new L(0,1,0)),p.position.copy(m.position).y+=.5,m.visible=!0,n.add(m,p),Xs("altar","whole"),await be([It("Deuteronomy.27.6")]),U.area==="altar"&&Cl(n,0,-7.5,0,e(0,-7.5))}}function $y(){let n=new te,t=3.5,e=.78,i=.6,s=new tt(new Re(7,7),oe("soil",{color:11048064,rep:3,key:"hfloor"}));s.rotation.x=-Math.PI/2,n.add(s);let r=new tt(new Re(7.4,7.4),oe("wood",{color:5915696,rep:4,side:Le,key:"roof"}));r.rotation.x=Math.PI/2,r.position.y=3,n.add(r);for(let D=-3;D<=3;D+=1.5){let O=new tt(kt("beam",()=>{let F=new Ne(.1,.12,7.2,9,4),k=F.attributes.position;for(let X=0;X<k.count;X++)k.setX(X,k.getX(X)*(1+Math.sin(k.getY(X)*3+X)*.04));return F.computeVertexNormals(),F.rotateZ(Math.PI/2),F}),oe("wood",{color:6967352,key:"beam"}));O.position.set(0,2.88,D),O.rotation.x=D,n.add(O)}let o=Mn(5),a=Hr({size:46,seg:60,hf:(D,O)=>Math.max(-.01,(o.fbm(D*.08,O*.08)-.45)*1.4*Bn(5,12,Math.hypot(D,O)))-.01,kind:"soil",rep:14});n.add(a);let l=[],c=ge(144),h=[0,1,2,3].map(D=>{let O=new Si(e-.03,i-.03,.34,3,.05),F=O.attributes.position,k=Mn(300+D);for(let X=0;X<F.count;X++){let Z=F.getX(X),K=F.getY(X),V=F.getZ(X),Y=(k.fbm(Z*6+D*3,K*6+V*4)-.5)*.05;F.setXYZ(X,Z*(1+Y*.4),K*(1+Y*.5),V+(V>0?Y:0))}return O.computeVertexNormals(),O.userData.keep=!1,O}),u=h[0],d=[0,1,2,3].map(D=>oe("block",{color:[14867663,14077888,15262420,13419700][D],bump:.03,key:"hb"+D})),f=oe("plaster",{color:15261906,bump:.02,key:"plas"}),g=oe("mildew",{color:16777215,bump:.04,key:"plague"}),x=oe("mildew",{color:14215368,bump:.03,key:"plague2"}),m=[{n:"N",pos:(D,O)=>[D,O,-t],ry:0},{n:"S",pos:(D,O)=>[D,O,t],ry:Math.PI},{n:"W",pos:(D,O)=>[-t,O,D],ry:Math.PI/2},{n:"E",pos:(D,O)=>[t,O,D],ry:-Math.PI/2}];for(let D of m)for(let O=0;O<5;O++)for(let F=0;F<9;F++){let k=-t+e/2+F*e+(O%2?e/2:0);if(k>t-.2)continue;let X=i/2+O*i;if(D.n==="S"&&Math.abs(k)<.75&&O<4)continue;let Z=new tt(h[c()*4|0],d[c()*4|0]),[K,V,Y]=D.pos(k,X);Z.position.set(K,V,Y),Z.rotation.y=D.ry,Z.userData.side=D,Z.userData.row=O,n.add(Z),l.push(Z)}let p=l.filter(D=>D.userData.row>=1&&D.userData.row<=3&&D.userData.side.n!=="S"),v=[];for(;v.length<5;){let D=p[c()*p.length|0];if(v.includes(D))continue;v.push(D),D.userData.infected=!0,D.material=g;let O=new L(0,0,-1).applyAxisAngle(new L(0,1,0),D.rotation.y);D.position.addScaledVector(O,-.06)}let _=new ke(16763024,7,9,1.5);_.position.set(0,2.3,0),n.add(_);let E=new ke(16767144,2.6,4.5,1.6);E.position.set(0,1.9,2.6),n.add(E);let S=ca();S.scale.setScalar(.5),S.position.set(0,2.1,0),n.add(S);let b=new tt(new We([[0,0],[.07,.01],[.1,.04],[.09,.07],[.03,.08]].map(([D,O])=>new nt(D,O)),16),oe("soil",{color:11565648,key:"clay"}));b.position.set(0,2.02,0),n.add(b);for(let D of[-1,1]){let O=new tt(kt("chain",()=>new Ne(.004,.004,.86,4)),si());O.position.set(D*.05,2.45,0),n.add(O)}n.add(new Ns(10127984,1709070,.6));let w=gd({top:4608090,hor:9081494,shaft:.3});n.add(w);{let D=xd({count:14,radius:14,center:[0,12],y:[.2,1.2],opacity:.3});n.add(D),U._houseMist=D}let A=new ke(15265522,3.5,7,1.4);A.position.set(-.8,2.6,6.2),n.add(A);let y=Vs({dress:"high",head:"turban",pose:"inspect",beard:9077368,seed:7});y.position.set(0,0,5),y.rotation.y=Math.PI,n.add(y);let M="tell",I=[],z=[];Zs("house",n,{fog:new ni(2763820,.045),bg:2763820,walk:(D,O)=>Math.abs(D)<3.1&&Math.abs(O)<3.1||Math.abs(D)<.5&&O<6.2&&O>2.9||M==="done"&&Math.abs(D)<5&&O>3.6&&O<9});for(let D of l)D.userData.interact={label:"E \xB7 take out this stone",can:()=>M==="remove"&&!D.userData.out,act:()=>{D.userData.out=!0,I.push(D),ee.thud(.6);let O=new L(0,0,1).applyAxisAngle(new L(0,1,0),D.rotation.y);z.push({b:D,v:O.multiplyScalar(1.6),vy:1,t:0}),gt("count").textContent=`STONES TAKEN OUT ${I.length}`}};U.sky=w,U._houseMist&&(U.fx.push(U._houseMist.userData.update),U._houseMist=null),U.figs.push(y),U.pick=l,U.near=[{pos:()=>y.position,r:2.4,can:()=>M==="tell"||M==="remove",label:"",act:()=>{M==="tell"?C():M==="remove"&&B()}}],Object.defineProperty(U.near[0],"label",{get:()=>M==="tell"?"E \xB7 tell the priest":"E \xB7 call the priest back to look"}),Ct.pos.set(0,0,-1.5),Ct.yaw=Math.PI,Ct.pitch=0,ee.mood({bpm:58,filter:280,wind:.02,pitch:.92});let G=null;U.update=(D,O)=>{if(_.intensity=7+Math.sin(O*9)*.6+Math.sin(O*23)*.3,y.userData.walk=!!G,G){let F=G.clone().sub(y.position);F.y=0;let k=F.length();k>.05?(y.position.addScaledVector(F.normalize(),Math.min(k,D*1.2)),y.rotation.y=Math.atan2(F.x,F.z)):G=null}for(let F of z){if(F.t>1.4){F.b.visible=!1;continue}F.t+=D,F.b.position.addScaledVector(F.v,D),F.vy-=9*D,F.b.position.y=Math.max(.17,F.b.position.y+F.vy*D),F.b.rotation.x+=D*2}Pl()},(async()=>(await be([{lab:"SCENE",title:"Vision \xB7 The House",text:"A house of stone, your own. Something is in the walls."},It("Leviticus.14.34"),It("Leviticus.14.35")]),M==="tell"&&Ht.toast("The priest waits at the door.",6e3)))();async function C(){M="wait",G=new L(0,0,.5),await be([It("Leviticus.14.37"),It("Leviticus.14.38")]),U.area==="house"&&(G=new L(0,0,5),await Ln(1,900),gt("toast").style.opacity=0,Ht.toast('<span style="letter-spacing:.4em">SEVEN DAYS</span>',3e3),await Je(2200),await Ln(0,900),await be([It("Leviticus.14.39"),It("Leviticus.14.40")]),U.area==="house"&&(M="remove",gt("count").textContent="STONES TAKEN OUT 0",Ht.toast("Find the stones with hollow strakes, greenish or reddish, lower than the wall. E takes a stone out.<br>The telescope (T) shows the walls up close. Call the priest back when the work is done.",1e4)))}async function B(){if(M="judge",G=new L(0,0,.5),await be([It("Leviticus.14.42")]),U.area!=="house")return;for(let O of I){let F=new tt(u,f);F.position.copy(O.userData.home||O.position),F.rotation.y=O.rotation.y,n.add(F)}for(let O of I)O.visible=!1;let D=v.filter(O=>!O.userData.out);if(I.forEach(O=>{}),l.forEach(O=>{O.userData.out||(O.material=O.userData.infected?x:f)}),await Ln(1,800),Ht.toast('<span style="letter-spacing:.4em">AFTER DAYS</span>',2600),await Je(1800),await Ln(0,800),D.length){for(let O of D)O.material=g;if(gt("count").textContent=`MISSED ${D.length} OF 5`,await be([It("Leviticus.14.43"),It("Leviticus.14.44"),It("Leviticus.14.45")]),U.area!=="house")return;ee.thud(1),setTimeout(()=>ee.thud(.8),300),setTimeout(()=>ee.thud(.9),700);for(let O of l){if(O.userData.out)continue;let F=new L(O.position.x,0,O.position.z).normalize();z.push({b:O,v:F.multiplyScalar(1+Math.random()*2),vy:Math.random()*2,t:-Math.random()*.8})}r.visible=!1,Xs("house","torn"),Ht.toast("The house is broken down and carried out of the city.",6e3)}else gt("count").textContent="ALL 5 FOUND",A.intensity=12,await be([It("Leviticus.14.48")]),Xs("house","clean"),Ht.toast("The house is pronounced clean.",5e3);M="done",G=new L(-2,0,7),Cl(n,0,7.5,0)}l.forEach(D=>D.userData.home=D.position.clone())}var ad=n=>/as commanded|under the ban/.test(n)?16773568:/misused|not presented|not a legal|not a formal|assault/.test(n)?16730672:6982399;function Jy(){let n=new te,t=Mn(64),e=(S,b)=>(t.fbm(S*.07+5,b*.07)-.5)*1.6*Bn(5,14,Math.hypot(S,b))+(t.fbm(S*.5,b*.5)-.5)*.08;n.add(Hr({size:80,seg:Fr?80:120,hf:e,kind:"soil",rep:22,bump:.05,colorFn:(S,b,w,A)=>{let y=t.fbm(S*.2,b*.2);A.setRGB(.7+y*.25,.62+y*.22,.54+y*.18)}}));{let S=new bi,b=ge(4);S.moveTo(-26,0);for(let G=-26;G<=26;G+=1.3)S.lineTo(G,6.4+b()*1.1-(Math.abs(G)>18?b()*2:0));S.lineTo(26,0),S.lineTo(-26,0);let w=new Ei;w.moveTo(-1.6,0),w.lineTo(-1.6,3.2),w.absarc(0,3.2,1.6,Math.PI,0,!0),w.lineTo(1.6,0),w.lineTo(-1.6,0),S.holes.push(w);let A=new Mr(S,{depth:2,bevelEnabled:!1,curveSegments:14}),y=A.attributes.uv;for(let G=0;G<y.count;G++)y.setXY(G,y.getX(G)*.16,y.getY(G)*.16);let M=new tt(A,oe("wall",{color:12101264,bump:.05,key:"citywall"}));M.position.set(0,-.3,-18),n.add(M);let I=new tt(new Re(3.2,4.8),new Te({color:394243}));I.position.set(0,2.1,-17.2),n.add(I);let z=ge(8);for(let G=0;G<30;G++){let C=(z()-.5)*44,B=-16+z()*4;if(Math.abs(C)<2.5)continue;let D=on(.3+z()*.9,G+60,"basalt",10523778);D.position.set(C,e(C,B)-.1,B),n.add(D)}}{let S=ge(81);for(let b=0;b<40;b++){let w=S()*Math.PI*2,A=2+S()*16,y=Math.cos(w)*A,M=Math.sin(w)*A;if(A<2.5)continue;let I=on(.06+S()*.14,b*3+7,"basalt",10129022);I.position.set(y,e(y,M)-.02,M),n.add(I)}}let i=Ji.cards.filter(S=>(S.group==="Recorded events"||/^Attempts/.test(S.group))&&S.id!=="woman_adultery_john8"),s=[],r=ge(808),o=[10124896,8810586,11045480,8022618,11573368,9336416];i.forEach((S,b)=>{let w=b/i.length*Math.PI*2+Math.PI/2,A=4.1+b%2*.5,y=b===0,M=Vs({dress:"wool",color:o[b%6],head:b%5===4?"bare":"headcloth",hoodColor:[12103064,9075298,11048052,6969928][b%4],pose:"raise",h:1.66+r()*.18,seed:40+b,beard:y?15262940:[2759696,4864554,6974058][b%3],bent:y?.14:0});M.position.set(Math.sin(w)*A,0,Math.cos(w)*A),M.position.y=e(M.position.x,M.position.z),M.lookAt(0,M.position.y,0),n.add(M);let I=Dy(ad(S.practice_verdict));I.userData.cord.visible=!1,I.position.set(M.position.x,M.position.y+2.25,M.position.z),n.add(I),s.push({f:M,card:S,bulb:I,halo:I.userData.halo,seen:!1,a:w,r:A,leave:-1})});let a=[];Zs("stones",n,{fog:new ni(8025200,.04),bg:8025200,walk:()=>!1,eye:.95});let l=_a(n,{sky:{top:3949388,hor:10523274,cloud:6185062,lit:15785160,sun:[-.7,.16,-1],shaft:.7},mist:[{count:24,radius:18,y:[.1,1.1],size:[6,12],opacity:.28,color:13156536}],rim:{rimPos:[-10,5,-12],rim:16765608,rimI:1.9,hemi:1,ground:2761760}});U.figs.push(...s.map(S=>S.f)),Ct.pos.set(0,0,0),Ct.yaw=0,Ct.pitch=.12,ee.mood({bpm:84,filter:260,wind:.06,pitch:.88,beat:.75});let c=null,h=0,u=null,d=0,f="look",g=new L;function x(S){let b=S.card,w=(b.practice_ids&&b.practice_ids.length?b.practice_ids:b.passage_ids).slice(-1)[0],A=zs(w);gt("cardp").innerHTML=`<div class="title">${ve(b.title)}</div><div>${ve(b.outcome)}</div><div class="verdict"><span style="color:#${ad(b.practice_verdict).toString(16).padStart(6,"0")}">\u25CF</span> Verdict in the text: ${ve(b.practice_verdict)}</div><div style="margin:6px 0"><span class="lab OBS">OBSERVATION</span>${ve(b.practice_observation.length>330?b.practice_observation.slice(0,330).replace(/\s\S*$/,"")+" \u2026":b.practice_observation)}</div><div><span class="lab TEXT">TEXT</span><span class="ref">${ve(A.ref)}</span><div style="font-style:italic;margin-top:4px">${ve(A.text)}</div></div>`,gt("cardp").style.display="block"}U.update=(S,b)=>{me.getWorldDirection(ri);let w=null,A=.985;for(let y of s){if(y.leave>=0)continue;y.f.getWorldPosition(g),g.y=1.65,an.copy(g).sub(me.position).normalize();let M=an.dot(ri);M>A&&(A=M,w=y)}w!==c&&(c=w,w&&f!=="end"?(x(w),w.seen||(w.seen=!0,d++,w.halo.scale.set(.9,.9,1))):gt("cardp").style.display="none");for(let y of s)if(y.halo.material.opacity=.42+Math.sin(b*3+y.a*5)*.12,y.f.userData.stone&&!y.f.userData.walk&&(y.f.userData.ra.rotation.x=Math.sin(b*2+y.a)*.06),y.leave>=0&&(y.leave+=S,y.leave>.6)){let M=new L(y.f.position.x,0,y.f.position.z).normalize();y.f.position.addScaledVector(M,S*1.3),y.f.rotation.y=Math.atan2(M.x,M.z),y.f.userData.walk=!0,y.f.position.y=e(y.f.position.x,y.f.position.z),y.bulb.position.set(y.f.position.x,y.f.position.y+2.25,y.f.position.z)}for(let y of a){if(y.done)continue;y.t+=S/y.dur;let M=Math.min(1,y.t);if(y.m.position.lerpVectors(y.from,y.to,M),y.m.position.y+=Math.sin(M*Math.PI)*1.2,y.m.rotation.x+=S*8,M>=1&&(y.done=!0,y.m.position.y=.1,y.hit)){h=.35,ee.thud(1);let I=gt("dark");I.style.transition="none",I.style.opacity=u?.45:.8,setTimeout(()=>{I.style.transition="opacity .9s",I.style.opacity=y.keepDark||0},60)}}if(h>0&&(h=Math.max(0,h-S),me.position.x+=(Math.random()-.5)*h*.3,me.position.y+=(Math.random()-.5)*h*.3),u){u.material.opacity=Math.min(.45,u.material.opacity+S*.15);let y=l.userData.u;y.uOpen.value=Math.min(1,y.uOpen.value+S*.25),y.uShaft.value=Math.min(1.6,y.uShaft.value+S*.3)}};function m(S,b=0){let w=S.f.userData.stone;if(!w)return;let A=w.getWorldPosition(new L);w.visible=!1;let y=on(.09,Math.random()*1e5|0,"basalt",10130054);y.position.copy(A),n.add(y),a.push({m:y,from:A,to:new L((Math.random()-.5)*.6,.9,(Math.random()-.5)*.6),t:0,dur:.55,hit:!0,keepDark:b})}function p(S){let b=S.f.userData.stone;if(!b)return;let w=b.getWorldPosition(new L);b.visible=!1;let A=on(.09,Math.random()*1e5|0,"basalt",10130054);n.add(A),a.push({m:A,from:w,to:new L(w.x,.1,w.z),t:0,dur:.45,hit:!1}),setTimeout(()=>ee.thud(.35),400)}let v=[s[0],s[1]];(async()=>{if(await be([{lab:"VISION",title:"Vision \xB7 The Stones",text:"Outside the city. Knees in the dust. A ring of faces, and every hand holds a stone. The charge is adultery, and the charge is true."},It("Leviticus.20.10")]),U.area!=="stones"||(Ht.toast("Look into each face: every light is a case from the Stonings tab. R opens the scroll of the Law.",8e3),await Je(5e3),U.area!=="stones"))return;let S=await Qu(["Ask for the witnesses (Deuteronomy 17:6\u20137)","Say nothing"]);if(U.area!=="stones")return;if(gt("cardp").style.display="none",S===0){for(let w of v)w.f.position.multiplyScalar(.6),w.f.position.y=e(w.f.position.x,w.f.position.z),w.bulb.position.set(w.f.position.x,w.f.position.y+2.25,w.f.position.z),w.halo.scale.set(1.1,1.1,1);await be([It("Deuteronomy.17.6"),{lab:"VISION",text:"Two witnesses step forward. The judges have heard the matter."},It("Deuteronomy.17.9")])}if(U.area!=="stones")return;be([It("Deuteronomy.17.7")]),f="end";for(let w of v)m(w),await Je(900);if(await Je(1200),U.area!=="stones")return;let b=await Qu(["Confess the sin and look up","Refuse: curse them, and throw a stone back"]);U.area==="stones"&&(b===0?await _():await E())})();async function _(){u=new tt(new Ne(.6,2.5,40,24,1,!0),new Te({color:16774352,transparent:!0,opacity:0,blending:un,depthWrite:!1,side:Le})),u.position.set(0,20,0),n.add(u),Hn.fog.color.set(10523782),Hn.background.set(10523782),U.skyOpen=l,ee.chime(392),Ct.pitch=.9;let S=be([{lab:"VISION",text:"The stones still come. Above them, the heavens open \u2014 an imagined vision of a guilty sinner confessing under the Law\u2019s sentence, looking up for mercy."},It("Romans.6.23"),{lab:"OBS",title:"Stephen \xB7 Acts 7:54\u201360",text:"In Scripture, the opened heavens belong to Stephen, an innocent witness stoned on the word of false witnesses (Acts 6:13). He sees Jesus, and prays for the men stoning him."},It("Acts.7.55"),It("Acts.7.56"),It("Acts.7.59"),It("Acts.7.60")]);for(let b=0;b<s.length;b++)m(s[(b*5+2)%s.length],b>9?.45:0),await Je(700);await S,U.area==="stones"&&(await Je(1500),gt("white").style.opacity=1,await Je(2400),Xs("stones","repent"),gt("dark").style.opacity=0,await vl(),gt("white").style.opacity=0)}async function E(){let S=on(.1,555,"basalt",10130054);Rl(S),await Je(900);let b=c||s[2];xa(),n.add(S);let w=me.getWorldPosition(new L);a.push({m:S,from:w,to:b.f.position.clone().setY(1.2),t:0,dur:.5,hit:!1}),ee.thud(.6);for(let A of s)A.bulb.userData.setColor(16722448);be([It("Romans.6.23"),It("Matthew.10.28")]);for(let A=0;A<s.length;A++)m(s[(A*3+2)%s.length],A>8?.92:0),await Je(650);await Je(6e3),Xs("stones","refuse"),await Je(800),gt("dark").style.opacity=0,vl()}}function Ad(n){Or(),Ys("walk"),xa(),{jordan:Yy,altar:Zy,house:$y,stones:Jy}[n](),Ht.help()}async function Rd(){if(U.ended)return;U.ended=!0,U.frozen=!0,Ys("walk"),Or(),ee.chime(262),gt("white").style.opacity=1,await Je(2e3);let n=U.done.stones==="refuse",t=new te,e=ge(99),i=Mn(118),s=(u,d)=>Math.max(0,Math.hypot(u,d+1)-8)*.25+(i.fbm(u*.1,d*.1)-.5)*.8*Bn(3,9,Math.hypot(u,d+1));t.add(Hr({size:70,seg:Fr?70:100,hf:s,kind:"soil",rep:18,colorFn:(u,d,f,g)=>{let x=i.fbm(u*.3,d*.3),m=n?.45:.8;g.setRGB((.6+x*.3)*m,(.56+x*.28)*m,(.52+x*.24)*m)}}));for(let u=0;u<70;u++){let d=e()*Math.PI*2,f=2.4+e()*13,g=Math.cos(d)*f,x=Math.sin(d)*f-3,m=e()<.3?yd(2e3+u):on(.1+e()*.32,2e3+u,"basalt",9076848);m.position.set(g,s(g,x)+.06,x),m.rotation.y=e()*6,t.add(m)}let r=on(.6,4242,"block",n?9076848:14734004);r.position.set(1.4,s(1.4,-4)+.35,-4),t.add(r);let o=Vs({dress:"cloak",color:2235930,head:"hood",hoodColor:1709844,pose:"hold",h:1.95,beard:2761760,skin:6967360,seed:9});o.position.set(0,s(0,-3.2),-3.2),t.add(o);let a=o.userData.stone,l=new Os(n?16734768:16773336,n?2.2:3.2);l.position.set(0,5,-12),l.target=o,t.add(l);let c=new ke(n?16722448:16767136,n?4:14,12,1.5);c.position.set(0,3,-1.5),t.add(c),Zs("ending",t,{fog:new ni(n?2755078:11842220,n?.06:.04),bg:n?2755078:11842220,walk:(u,d)=>Math.hypot(u,d+1)<5.5,ground:s});let h=_a(t,{sky:n?{top:1312774,hor:4856336,cloud:2757648,lit:16738864,sun:[0,.1,-1],shaft:.2}:{top:8029842,hor:14868698,cloud:12106944,lit:16774368,sun:[0,.45,-1],shaft:1.3},mist:[{count:26,radius:16,y:[.1,1.2],size:[6,12],opacity:n?.18:.35,color:n?5909024:15263972}],rim:n?{sky:5909024,ground:656386,hemi:.7,rim:16734768,rimI:1.2,rimPos:[0,6,-12]}:{sky:15265008,hemi:1.3,rimI:2,rimPos:[0,8,-14]}});n||(h.userData.u.uOpen.value=.55),U.figs.push(o),Ct.pos.set(0,0,2),Ct.yaw=0,Ct.pitch=.05,ee.mood({bpm:n?96:46,filter:n?220:520,wind:.03,pitch:n?.8:1.05,beat:n?.8:.35}),U.update=(u,d)=>{a.rotation.y+=u*.3,n&&(o.rotation.y=Ke(o.rotation.y,Math.PI,u*.4)),c.intensity=(n?4:14)+Math.sin(d*2)*1.2},gt("white").style.opacity=0,await Je(1500),n?(await be([{lab:"SCENE",title:"The Stone Mason",text:"The figure holds the rough stone, and turns away. In the vision of the stones, the debt was refused."}]),await ld(["debt","bigger"]),await be([It("Revelation.20.14")]),cd("THE LOOP HOLDS",'<p>The debt and the bigger debt stand on the ledger. The rows for who pays, and payment, stay unread.</p><p style="opacity:.7">The vision of the stones can be entered again.</p>',"RETURN TO THE HALLWAY",()=>{gt("end").style.display="none",delete U.done.stones,U.ended=!1,U.loop++,Ln(1,10),Br(),Ln(0,1200)})):(await be([{lab:"SCENE",title:"The Stone Mason",text:"A cloaked figure turns a rough stone in its hands, the one the builders would not use."},It("Psalms.118.22"),It("1 Peter.2.4"),It("1 Peter.2.5"),It("1 Peter.2.6"),It("1 Peter.2.7")]),await ld(["debt","bigger","who_pays","payment"]),await be([It("Romans.6.23")]),gt("white").style.opacity=1,await Je(2400),cd("THE LOOP IS BROKEN",`<p>The rejected stone is the head of the corner.</p><p style="font-size:14px;opacity:.85">The debt on the ledger is real: <i>${ve(zs("Romans.6.23").text)}</i> <span class="ref">(Romans 6:23)</span><br>Eternal life is God\u2019s gift through Jesus Christ, the stone the builders refused: <i>${ve(zs("Psalms.118.22").text)}</i> <span class="ref">(Psalm 118:22)</span></p>${Ky()}`,"WALK THE HALLWAY AGAIN",()=>location.reload()))}function Ky(){return'<p style="font-size:12px;opacity:.6;letter-spacing:.1em;margin-top:30px">STONED \xB7 a companion to Scripture Ripples, by Sara<br>Stonings tab, ledger and readings from Scripture Ripples \xB7 KJV text \xB7 AI-assisted</p>'}function cd(n,t,e,i){let s=gt("end");s.innerHTML=`<h2>${n}</h2>${t}<button>${e}</button>`,s.style.display="flex",s.querySelector("button").onclick=i,ma()}function ld(n){return new Promise(t=>{let e=Ji.ledger,i=e.rows.filter(c=>n.includes(c.id)),s=gt("ledger").querySelector(".in");s.innerHTML=`<div class="title" style="font-size:15px">${ve(e.title)}</div>`+i.map(c=>`<div class="row"><div class="lbl">${ve(c.label)} <span class="lab ${c.claim}">${c.claim}</span></div><div class="vt" style="font-size:15px">${ve(c.summary)}</div>`+c.verse_ids.map(h=>{let u=zs(h);return`<div class="vv"><span class="lab TEXT">TEXT</span><span class="ref">${ve(u.ref)}</span> ${ve(u.text)}</div>`}).join("")+(c.sara_reading?`<div style="margin-top:8px"><span class="lab SARA">${ve((c.sara_label||"Sara's reading").toUpperCase())}</span>${ve(c.sara_reading)}</div>`:"")+"</div>").join("")+'<div class="cont">ENTER / CLICK \u25B8</div>',gt("ledger").style.display="flex",ma();let r=[...s.querySelectorAll(".row")],o=0,a,l=()=>{clearTimeout(a),o<r.length?(r[o].classList.add("on"),r[o].scrollIntoView({behavior:"smooth",block:"nearest"}),o++,a=setTimeout(l,16e3*Nr)):(gt("ledger").style.display="none",U.ledgerNext=null,t())};U.ledgerNext=l,gt("ledger").onclick=l,l()})}var dl=0,hd=null,Bs=0,jy={head:!0},Qy={fig:!0};function Ml(n){if(gt("zoom").textContent="\xD7"+U.zoom.toFixed(1),U.area!=="hall")return;me.getWorldDirection(ri);let t=null,e=1e9,i=Ft.clues.filter(r=>r.m.visible).map(r=>({o:r.m,c:r}));i.push({o:Ft.head,c:jy}),Ft.fig.visible&&i.push({o:Ft.fig,c:Qy});let s=!1;for(let r of i){r.o.getWorldPosition(an),r.c.fig&&(an.y=1.4);let o=an.distanceTo(me.position);an.sub(me.position).normalize();let a=Math.acos(oi(an.dot(ri),-1,1)),l=r.c.head?Math.max(.04,Math.atan(.3/o)*1.7):Math.max(.015,Math.atan(.3/o)*1.2),c=r.c.head?2.5:oi(o/2.2,1.5,8);r.c.head&&a<l&&(s=!0),a<l&&U.zoom>=c&&a<e&&(e=a,t=r.c)}if(s&&!t&&U.merged&&Lr()){let r=performance.now();r-(Ml._zh||-1e9)>6e3&&(Ml._zh=r,Ht.toast(ks("The stone at the head of the corner. Zoom in closer (scroll or E) and hold it in the glass\u2026","The stone at the head of the corner. Zoom in closer (hold \u25B8) and hold it in the glass\u2026"),5e3))}t!==hd?(hd=t,dl=0):dl+=n,t&&dl>.5&&!t._shown&&(t._shown=!0,setTimeout(()=>t._shown=!1,6e3),t.fig?(Ht.toast("A cloaked figure. It is holding something heavy, rough, unshaped. A stone.",5e3),ee.whisper()):t.head?Ht.toast(Lr()&&U.merged?"The stone at the head of the corner. Uncut. Hold it in the glass\u2026":"High in the corner, one stone left rough. The builders passed it over.",5e3):Ht.toast(`\u201C${t.text}\u201D${t.ref?`<br><span class="ref">${t.ref}</span>`:""}`,6e3)),t&&t.head&&Lr()&&U.merged?(Bs+=n,Bs>2.4&&Rd()):Bs=Math.max(0,Bs-n)}function t_(n,t){var f,g;let e=(_e.KeyE?1:0)-(_e.KeyQ?1:0)+((f=Tt.hold)!=null&&f.r?1:0)-((g=Tt.hold)!=null&&g.l?1:0);U.turn+=e*n*.9;let i=(U.turn%(Math.PI*2)+Math.PI*2)%(Math.PI*2),s=[...da,Hy],r=null,o=9;for(let x of s){let m=By(i,x.a);m<o&&(o=m,r=x)}if(!e&&o<.2&&o>.002){let x=((r.a-i)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI;U.turn+=x*Math.min(1,n*3)}let a=1-Bn(.025,.13,o),l=U.area==="hall"&&(r.id==="merge"?Lr():!U.done[r.id]);l||(a*=r.id==="merge"?0:.35),Pn.uniforms.uLock.value=a,Pn.uniforms.uTint.value.copy(r.tint),Pn.uniforms.uDots.value=r.dots,Pn.uniforms.uMerge.value=r.id==="merge"?1:0,Pn.uniforms.uFold.value=12;let c=gt("kh"),h=c.querySelector(".n"),u=c.querySelector(".r"),d=c.querySelector("i");a>.5&&U.area==="hall"?(h.textContent=r.id!=="merge"&&U.done[r.id]?r.name+" \xB7 SEEN":r.name,u.textContent=r.ref):(h.textContent="",u.textContent=U.area==="hall"?xl("scroll or Q/E to turn"):""),a>.85&&l?(Cr+=n,d.style.width=Math.min(100,Cr/1.3*100)+"%",Cr>1.3&&oa!==r.id&&(oa=r.id,ee.chime(r.id==="merge"?784:494),r.id==="merge"?U.merged?Ht.toast(ks("Already one stone. Lower the kaleidoscope, draw out the telescope (T), and look high in the corner of the hallway bend for the glowing stone.","Already one stone. Lower the kaleidoscope, tap SCOPE, and look high in the corner of the hallway bend for the glowing stone."),8e3):(U.merged=!0,Ht.hud(),Ht.toast(ks("The four patterns fold into one stone. Lower the kaleidoscope, draw out the telescope (T), and look high in the corner of the hallway bend for the glowing stone.","The four patterns fold into one stone. Lower the kaleidoscope, tap SCOPE, and look high in the corner of the hallway bend for the glowing stone."),1e4)):(U.attuned=r.id,Ht.hud(),ya(U.loop),Ht.toast(`The pattern holds: ${r.name}. The door at the end of the hall leads there now.`,6e3)))):(Cr=0,d.style.width="0%",a<.3&&(oa=null))}var ud=new Yo,m_=new L;function wi(){var a,l;requestAnimationFrame(wi);let n=Math.min(ud.getDelta(),.25),t=Math.min(n,.05),e=ud.elapsedTime;if(e_(n),U.area!=="title"&&!U.frozen&&!U.scrollOpen&&!U.choosing){let c=(_e.KeyW||_e.ArrowUp?1:0)-(_e.KeyS||_e.ArrowDown?1:0)-Tt.mz,h=(_e.KeyD?1:0)-(_e.KeyA?1:0)+Tt.mx;{let f=(_e.ArrowRight||_e.KeyL?1:0)-(_e.ArrowLeft||_e.KeyJ?1:0);f&&(Ct.yaw-=f*n*(U.mode==="scope"?.6/U.zoom:1.9))}U.mode==="kaleido"&&(c*=.3,h*=.3);let u=(_e.ShiftLeft||_e.ShiftRight?4.4:2.5)*(U.area==="hall"?.9:1);if(Tt.move){let f=Math.hypot(Tt.mx,Tt.mz);f>.75&&(u=Ke(u,U.area==="hall"?2.7:3.6,Math.min(1,(f-.75)/.25)))}let d=Math.hypot(c,h);if(d>1&&(c/=d,h/=d),d>.01&&U.walk){let f=Math.cos(Ct.yaw),g=Math.sin(Ct.yaw),x=Math.max(1,Math.ceil(n/.05)),m=n/x;for(let p=0;p<x;p++){let v=(-g*c+f*h)*u*m,_=(-f*c-g*h)*u*m;U.walk(Ct.pos.x+v,Ct.pos.z)&&(Ct.pos.x+=v),U.walk(Ct.pos.x,Ct.pos.z+_)&&(Ct.pos.z+=_)}Ct.bob+=Math.min(n,.1)*u*2.4}}U.area==="hall"&&Ct.pos.x<-11.25&&!U.frozen&&Td();let i=U.ground(Ct.pos.x,Ct.pos.z);me.position.set(Ct.pos.x,i+U.eye+Math.sin(Ct.bob)*.035,Ct.pos.z),me.rotation.set(Ct.pitch,Ct.yaw,0,"YXZ");let s=U.mode==="kaleido",r=U.mode==="scope";Ar=Ke(Ar,s?1:0,t*6),Pn.uniforms.uRaise.value=Bn(.3,.95,Ar),Pn.uniforms.uTime.value=e,Pn.uniforms.uTurn.value=U.turn,s&&t_(t,e);let o=r?U.zoom:1;if(me.fov=Ke(me.fov,70/o,t*8),me.updateProjectionMatrix(),U.hasScope){let c=Ti,h=s?[0,-.02,-.16]:r?[0,-.02,-.2]:[.26,-.25,-.55];c.g.position.lerp(an.set(...h),t*8),c.g.rotation.x=Ke(c.g.rotation.x,s||r?0:.15,t*6),c.g.rotation.y=Ke(c.g.rotation.y,s||r?0:.25,t*6),c.g.visible=Ar<.8&&!r,c.sleeves[0].position.z=Ke(c.sleeves[0].position.z,r?-.22:-.05,t*6),c.sleeves[1].position.z=Ke(c.sleeves[1].position.z,r?-.36:-.05,t*6),c.chamber.rotation.z=U.turn,U.carry&&(c.g.visible=!1)}if(r){let c=((a=Tt.hold)!=null&&a.r?1:0)-((l=Tt.hold)!=null&&l.l?1:0)+(_e.KeyE?1:0)-(_e.KeyQ?1:0);c&&(U.zoom=oi(U.zoom*Math.pow(2.2,c*t),1,12)),Ml(t)}if(U.area==="hall"){for(let c of Ft.torches)c.l.intensity=c.base*(.82+Math.sin(e*13+c.t.position.z)*.08+Math.sin(e*31+c.t.position.x)*.06+Math.random()*.06),c.f.userData.f.scale.y=1+Math.sin(e*17+c.t.position.z)*.15;Ft.candleL.intensity=2.2+Math.sin(e*11)*.3}if(U.update&&U.update(t,e),U.sky&&(U.sky.position.copy(me.position),U.sky.userData.u.uTime.value=e),U.fx)for(let c of U.fx)c(t,e);if(U.figs)for(let c of U.figs)c.visible&&c.userData.anim(e);U.area==="hall"&&Ft.fig.visible&&Ft.fig.userData.anim(e);{let c=null;if(U.mode==="walk"&&!U.frozen&&!U.choosing?(c=bd(),Ht.prompt(c?c.label:"")):Ht.prompt(""),fn){let h=!!c;if(h!==wi._hl){wi._hl=h;let d=document.querySelector("#touch button[data-k=use]");d&&d.classList.toggle("hl",h)}let u=U.area!=="title"&&!U.scrollOpen&&!U.choosing&&gt("ledger").style.display!=="flex"&&gt("end").style.display!=="flex";u!==wi._pl&&(wi._pl=u,document.body.classList.toggle("playing",u),!u&&Tt.move&&(Tt.move=null,Tt.mx=Tt.mz=0))}}Ht.cue(),le.autoClear=!0,le.render(Hn,me),Ar>.05&&(le.autoClear=!1,le.render(la,Fy))}var Cn={n:0,sum:0,good:0};function e_(n){if(In||document.hidden||U.area==="title"||(Cn.n++,Cn.sum+=n,Cn.sum<1.2))return;let t=Cn.n/Cn.sum;Cn.n=0,Cn.sum=0;let e=Fn;t<26&&Fn>$u?(e=Math.max($u,+(Fn*(t<14?.7:.85)).toFixed(2)),Cn.good=0):t>57&&Fn<aa&&!ua?++Cn.good>=3&&(e=Math.min(aa,+(Fn+.15).toFixed(2)),Cn.good=0):Cn.good=0,e!==Fn&&(Fn=e,le.setPixelRatio(Fn),le.setSize(innerWidth,innerHeight))}async function Cd(){U.area==="title"&&(U.area="starting",gt("title").style.display="none",ee.start(),Ht.help(),Br(),U.loop=0,ya(0),Ht.hud(),Ws(),await Ln(0,1400),Ws(),document.pointerLockElement||Sl(),await be([{lab:"",title:"Stoned",text:"A hallway of stone. A heartbeat that is not quite yours. At the far end, a door."}]),U.hasScope||Ht.toast("Something lies on the table to the right.",6e3))}var Pd=n=>{n.type==="touchend"&&(n.preventDefault(),Al());let t=n.type==="click"||n.type==="pointerup"&&n.pointerType!=="touch"||n.type==="keydown",e=U.area==="title";ee.start(),Cd(),e&&t&&!fn&&Sl()};["click","touchend","pointerup"].forEach(n=>gt("title").addEventListener(n,Pd,{passive:!1}));addEventListener("keydown",n=>{if(U.area!=="title")return;let t=Tl(n);(t==="Enter"||t==="Space")&&(n.preventDefault(),Pd(n))});function Ur(){gt("go").textContent=(fn?"TAP TO ENTER":"CLICK TO ENTER")+(In?" \xB7 2D VIEW":""),gt("ctl").innerHTML=fn?"Left side: drag to walk \xB7 right side: drag to look<br>USE \xB7 KALEID (kaleidoscope) \xB7 SCOPE (telescope) \xB7 TURN \u25C2 \u25B8 turns or zooms<br>NEXT continues the text \xB7 1 / 2 choose \xB7 headphones recommended":n_,U.area!=="title"&&Ht.help()}var n_=gt("ctl").innerHTML;Ur();if(In){let n=gt("nojs");n.style.display="block",n.style.opacity=".9",n.textContent="3D WebGL is turned off or unsupported in this browser. Running in 2D compatibility mode so you can still play the full experience \u2014 enable WebGL/hardware acceleration for full 3D visuals.",document.body.classList.add("soft2d")}else gt("nojs").style.display="none";var dd=0,fd=!1;function Ll(){let n=fn&&innerHeight>innerWidth*1.15&&U.area!=="title";n&&!fd&&(dd=performance.now()),fd=n,gt("rot").style.display=n&&performance.now()-dd<5e3?"block":"none"}addEventListener("resize",Ll);addEventListener("orientationchange",()=>setTimeout(()=>{dispatchEvent(new Event("resize")),Ll()},250));setInterval(Ll,1e3);wi();Ht.hud();window.STONED={G:U,player:Ct,camera:me,hall:Ft,start:Cd,startVision:Ad,beginEnding:Rd,setMode:Ys,takeScope:Sd,enterHall:Br,applyLoop:ya,openScroll:fa,closeScroll:pa,narrClear:Or,lookAt(n,t,e){let i=me.position,s=n-i.x,r=t-i.y,o=e-i.z;Ct.yaw=Math.atan2(-s,-o),Ct.pitch=Math.atan2(r,Math.hypot(s,o))},look(n,t){Ct.yaw=n,Ct.pitch=t},at(n,t){Ct.pos.set(n,0,t)},data:Ji,scrollPages:Gs}});i_();})();
