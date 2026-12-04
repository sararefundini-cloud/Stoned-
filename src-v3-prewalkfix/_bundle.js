(()=>{var pa=(n,t,e)=>()=>{if(e)throw e[0];try{return n&&(t=n(n=0)),t}catch(i){throw e=[i],i}};var xd=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function Yn(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]).toLowerCase()}function Ve(n,t,e){return Math.max(t,Math.min(e,n))}function xf(n,t){return(n%t+t)%t}function ba(n,t,e){return(1-e)*n+e*t}function oh(n){return(n&n-1)===0&&n!==0}function oc(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Xn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ce(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}function gu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function _o(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function yf(){let n=_o("canvas");return n.style.display="block",n}function tr(n){n in ah||(ah[n]=!0,console.warn(n))}function xs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function wa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function Ta(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?vo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Ra(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){wi.fromArray(n,r);let a=s.x*Math.abs(wi.x)+s.y*Math.abs(wi.y)+s.z*Math.abs(wi.z),c=t.dot(wi),l=e.dot(wi),h=i.dot(wi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}function Fa(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}function If(n,t,e,i,s,r,o,a){let c;if(t.side===He?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===In,a),c===null)return null;jr.copy(a),jr.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(jr);return l<e.near||l>e.far?null:{distance:l,point:jr.clone(),object:n}}function Qr(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,ns),n.getVertexPosition(c,is),n.getVertexPosition(l,ss);let h=If(n,t,e,i,ns,is,ss,Kr);if(h){s&&(Zr.fromBufferAttribute(s,a),$r.fromBufferAttribute(s,c),Jr.fromBufferAttribute(s,l),h.uv=Li.getInterpolation(Kr,ns,is,ss,Zr,$r,Jr,new nt)),r&&(Zr.fromBufferAttribute(r,a),$r.fromBufferAttribute(r,c),Jr.fromBufferAttribute(r,l),h.uv1=Li.getInterpolation(Kr,ns,is,ss,Zr,$r,Jr,new nt),h.uv2=h.uv1),o&&(vh.fromBufferAttribute(o,a),Mh.fromBufferAttribute(o,c),Eh.fromBufferAttribute(o,l),h.normal=Li.getInterpolation(Kr,ns,is,ss,vh,Mh,Eh,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new L,materialIndex:0};Li.getNormal(ns,is,ss,u.normal),h.face=u}return h}function Es(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function en(n){let t={};for(let e=0;e<n.length;e++){let i=Es(n[e]);for(let s in i)t[s]=i[s]}return t}function Df(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function yu(n){return n.getRenderTarget()===null?n.outputColorSpace:ae.workingColorSpace}function _u(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Bf(n,t){let e=t.isWebGL2,i=new WeakMap;function s(l,h){let u=l.array,d=l.usage,m=u.byteLength,g=n.createBuffer();n.bindBuffer(h,g),n.bufferData(h,u,d),l.onUploadCallback();let x;if(u instanceof Float32Array)x=n.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)x=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=n.SHORT;else if(u instanceof Uint32Array)x=n.UNSIGNED_INT;else if(u instanceof Int32Array)x=n.INT;else if(u instanceof Int8Array)x=n.BYTE;else if(u instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:m}}function r(l,h,u){let d=h.array,m=h._updateRange,g=h.updateRanges;if(n.bindBuffer(u,l),m.count===-1&&g.length===0&&n.bufferSubData(u,0,d),g.length!==0){for(let x=0,p=g.length;x<p;x++){let f=g[x];e?n.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count):n.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d.subarray(f.start,f.start+f.count))}h.clearUpdateRanges()}m.count!==-1&&(e?n.bufferSubData(u,m.offset*d.BYTES_PER_ELEMENT,d,m.offset,m.count):n.bufferSubData(u,m.offset*d.BYTES_PER_ELEMENT,d.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),i.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=i.get(l);h&&(n.deleteBuffer(h.buffer),i.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let d=i.get(l);(!d||d.version<l.version)&&i.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=i.get(l);if(u===void 0)i.set(l,s(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:o,remove:a,update:c}}function _0(n,t,e,i,s,r,o){let a=new _t(0),c=r===!0?0:1,l,h,u=null,d=0,m=null;function g(p,f){let v=!1,_=f.isScene===!0?f.background:null;_&&_.isTexture&&(_=(f.backgroundBlurriness>0?e:t).get(_)),_===null?x(a,c):_&&_.isColor&&(x(_,1),v=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),_&&(_.isCubeTexture||_.mapping===Vo)?(h===void 0&&(h=new tt(new Le(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:Es(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,h.material.toneMapped=ae.getTransfer(_.colorSpace)!==de,(u!==_||d!==_.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,m=n.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new tt(new Ae(2,2),new sn({name:"BackgroundMaterial",uniforms:Es(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,l.material.toneMapped=ae.getTransfer(_.colorSpace)!==de,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,m=n.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function x(p,f){p.getRGB(eo,yu(n)),i.buffers.color.setClear(eo.r,eo.g,eo.b,f,o)}return{getClearColor:function(){return a},setClearColor:function(p,f=1){a.set(p),c=f,x(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,x(a,c)},render:g}}function v0(n,t,e,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},c=p(null),l=c,h=!1;function u(C,B,D,O,F){let k=!1;if(o){let X=x(O,D,B);l!==X&&(l=X,m(l.object)),k=f(C,O,D,F),k&&v(C,O,D,F)}else{let X=B.wireframe===!0;(l.geometry!==O.id||l.program!==D.id||l.wireframe!==X)&&(l.geometry=O.id,l.program=D.id,l.wireframe=X,k=!0)}F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(k||h)&&(h=!1,A(C,B,D,O),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function d(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function m(C){return i.isWebGL2?n.bindVertexArray(C):r.bindVertexArrayOES(C)}function g(C){return i.isWebGL2?n.deleteVertexArray(C):r.deleteVertexArrayOES(C)}function x(C,B,D){let O=D.wireframe===!0,F=a[C.id];F===void 0&&(F={},a[C.id]=F);let k=F[B.id];k===void 0&&(k={},F[B.id]=k);let X=k[O];return X===void 0&&(X=p(d()),k[O]=X),X}function p(C){let B=[],D=[],O=[];for(let F=0;F<s;F++)B[F]=0,D[F]=0,O[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:D,attributeDivisors:O,object:C,attributes:{},index:null}}function f(C,B,D,O){let F=l.attributes,k=B.attributes,X=0,Z=D.getAttributes();for(let K in Z)if(Z[K].location>=0){let Y=F[K],it=k[K];if(it===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(it=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(it=C.instanceColor)),Y===void 0||Y.attribute!==it||it&&Y.data!==it.data)return!0;X++}return l.attributesNum!==X||l.index!==O}function v(C,B,D,O){let F={},k=B.attributes,X=0,Z=D.getAttributes();for(let K in Z)if(Z[K].location>=0){let Y=k[K];Y===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(Y=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(Y=C.instanceColor));let it={};it.attribute=Y,Y&&Y.data&&(it.data=Y.data),F[K]=it,X++}l.attributes=F,l.attributesNum=X,l.index=O}function _(){let C=l.newAttributes;for(let B=0,D=C.length;B<D;B++)C[B]=0}function E(C){S(C,0)}function S(C,B){let D=l.newAttributes,O=l.enabledAttributes,F=l.attributeDivisors;D[C]=1,O[C]===0&&(n.enableVertexAttribArray(C),O[C]=1),F[C]!==B&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](C,B),F[C]=B)}function b(){let C=l.newAttributes,B=l.enabledAttributes;for(let D=0,O=B.length;D<O;D++)B[D]!==C[D]&&(n.disableVertexAttribArray(D),B[D]=0)}function w(C,B,D,O,F,k,X){X===!0?n.vertexAttribIPointer(C,B,D,F,k):n.vertexAttribPointer(C,B,D,O,F,k)}function A(C,B,D,O){if(i.isWebGL2===!1&&(C.isInstancedMesh||O.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();let F=O.attributes,k=D.getAttributes(),X=B.defaultAttributeValues;for(let Z in k){let K=k[Z];if(K.location>=0){let V=F[Z];if(V===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(V=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(V=C.instanceColor)),V!==void 0){let Y=V.normalized,it=V.itemSize,ut=e.get(V);if(ut===void 0)continue;let ht=ut.buffer,At=ut.type,Pt=ut.bytesPerElement,bt=i.isWebGL2===!0&&(At===n.INT||At===n.UNSIGNED_INT||V.gpuType===ou);if(V.isInterleavedBufferAttribute){let St=V.data,N=St.stride,lt=V.offset;if(St.isInstancedInterleavedBuffer){for(let Q=0;Q<K.locationSize;Q++)S(K.location+Q,St.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Q=0;Q<K.locationSize;Q++)E(K.location+Q);n.bindBuffer(n.ARRAY_BUFFER,ht);for(let Q=0;Q<K.locationSize;Q++)w(K.location+Q,it/K.locationSize,At,Y,N*Pt,(lt+it/K.locationSize*Q)*Pt,bt)}else{if(V.isInstancedBufferAttribute){for(let St=0;St<K.locationSize;St++)S(K.location+St,V.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let St=0;St<K.locationSize;St++)E(K.location+St);n.bindBuffer(n.ARRAY_BUFFER,ht);for(let St=0;St<K.locationSize;St++)w(K.location+St,it/K.locationSize,At,Y,it*Pt,it/K.locationSize*St*Pt,bt)}}else if(X!==void 0){let Y=X[Z];if(Y!==void 0)switch(Y.length){case 2:n.vertexAttrib2fv(K.location,Y);break;case 3:n.vertexAttrib3fv(K.location,Y);break;case 4:n.vertexAttrib4fv(K.location,Y);break;default:n.vertexAttrib1fv(K.location,Y)}}}}b()}function y(){z();for(let C in a){let B=a[C];for(let D in B){let O=B[D];for(let F in O)g(O[F].object),delete O[F];delete B[D]}delete a[C]}}function M(C){if(a[C.id]===void 0)return;let B=a[C.id];for(let D in B){let O=B[D];for(let F in O)g(O[F].object),delete O[F];delete B[D]}delete a[C.id]}function I(C){for(let B in a){let D=a[B];if(D[C.id]===void 0)continue;let O=D[C.id];for(let F in O)g(O[F].object),delete O[F];delete D[C.id]}}function z(){G(),h=!0,l!==c&&(l=c,m(l.object))}function G(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:z,resetDefaultState:G,dispose:y,releaseStatesOfGeometry:M,releaseStatesOfProgram:I,initAttributes:_,enableAttribute:E,disableUnusedAttributes:b}}function M0(n,t,e,i){let s=i.isWebGL2,r;function o(h){r=h}function a(h,u){n.drawArrays(r,h,u),e.update(u,r,1)}function c(h,u,d){if(d===0)return;let m,g;if(s)m=n,g="drawArraysInstanced";else if(m=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[g](r,h,u,d),e.update(u,r,d)}function l(h,u,d){if(d===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<d;g++)this.render(h[g],u[g]);else{m.multiDrawArraysWEBGL(r,h,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=u[x];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function E0(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext!="undefined"&&n.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),p=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),f=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=d>0,E=o||t.has("OES_texture_float"),S=_&&E,b=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:m,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:p,maxVaryings:f,maxFragmentUniforms:v,vertexTextures:_,floatFragmentTextures:E,floatVertexTextures:S,maxSamples:b}}function b0(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Wn,a=new Kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||i!==0||s;return s=d,i=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,m){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,f=n.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let v=r?0:i,_=v*4,E=f.clippingState||null;c.value=E,E=h(g,d,_,m);for(let S=0;S!==_;++S)E[S]=e[S];f.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,m,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=c.value,g!==!0||p===null){let f=m+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<f)&&(p=new Float32Array(f));for(let _=0,E=m;_!==x;++_,E+=4)o.copy(u[_]).applyMatrix4(v,a),o.normal.toArray(p,E),p[E+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function S0(n){let t=new WeakMap;function e(o,a){return a===tc?o.mapping=_s:a===ec&&(o.mapping=vs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===tc||a===ec)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new hc(c.height/2);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}function w0(n){let t=[],e=[],i=[],s=n,r=n-fs+1+bh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-fs?c=bh[o-n+fs-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,x=3,p=2,f=1,v=new Float32Array(x*g*m),_=new Float32Array(p*g*m),E=new Float32Array(f*g*m);for(let b=0;b<m;b++){let w=b%3*2/3-1,A=b>2?0:-1,y=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];v.set(y,x*g*b),_.set(d,p*g*b);let M=[b,b,b,b,b,b];E.set(M,f*g*b)}let S=new Be;S.setAttribute("position",new Ge(v,x)),S.setAttribute("uv",new Ge(_,p)),S.setAttribute("faceIndex",new Ge(E,f)),t.push(S),s>fs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Th(n,t,e){let i=new $n(n,t,e);return i.texture.mapping=Vo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function no(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function T0(n,t,e){let i=new Float32Array(Pi),s=new L(0,1,0);return new sn({name:"SphericalGaussianBlur",defines:{n:Pi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xc(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Ah(){return new sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xc(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Rh(){return new sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function Xc(){return`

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
	`}function A0(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===tc||c===ec,h=c===_s||c===vs;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new Ss(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(l&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new Ss(n));let d=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function R0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function C0(n,t,e,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let p=0,f=x.length;p<f;p++)t.remove(x[p])}d.removeEventListener("dispose",o),delete s[d.id];let m=r.get(d);m&&(t.remove(m),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)t.update(d[g],n.ARRAY_BUFFER);let m=u.morphAttributes;for(let g in m){let x=m[g];for(let p=0,f=x.length;p<f;p++)t.update(x[p],n.ARRAY_BUFFER)}}function l(u){let d=[],m=u.index,g=u.attributes.position,x=0;if(m!==null){let v=m.array;x=m.version;for(let _=0,E=v.length;_<E;_+=3){let S=v[_+0],b=v[_+1],w=v[_+2];d.push(S,b,b,w,w,S)}}else if(g!==void 0){let v=g.array;x=g.version;for(let _=0,E=v.length/3-1;_<E;_+=3){let S=_+0,b=_+1,w=_+2;d.push(S,b,b,w,w,S)}}else return;let p=new(gu(d)?To:wo)(d,1);p.version=x;let f=r.get(u);f&&t.remove(f),r.set(u,p)}function h(u){let d=r.get(u);if(d){let m=u.index;m!==null&&d.version<m.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function P0(n,t,e,i){let s=i.isWebGL2,r;function o(m){r=m}let a,c;function l(m){a=m.type,c=m.bytesPerElement}function h(m,g){n.drawElements(r,g,a,m*c),e.update(g,r,1)}function u(m,g,x){if(x===0)return;let p,f;if(s)p=n,f="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[f](r,g,a,m*c,x),e.update(g,r,x)}function d(m,g,x){if(x===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<x;f++)this.render(m[f]/c,g[f]);else{p.multiDrawElementsWEBGL(r,g,0,a,m,0,x);let f=0;for(let v=0;v<x;v++)f+=g[v];e.update(f,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function L0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function I0(n,t){return n[0]-t[0]}function D0(n,t){return Math.abs(t[1])-Math.abs(n[1])}function U0(n,t,e){let i={},s=new Float32Array(8),r=new WeakMap,o=new xe,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,u){let d=l.morphTargetInfluences;if(t.isWebGL2===!0){let m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=m!==void 0?m.length:0,x=r.get(h);if(x===void 0||x.count!==g){let C=function(){z.dispose(),r.delete(h),h.removeEventListener("dispose",C)};x!==void 0&&x.texture.dispose();let v=h.morphAttributes.position!==void 0,_=h.morphAttributes.normal!==void 0,E=h.morphAttributes.color!==void 0,S=h.morphAttributes.position||[],b=h.morphAttributes.normal||[],w=h.morphAttributes.color||[],A=0;v===!0&&(A=1),_===!0&&(A=2),E===!0&&(A=3);let y=h.attributes.position.count*A,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let I=new Float32Array(y*M*4*g),z=new Eo(I,y,M,g);z.type=ci,z.needsUpdate=!0;let G=A*4;for(let B=0;B<g;B++){let D=S[B],O=b[B],F=w[B],k=y*M*4*B;for(let X=0;X<D.count;X++){let Z=X*G;v===!0&&(o.fromBufferAttribute(D,X),I[k+Z+0]=o.x,I[k+Z+1]=o.y,I[k+Z+2]=o.z,I[k+Z+3]=0),_===!0&&(o.fromBufferAttribute(O,X),I[k+Z+4]=o.x,I[k+Z+5]=o.y,I[k+Z+6]=o.z,I[k+Z+7]=0),E===!0&&(o.fromBufferAttribute(F,X),I[k+Z+8]=o.x,I[k+Z+9]=o.y,I[k+Z+10]=o.z,I[k+Z+11]=F.itemSize===4?o.w:1)}}x={count:g,texture:z,size:new nt(y,M)},r.set(h,x),h.addEventListener("dispose",C)}let p=0;for(let v=0;v<d.length;v++)p+=d[v];let f=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(n,"morphTargetBaseInfluence",f),u.getUniforms().setValue(n,"morphTargetInfluences",d),u.getUniforms().setValue(n,"morphTargetsTexture",x.texture,e),u.getUniforms().setValue(n,"morphTargetsTextureSize",x.size)}else{let m=d===void 0?0:d.length,g=i[h.id];if(g===void 0||g.length!==m){g=[];for(let _=0;_<m;_++)g[_]=[_,0];i[h.id]=g}for(let _=0;_<m;_++){let E=g[_];E[0]=_,E[1]=d[_]}g.sort(D0);for(let _=0;_<8;_++)_<m&&g[_][1]?(a[_][0]=g[_][0],a[_][1]=g[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(I0);let x=h.morphAttributes.position,p=h.morphAttributes.normal,f=0;for(let _=0;_<8;_++){let E=a[_],S=E[0],b=E[1];S!==Number.MAX_SAFE_INTEGER&&b?(x&&h.getAttribute("morphTarget"+_)!==x[S]&&h.setAttribute("morphTarget"+_,x[S]),p&&h.getAttribute("morphNormal"+_)!==p[S]&&h.setAttribute("morphNormal"+_,p[S]),s[_]=b,f+=b):(x&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),p&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),s[_]=0)}let v=h.morphTargetsRelative?1:1-f;u.getUniforms().setValue(n,"morphTargetBaseInfluence",v),u.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:c}}function N0(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}function Is(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Ch[s];if(r===void 0&&(r=new Float32Array(s),Ch[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ie(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function De(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Wo(n,t){let e=Ph[t];e===void 0&&(e=new Int32Array(t),Ph[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function O0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function F0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2fv(this.addr,t),De(e,t)}}function H0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;n.uniform3fv(this.addr,t),De(e,t)}}function B0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4fv(this.addr,t),De(e,t)}}function z0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Ie(e,i))return;Dh.set(i),n.uniformMatrix2fv(this.addr,!1,Dh),De(e,i)}}function k0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Ie(e,i))return;Ih.set(i),n.uniformMatrix3fv(this.addr,!1,Ih),De(e,i)}}function V0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Ie(e,i))return;Lh.set(i),n.uniformMatrix4fv(this.addr,!1,Lh),De(e,i)}}function G0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function W0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2iv(this.addr,t),De(e,t)}}function X0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;n.uniform3iv(this.addr,t),De(e,t)}}function q0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4iv(this.addr,t),De(e,t)}}function Y0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Z0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2uiv(this.addr,t),De(e,t)}}function $0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;n.uniform3uiv(this.addr,t),De(e,t)}}function J0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4uiv(this.addr,t),De(e,t)}}function K0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?Mu:vu;e.setTexture2D(t||r,s)}function j0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||bu,s)}function Q0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Su,s)}function tg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Eu,s)}function eg(n){switch(n){case 5126:return O0;case 35664:return F0;case 35665:return H0;case 35666:return B0;case 35674:return z0;case 35675:return k0;case 35676:return V0;case 5124:case 35670:return G0;case 35667:case 35671:return W0;case 35668:case 35672:return X0;case 35669:case 35673:return q0;case 5125:return Y0;case 36294:return Z0;case 36295:return $0;case 36296:return J0;case 35678:case 36198:case 36298:case 36306:case 35682:return K0;case 35679:case 36299:case 36307:return j0;case 35680:case 36300:case 36308:case 36293:return Q0;case 36289:case 36303:case 36311:case 36292:return tg}}function ng(n,t){n.uniform1fv(this.addr,t)}function ig(n,t){let e=Is(t,this.size,2);n.uniform2fv(this.addr,e)}function sg(n,t){let e=Is(t,this.size,3);n.uniform3fv(this.addr,e)}function rg(n,t){let e=Is(t,this.size,4);n.uniform4fv(this.addr,e)}function og(n,t){let e=Is(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function ag(n,t){let e=Is(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function cg(n,t){let e=Is(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function lg(n,t){n.uniform1iv(this.addr,t)}function hg(n,t){n.uniform2iv(this.addr,t)}function ug(n,t){n.uniform3iv(this.addr,t)}function dg(n,t){n.uniform4iv(this.addr,t)}function fg(n,t){n.uniform1uiv(this.addr,t)}function pg(n,t){n.uniform2uiv(this.addr,t)}function mg(n,t){n.uniform3uiv(this.addr,t)}function gg(n,t){n.uniform4uiv(this.addr,t)}function xg(n,t,e){let i=this.cache,s=t.length,r=Wo(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||vu,r[o])}function yg(n,t,e){let i=this.cache,s=t.length,r=Wo(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||bu,r[o])}function _g(n,t,e){let i=this.cache,s=t.length,r=Wo(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Su,r[o])}function vg(n,t,e){let i=this.cache,s=t.length,r=Wo(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),De(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Eu,r[o])}function Mg(n){switch(n){case 5126:return ng;case 35664:return ig;case 35665:return sg;case 35666:return rg;case 35674:return og;case 35675:return ag;case 35676:return cg;case 5124:case 35670:return lg;case 35667:case 35671:return hg;case 35668:case 35672:return ug;case 35669:case 35673:return dg;case 5125:return fg;case 36294:return pg;case 36295:return mg;case 36296:return gg;case 35678:case 36198:case 36298:case 36306:case 35682:return xg;case 35679:case 36299:case 36307:return yg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return vg}}function Uh(n,t){n.seq.push(t),n.map[t.id]=t}function Eg(n,t,e){let i=n.name,s=i.length;for(Xa.lastIndex=0;;){let r=Xa.exec(i),o=Xa.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Uh(e,l===void 0?new uc(a,n,t):new dc(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new fc(a),Uh(e,u)),e=u}}}function Nh(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}function wg(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function Tg(n){let t=ae.getPrimaries(ae.workingColorSpace),e=ae.getPrimaries(n),i;switch(t===e?i="":t===xo&&e===go?i="LinearDisplayP3ToLinearSRGB":t===go&&e===xo&&(i="LinearSRGBToLinearDisplayP3"),n){case Zn:case Go:return[i,"LinearTransferOETF"];case fe:case Wc:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Oh(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+wg(n.getShaderSource(t),o)}else return s}function Ag(n,t){let e=Tg(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Rg(n,t){let e;switch(t){case qd:e="Linear";break;case Yd:e="Reinhard";break;case Zd:e="OptimizedCineon";break;case Vc:e="ACESFilmic";break;case Jd:e="AgX";break;case $d:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Cg(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ps).join(`
`)}function Pg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(ps).join(`
`)}function Lg(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ig(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ps(n){return n!==""}function Fh(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Hh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function pc(n){return n.replace(Dg,Ng)}function Ng(n,t){let e=qt[t];if(e===void 0){let i=Ug.get(t);if(i!==void 0)e=qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return pc(e)}function Bh(n){return n.replace(Og,Fg)}function Fg(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zh(n){let t="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Hg(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===iu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===vd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Gn&&(t="SHADOWMAP_TYPE_VSM"),t}function Bg(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case _s:case vs:t="ENVMAP_TYPE_CUBE";break;case Vo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function zg(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===vs&&(t="ENVMAP_MODE_REFRACTION"),t}function kg(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case su:t="ENVMAP_BLENDING_MULTIPLY";break;case Wd:t="ENVMAP_BLENDING_MIX";break;case Xd:t="ENVMAP_BLENDING_ADD";break}return t}function Vg(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Gg(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Hg(e),l=Bg(e),h=zg(e),u=kg(e),d=Vg(e),m=e.isWebGL2?"":Cg(e),g=Pg(e),x=Lg(r),p=s.createProgram(),f,v,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ps).join(`
`),f.length>0&&(f+=`
`),v=[m,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ps).join(`
`),v.length>0&&(v+=`
`)):(f=[zh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ps).join(`
`),v=[m,zh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hi?"#define TONE_MAPPING":"",e.toneMapping!==hi?qt.tonemapping_pars_fragment:"",e.toneMapping!==hi?Rg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,Ag("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ps).join(`
`)),o=pc(o),o=Fh(o,e),o=Hh(o,e),a=pc(a),a=Fh(a,e),a=Hh(a,e),o=Bh(o),a=Bh(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,f=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,v=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===rh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===rh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let E=_+f+o,S=_+v+a,b=Nh(s,s.VERTEX_SHADER,E),w=Nh(s,s.FRAGMENT_SHADER,S);s.attachShader(p,b),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function A(z){if(n.debug.checkShaderErrors){let G=s.getProgramInfoLog(p).trim(),C=s.getShaderInfoLog(b).trim(),B=s.getShaderInfoLog(w).trim(),D=!0,O=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,b,w);else{let F=Oh(s,b,"vertex"),k=Oh(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+G+`
`+F+`
`+k)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(C===""||B==="")&&(O=!1);O&&(z.diagnostics={runnable:D,programLog:G,vertexShader:{log:C,prefix:f},fragmentShader:{log:B,prefix:v}})}s.deleteShader(b),s.deleteShader(w),y=new ys(s,p),M=Ig(s,p)}let y;this.getUniforms=function(){return y===void 0&&A(this),y};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,bg)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Sg++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=w,this}function Xg(n,t,e,i,s,r,o){let a=new or,c=new mc,l=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return y===0?"uv":`uv${y}`}function p(y,M,I,z,G){let C=z.fog,B=G.geometry,D=y.isMeshStandardMaterial?z.environment:null,O=(y.isMeshStandardMaterial?e:t).get(y.envMap||D),F=O&&O.mapping===Vo?O.image.height:null,k=g[y.type];y.precision!==null&&(m=s.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));let X=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Z=X!==void 0?X.length:0,K=0;B.morphAttributes.position!==void 0&&(K=1),B.morphAttributes.normal!==void 0&&(K=2),B.morphAttributes.color!==void 0&&(K=3);let V,Y,it,ut;if(k){let je=Ln[k];V=je.vertexShader,Y=je.fragmentShader}else V=y.vertexShader,Y=y.fragmentShader,c.update(y),it=c.getVertexShaderID(y),ut=c.getFragmentShaderID(y);let ht=n.getRenderTarget(),At=G.isInstancedMesh===!0,Pt=G.isBatchedMesh===!0,bt=!!y.map,St=!!y.matcap,N=!!O,lt=!!y.aoMap,Q=!!y.lightMap,ct=!!y.bumpMap,et=!!y.normalMap,vt=!!y.displacementMap,pt=!!y.emissiveMap,R=!!y.metalnessMap,T=!!y.roughnessMap,q=y.anisotropy>0,at=y.clearcoat>0,rt=y.iridescence>0,st=y.sheen>0,Tt=y.transmission>0,mt=q&&!!y.anisotropyMap,Et=at&&!!y.clearcoatMap,Dt=at&&!!y.clearcoatNormalMap,Vt=at&&!!y.clearcoatRoughnessMap,ot=rt&&!!y.iridescenceMap,ie=rt&&!!y.iridescenceThicknessMap,Qt=st&&!!y.sheenColorMap,zt=st&&!!y.sheenRoughnessMap,It=!!y.specularMap,wt=!!y.specularColorMap,Xt=!!y.specularIntensityMap,se=Tt&&!!y.transmissionMap,be=Tt&&!!y.thicknessMap,$t=!!y.gradientMap,dt=!!y.alphaMap,H=y.alphaTest>0,gt=!!y.alphaHash,xt=!!y.extensions,Ot=!!B.attributes.uv1,Ut=!!B.attributes.uv2,le=!!B.attributes.uv3,he=hi;return y.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(he=n.toneMapping),{isWebGL2:h,shaderID:k,shaderType:y.type,shaderName:y.name,vertexShader:V,fragmentShader:Y,defines:y.defines,customVertexShaderID:it,customFragmentShaderID:ut,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:Pt,instancing:At,instancingColor:At&&G.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:ht===null?n.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Zn,map:bt,matcap:St,envMap:N,envMapMode:N&&O.mapping,envMapCubeUVHeight:F,aoMap:lt,lightMap:Q,bumpMap:ct,normalMap:et,displacementMap:d&&vt,emissiveMap:pt,normalMapObjectSpace:et&&y.normalMapType===lf,normalMapTangentSpace:et&&y.normalMapType===pu,metalnessMap:R,roughnessMap:T,anisotropy:q,anisotropyMap:mt,clearcoat:at,clearcoatMap:Et,clearcoatNormalMap:Dt,clearcoatRoughnessMap:Vt,iridescence:rt,iridescenceMap:ot,iridescenceThicknessMap:ie,sheen:st,sheenColorMap:Qt,sheenRoughnessMap:zt,specularMap:It,specularColorMap:wt,specularIntensityMap:Xt,transmission:Tt,transmissionMap:se,thicknessMap:be,gradientMap:$t,opaque:y.transparent===!1&&y.blending===gs,alphaMap:dt,alphaTest:H,alphaHash:gt,combine:y.combine,mapUv:bt&&x(y.map.channel),aoMapUv:lt&&x(y.aoMap.channel),lightMapUv:Q&&x(y.lightMap.channel),bumpMapUv:ct&&x(y.bumpMap.channel),normalMapUv:et&&x(y.normalMap.channel),displacementMapUv:vt&&x(y.displacementMap.channel),emissiveMapUv:pt&&x(y.emissiveMap.channel),metalnessMapUv:R&&x(y.metalnessMap.channel),roughnessMapUv:T&&x(y.roughnessMap.channel),anisotropyMapUv:mt&&x(y.anisotropyMap.channel),clearcoatMapUv:Et&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:Dt&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Vt&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ot&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:Qt&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:zt&&x(y.sheenRoughnessMap.channel),specularMapUv:It&&x(y.specularMap.channel),specularColorMapUv:wt&&x(y.specularColorMap.channel),specularIntensityMapUv:Xt&&x(y.specularIntensityMap.channel),transmissionMapUv:se&&x(y.transmissionMap.channel),thicknessMapUv:be&&x(y.thicknessMap.channel),alphaMapUv:dt&&x(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(et||q),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,vertexUv1s:Ot,vertexUv2s:Ut,vertexUv3s:le,pointsUvs:G.isPoints===!0&&!!B.attributes.uv&&(bt||dt),fog:!!C,useFog:y.fog===!0,fogExp2:C&&C.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:G.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:K,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:he,useLegacyLights:n._useLegacyLights,decodeVideoTexture:bt&&y.map.isVideoTexture===!0&&ae.getTransfer(y.map.colorSpace)===de,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Pe,flipSided:y.side===He,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:xt&&y.extensions.derivatives===!0,extensionFragDepth:xt&&y.extensions.fragDepth===!0,extensionDrawBuffers:xt&&y.extensions.drawBuffers===!0,extensionShaderTextureLOD:xt&&y.extensions.shaderTextureLOD===!0,extensionClipCullDistance:xt&&y.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()}}function f(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)M.push(I),M.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(v(M,y),_(M,y),M.push(n.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function v(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function _(y,M){a.disableAll(),M.isWebGL2&&a.enable(0),M.supportsVertexTextures&&a.enable(1),M.instancing&&a.enable(2),M.instancingColor&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.skinning&&a.enable(4),M.morphTargets&&a.enable(5),M.morphNormals&&a.enable(6),M.morphColors&&a.enable(7),M.premultipliedAlpha&&a.enable(8),M.shadowMapEnabled&&a.enable(9),M.useLegacyLights&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),y.push(a.mask)}function E(y){let M=g[y.type],I;if(M){let z=Ln[M];I=Uf.clone(z.uniforms)}else I=y.uniforms;return I}function S(y,M){let I;for(let z=0,G=l.length;z<G;z++){let C=l[z];if(C.cacheKey===M){I=C,++I.usedTimes;break}}return I===void 0&&(I=new Gg(n,M,y,r),l.push(I)),I}function b(y){if(--y.usedTimes===0){let M=l.indexOf(y);l[M]=l[l.length-1],l.pop(),y.destroy()}}function w(y){c.remove(y)}function A(){c.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:E,acquireProgram:S,releaseProgram:b,releaseShaderCache:w,programs:l,dispose:A}}function qg(){let n=new WeakMap;function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function e(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function Yg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function kh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Vh(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,m,g,x,p){let f=n[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:m,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},n[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=m,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=p),t++,f}function a(u,d,m,g,x,p){let f=o(u,d,m,g,x,p);m.transmission>0?i.push(f):m.transparent===!0?s.push(f):e.push(f)}function c(u,d,m,g,x,p){let f=o(u,d,m,g,x,p);m.transmission>0?i.unshift(f):m.transparent===!0?s.unshift(f):e.unshift(f)}function l(u,d){e.length>1&&e.sort(u||Yg),i.length>1&&i.sort(d||kh),s.length>1&&s.sort(d||kh)}function h(){for(let u=t,d=n.length;u<d;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Zg(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Vh,n.set(i,[o])):s>=r.length?(o=new Vh,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function $g(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new _t};break;case"SpotLight":e={position:new L,direction:new L,color:new _t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new _t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new _t,groundColor:new _t};break;case"RectAreaLight":e={color:new _t,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function Jg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}function jg(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Qg(n,t){let e=new $g,i=Jg(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new L);let r=new L,o=new re,a=new re;function c(h,u){let d=0,m=0,g=0;for(let z=0;z<9;z++)s.probe[z].set(0,0,0);let x=0,p=0,f=0,v=0,_=0,E=0,S=0,b=0,w=0,A=0,y=0;h.sort(jg);let M=u===!0?Math.PI:1;for(let z=0,G=h.length;z<G;z++){let C=h[z],B=C.color,D=C.intensity,O=C.distance,F=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)d+=B.r*D*M,m+=B.g*D*M,g+=B.b*D*M;else if(C.isLightProbe){for(let k=0;k<9;k++)s.probe[k].addScaledVector(C.sh.coefficients[k],D);y++}else if(C.isDirectionalLight){let k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity*M),C.castShadow){let X=C.shadow,Z=i.get(C);Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,s.directionalShadow[x]=Z,s.directionalShadowMap[x]=F,s.directionalShadowMatrix[x]=C.shadow.matrix,E++}s.directional[x]=k,x++}else if(C.isSpotLight){let k=e.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(B).multiplyScalar(D*M),k.distance=O,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,s.spot[f]=k;let X=C.shadow;if(C.map&&(s.spotLightMap[w]=C.map,w++,X.updateMatrices(C),C.castShadow&&A++),s.spotLightMatrix[f]=X.matrix,C.castShadow){let Z=i.get(C);Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,s.spotShadow[f]=Z,s.spotShadowMap[f]=F,b++}f++}else if(C.isRectAreaLight){let k=e.get(C);k.color.copy(B).multiplyScalar(D),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),s.rectArea[v]=k,v++}else if(C.isPointLight){let k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity*M),k.distance=C.distance,k.decay=C.decay,C.castShadow){let X=C.shadow,Z=i.get(C);Z.shadowBias=X.bias,Z.shadowNormalBias=X.normalBias,Z.shadowRadius=X.radius,Z.shadowMapSize=X.mapSize,Z.shadowCameraNear=X.camera.near,Z.shadowCameraFar=X.camera.far,s.pointShadow[p]=Z,s.pointShadowMap[p]=F,s.pointShadowMatrix[p]=C.shadow.matrix,S++}s.point[p]=k,p++}else if(C.isHemisphereLight){let k=e.get(C);k.skyColor.copy(C.color).multiplyScalar(D*M),k.groundColor.copy(C.groundColor).multiplyScalar(D*M),s.hemi[_]=k,_++}}v>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ft.LTC_FLOAT_1,s.rectAreaLTC2=ft.LTC_FLOAT_2):(s.rectAreaLTC1=ft.LTC_HALF_1,s.rectAreaLTC2=ft.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ft.LTC_FLOAT_1,s.rectAreaLTC2=ft.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=ft.LTC_HALF_1,s.rectAreaLTC2=ft.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=m,s.ambient[2]=g;let I=s.hash;(I.directionalLength!==x||I.pointLength!==p||I.spotLength!==f||I.rectAreaLength!==v||I.hemiLength!==_||I.numDirectionalShadows!==E||I.numPointShadows!==S||I.numSpotShadows!==b||I.numSpotMaps!==w||I.numLightProbes!==y)&&(s.directional.length=x,s.spot.length=f,s.rectArea.length=v,s.point.length=p,s.hemi.length=_,s.directionalShadow.length=E,s.directionalShadowMap.length=E,s.pointShadow.length=S,s.pointShadowMap.length=S,s.spotShadow.length=b,s.spotShadowMap.length=b,s.directionalShadowMatrix.length=E,s.pointShadowMatrix.length=S,s.spotLightMatrix.length=b+w-A,s.spotLightMap.length=w,s.numSpotLightShadowsWithMaps=A,s.numLightProbes=y,I.directionalLength=x,I.pointLength=p,I.spotLength=f,I.rectAreaLength=v,I.hemiLength=_,I.numDirectionalShadows=E,I.numPointShadows=S,I.numSpotShadows=b,I.numSpotMaps=w,I.numLightProbes=y,s.version=Kg++)}function l(h,u){let d=0,m=0,g=0,x=0,p=0,f=u.matrixWorldInverse;for(let v=0,_=h.length;v<_;v++){let E=h[v];if(E.isDirectionalLight){let S=s.directional[d];S.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(f),d++}else if(E.isSpotLight){let S=s.spot[g];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(f),S.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(f),g++}else if(E.isRectAreaLight){let S=s.rectArea[x];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(f),a.identity(),o.copy(E.matrixWorld),o.premultiply(f),a.extractRotation(o),S.halfWidth.set(E.width*.5,0,0),S.halfHeight.set(0,E.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(E.isPointLight){let S=s.point[m];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(f),m++}else if(E.isHemisphereLight){let S=s.hemi[p];S.direction.setFromMatrixPosition(E.matrixWorld),S.direction.transformDirection(f),p++}}}return{setup:c,setupView:l,state:s}}function Gh(n,t){let e=new Qg(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function o(u){i.push(u)}function a(u){s.push(u)}function c(u){e.setup(i,u)}function l(u){e.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function tx(n,t){let e=new WeakMap;function i(r,o=0){let a=e.get(r),c;return a===void 0?(c=new Gh(n,t),e.set(r,[c])):o>=a.length?(c=new Gh(n,t),a.push(c)):c=a[o],c}function s(){e=new WeakMap}return{get:i,dispose:s}}function ix(n,t,e){let i=new ar,s=new nt,r=new nt,o=new xe,a=new xc({depthPacking:cf}),c=new yc,l={},h=e.maxTextureSize,u={[In]:He,[He]:In,[Pe]:Pe},d=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:ex,fragmentShader:nx}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new Be;g.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new tt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=iu;let f=this.type;this.render=function(b,w,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;let y=n.getRenderTarget(),M=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),z=n.state;z.setBlending(li),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let G=f!==Gn&&this.type===Gn,C=f===Gn&&this.type!==Gn;for(let B=0,D=b.length;B<D;B++){let O=b[B],F=O.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let k=F.getFrameExtents();if(s.multiply(k),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,F.mapSize.y=r.y)),F.map===null||G===!0||C===!0){let Z=this.type!==Gn?{minFilter:nn,magFilter:nn}:{};F.map!==null&&F.map.dispose(),F.map=new $n(s.x,s.y,Z),F.map.texture.name=O.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();let X=F.getViewportCount();for(let Z=0;Z<X;Z++){let K=F.getViewport(Z);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),z.viewport(o),F.updateMatrices(O,Z),i=F.getFrustum(),E(w,A,F.camera,O,this.type)}F.isPointLightShadow!==!0&&this.type===Gn&&v(F,A),F.needsUpdate=!1}f=this.type,p.needsUpdate=!1,n.setRenderTarget(y,M,I)};function v(b,w){let A=t.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new $n(s.x,s.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(w,null,A,d,x,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value=b.mapSize,m.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(w,null,A,m,x,null)}function _(b,w,A,y){let M=null,I=A.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)M=I;else if(M=A.isPointLight===!0?c:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let z=M.uuid,G=w.uuid,C=l[z];C===void 0&&(C={},l[z]=C);let B=C[G];B===void 0&&(B=M.clone(),C[G]=B,w.addEventListener("dispose",S)),M=B}if(M.visible=w.visible,M.wireframe=w.wireframe,y===Gn?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:u[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let z=n.properties.get(M);z.light=A}return M}function E(b,w,A,y,M){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===Gn)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,b.matrixWorld);let G=t.update(b),C=b.material;if(Array.isArray(C)){let B=G.groups;for(let D=0,O=B.length;D<O;D++){let F=B[D],k=C[F.materialIndex];if(k&&k.visible){let X=_(b,k,y,M);b.onBeforeShadow(n,b,w,A,G,X,F),n.renderBufferDirect(A,null,G,X,b,F),b.onAfterShadow(n,b,w,A,G,X,F)}}}else if(C.visible){let B=_(b,C,y,M);b.onBeforeShadow(n,b,w,A,G,B,null),n.renderBufferDirect(A,null,G,B,b,null),b.onAfterShadow(n,b,w,A,G,B,null)}}let z=b.children;for(let G=0,C=z.length;G<C;G++)E(z[G],w,A,y,M)}function S(b){b.target.removeEventListener("dispose",S);for(let A in l){let y=l[A],M=b.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}function sx(n,t,e){let i=e.isWebGL2;function s(){let H=!1,gt=new xe,xt=null,Ot=new xe(0,0,0,0);return{setMask:function(Ut){xt!==Ut&&!H&&(n.colorMask(Ut,Ut,Ut,Ut),xt=Ut)},setLocked:function(Ut){H=Ut},setClear:function(Ut,le,he,Ne,je){je===!0&&(Ut*=Ne,le*=Ne,he*=Ne),gt.set(Ut,le,he,Ne),Ot.equals(gt)===!1&&(n.clearColor(Ut,le,he,Ne),Ot.copy(gt))},reset:function(){H=!1,xt=null,Ot.set(-1,0,0,0)}}}function r(){let H=!1,gt=null,xt=null,Ot=null;return{setTest:function(Ut){Ut?Pt(n.DEPTH_TEST):bt(n.DEPTH_TEST)},setMask:function(Ut){gt!==Ut&&!H&&(n.depthMask(Ut),gt=Ut)},setFunc:function(Ut){if(xt!==Ut){switch(Ut){case Fd:n.depthFunc(n.NEVER);break;case Hd:n.depthFunc(n.ALWAYS);break;case Bd:n.depthFunc(n.LESS);break;case uo:n.depthFunc(n.LEQUAL);break;case zd:n.depthFunc(n.EQUAL);break;case kd:n.depthFunc(n.GEQUAL);break;case Vd:n.depthFunc(n.GREATER);break;case Gd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xt=Ut}},setLocked:function(Ut){H=Ut},setClear:function(Ut){Ot!==Ut&&(n.clearDepth(Ut),Ot=Ut)},reset:function(){H=!1,gt=null,xt=null,Ot=null}}}function o(){let H=!1,gt=null,xt=null,Ot=null,Ut=null,le=null,he=null,Ne=null,je=null;return{setTest:function(ue){H||(ue?Pt(n.STENCIL_TEST):bt(n.STENCIL_TEST))},setMask:function(ue){gt!==ue&&!H&&(n.stencilMask(ue),gt=ue)},setFunc:function(ue,Qe,Pn){(xt!==ue||Ot!==Qe||Ut!==Pn)&&(n.stencilFunc(ue,Qe,Pn),xt=ue,Ot=Qe,Ut=Pn)},setOp:function(ue,Qe,Pn){(le!==ue||he!==Qe||Ne!==Pn)&&(n.stencilOp(ue,Qe,Pn),le=ue,he=Qe,Ne=Pn)},setLocked:function(ue){H=ue},setClear:function(ue){je!==ue&&(n.clearStencil(ue),je=ue)},reset:function(){H=!1,gt=null,xt=null,Ot=null,Ut=null,le=null,he=null,Ne=null,je=null}}}let a=new s,c=new r,l=new o,h=new WeakMap,u=new WeakMap,d={},m={},g=new WeakMap,x=[],p=null,f=!1,v=null,_=null,E=null,S=null,b=null,w=null,A=null,y=new _t(0,0,0),M=0,I=!1,z=null,G=null,C=null,B=null,D=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,k=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(X)[1]),F=k>=1):X.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),F=k>=2);let Z=null,K={},V=n.getParameter(n.SCISSOR_BOX),Y=n.getParameter(n.VIEWPORT),it=new xe().fromArray(V),ut=new xe().fromArray(Y);function ht(H,gt,xt,Ot){let Ut=new Uint8Array(4),le=n.createTexture();n.bindTexture(H,le),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let he=0;he<xt;he++)i&&(H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY)?n.texImage3D(gt,0,n.RGBA,1,1,Ot,0,n.RGBA,n.UNSIGNED_BYTE,Ut):n.texImage2D(gt+he,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ut);return le}let At={};At[n.TEXTURE_2D]=ht(n.TEXTURE_2D,n.TEXTURE_2D,1),At[n.TEXTURE_CUBE_MAP]=ht(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(At[n.TEXTURE_2D_ARRAY]=ht(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),At[n.TEXTURE_3D]=ht(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),Pt(n.DEPTH_TEST),c.setFunc(uo),pt(!1),R(Sl),Pt(n.CULL_FACE),et(li);function Pt(H){d[H]!==!0&&(n.enable(H),d[H]=!0)}function bt(H){d[H]!==!1&&(n.disable(H),d[H]=!1)}function St(H,gt){return m[H]!==gt?(n.bindFramebuffer(H,gt),m[H]=gt,i&&(H===n.DRAW_FRAMEBUFFER&&(m[n.FRAMEBUFFER]=gt),H===n.FRAMEBUFFER&&(m[n.DRAW_FRAMEBUFFER]=gt)),!0):!1}function N(H,gt){let xt=x,Ot=!1;if(H)if(xt=g.get(gt),xt===void 0&&(xt=[],g.set(gt,xt)),H.isWebGLMultipleRenderTargets){let Ut=H.texture;if(xt.length!==Ut.length||xt[0]!==n.COLOR_ATTACHMENT0){for(let le=0,he=Ut.length;le<he;le++)xt[le]=n.COLOR_ATTACHMENT0+le;xt.length=Ut.length,Ot=!0}}else xt[0]!==n.COLOR_ATTACHMENT0&&(xt[0]=n.COLOR_ATTACHMENT0,Ot=!0);else xt[0]!==n.BACK&&(xt[0]=n.BACK,Ot=!0);Ot&&(e.isWebGL2?n.drawBuffers(xt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(xt))}function lt(H){return p!==H?(n.useProgram(H),p=H,!0):!1}let Q={[Ci]:n.FUNC_ADD,[Ed]:n.FUNC_SUBTRACT,[bd]:n.FUNC_REVERSE_SUBTRACT};if(i)Q[Al]=n.MIN,Q[Rl]=n.MAX;else{let H=t.get("EXT_blend_minmax");H!==null&&(Q[Al]=H.MIN_EXT,Q[Rl]=H.MAX_EXT)}let ct={[Sd]:n.ZERO,[wd]:n.ONE,[Td]:n.SRC_COLOR,[ja]:n.SRC_ALPHA,[Id]:n.SRC_ALPHA_SATURATE,[Pd]:n.DST_COLOR,[Rd]:n.DST_ALPHA,[Ad]:n.ONE_MINUS_SRC_COLOR,[Qa]:n.ONE_MINUS_SRC_ALPHA,[Ld]:n.ONE_MINUS_DST_COLOR,[Cd]:n.ONE_MINUS_DST_ALPHA,[Dd]:n.CONSTANT_COLOR,[Ud]:n.ONE_MINUS_CONSTANT_COLOR,[Nd]:n.CONSTANT_ALPHA,[Od]:n.ONE_MINUS_CONSTANT_ALPHA};function et(H,gt,xt,Ot,Ut,le,he,Ne,je,ue){if(H===li){f===!0&&(bt(n.BLEND),f=!1);return}if(f===!1&&(Pt(n.BLEND),f=!0),H!==Md){if(H!==v||ue!==I){if((_!==Ci||b!==Ci)&&(n.blendEquation(n.FUNC_ADD),_=Ci,b=Ci),ue)switch(H){case gs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gn:n.blendFunc(n.ONE,n.ONE);break;case wl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Tl:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case gs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case wl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Tl:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}E=null,S=null,w=null,A=null,y.set(0,0,0),M=0,v=H,I=ue}return}Ut=Ut||gt,le=le||xt,he=he||Ot,(gt!==_||Ut!==b)&&(n.blendEquationSeparate(Q[gt],Q[Ut]),_=gt,b=Ut),(xt!==E||Ot!==S||le!==w||he!==A)&&(n.blendFuncSeparate(ct[xt],ct[Ot],ct[le],ct[he]),E=xt,S=Ot,w=le,A=he),(Ne.equals(y)===!1||je!==M)&&(n.blendColor(Ne.r,Ne.g,Ne.b,je),y.copy(Ne),M=je),v=H,I=!1}function vt(H,gt){H.side===Pe?bt(n.CULL_FACE):Pt(n.CULL_FACE);let xt=H.side===He;gt&&(xt=!xt),pt(xt),H.blending===gs&&H.transparent===!1?et(li):et(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),c.setFunc(H.depthFunc),c.setTest(H.depthTest),c.setMask(H.depthWrite),a.setMask(H.colorWrite);let Ot=H.stencilWrite;l.setTest(Ot),Ot&&(l.setMask(H.stencilWriteMask),l.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),l.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),q(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Pt(n.SAMPLE_ALPHA_TO_COVERAGE):bt(n.SAMPLE_ALPHA_TO_COVERAGE)}function pt(H){z!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),z=H)}function R(H){H!==yd?(Pt(n.CULL_FACE),H!==G&&(H===Sl?n.cullFace(n.BACK):H===_d?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):bt(n.CULL_FACE),G=H}function T(H){H!==C&&(F&&n.lineWidth(H),C=H)}function q(H,gt,xt){H?(Pt(n.POLYGON_OFFSET_FILL),(B!==gt||D!==xt)&&(n.polygonOffset(gt,xt),B=gt,D=xt)):bt(n.POLYGON_OFFSET_FILL)}function at(H){H?Pt(n.SCISSOR_TEST):bt(n.SCISSOR_TEST)}function rt(H){H===void 0&&(H=n.TEXTURE0+O-1),Z!==H&&(n.activeTexture(H),Z=H)}function st(H,gt,xt){xt===void 0&&(Z===null?xt=n.TEXTURE0+O-1:xt=Z);let Ot=K[xt];Ot===void 0&&(Ot={type:void 0,texture:void 0},K[xt]=Ot),(Ot.type!==H||Ot.texture!==gt)&&(Z!==xt&&(n.activeTexture(xt),Z=xt),n.bindTexture(H,gt||At[H]),Ot.type=H,Ot.texture=gt)}function Tt(){let H=K[Z];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function mt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Et(){try{n.compressedTexImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Dt(){try{n.texSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Vt(){try{n.texSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ot(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ie(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Qt(){try{n.texStorage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function zt(){try{n.texStorage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function It(){try{n.texImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function wt(){try{n.texImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Xt(H){it.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),it.copy(H))}function se(H){ut.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),ut.copy(H))}function be(H,gt){let xt=u.get(gt);xt===void 0&&(xt=new WeakMap,u.set(gt,xt));let Ot=xt.get(H);Ot===void 0&&(Ot=n.getUniformBlockIndex(gt,H.name),xt.set(H,Ot))}function $t(H,gt){let Ot=u.get(gt).get(H);h.get(gt)!==Ot&&(n.uniformBlockBinding(gt,Ot,H.__bindingPointIndex),h.set(gt,Ot))}function dt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},Z=null,K={},m={},g=new WeakMap,x=[],p=null,f=!1,v=null,_=null,E=null,S=null,b=null,w=null,A=null,y=new _t(0,0,0),M=0,I=!1,z=null,G=null,C=null,B=null,D=null,it.set(0,0,n.canvas.width,n.canvas.height),ut.set(0,0,n.canvas.width,n.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:Pt,disable:bt,bindFramebuffer:St,drawBuffers:N,useProgram:lt,setBlending:et,setMaterial:vt,setFlipSided:pt,setCullFace:R,setLineWidth:T,setPolygonOffset:q,setScissorTest:at,activeTexture:rt,bindTexture:st,unbindTexture:Tt,compressedTexImage2D:mt,compressedTexImage3D:Et,texImage2D:It,texImage3D:wt,updateUBOMapping:be,uniformBlockBinding:$t,texStorage2D:Qt,texStorage3D:zt,texSubImage2D:Dt,texSubImage3D:Vt,compressedTexSubImage2D:ot,compressedTexSubImage3D:ie,scissor:Xt,viewport:se,reset:dt}}function rx(n,t,e,i,s,r,o){let a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,T){return m?new OffscreenCanvas(R,T):_o("canvas")}function x(R,T,q,at){let rt=1;if((R.width>at||R.height>at)&&(rt=at/Math.max(R.width,R.height)),rt<1||T===!0)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap){let st=T?oc:Math.floor,Tt=st(rt*R.width),mt=st(rt*R.height);u===void 0&&(u=g(Tt,mt));let Et=q?g(Tt,mt):u;return Et.width=Tt,Et.height=mt,Et.getContext("2d").drawImage(R,0,0,Tt,mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+Tt+"x"+mt+")."),Et}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),R;return R}function p(R){return oh(R.width)&&oh(R.height)}function f(R){return a?!1:R.wrapS!==Sn||R.wrapT!==Sn||R.minFilter!==nn&&R.minFilter!==pn}function v(R,T){return R.generateMipmaps&&T&&R.minFilter!==nn&&R.minFilter!==pn}function _(R){n.generateMipmap(R)}function E(R,T,q,at,rt=!1){if(a===!1)return T;if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let st=T;if(T===n.RED&&(q===n.FLOAT&&(st=n.R32F),q===n.HALF_FLOAT&&(st=n.R16F),q===n.UNSIGNED_BYTE&&(st=n.R8)),T===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(st=n.R8UI),q===n.UNSIGNED_SHORT&&(st=n.R16UI),q===n.UNSIGNED_INT&&(st=n.R32UI),q===n.BYTE&&(st=n.R8I),q===n.SHORT&&(st=n.R16I),q===n.INT&&(st=n.R32I)),T===n.RG&&(q===n.FLOAT&&(st=n.RG32F),q===n.HALF_FLOAT&&(st=n.RG16F),q===n.UNSIGNED_BYTE&&(st=n.RG8)),T===n.RGBA){let Tt=rt?mo:ae.getTransfer(at);q===n.FLOAT&&(st=n.RGBA32F),q===n.HALF_FLOAT&&(st=n.RGBA16F),q===n.UNSIGNED_BYTE&&(st=Tt===de?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(st=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(st=n.RGB5_A1)}return(st===n.R16F||st===n.R32F||st===n.RG16F||st===n.RG32F||st===n.RGBA16F||st===n.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function S(R,T,q){return v(R,q)===!0||R.isFramebufferTexture&&R.minFilter!==nn&&R.minFilter!==pn?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function b(R){return R===nn||R===Cl||R===ma?n.NEAREST:n.LINEAR}function w(R){let T=R.target;T.removeEventListener("dispose",w),y(T),T.isVideoTexture&&h.delete(T)}function A(R){let T=R.target;T.removeEventListener("dispose",A),I(T)}function y(R){let T=i.get(R);if(T.__webglInit===void 0)return;let q=R.source,at=d.get(q);if(at){let rt=at[T.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&M(R),Object.keys(at).length===0&&d.delete(q)}i.remove(R)}function M(R){let T=i.get(R);n.deleteTexture(T.__webglTexture);let q=R.source,at=d.get(q);delete at[T.__cacheKey],o.memory.textures--}function I(R){let T=R.texture,q=i.get(R),at=i.get(T);if(at.__webglTexture!==void 0&&(n.deleteTexture(at.__webglTexture),o.memory.textures--),R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(q.__webglFramebuffer[rt]))for(let st=0;st<q.__webglFramebuffer[rt].length;st++)n.deleteFramebuffer(q.__webglFramebuffer[rt][st]);else n.deleteFramebuffer(q.__webglFramebuffer[rt]);q.__webglDepthbuffer&&n.deleteRenderbuffer(q.__webglDepthbuffer[rt])}else{if(Array.isArray(q.__webglFramebuffer))for(let rt=0;rt<q.__webglFramebuffer.length;rt++)n.deleteFramebuffer(q.__webglFramebuffer[rt]);else n.deleteFramebuffer(q.__webglFramebuffer);if(q.__webglDepthbuffer&&n.deleteRenderbuffer(q.__webglDepthbuffer),q.__webglMultisampledFramebuffer&&n.deleteFramebuffer(q.__webglMultisampledFramebuffer),q.__webglColorRenderbuffer)for(let rt=0;rt<q.__webglColorRenderbuffer.length;rt++)q.__webglColorRenderbuffer[rt]&&n.deleteRenderbuffer(q.__webglColorRenderbuffer[rt]);q.__webglDepthRenderbuffer&&n.deleteRenderbuffer(q.__webglDepthRenderbuffer)}if(R.isWebGLMultipleRenderTargets)for(let rt=0,st=T.length;rt<st;rt++){let Tt=i.get(T[rt]);Tt.__webglTexture&&(n.deleteTexture(Tt.__webglTexture),o.memory.textures--),i.remove(T[rt])}i.remove(T),i.remove(R)}let z=0;function G(){z=0}function C(){let R=z;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),z+=1,R}function B(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function D(R,T){let q=i.get(R);if(R.isVideoTexture&&vt(R),R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){let at=R.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{it(q,R,T);return}}e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+T)}function O(R,T){let q=i.get(R);if(R.version>0&&q.__version!==R.version){it(q,R,T);return}e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+T)}function F(R,T){let q=i.get(R);if(R.version>0&&q.__version!==R.version){it(q,R,T);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+T)}function k(R,T){let q=i.get(R);if(R.version>0&&q.__version!==R.version){ut(q,R,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+T)}let X={[fi]:n.REPEAT,[Sn]:n.CLAMP_TO_EDGE,[nc]:n.MIRRORED_REPEAT},Z={[nn]:n.NEAREST,[Cl]:n.NEAREST_MIPMAP_NEAREST,[ma]:n.NEAREST_MIPMAP_LINEAR,[pn]:n.LINEAR,[Kd]:n.LINEAR_MIPMAP_NEAREST,[sr]:n.LINEAR_MIPMAP_LINEAR},K={[hf]:n.NEVER,[gf]:n.ALWAYS,[uf]:n.LESS,[mu]:n.LEQUAL,[df]:n.EQUAL,[mf]:n.GEQUAL,[ff]:n.GREATER,[pf]:n.NOTEQUAL};function V(R,T,q){if(q?(n.texParameteri(R,n.TEXTURE_WRAP_S,X[T.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,X[T.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,X[T.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Z[T.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Z[T.minFilter])):(n.texParameteri(R,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(R,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(T.wrapS!==Sn||T.wrapT!==Sn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(R,n.TEXTURE_MAG_FILTER,b(T.magFilter)),n.texParameteri(R,n.TEXTURE_MIN_FILTER,b(T.minFilter)),T.minFilter!==nn&&T.minFilter!==pn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),T.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,K[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let at=t.get("EXT_texture_filter_anisotropic");if(T.magFilter===nn||T.minFilter!==ma&&T.minFilter!==sr||T.type===ci&&t.has("OES_texture_float_linear")===!1||a===!1&&T.type===rr&&t.has("OES_texture_half_float_linear")===!1)return;(T.anisotropy>1||i.get(T).__currentAnisotropy)&&(n.texParameterf(R,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy)}}function Y(R,T){let q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",w));let at=T.source,rt=d.get(at);rt===void 0&&(rt={},d.set(at,rt));let st=B(T);if(st!==R.__cacheKey){rt[st]===void 0&&(rt[st]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),rt[st].usedTimes++;let Tt=rt[R.__cacheKey];Tt!==void 0&&(rt[R.__cacheKey].usedTimes--,Tt.usedTimes===0&&M(T)),R.__cacheKey=st,R.__webglTexture=rt[st].texture}return q}function it(R,T,q){let at=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(at=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(at=n.TEXTURE_3D);let rt=Y(R,T),st=T.source;e.bindTexture(at,R.__webglTexture,n.TEXTURE0+q);let Tt=i.get(st);if(st.version!==Tt.__version||rt===!0){e.activeTexture(n.TEXTURE0+q);let mt=ae.getPrimaries(ae.workingColorSpace),Et=T.colorSpace===mn?null:ae.getPrimaries(T.colorSpace),Dt=T.colorSpace===mn||mt===Et?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let Vt=f(T)&&p(T.image)===!1,ot=x(T.image,Vt,!1,s.maxTextureSize);ot=pt(T,ot);let ie=p(ot)||a,Qt=r.convert(T.format,T.colorSpace),zt=r.convert(T.type),It=E(T.internalFormat,Qt,zt,T.colorSpace,T.isVideoTexture);V(at,T,ie);let wt,Xt=T.mipmaps,se=a&&T.isVideoTexture!==!0&&It!==du,be=Tt.__version===void 0||rt===!0,$t=S(T,ot,ie);if(T.isDepthTexture)It=n.DEPTH_COMPONENT,a?T.type===ci?It=n.DEPTH_COMPONENT32F:T.type===ai?It=n.DEPTH_COMPONENT24:T.type===Ii?It=n.DEPTH24_STENCIL8:It=n.DEPTH_COMPONENT16:T.type===ci&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),T.format===Di&&It===n.DEPTH_COMPONENT&&T.type!==Gc&&T.type!==ai&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),T.type=ai,zt=r.convert(T.type)),T.format===Ms&&It===n.DEPTH_COMPONENT&&(It=n.DEPTH_STENCIL,T.type!==Ii&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),T.type=Ii,zt=r.convert(T.type))),be&&(se?e.texStorage2D(n.TEXTURE_2D,1,It,ot.width,ot.height):e.texImage2D(n.TEXTURE_2D,0,It,ot.width,ot.height,0,Qt,zt,null));else if(T.isDataTexture)if(Xt.length>0&&ie){se&&be&&e.texStorage2D(n.TEXTURE_2D,$t,It,Xt[0].width,Xt[0].height);for(let dt=0,H=Xt.length;dt<H;dt++)wt=Xt[dt],se?e.texSubImage2D(n.TEXTURE_2D,dt,0,0,wt.width,wt.height,Qt,zt,wt.data):e.texImage2D(n.TEXTURE_2D,dt,It,wt.width,wt.height,0,Qt,zt,wt.data);T.generateMipmaps=!1}else se?(be&&e.texStorage2D(n.TEXTURE_2D,$t,It,ot.width,ot.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,ot.width,ot.height,Qt,zt,ot.data)):e.texImage2D(n.TEXTURE_2D,0,It,ot.width,ot.height,0,Qt,zt,ot.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){se&&be&&e.texStorage3D(n.TEXTURE_2D_ARRAY,$t,It,Xt[0].width,Xt[0].height,ot.depth);for(let dt=0,H=Xt.length;dt<H;dt++)wt=Xt[dt],T.format!==wn?Qt!==null?se?e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,wt.width,wt.height,ot.depth,Qt,wt.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,dt,It,wt.width,wt.height,ot.depth,0,wt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?e.texSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,wt.width,wt.height,ot.depth,Qt,zt,wt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,dt,It,wt.width,wt.height,ot.depth,0,Qt,zt,wt.data)}else{se&&be&&e.texStorage2D(n.TEXTURE_2D,$t,It,Xt[0].width,Xt[0].height);for(let dt=0,H=Xt.length;dt<H;dt++)wt=Xt[dt],T.format!==wn?Qt!==null?se?e.compressedTexSubImage2D(n.TEXTURE_2D,dt,0,0,wt.width,wt.height,Qt,wt.data):e.compressedTexImage2D(n.TEXTURE_2D,dt,It,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?e.texSubImage2D(n.TEXTURE_2D,dt,0,0,wt.width,wt.height,Qt,zt,wt.data):e.texImage2D(n.TEXTURE_2D,dt,It,wt.width,wt.height,0,Qt,zt,wt.data)}else if(T.isDataArrayTexture)se?(be&&e.texStorage3D(n.TEXTURE_2D_ARRAY,$t,It,ot.width,ot.height,ot.depth),e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,Qt,zt,ot.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,It,ot.width,ot.height,ot.depth,0,Qt,zt,ot.data);else if(T.isData3DTexture)se?(be&&e.texStorage3D(n.TEXTURE_3D,$t,It,ot.width,ot.height,ot.depth),e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,Qt,zt,ot.data)):e.texImage3D(n.TEXTURE_3D,0,It,ot.width,ot.height,ot.depth,0,Qt,zt,ot.data);else if(T.isFramebufferTexture){if(be)if(se)e.texStorage2D(n.TEXTURE_2D,$t,It,ot.width,ot.height);else{let dt=ot.width,H=ot.height;for(let gt=0;gt<$t;gt++)e.texImage2D(n.TEXTURE_2D,gt,It,dt,H,0,Qt,zt,null),dt>>=1,H>>=1}}else if(Xt.length>0&&ie){se&&be&&e.texStorage2D(n.TEXTURE_2D,$t,It,Xt[0].width,Xt[0].height);for(let dt=0,H=Xt.length;dt<H;dt++)wt=Xt[dt],se?e.texSubImage2D(n.TEXTURE_2D,dt,0,0,Qt,zt,wt):e.texImage2D(n.TEXTURE_2D,dt,It,Qt,zt,wt);T.generateMipmaps=!1}else se?(be&&e.texStorage2D(n.TEXTURE_2D,$t,It,ot.width,ot.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,Qt,zt,ot)):e.texImage2D(n.TEXTURE_2D,0,It,Qt,zt,ot);v(T,ie)&&_(at),Tt.__version=st.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function ut(R,T,q){if(T.image.length!==6)return;let at=Y(R,T),rt=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+q);let st=i.get(rt);if(rt.version!==st.__version||at===!0){e.activeTexture(n.TEXTURE0+q);let Tt=ae.getPrimaries(ae.workingColorSpace),mt=T.colorSpace===mn?null:ae.getPrimaries(T.colorSpace),Et=T.colorSpace===mn||Tt===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let Dt=T.isCompressedTexture||T.image[0].isCompressedTexture,Vt=T.image[0]&&T.image[0].isDataTexture,ot=[];for(let dt=0;dt<6;dt++)!Dt&&!Vt?ot[dt]=x(T.image[dt],!1,!0,s.maxCubemapSize):ot[dt]=Vt?T.image[dt].image:T.image[dt],ot[dt]=pt(T,ot[dt]);let ie=ot[0],Qt=p(ie)||a,zt=r.convert(T.format,T.colorSpace),It=r.convert(T.type),wt=E(T.internalFormat,zt,It,T.colorSpace),Xt=a&&T.isVideoTexture!==!0,se=st.__version===void 0||at===!0,be=S(T,ie,Qt);V(n.TEXTURE_CUBE_MAP,T,Qt);let $t;if(Dt){Xt&&se&&e.texStorage2D(n.TEXTURE_CUBE_MAP,be,wt,ie.width,ie.height);for(let dt=0;dt<6;dt++){$t=ot[dt].mipmaps;for(let H=0;H<$t.length;H++){let gt=$t[H];T.format!==wn?zt!==null?Xt?e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,H,0,0,gt.width,gt.height,zt,gt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,H,wt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,H,0,0,gt.width,gt.height,zt,It,gt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,H,wt,gt.width,gt.height,0,zt,It,gt.data)}}}else{$t=T.mipmaps,Xt&&se&&($t.length>0&&be++,e.texStorage2D(n.TEXTURE_CUBE_MAP,be,wt,ot[0].width,ot[0].height));for(let dt=0;dt<6;dt++)if(Vt){Xt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,ot[dt].width,ot[dt].height,zt,It,ot[dt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,wt,ot[dt].width,ot[dt].height,0,zt,It,ot[dt].data);for(let H=0;H<$t.length;H++){let xt=$t[H].image[dt].image;Xt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,H+1,0,0,xt.width,xt.height,zt,It,xt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,H+1,wt,xt.width,xt.height,0,zt,It,xt.data)}}else{Xt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,zt,It,ot[dt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,wt,zt,It,ot[dt]);for(let H=0;H<$t.length;H++){let gt=$t[H];Xt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,H+1,0,0,zt,It,gt.image[dt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,H+1,wt,zt,It,gt.image[dt])}}}v(T,Qt)&&_(n.TEXTURE_CUBE_MAP),st.__version=rt.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function ht(R,T,q,at,rt,st){let Tt=r.convert(q.format,q.colorSpace),mt=r.convert(q.type),Et=E(q.internalFormat,Tt,mt,q.colorSpace);if(!i.get(T).__hasExternalTextures){let Vt=Math.max(1,T.width>>st),ot=Math.max(1,T.height>>st);rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?e.texImage3D(rt,st,Et,Vt,ot,T.depth,0,Tt,mt,null):e.texImage2D(rt,st,Et,Vt,ot,0,Tt,mt,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),et(T)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,rt,i.get(q).__webglTexture,0,ct(T)):(rt===n.TEXTURE_2D||rt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,at,rt,i.get(q).__webglTexture,st),e.bindFramebuffer(n.FRAMEBUFFER,null)}function At(R,T,q){if(n.bindRenderbuffer(n.RENDERBUFFER,R),T.depthBuffer&&!T.stencilBuffer){let at=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(q||et(T)){let rt=T.depthTexture;rt&&rt.isDepthTexture&&(rt.type===ci?at=n.DEPTH_COMPONENT32F:rt.type===ai&&(at=n.DEPTH_COMPONENT24));let st=ct(T);et(T)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,st,at,T.width,T.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,st,at,T.width,T.height)}else n.renderbufferStorage(n.RENDERBUFFER,at,T.width,T.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,R)}else if(T.depthBuffer&&T.stencilBuffer){let at=ct(T);q&&et(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,at,n.DEPTH24_STENCIL8,T.width,T.height):et(T)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at,n.DEPTH24_STENCIL8,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,R)}else{let at=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let rt=0;rt<at.length;rt++){let st=at[rt],Tt=r.convert(st.format,st.colorSpace),mt=r.convert(st.type),Et=E(st.internalFormat,Tt,mt,st.colorSpace),Dt=ct(T);q&&et(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt,Et,T.width,T.height):et(T)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Dt,Et,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Et,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pt(R,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(T.depthTexture).__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),D(T.depthTexture,0);let at=i.get(T.depthTexture).__webglTexture,rt=ct(T);if(T.depthTexture.format===Di)et(T)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0);else if(T.depthTexture.format===Ms)et(T)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function bt(R){let T=i.get(R),q=R.isWebGLCubeRenderTarget===!0;if(R.depthTexture&&!T.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");Pt(T.__webglFramebuffer,R)}else if(q){T.__webglDepthbuffer=[];for(let at=0;at<6;at++)e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[at]),T.__webglDepthbuffer[at]=n.createRenderbuffer(),At(T.__webglDepthbuffer[at],R,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer=n.createRenderbuffer(),At(T.__webglDepthbuffer,R,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function St(R,T,q){let at=i.get(R);T!==void 0&&ht(at.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&bt(R)}function N(R){let T=R.texture,q=i.get(R),at=i.get(T);R.addEventListener("dispose",A),R.isWebGLMultipleRenderTargets!==!0&&(at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture()),at.__version=T.version,o.memory.textures++);let rt=R.isWebGLCubeRenderTarget===!0,st=R.isWebGLMultipleRenderTargets===!0,Tt=p(R)||a;if(rt){q.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(a&&T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer[mt]=[];for(let Et=0;Et<T.mipmaps.length;Et++)q.__webglFramebuffer[mt][Et]=n.createFramebuffer()}else q.__webglFramebuffer[mt]=n.createFramebuffer()}else{if(a&&T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer=[];for(let mt=0;mt<T.mipmaps.length;mt++)q.__webglFramebuffer[mt]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(st)if(s.drawBuffers){let mt=R.texture;for(let Et=0,Dt=mt.length;Et<Dt;Et++){let Vt=i.get(mt[Et]);Vt.__webglTexture===void 0&&(Vt.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&R.samples>0&&et(R)===!1){let mt=st?T:[T];q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Et=0;Et<mt.length;Et++){let Dt=mt[Et];q.__webglColorRenderbuffer[Et]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[Et]);let Vt=r.convert(Dt.format,Dt.colorSpace),ot=r.convert(Dt.type),ie=E(Dt.internalFormat,Vt,ot,Dt.colorSpace,R.isXRRenderTarget===!0),Qt=ct(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Qt,ie,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,q.__webglColorRenderbuffer[Et])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),At(q.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(rt){e.bindTexture(n.TEXTURE_CUBE_MAP,at.__webglTexture),V(n.TEXTURE_CUBE_MAP,T,Tt);for(let mt=0;mt<6;mt++)if(a&&T.mipmaps&&T.mipmaps.length>0)for(let Et=0;Et<T.mipmaps.length;Et++)ht(q.__webglFramebuffer[mt][Et],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Et);else ht(q.__webglFramebuffer[mt],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);v(T,Tt)&&_(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(st){let mt=R.texture;for(let Et=0,Dt=mt.length;Et<Dt;Et++){let Vt=mt[Et],ot=i.get(Vt);e.bindTexture(n.TEXTURE_2D,ot.__webglTexture),V(n.TEXTURE_2D,Vt,Tt),ht(q.__webglFramebuffer,R,Vt,n.COLOR_ATTACHMENT0+Et,n.TEXTURE_2D,0),v(Vt,Tt)&&_(n.TEXTURE_2D)}e.unbindTexture()}else{let mt=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(a?mt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(mt,at.__webglTexture),V(mt,T,Tt),a&&T.mipmaps&&T.mipmaps.length>0)for(let Et=0;Et<T.mipmaps.length;Et++)ht(q.__webglFramebuffer[Et],R,T,n.COLOR_ATTACHMENT0,mt,Et);else ht(q.__webglFramebuffer,R,T,n.COLOR_ATTACHMENT0,mt,0);v(T,Tt)&&_(mt),e.unbindTexture()}R.depthBuffer&&bt(R)}function lt(R){let T=p(R)||a,q=R.isWebGLMultipleRenderTargets===!0?R.texture:[R.texture];for(let at=0,rt=q.length;at<rt;at++){let st=q[at];if(v(st,T)){let Tt=R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,mt=i.get(st).__webglTexture;e.bindTexture(Tt,mt),_(Tt),e.unbindTexture()}}}function Q(R){if(a&&R.samples>0&&et(R)===!1){let T=R.isWebGLMultipleRenderTargets?R.texture:[R.texture],q=R.width,at=R.height,rt=n.COLOR_BUFFER_BIT,st=[],Tt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=i.get(R),Et=R.isWebGLMultipleRenderTargets===!0;if(Et)for(let Dt=0;Dt<T.length;Dt++)e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let Dt=0;Dt<T.length;Dt++){st.push(n.COLOR_ATTACHMENT0+Dt),R.depthBuffer&&st.push(Tt);let Vt=mt.__ignoreDepthValues!==void 0?mt.__ignoreDepthValues:!1;if(Vt===!1&&(R.depthBuffer&&(rt|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&(rt|=n.STENCIL_BUFFER_BIT)),Et&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,mt.__webglColorRenderbuffer[Dt]),Vt===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Tt]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Tt])),Et){let ot=i.get(T[Dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ot,0)}n.blitFramebuffer(0,0,q,at,0,0,q,at,rt,n.NEAREST),l&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,st)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Et)for(let Dt=0;Dt<T.length;Dt++){e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,mt.__webglColorRenderbuffer[Dt]);let Vt=i.get(T[Dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,Vt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}}function ct(R){return Math.min(s.maxSamples,R.samples)}function et(R){let T=i.get(R);return a&&R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function vt(R){let T=o.render.frame;h.get(R)!==T&&(h.set(R,T),R.update())}function pt(R,T){let q=R.colorSpace,at=R.format,rt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||R.format===sc||q!==Zn&&q!==mn&&(ae.getTransfer(q)===de?a===!1?t.has("EXT_sRGB")===!0&&at===wn?(R.format=sc,R.minFilter=pn,R.generateMipmaps=!1):T=vo.sRGBToLinear(T):(at!==wn||rt!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),T}this.allocateTextureUnit=C,this.resetTextureUnits=G,this.setTexture2D=D,this.setTexture2DArray=O,this.setTexture3D=F,this.setTextureCube=k,this.rebindTextures=St,this.setupRenderTarget=N,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=et}function ox(n,t,e){let i=e.isWebGL2;function s(r,o=mn){let a,c=ae.getTransfer(o);if(r===ui)return n.UNSIGNED_BYTE;if(r===au)return n.UNSIGNED_SHORT_4_4_4_4;if(r===cu)return n.UNSIGNED_SHORT_5_5_5_1;if(r===jd)return n.BYTE;if(r===Qd)return n.SHORT;if(r===Gc)return n.UNSIGNED_SHORT;if(r===ou)return n.INT;if(r===ai)return n.UNSIGNED_INT;if(r===ci)return n.FLOAT;if(r===rr)return i?n.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===tf)return n.ALPHA;if(r===wn)return n.RGBA;if(r===ef)return n.LUMINANCE;if(r===nf)return n.LUMINANCE_ALPHA;if(r===Di)return n.DEPTH_COMPONENT;if(r===Ms)return n.DEPTH_STENCIL;if(r===sc)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===sf)return n.RED;if(r===lu)return n.RED_INTEGER;if(r===rf)return n.RG;if(r===hu)return n.RG_INTEGER;if(r===uu)return n.RGBA_INTEGER;if(r===ga||r===xa||r===ya||r===_a)if(c===de)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===ga)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===xa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ya)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===_a)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===ga)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===xa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ya)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===_a)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Pl||r===Ll||r===Il||r===Dl)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Pl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Ll)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Il)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Dl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===du)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Ul||r===Nl)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Ul)return c===de?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Nl)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Ol||r===Fl||r===Hl||r===Bl||r===zl||r===kl||r===Vl||r===Gl||r===Wl||r===Xl||r===ql||r===Yl||r===Zl||r===$l)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Ol)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Fl)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Hl)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Bl)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===zl)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===kl)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Vl)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Gl)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Wl)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Xl)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===ql)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Yl)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Zl)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===$l)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===va||r===Jl||r===Kl)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===va)return c===de?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Jl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Kl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===of||r===jl||r===Ql||r===th)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===va)return a.COMPRESSED_RED_RGTC1_EXT;if(r===jl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ql)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===th)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ii?i?n.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}function cx(n,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function i(p,f){f.color.getRGB(p.fogColor.value,yu(n)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,v,_,E){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),u(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f)):f.isMeshStandardMaterial?(r(p,f),d(p,f),f.isMeshPhysicalMaterial&&m(p,f,E)):f.isMeshMatcapMaterial?(r(p,f),g(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),x(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?c(p,f,v,_):f.isSpriteMaterial?l(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===He&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===He&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let v=t.get(f).envMap;if(v&&(p.envMap.value=v,p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap){p.lightMap.value=f.lightMap;let _=n._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=f.lightMapIntensity*_,e(f.lightMap,p.lightMapTransform)}f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function c(p,f,v,_){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*v,p.scale.value=_*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function l(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function u(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function d(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),t.get(f).envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,v){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===He&&p.clearcoatNormalScale.value.negate())),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,f){f.matcap&&(p.matcap.value=f.matcap)}function x(p,f){let v=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function lx(n,t,e,i){let s={},r={},o=[],a=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(v,_){let E=_.program;i.uniformBlockBinding(v,E)}function l(v,_){let E=s[v.id];E===void 0&&(g(v),E=h(v),s[v.id]=E,v.addEventListener("dispose",p));let S=_.program;i.updateUBOMapping(v,S);let b=t.render.frame;r[v.id]!==b&&(d(v),r[v.id]=b)}function h(v){let _=u();v.__bindingPointIndex=_;let E=n.createBuffer(),S=v.__size,b=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,S,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,E),E}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let _=s[v.id],E=v.uniforms,S=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let b=0,w=E.length;b<w;b++){let A=Array.isArray(E[b])?E[b]:[E[b]];for(let y=0,M=A.length;y<M;y++){let I=A[y];if(m(I,b,y,S)===!0){let z=I.__offset,G=Array.isArray(I.value)?I.value:[I.value],C=0;for(let B=0;B<G.length;B++){let D=G[B],O=x(D);typeof D=="number"||typeof D=="boolean"?(I.__data[0]=D,n.bufferSubData(n.UNIFORM_BUFFER,z+C,I.__data)):D.isMatrix3?(I.__data[0]=D.elements[0],I.__data[1]=D.elements[1],I.__data[2]=D.elements[2],I.__data[3]=0,I.__data[4]=D.elements[3],I.__data[5]=D.elements[4],I.__data[6]=D.elements[5],I.__data[7]=0,I.__data[8]=D.elements[6],I.__data[9]=D.elements[7],I.__data[10]=D.elements[8],I.__data[11]=0):(D.toArray(I.__data,C),C+=O.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(v,_,E,S){let b=v.value,w=_+"_"+E;if(S[w]===void 0)return typeof b=="number"||typeof b=="boolean"?S[w]=b:S[w]=b.clone(),!0;{let A=S[w];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return S[w]=b,!0}else if(A.equals(b)===!1)return A.copy(b),!0}return!1}function g(v){let _=v.uniforms,E=0,S=16;for(let w=0,A=_.length;w<A;w++){let y=Array.isArray(_[w])?_[w]:[_[w]];for(let M=0,I=y.length;M<I;M++){let z=y[M],G=Array.isArray(z.value)?z.value:[z.value];for(let C=0,B=G.length;C<B;C++){let D=G[C],O=x(D),F=E%S;F!==0&&S-F<O.boundary&&(E+=S-F),z.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=E,E+=O.storage}}}let b=E%S;return b>0&&(E+=S-b),v.__size=E,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function p(v){let _=v.target;_.removeEventListener("dispose",p);let E=o.indexOf(_.__bindingPointIndex);o.splice(E,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function f(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}function ro(n,t,e,i,s,r){us.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?($s.x=r*us.x-s*us.y,$s.y=s*us.x+r*us.y):$s.copy(us),n.copy(t),n.x+=$s.x,n.y+=$s.y,n.applyMatrix4(wu)}function qc(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,m=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,m*=h,s(o,a,d,m)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}function Zh(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function ux(n,t){let e=1-n;return e*e*t}function dx(n,t){return 2*(1-n)*n*t}function fx(n,t){return n*n*t}function nr(n,t,e,i){return ux(n,t)+dx(n,e)+fx(n,i)}function px(n,t){let e=1-n;return e*e*e*t}function mx(n,t){let e=1-n;return 3*e*e*n*t}function gx(n,t){return 3*(1-n)*n*n*t}function xx(n,t){return n*n*n*t}function ir(n,t,e,i,s){return px(n,t)+mx(n,e)+gx(n,i)+xx(n,s)}function Tu(n,t,e,i,s){let r,o;if(s===Ux(n,t,e,i)>0)for(r=t;r<e;r+=i)o=$h(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=$h(r,n[r],n[r+1],o);return o&&Xo(o,o.next)&&(pr(o),o=o.next),o}function zi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Xo(e,e.next)||Me(e.prev,e,e.next)===0)){if(pr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function dr(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Rx(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?vx(n,i,s,r):_x(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),pr(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Mx(zi(n),t,e),dr(n,t,e,i,s,r,2)):o===2&&Ex(n,t,e,i,s,r):dr(zi(n),t,e,i,s,r,1);break}}}function _x(n){let t=n.prev,e=n,i=n.next;if(Me(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,m=a>c?a>l?a:l:c>l?c:l,g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=m&&ms(s,a,r,c,o,l,g.x,g.y)&&Me(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function vx(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Me(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,m=a<c?a<l?a:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,x=a>c?a>l?a:l:c>l?c:l,p=h>u?h>d?h:d:u>d?u:d,f=Ac(m,g,t,e,i),v=Ac(x,p,t,e,i),_=n.prevZ,E=n.nextZ;for(;_&&_.z>=f&&E&&E.z<=v;){if(_.x>=m&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&ms(a,h,c,u,l,d,_.x,_.y)&&Me(_.prev,_,_.next)>=0||(_=_.prevZ,E.x>=m&&E.x<=x&&E.y>=g&&E.y<=p&&E!==s&&E!==o&&ms(a,h,c,u,l,d,E.x,E.y)&&Me(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;_&&_.z>=f;){if(_.x>=m&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&ms(a,h,c,u,l,d,_.x,_.y)&&Me(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;E&&E.z<=v;){if(E.x>=m&&E.x<=x&&E.y>=g&&E.y<=p&&E!==s&&E!==o&&ms(a,h,c,u,l,d,E.x,E.y)&&Me(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function Mx(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Xo(s,r)&&Au(s,i,i.next,r)&&fr(s,r)&&fr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),pr(i),pr(i.next),i=n=r),i=i.next}while(i!==n);return zi(i)}function Ex(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Lx(o,a)){let c=Ru(o,a);o=zi(o,o.next),c=zi(c,c.next),dr(o,t,e,i,s,r,0),dr(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function bx(n,t,e,i){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=Tu(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(Px(l));for(s.sort(Sx),r=0;r<s.length;r++)e=wx(s[r],e);return e}function Sx(n,t){return n.x-t.x}function wx(n,t){let e=Tx(n,t);if(!e)return t;let i=Ru(e,n);return zi(i,i.next),zi(e,e.next)}function Tx(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>i&&(i=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&ms(o<l?r:i,o,c,l,o<l?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),fr(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Ax(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function Ax(n,t){return Me(n.prev,n,t.prev)<0&&Me(t.next,n,n.next)<0}function Rx(n,t,e,i){let s=n;do s.z===0&&(s.z=Ac(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Cx(s)}function Cx(n){let t,e,i,s,r,o,a,c,l=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<l&&(a++,i=i.nextZ,!!i);t++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,l*=2}while(o>1);return n}function Ac(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Px(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function ms(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Lx(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Ix(n,t)&&(fr(n,t)&&fr(t,n)&&Dx(n,t)&&(Me(n.prev,n,t.prev)||Me(n,t.prev,t))||Xo(n,t)&&Me(n.prev,n,n.next)>0&&Me(t.prev,t,t.next)>0)}function Me(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Xo(n,t){return n.x===t.x&&n.y===t.y}function Au(n,t,e,i){let s=lo(Me(n,t,e)),r=lo(Me(n,t,i)),o=lo(Me(e,i,n)),a=lo(Me(e,i,t));return!!(s!==r&&o!==a||s===0&&co(n,e,t)||r===0&&co(n,i,t)||o===0&&co(e,n,i)||a===0&&co(e,t,i))}function co(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function lo(n){return n>0?1:n<0?-1:0}function Ix(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Au(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function fr(n,t){return Me(n.prev,n,n.next)<0?Me(n,t,n.next)>=0&&Me(n,n.prev,t)>=0:Me(n,t,n.prev)<0||Me(n,n.next,t)<0}function Dx(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Ru(n,t){let e=new Rc(n.i,n.x,n.y),i=new Rc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function $h(n,t,e,i){let s=new Rc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function pr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Rc(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ux(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}function Jh(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Kh(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}function Ox(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function Fx(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}function ho(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Hx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function eu(){return(typeof performance=="undefined"?Date:performance).now()}function nu(n,t){return n.distance-t.distance}function kc(n,t,e,i){if(n.layers.test(t.layers)&&n.raycast(t,e),i===!0){let s=n.children;for(let r=0,o=s.length;r<o;r++)kc(s[r],t,e,!0)}}var yd,Sl,_d,iu,vd,Gn,In,He,Pe,li,gs,gn,wl,Tl,Md,Ci,Ed,bd,Al,Rl,Sd,wd,Td,Ad,ja,Qa,Rd,Cd,Pd,Ld,Id,Dd,Ud,Nd,Od,Fd,Hd,Bd,uo,zd,kd,Vd,Gd,su,Wd,Xd,hi,qd,Yd,Zd,Vc,$d,Jd,ru,_s,vs,tc,ec,Vo,fi,Sn,nc,nn,Cl,ma,pn,Kd,sr,ui,jd,Qd,Gc,ou,ai,ci,rr,au,cu,Ii,tf,wn,ef,nf,Di,Ms,sf,lu,rf,hu,uu,ga,xa,ya,_a,Pl,Ll,Il,Dl,du,Ul,Nl,Ol,Fl,Hl,Bl,zl,kl,Vl,Gl,Wl,Xl,ql,Yl,Zl,$l,va,Jl,Kl,of,jl,Ql,th,fo,po,Ma,eh,nh,ih,fu,Ui,af,cf,pu,lf,mn,fe,Zn,Wc,Go,mo,de,go,xo,qi,sh,hf,uf,df,mu,ff,pf,mf,gf,ic,rh,sc,qn,yo,pi,qe,Ea,rc,nt,Kt,Sa,ah,ch,lh,Nr,_f,ae,Yi,vo,vf,Mo,Mf,xn,xe,ac,$n,Eo,cc,Tn,L,Aa,hh,Jn,Hn,Mn,Or,Zi,$i,Ji,ni,ii,Si,Ws,Fr,Hr,wi,Ef,Xs,Ca,Ni,Bn,Pa,Br,si,La,zr,Ia,bo,re,Ki,En,bf,Sf,ri,kr,ln,uh,dh,So,or,wf,fh,ji,zn,Vr,qs,Tf,Af,ph,mh,gh,Rf,Cf,$e,bn,kn,Da,Vn,Qi,ts,xh,Ua,Na,Oa,Gr,Li,xu,oi,Wr,_t,Ye,Pf,mi,we,Ce,Xr,Ge,wo,To,jt,Lf,fn,Ha,es,hn,Ys,Fe,Be,yh,Ti,qr,_h,ns,is,ss,Ba,Yr,Zr,$r,Jr,vh,Mh,Eh,Kr,jr,tt,Le,Uf,Nf,Of,sn,Ao,Ze,rs,os,lc,Ro,hc,za,Ff,Hf,Wn,Ai,to,ar,Ae,zf,kf,Vf,Gf,Wf,Xf,qf,Yf,Zf,$f,Jf,Kf,jf,Qf,tp,ep,np,ip,sp,rp,op,ap,cp,lp,hp,up,dp,fp,pp,mp,gp,xp,yp,_p,vp,Mp,Ep,bp,Sp,wp,Tp,Ap,Rp,Cp,Pp,Lp,Ip,Dp,Up,Np,Op,Fp,Hp,Bp,zp,kp,Vp,Gp,Wp,Xp,qp,Yp,Zp,$p,Jp,Kp,jp,Qp,tm,em,nm,im,sm,rm,om,am,cm,lm,hm,um,dm,fm,pm,mm,gm,xm,ym,_m,vm,Mm,Em,bm,Sm,wm,Tm,Am,Rm,Cm,Pm,Lm,Im,Dm,Um,Nm,Om,Fm,Hm,Bm,zm,km,Vm,Gm,Wm,Xm,qm,Ym,Zm,$m,Jm,Km,jm,Qm,t0,e0,n0,i0,s0,r0,o0,a0,c0,l0,h0,u0,d0,f0,p0,m0,g0,x0,y0,qt,ft,Ln,eo,bs,fs,bh,Pi,ka,Sh,Va,Ga,Wa,Ri,as,wh,Ss,Co,vu,Mu,Eu,bu,Su,Ch,Ph,Lh,Ih,Dh,uc,dc,fc,Xa,ys,bg,Sg,Dg,Ug,Og,Wg,mc,gc,Kg,xc,yc,ex,nx,_c,te,ax,er,vc,Oi,Mc,Kn,Fi,Ec,tn,Po,Hi,cs,Zs,ls,hs,us,$s,wu,io,Js,so,Wh,qa,Xh,ws,Lo,ds,qh,oo,Yh,hx,Ks,js,cr,Dn,yn,lr,bc,ao,Ya,Za,$a,Ts,Io,Sc,Do,wc,Uo,No,Bi,Oo,Tc,gi,We,hr,As,Ue,ur,Fo,xi,yx,di,mr,Nx,Rs,ki,gr,Ho,un,jn,xr,ne,Cs,Cc,Pc,Lc,An,Vi,Ic,Dc,Uc,yr,Gi,Nc,Oc,Bx,Fc,_r,Ps,Ja,jh,Qh,Bo,tu,Qs,Ka,Hc,ze,Bc,Ls,zo,Yc,zx,Zc,kx,Vx,Gx,Wx,Xx,qx,Yx,zc,ge,Oy,ko,qo=pa(()=>{yd=0,Sl=1,_d=2,iu=1,vd=2,Gn=3,In=0,He=1,Pe=2,li=0,gs=1,gn=2,wl=3,Tl=4,Md=5,Ci=100,Ed=101,bd=102,Al=103,Rl=104,Sd=200,wd=201,Td=202,Ad=203,ja=204,Qa=205,Rd=206,Cd=207,Pd=208,Ld=209,Id=210,Dd=211,Ud=212,Nd=213,Od=214,Fd=0,Hd=1,Bd=2,uo=3,zd=4,kd=5,Vd=6,Gd=7,su=0,Wd=1,Xd=2,hi=0,qd=1,Yd=2,Zd=3,Vc=4,$d=5,Jd=6,ru=300,_s=301,vs=302,tc=303,ec=304,Vo=306,fi=1e3,Sn=1001,nc=1002,nn=1003,Cl=1004,ma=1005,pn=1006,Kd=1007,sr=1008,ui=1009,jd=1010,Qd=1011,Gc=1012,ou=1013,ai=1014,ci=1015,rr=1016,au=1017,cu=1018,Ii=1020,tf=1021,wn=1023,ef=1024,nf=1025,Di=1026,Ms=1027,sf=1028,lu=1029,rf=1030,hu=1031,uu=1033,ga=33776,xa=33777,ya=33778,_a=33779,Pl=35840,Ll=35841,Il=35842,Dl=35843,du=36196,Ul=37492,Nl=37496,Ol=37808,Fl=37809,Hl=37810,Bl=37811,zl=37812,kl=37813,Vl=37814,Gl=37815,Wl=37816,Xl=37817,ql=37818,Yl=37819,Zl=37820,$l=37821,va=36492,Jl=36494,Kl=36495,of=36283,jl=36284,Ql=36285,th=36286,fo=2300,po=2301,Ma=2302,eh=2400,nh=2401,ih=2402,fu=3e3,Ui=3001,af=3200,cf=3201,pu=0,lf=1,mn="",fe="srgb",Zn="srgb-linear",Wc="display-p3",Go="display-p3-linear",mo="linear",de="srgb",go="rec709",xo="p3",qi=7680,sh=519,hf=512,uf=513,df=514,mu=515,ff=516,pf=517,mf=518,gf=519,ic=35044,rh="300 es",sc=1035,qn=2e3,yo=2001,pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ea=Math.PI/180,rc=180/Math.PI;nt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kt=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],m=i[5],g=i[8],x=s[0],p=s[3],f=s[6],v=s[1],_=s[4],E=s[7],S=s[2],b=s[5],w=s[8];return r[0]=o*x+a*v+c*S,r[3]=o*p+a*_+c*b,r[6]=o*f+a*E+c*w,r[1]=l*x+h*v+u*S,r[4]=l*p+h*_+u*b,r[7]=l*f+h*E+u*w,r[2]=d*x+m*v+g*S,r[5]=d*p+m*_+g*b,r[8]=d*f+m*E+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,m=l*r-o*c,g=e*u+i*d+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*l-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=m*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Sa.makeScale(t,e)),this}rotate(t){return this.premultiply(Sa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Sa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Sa=new Kt;ah={};ch=new Kt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),lh=new Kt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Nr={[Zn]:{transfer:mo,primaries:go,toReference:n=>n,fromReference:n=>n},[fe]:{transfer:de,primaries:go,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Go]:{transfer:mo,primaries:xo,toReference:n=>n.applyMatrix3(lh),fromReference:n=>n.applyMatrix3(ch)},[Wc]:{transfer:de,primaries:xo,toReference:n=>n.convertSRGBToLinear().applyMatrix3(lh),fromReference:n=>n.applyMatrix3(ch).convertLinearToSRGB()}},_f=new Set([Zn,Go]),ae={enabled:!0,_workingColorSpace:Zn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!_f.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=Nr[t].toReference,s=Nr[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return Nr[n].primaries},getTransfer:function(n){return n===mn?mo:Nr[n].transfer}};vo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Yi===void 0&&(Yi=_o("canvas")),Yi.width=t.width,Yi.height=t.height;let i=Yi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Yi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=_o("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=xs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(xs(e[i]/255)*255):e[i]=xs(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vf=0,Mo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=Yn(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ta(s[o].image)):r.push(Ta(s[o]))}else r=Ta(s);i.url=r}return e||(t.images[this.uuid]=i),i}};Mf=0,xn=class n extends pi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Sn,s=Sn,r=pn,o=sr,a=wn,c=ui,l=n.DEFAULT_ANISOTROPY,h=mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=Yn(),this.name="",this.source=new Mo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(tr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Ui?fe:mn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ru)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fi:t.x=t.x-Math.floor(t.x);break;case Sn:t.x=t.x<0?0:1;break;case nc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fi:t.y=t.y-Math.floor(t.y);break;case Sn:t.y=t.y<0?0:1;break;case nc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return tr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===fe?Ui:fu}set encoding(t){tr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Ui?fe:mn}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=ru;xn.DEFAULT_ANISOTROPY=1;xe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],m=c[5],g=c[9],x=c[2],p=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,E=(m+1)/2,S=(f+1)/2,b=(h+d)/4,w=(u+x)/4,A=(g+p)/4;return _>E&&_>S?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=b/i,r=w/i):E>S?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=b/s,r=A/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=w/r,s=A/r),this.set(i,s,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((l+m+f-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ac=class extends pi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e);let s={width:t,height:e,depth:1};i.encoding!==void 0&&(tr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Ui?fe:mn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new xn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,e,i=1){(this.width!==t||this.height!==e||this.depth!==i)&&(this.width=t,this.height=e,this.depth=i,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Mo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},$n=class extends ac{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Eo=class extends xn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cc=class extends xn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Tn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],m=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=m,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==d||l!==m||h!==g){let p=1-a,f=c*d+l*m+h*g+u*x,v=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){let S=Math.sqrt(_),b=Math.atan2(S,f*v);p=Math.sin(p*b)/S,a=Math.sin(a*b)/S}let E=a*v;if(c=c*p+d*E,l=l*p+m*E,h=h*p+g*E,u=u*p+x*E,p===1-a){let S=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=S,l*=S,h*=S,u*=S}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],d=r[o+1],m=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*m-l*d,t[e+1]=c*g+h*d+l*u-a*m,t[e+2]=l*g+h*m+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),d=c(i/2),m=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*m*g,this._y=l*m*u-d*h*g,this._z=l*h*g+d*m*u,this._w=l*h*u-d*m*g;break;case"YXZ":this._x=d*h*u+l*m*g,this._y=l*m*u-d*h*g,this._z=l*h*g-d*m*u,this._w=l*h*u+d*m*g;break;case"ZXY":this._x=d*h*u-l*m*g,this._y=l*m*u+d*h*g,this._z=l*h*g+d*m*u,this._w=l*h*u-d*m*g;break;case"ZYX":this._x=d*h*u-l*m*g,this._y=l*m*u+d*h*g,this._z=l*h*g-d*m*u,this._w=l*h*u+d*m*g;break;case"YZX":this._x=d*h*u+l*m*g,this._y=l*m*u+d*h*g,this._z=l*h*g-d*m*u,this._w=l*h*u-d*m*g;break;case"XZY":this._x=d*h*u-l*m*g,this._y=l*m*u-d*h*g,this._z=l*h*g+d*m*u,this._w=l*h*u+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(i>a&&i>u){let m=2*Math.sqrt(1+i-a-u);this._w=(h-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>u){let m=2*Math.sqrt(1+a-i-u);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+u-i-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ve(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*i+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=Math.random(),e=Math.sqrt(1-t),i=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),i*Math.sin(r),i*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Aa.copy(this).projectOnVector(t),this.sub(Aa)}reflect(t){return this.sub(Aa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(e),this.y=i*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Aa=new L,hh=new Tn,Jn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Mn):Mn.fromBufferAttribute(r,o),Mn.applyMatrix4(t.matrixWorld),this.expandByPoint(Mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Or.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Or.copy(i.boundingBox)),Or.applyMatrix4(t.matrixWorld),this.union(Or)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Mn),Mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ws),Fr.subVectors(this.max,Ws),Zi.subVectors(t.a,Ws),$i.subVectors(t.b,Ws),Ji.subVectors(t.c,Ws),ni.subVectors($i,Zi),ii.subVectors(Ji,$i),Si.subVectors(Zi,Ji);let e=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-Si.z,Si.y,ni.z,0,-ni.x,ii.z,0,-ii.x,Si.z,0,-Si.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-Si.y,Si.x,0];return!Ra(e,Zi,$i,Ji,Fr)||(e=[1,0,0,0,1,0,0,0,1],!Ra(e,Zi,$i,Ji,Fr))?!1:(Hr.crossVectors(ni,ii),e=[Hr.x,Hr.y,Hr.z],Ra(e,Zi,$i,Ji,Fr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Hn=[new L,new L,new L,new L,new L,new L,new L,new L],Mn=new L,Or=new Jn,Zi=new L,$i=new L,Ji=new L,ni=new L,ii=new L,Si=new L,Ws=new L,Fr=new L,Hr=new L,wi=new L;Ef=new Jn,Xs=new L,Ca=new L,Ni=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Ef.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xs.subVectors(t,this.center);let e=Xs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Xs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ca.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xs.copy(t.center).add(Ca)),this.expandByPoint(Xs.copy(t.center).sub(Ca))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Bn=new L,Pa=new L,Br=new L,si=new L,La=new L,zr=new L,Ia=new L,bo=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Pa.copy(t).add(e).multiplyScalar(.5),Br.copy(e).sub(t).normalize(),si.copy(this.origin).sub(Pa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Br),a=si.dot(this.direction),c=-si.dot(Br),l=si.lengthSq(),h=Math.abs(1-o*o),u,d,m,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,m=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),m=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Pa).addScaledVector(Br,d),m}intersectSphere(t,e){Bn.subVectors(t.center,this.origin);let i=Bn.dot(this.direction),s=Bn.dot(Bn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,i,s,r){La.subVectors(e,t),zr.subVectors(i,t),Ia.crossVectors(La,zr);let o=this.direction.dot(Ia),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;si.subVectors(this.origin,t);let c=a*this.direction.dot(zr.crossVectors(si,zr));if(c<0)return null;let l=a*this.direction.dot(La.cross(si));if(l<0||c+l>o)return null;let h=-a*si.dot(Ia);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},re=class n{constructor(t,e,i,s,r,o,a,c,l,h,u,d,m,g,x,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,u,d,m,g,x,p)}set(t,e,i,s,r,o,a,c,l,h,u,d,m,g,x,p){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=m,f[7]=g,f[11]=x,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Ki.setFromMatrixColumn(t,0).length(),r=1/Ki.setFromMatrixColumn(t,1).length(),o=1/Ki.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,m=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=m+g*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=g+m*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,m=c*u,g=l*h,x=l*u;e[0]=d+x*a,e[4]=g*a-m,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=m*a-g,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,m=c*u,g=l*h,x=l*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,m=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-m,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=m*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,m=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-d*u,e[8]=g*u+m,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=m*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*c,m=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=o*h,e[9]=m*u-g,e[2]=g*u-m,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bf,t,Sf)}lookAt(t,e,i){let s=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),ri.crossVectors(i,ln),ri.lengthSq()===0&&(Math.abs(i.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),ri.crossVectors(i,ln)),ri.normalize(),kr.crossVectors(ln,ri),s[0]=ri.x,s[4]=kr.x,s[8]=ln.x,s[1]=ri.y,s[5]=kr.y,s[9]=ln.y,s[2]=ri.z,s[6]=kr.z,s[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],m=i[13],g=i[2],x=i[6],p=i[10],f=i[14],v=i[3],_=i[7],E=i[11],S=i[15],b=s[0],w=s[4],A=s[8],y=s[12],M=s[1],I=s[5],z=s[9],G=s[13],C=s[2],B=s[6],D=s[10],O=s[14],F=s[3],k=s[7],X=s[11],Z=s[15];return r[0]=o*b+a*M+c*C+l*F,r[4]=o*w+a*I+c*B+l*k,r[8]=o*A+a*z+c*D+l*X,r[12]=o*y+a*G+c*O+l*Z,r[1]=h*b+u*M+d*C+m*F,r[5]=h*w+u*I+d*B+m*k,r[9]=h*A+u*z+d*D+m*X,r[13]=h*y+u*G+d*O+m*Z,r[2]=g*b+x*M+p*C+f*F,r[6]=g*w+x*I+p*B+f*k,r[10]=g*A+x*z+p*D+f*X,r[14]=g*y+x*G+p*O+f*Z,r[3]=v*b+_*M+E*C+S*F,r[7]=v*w+_*I+E*B+S*k,r[11]=v*A+_*z+E*D+S*X,r[15]=v*y+_*G+E*O+S*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],m=t[14],g=t[3],x=t[7],p=t[11],f=t[15];return g*(+r*c*u-s*l*u-r*a*d+i*l*d+s*a*m-i*c*m)+x*(+e*c*m-e*l*d+r*o*d-s*o*m+s*l*h-r*c*h)+p*(+e*l*u-e*a*m-r*o*u+i*o*m+r*a*h-i*l*h)+f*(-s*a*h-e*c*u+e*a*d+s*o*u-i*o*d+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],m=t[11],g=t[12],x=t[13],p=t[14],f=t[15],v=u*p*l-x*d*l+x*c*m-a*p*m-u*c*f+a*d*f,_=g*d*l-h*p*l-g*c*m+o*p*m+h*c*f-o*d*f,E=h*x*l-g*u*l+g*a*m-o*x*m-h*a*f+o*u*f,S=g*u*c-h*x*c-g*a*d+o*x*d+h*a*p-o*u*p,b=e*v+i*_+s*E+r*S;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/b;return t[0]=v*w,t[1]=(x*d*r-u*p*r-x*s*m+i*p*m+u*s*f-i*d*f)*w,t[2]=(a*p*r-x*c*r+x*s*l-i*p*l-a*s*f+i*c*f)*w,t[3]=(u*c*r-a*d*r-u*s*l+i*d*l+a*s*m-i*c*m)*w,t[4]=_*w,t[5]=(h*p*r-g*d*r+g*s*m-e*p*m-h*s*f+e*d*f)*w,t[6]=(g*c*r-o*p*r-g*s*l+e*p*l+o*s*f-e*c*f)*w,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*m+e*c*m)*w,t[8]=E*w,t[9]=(g*u*r-h*x*r-g*i*m+e*x*m+h*i*f-e*u*f)*w,t[10]=(o*x*r-g*a*r+g*i*l-e*x*l-o*i*f+e*a*f)*w,t[11]=(h*a*r-o*u*r-h*i*l+e*u*l+o*i*m-e*a*m)*w,t[12]=S*w,t[13]=(h*x*s-g*u*s+g*i*d-e*x*d-h*i*p+e*u*p)*w,t[14]=(g*a*s-o*x*s-g*i*c+e*x*c+o*i*p-e*a*p)*w,t[15]=(o*u*s-h*a*s+h*i*c-e*u*c-o*i*d+e*a*d)*w,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,m=r*h,g=r*u,x=o*h,p=o*u,f=a*u,v=c*l,_=c*h,E=c*u,S=i.x,b=i.y,w=i.z;return s[0]=(1-(x+f))*S,s[1]=(m+E)*S,s[2]=(g-_)*S,s[3]=0,s[4]=(m-E)*b,s[5]=(1-(d+f))*b,s[6]=(p+v)*b,s[7]=0,s[8]=(g+_)*w,s[9]=(p-v)*w,s[10]=(1-(d+x))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Ki.set(s[0],s[1],s[2]).length(),o=Ki.set(s[4],s[5],s[6]).length(),a=Ki.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],En.copy(this);let l=1/r,h=1/o,u=1/a;return En.elements[0]*=l,En.elements[1]*=l,En.elements[2]*=l,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=u,En.elements[9]*=u,En.elements[10]*=u,e.setFromRotationMatrix(En),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=qn){let c=this.elements,l=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),m,g;if(a===qn)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===yo)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=qn){let c=this.elements,l=1/(e-t),h=1/(i-s),u=1/(o-r),d=(e+t)*l,m=(i+s)*h,g,x;if(a===qn)g=(o+r)*u,x=-2*u;else if(a===yo)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ki=new L,En=new re,bf=new L(0,0,0),Sf=new L(1,1,1),ri=new L,kr=new L,ln=new L,uh=new re,dh=new Tn,So=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ve(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ve(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return uh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return dh.setFromEuler(this),this.setFromQuaternion(dh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};So.DEFAULT_ORDER="XYZ";or=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},wf=0,fh=new L,ji=new Tn,zn=new re,Vr=new L,qs=new L,Tf=new L,Af=new Tn,ph=new L(1,0,0),mh=new L(0,1,0),gh=new L(0,0,1),Rf={type:"added"},Cf={type:"removed"},$e=class n extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=Yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new L,e=new So,i=new Tn,s=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new Kt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.multiply(ji),this}rotateOnWorldAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.premultiply(ji),this}rotateX(t){return this.rotateOnAxis(ph,t)}rotateY(t){return this.rotateOnAxis(mh,t)}rotateZ(t){return this.rotateOnAxis(gh,t)}translateOnAxis(t,e){return fh.copy(t).applyQuaternion(this.quaternion),this.position.add(fh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ph,t)}translateY(t){return this.translateOnAxis(mh,t)}translateZ(t){return this.translateOnAxis(gh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Vr.copy(t):Vr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(qs,Vr,this.up):zn.lookAt(Vr,qs,this.up),this.quaternion.setFromRotationMatrix(zn),s&&(zn.extractRotation(s.matrixWorld),ji.setFromRotationMatrix(zn),this.quaternion.premultiply(ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Rf)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cf)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(zn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,t,Tf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,Af,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};$e.DEFAULT_UP=new L(0,1,0);$e.DEFAULT_MATRIX_AUTO_UPDATE=!0;$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;bn=new L,kn=new L,Da=new L,Vn=new L,Qi=new L,ts=new L,xh=new L,Ua=new L,Na=new L,Oa=new L,Gr=!1,Li=class n{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),bn.subVectors(t,e),s.cross(bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){bn.subVectors(s,e),kn.subVectors(i,e),Da.subVectors(t,e);let o=bn.dot(bn),a=bn.dot(kn),c=bn.dot(Da),l=kn.dot(kn),h=kn.dot(Da),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,m=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-m-g,g,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getUV(t,e,i,s,r,o,a,c){return Gr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Gr=!0),this.getInterpolation(t,e,i,s,r,o,a,c)}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Vn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Vn.x),c.addScaledVector(o,Vn.y),c.addScaledVector(a,Vn.z),c)}static isFrontFacing(t,e,i,s){return bn.subVectors(i,e),kn.subVectors(t,e),bn.cross(kn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),bn.cross(kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,i,s,r){return Gr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Gr=!0),n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Qi.subVectors(s,i),ts.subVectors(r,i),Ua.subVectors(t,i);let c=Qi.dot(Ua),l=ts.dot(Ua);if(c<=0&&l<=0)return e.copy(i);Na.subVectors(t,s);let h=Qi.dot(Na),u=ts.dot(Na);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(Qi,o);Oa.subVectors(t,r);let m=Qi.dot(Oa),g=ts.dot(Oa);if(g>=0&&m<=g)return e.copy(r);let x=m*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(ts,a);let p=h*g-m*u;if(p<=0&&u-h>=0&&m-g>=0)return xh.subVectors(r,s),a=(u-h)/(u-h+(m-g)),e.copy(s).addScaledVector(xh,a);let f=1/(p+x+d);return o=x*f,a=d*f,e.copy(i).addScaledVector(Qi,o).addScaledVector(ts,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},Wr={h:0,s:0,l:0};_t=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,ae.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ae.workingColorSpace){if(t=xf(t,1),e=Ve(e,0,1),i=Ve(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Fa(o,r,t+1/3),this.g=Fa(o,r,t),this.b=Fa(o,r,t-1/3)}return ae.toWorkingColorSpace(this,s),this}setStyle(t,e=fe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fe){let i=xu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}copyLinearToSRGB(t){return this.r=wa(t.r),this.g=wa(t.g),this.b=wa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fe){return ae.fromWorkingColorSpace(Ye.copy(this),t),Math.round(Ve(Ye.r*255,0,255))*65536+Math.round(Ve(Ye.g*255,0,255))*256+Math.round(Ve(Ye.b*255,0,255))}getHexString(t=fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.fromWorkingColorSpace(Ye.copy(this),e);let i=Ye.r,s=Ye.g,r=Ye.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.fromWorkingColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=fe){ae.fromWorkingColorSpace(Ye.copy(this),t);let e=Ye.r,i=Ye.g,s=Ye.b;return t!==fe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(oi),this.setHSL(oi.h+t,oi.s+e,oi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(oi),t.getHSL(Wr);let i=ba(oi.h,Wr.h,e),s=ba(oi.s,Wr.s,e),r=ba(oi.l,Wr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ye=new _t;_t.NAMES=xu;Pf=0,mi=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=Yn(),this.name="",this.type="Material",this.blending=gs,this.side=In,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ja,this.blendDst=Qa,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=uo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qi,this.stencilZFail=qi,this.stencilZPass=qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==gs&&(i.blending=this.blending),this.side!==In&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ja&&(i.blendSrc=this.blendSrc),this.blendDst!==Qa&&(i.blendDst=this.blendDst),this.blendEquation!==Ci&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==uo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==qi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==qi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},we=class extends mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=su,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ce=new L,Xr=new nt,Ge=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ic,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Xr.fromBufferAttribute(this,e),Xr.applyMatrix3(t),this.setXY(e,Xr.x,Xr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Xn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ce(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Xn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Xn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Xn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Xn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array),s=ce(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array),s=ce(s,this.array),r=ce(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ic&&(t.usage=this.usage),t}},wo=class extends Ge{constructor(t,e,i){super(new Uint16Array(t),e,i)}},To=class extends Ge{constructor(t,e,i){super(new Uint32Array(t),e,i)}},jt=class extends Ge{constructor(t,e,i){super(new Float32Array(t),e,i)}},Lf=0,fn=new re,Ha=new $e,es=new L,hn=new Jn,Ys=new Jn,Fe=new L,Be=class n extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Yn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gu(t)?To:wo)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return fn.makeRotationFromQuaternion(t),this.applyMatrix4(fn),this}rotateX(t){return fn.makeRotationX(t),this.applyMatrix4(fn),this}rotateY(t){return fn.makeRotationY(t),this.applyMatrix4(fn),this}rotateZ(t){return fn.makeRotationZ(t),this.applyMatrix4(fn),this}translate(t,e,i){return fn.makeTranslation(t,e,i),this.applyMatrix4(fn),this}scale(t,e,i){return fn.makeScale(t,e,i),this.applyMatrix4(fn),this}lookAt(t){return Ha.lookAt(t),Ha.updateMatrix(),this.applyMatrix4(Ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new jt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ys.setFromBufferAttribute(a),this.morphTargetsRelative?(Fe.addVectors(hn.min,Ys.min),hn.expandByPoint(Fe),Fe.addVectors(hn.max,Ys.max),hn.expandByPoint(Fe)):(hn.expandByPoint(Ys.min),hn.expandByPoint(Ys.max))}hn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Fe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Fe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Fe.fromBufferAttribute(a,l),c&&(es.fromBufferAttribute(t,l),Fe.add(es)),s=Math.max(s,i.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ge(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let M=0;M<a;M++)l[M]=new L,h[M]=new L;let u=new L,d=new L,m=new L,g=new nt,x=new nt,p=new nt,f=new L,v=new L;function _(M,I,z){u.fromArray(s,M*3),d.fromArray(s,I*3),m.fromArray(s,z*3),g.fromArray(o,M*2),x.fromArray(o,I*2),p.fromArray(o,z*2),d.sub(u),m.sub(u),x.sub(g),p.sub(g);let G=1/(x.x*p.y-p.x*x.y);isFinite(G)&&(f.copy(d).multiplyScalar(p.y).addScaledVector(m,-x.y).multiplyScalar(G),v.copy(m).multiplyScalar(x.x).addScaledVector(d,-p.x).multiplyScalar(G),l[M].add(f),l[I].add(f),l[z].add(f),h[M].add(v),h[I].add(v),h[z].add(v))}let E=this.groups;E.length===0&&(E=[{start:0,count:i.length}]);for(let M=0,I=E.length;M<I;++M){let z=E[M],G=z.start,C=z.count;for(let B=G,D=G+C;B<D;B+=3)_(i[B+0],i[B+1],i[B+2])}let S=new L,b=new L,w=new L,A=new L;function y(M){w.fromArray(r,M*3),A.copy(w);let I=l[M];S.copy(I),S.sub(w.multiplyScalar(w.dot(I))).normalize(),b.crossVectors(A,I);let G=b.dot(h[M])<0?-1:1;c[M*4]=S.x,c[M*4+1]=S.y,c[M*4+2]=S.z,c[M*4+3]=G}for(let M=0,I=E.length;M<I;++M){let z=E[M],G=z.start,C=z.count;for(let B=G,D=G+C;B<D;B+=3)y(i[B+0]),y(i[B+1]),y(i[B+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(t)for(let d=0,m=t.count;d<m;d+=3){let g=t.getX(d+0),x=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,p),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),m=0,g=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?m=c[x]*a.data.stride+a.offset:m=c[x]*h;for(let f=0;f<h;f++)d[g++]=l[m++]}return new Ge(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],m=t(d,i);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let m=l[u];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yh=new re,Ti=new bo,qr=new Ni,_h=new L,ns=new L,is=new L,ss=new L,Ba=new L,Yr=new L,Zr=new nt,$r=new nt,Jr=new nt,vh=new L,Mh=new L,Eh=new L,Kr=new L,jr=new L,tt=class extends $e{constructor(t=new Be,e=new we){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Yr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Ba.fromBufferAttribute(u,t),o?Yr.addScaledVector(Ba,h):Yr.addScaledVector(Ba.sub(e),h))}e.add(Yr)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),qr.copy(i.boundingSphere),qr.applyMatrix4(r),Ti.copy(t.ray).recast(t.near),!(qr.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(qr,_h)===null||Ti.origin.distanceToSquared(_h)>(t.far-t.near)**2))&&(yh.copy(r).invert(),Ti.copy(t.ray).applyMatrix4(yh),!(i.boundingBox!==null&&Ti.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ti)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],f=o[p.materialIndex],v=Math.max(p.start,m.start),_=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let E=v,S=_;E<S;E+=3){let b=a.getX(E),w=a.getX(E+1),A=a.getX(E+2);s=Qr(this,f,t,i,l,h,u,b,w,A),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let p=g,f=x;p<f;p+=3){let v=a.getX(p),_=a.getX(p+1),E=a.getX(p+2);s=Qr(this,o,t,i,l,h,u,v,_,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let p=d[g],f=o[p.materialIndex],v=Math.max(p.start,m.start),_=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let E=v,S=_;E<S;E+=3){let b=E,w=E+1,A=E+2;s=Qr(this,f,t,i,l,h,u,b,w,A),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let p=g,f=x;p<f;p+=3){let v=p,_=p+1,E=p+2;s=Qr(this,o,t,i,l,h,u,v,_,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};Le=class n extends Be{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,m=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new jt(l,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(u,2));function g(x,p,f,v,_,E,S,b,w,A,y){let M=E/w,I=S/A,z=E/2,G=S/2,C=b/2,B=w+1,D=A+1,O=0,F=0,k=new L;for(let X=0;X<D;X++){let Z=X*I-G;for(let K=0;K<B;K++){let V=K*M-z;k[x]=V*v,k[p]=Z*_,k[f]=C,l.push(k.x,k.y,k.z),k[x]=0,k[p]=0,k[f]=b>0?1:-1,h.push(k.x,k.y,k.z),u.push(K/w),u.push(1-X/A),O+=1}}for(let X=0;X<A;X++)for(let Z=0;Z<w;Z++){let K=d+Z+B*X,V=d+Z+B*(X+1),Y=d+(Z+1)+B*(X+1),it=d+(Z+1)+B*X;c.push(K,V,it),c.push(V,Y,it),F+=6}a.addGroup(m,F,y),m+=F,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};Uf={clone:Es,merge:en},Nf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Of=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sn=class extends mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nf,this.fragmentShader=Of,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=Df(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ao=class extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=qn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ze=class extends Ao{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=rc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ea*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return rc*2*Math.atan(Math.tan(Ea*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ea*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},rs=-90,os=1,lc=class extends $e{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ze(rs,os,t,e);s.layers=this.layers,this.add(s);let r=new Ze(rs,os,t,e);r.layers=this.layers,this.add(r);let o=new Ze(rs,os,t,e);o.layers=this.layers,this.add(o);let a=new Ze(rs,os,t,e);a.layers=this.layers,this.add(a);let c=new Ze(rs,os,t,e);c.layers=this.layers,this.add(c);let l=new Ze(rs,os,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===qn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===yo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,m),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ro=class extends xn{constructor(t,e,i,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:_s,super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},hc=class extends $n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];e.encoding!==void 0&&(tr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Ui?fe:mn),this.texture=new Ro(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:pn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Le(5,5,5),r=new sn({name:"CubemapFromEquirect",uniforms:Es(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:He,blending:li});r.uniforms.tEquirect.value=e;let o=new tt(s,r),a=e.minFilter;return e.minFilter===sr&&(e.minFilter=pn),new lc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},za=new L,Ff=new L,Hf=new Kt,Wn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=za.subVectors(i,e).cross(Ff.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(za),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Hf.getNormalMatrix(t),s=this.coplanarPoint(za).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ai=new Ni,to=new L,ar=class{constructor(t=new Wn,e=new Wn,i=new Wn,s=new Wn,r=new Wn,o=new Wn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=qn){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],m=s[8],g=s[9],x=s[10],p=s[11],f=s[12],v=s[13],_=s[14],E=s[15];if(i[0].setComponents(c-r,d-l,p-m,E-f).normalize(),i[1].setComponents(c+r,d+l,p+m,E+f).normalize(),i[2].setComponents(c+o,d+h,p+g,E+v).normalize(),i[3].setComponents(c-o,d-h,p-g,E-v).normalize(),i[4].setComponents(c-a,d-u,p-x,E-_).normalize(),e===qn)i[5].setComponents(c+a,d+u,p+x,E+_).normalize();else if(e===yo)i[5].setComponents(a,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(t){return Ai.center.set(0,0,0),Ai.radius=.7071067811865476,Ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(to.x=s.normal.x>0?t.max.x:t.min.x,to.y=s.normal.y>0?t.max.y:t.min.y,to.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(to)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};Ae=class n extends Be{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,m=[],g=[],x=[],p=[];for(let f=0;f<h;f++){let v=f*d-o;for(let _=0;_<l;_++){let E=_*u-r;g.push(E,-v,0),x.push(0,0,1),p.push(_/a),p.push(1-f/c)}}for(let f=0;f<c;f++)for(let v=0;v<a;v++){let _=v+l*f,E=v+l*(f+1),S=v+1+l*(f+1),b=v+1+l*f;m.push(_,E,b),m.push(E,S,b)}this.setIndex(m),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(x,3)),this.setAttribute("uv",new jt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},zf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kf=`#ifdef USE_ALPHAHASH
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
#endif`,Vf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wf=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Xf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qf=`#ifdef USE_AOMAP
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
#endif`,Yf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zf=`#ifdef USE_BATCHING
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
#endif`,$f=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Jf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qf=`#ifdef USE_IRIDESCENCE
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
#endif`,tp=`#ifdef USE_BUMPMAP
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
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,op=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ap=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,cp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,lp=`#define PI 3.141592653589793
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
} // validated`,hp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,up=`vec3 transformedNormal = objectNormal;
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
#endif`,dp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gp="gl_FragColor = linearToOutputTexel( gl_FragColor );",xp=`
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
}`,yp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vp=`#ifdef USE_ENVMAP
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
#endif`,Mp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ep=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ap=`#ifdef USE_GRADIENTMAP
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
}`,Rp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Cp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ip=`uniform bool receiveShadow;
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
#endif`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Up=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Op=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hp=`PhysicalMaterial material;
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
#endif`,Bp=`struct PhysicalMaterial {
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
}`,zp=`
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
#endif`,kp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,qp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Yp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$p=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jp=`#if defined( USE_POINTS_UV )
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
#endif`,Kp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tm=`#ifdef USE_MORPHNORMALS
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
#endif`,em=`#ifdef USE_MORPHTARGETS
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
#endif`,nm=`#ifdef USE_MORPHTARGETS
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
#endif`,im=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,am=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cm=`#ifdef USE_NORMALMAP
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
#endif`,lm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,um=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ym=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_m=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sm=`float getShadowMask() {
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
}`,wm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tm=`#ifdef USE_SKINNING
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
#endif`,Am=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rm=`#ifdef USE_SKINNING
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
#endif`,Cm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Im=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dm=`#ifdef USE_TRANSMISSION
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
#endif`,Um=`#ifdef USE_TRANSMISSION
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
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zm=`uniform sampler2D t2D;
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
}`,km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xm=`#include <common>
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
}`,qm=`#if DEPTH_PACKING == 3200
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
}`,Ym=`#define DISTANCE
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
}`,Zm=`#define DISTANCE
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
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`uniform float scale;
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
}`,jm=`uniform vec3 diffuse;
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
}`,Qm=`#include <common>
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
}`,t0=`uniform vec3 diffuse;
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
}`,e0=`#define LAMBERT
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
}`,n0=`#define LAMBERT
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
}`,i0=`#define MATCAP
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
}`,s0=`#define MATCAP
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
}`,r0=`#define NORMAL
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
}`,o0=`#define NORMAL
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
}`,a0=`#define PHONG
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
}`,c0=`#define PHONG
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
}`,l0=`#define STANDARD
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
}`,h0=`#define STANDARD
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
}`,u0=`#define TOON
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
}`,d0=`#define TOON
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
}`,f0=`uniform float size;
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
}`,p0=`uniform vec3 diffuse;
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
}`,m0=`#include <common>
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
}`,g0=`uniform vec3 color;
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
}`,x0=`uniform float rotation;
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
}`,y0=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:zf,alphahash_pars_fragment:kf,alphamap_fragment:Vf,alphamap_pars_fragment:Gf,alphatest_fragment:Wf,alphatest_pars_fragment:Xf,aomap_fragment:qf,aomap_pars_fragment:Yf,batching_pars_vertex:Zf,batching_vertex:$f,begin_vertex:Jf,beginnormal_vertex:Kf,bsdfs:jf,iridescence_fragment:Qf,bumpmap_pars_fragment:tp,clipping_planes_fragment:ep,clipping_planes_pars_fragment:np,clipping_planes_pars_vertex:ip,clipping_planes_vertex:sp,color_fragment:rp,color_pars_fragment:op,color_pars_vertex:ap,color_vertex:cp,common:lp,cube_uv_reflection_fragment:hp,defaultnormal_vertex:up,displacementmap_pars_vertex:dp,displacementmap_vertex:fp,emissivemap_fragment:pp,emissivemap_pars_fragment:mp,colorspace_fragment:gp,colorspace_pars_fragment:xp,envmap_fragment:yp,envmap_common_pars_fragment:_p,envmap_pars_fragment:vp,envmap_pars_vertex:Mp,envmap_physical_pars_fragment:Dp,envmap_vertex:Ep,fog_vertex:bp,fog_pars_vertex:Sp,fog_fragment:wp,fog_pars_fragment:Tp,gradientmap_pars_fragment:Ap,lightmap_fragment:Rp,lightmap_pars_fragment:Cp,lights_lambert_fragment:Pp,lights_lambert_pars_fragment:Lp,lights_pars_begin:Ip,lights_toon_fragment:Up,lights_toon_pars_fragment:Np,lights_phong_fragment:Op,lights_phong_pars_fragment:Fp,lights_physical_fragment:Hp,lights_physical_pars_fragment:Bp,lights_fragment_begin:zp,lights_fragment_maps:kp,lights_fragment_end:Vp,logdepthbuf_fragment:Gp,logdepthbuf_pars_fragment:Wp,logdepthbuf_pars_vertex:Xp,logdepthbuf_vertex:qp,map_fragment:Yp,map_pars_fragment:Zp,map_particle_fragment:$p,map_particle_pars_fragment:Jp,metalnessmap_fragment:Kp,metalnessmap_pars_fragment:jp,morphcolor_vertex:Qp,morphnormal_vertex:tm,morphtarget_pars_vertex:em,morphtarget_vertex:nm,normal_fragment_begin:im,normal_fragment_maps:sm,normal_pars_fragment:rm,normal_pars_vertex:om,normal_vertex:am,normalmap_pars_fragment:cm,clearcoat_normal_fragment_begin:lm,clearcoat_normal_fragment_maps:hm,clearcoat_pars_fragment:um,iridescence_pars_fragment:dm,opaque_fragment:fm,packing:pm,premultiplied_alpha_fragment:mm,project_vertex:gm,dithering_fragment:xm,dithering_pars_fragment:ym,roughnessmap_fragment:_m,roughnessmap_pars_fragment:vm,shadowmap_pars_fragment:Mm,shadowmap_pars_vertex:Em,shadowmap_vertex:bm,shadowmask_pars_fragment:Sm,skinbase_vertex:wm,skinning_pars_vertex:Tm,skinning_vertex:Am,skinnormal_vertex:Rm,specularmap_fragment:Cm,specularmap_pars_fragment:Pm,tonemapping_fragment:Lm,tonemapping_pars_fragment:Im,transmission_fragment:Dm,transmission_pars_fragment:Um,uv_pars_fragment:Nm,uv_pars_vertex:Om,uv_vertex:Fm,worldpos_vertex:Hm,background_vert:Bm,background_frag:zm,backgroundCube_vert:km,backgroundCube_frag:Vm,cube_vert:Gm,cube_frag:Wm,depth_vert:Xm,depth_frag:qm,distanceRGBA_vert:Ym,distanceRGBA_frag:Zm,equirect_vert:$m,equirect_frag:Jm,linedashed_vert:Km,linedashed_frag:jm,meshbasic_vert:Qm,meshbasic_frag:t0,meshlambert_vert:e0,meshlambert_frag:n0,meshmatcap_vert:i0,meshmatcap_frag:s0,meshnormal_vert:r0,meshnormal_frag:o0,meshphong_vert:a0,meshphong_frag:c0,meshphysical_vert:l0,meshphysical_frag:h0,meshtoon_vert:u0,meshtoon_frag:d0,points_vert:f0,points_frag:p0,shadow_vert:m0,shadow_frag:g0,sprite_vert:x0,sprite_frag:y0},ft={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Ln={basic:{uniforms:en([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:en([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new _t(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:en([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:en([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:en([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new _t(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:en([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:en([ft.points,ft.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:en([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:en([ft.common,ft.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:en([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:en([ft.sprite,ft.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:en([ft.common,ft.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:en([ft.lights,ft.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Ln.physical={uniforms:en([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};eo={r:0,b:0,g:0};bs=class extends Ao{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},fs=4,bh=[.125,.215,.35,.446,.526,.582],Pi=20,ka=new bs,Sh=new _t,Va=null,Ga=0,Wa=0,Ri=(1+Math.sqrt(5))/2,as=1/Ri,wh=[new L(1,1,1),new L(-1,1,1),new L(1,1,-1),new L(-1,1,-1),new L(0,Ri,as),new L(0,Ri,-as),new L(as,0,Ri),new L(-as,0,Ri),new L(Ri,as,0),new L(-Ri,as,0)],Ss=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Va=this._renderer.getRenderTarget(),Ga=this._renderer.getActiveCubeFace(),Wa=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ah(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Va,Ga,Wa),t.scissorTest=!1,no(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===_s||t.mapping===vs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Va=this._renderer.getRenderTarget(),Ga=this._renderer.getActiveCubeFace(),Wa=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:rr,format:wn,colorSpace:Zn,depthBuffer:!1},s=Th(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Th(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=w0(r)),this._blurMaterial=T0(r,t,e)}return s}_compileMaterial(t){let e=new tt(this._lodPlanes[0],t);this._renderer.compile(e,ka)}_sceneToCubeUV(t,e,i,s){let a=new Ze(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Sh),h.toneMapping=hi,h.autoClear=!1;let m=new we({name:"PMREM.Background",side:He,depthWrite:!1,depthTest:!1}),g=new tt(new Le,m),x=!1,p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,x=!0):(m.color.copy(Sh),x=!0);for(let f=0;f<6;f++){let v=f%3;v===0?(a.up.set(0,c[f],0),a.lookAt(l[f],0,0)):v===1?(a.up.set(0,0,c[f]),a.lookAt(0,l[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,l[f]));let _=this._cubeSize;no(s,v*_,f>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===_s||t.mapping===vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ah());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new tt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;no(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,ka)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=wh[(s-1)%wh.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new tt(this._lodPlanes[s],l),d=l.uniforms,m=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Pi-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):Pi;p>Pi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Pi}`);let f=[],v=0;for(let w=0;w<Pi;++w){let A=w/x,y=Math.exp(-A*A/2);f.push(y),w===0?v+=y:w<p&&(v+=2*y)}for(let w=0;w<f.length;w++)f[w]=f[w]/v;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-i;let E=this._sizeLods[s],S=3*E*(s>_-fs?s-_+fs:0),b=4*(this._cubeSize-E);no(e,S,b,3*E,2*E),c.setRenderTarget(e),c.render(u,ka)}};Co=class extends xn{constructor(t,e,i,s,r,o,a,c,l,h){if(h=h!==void 0?h:Di,h!==Di&&h!==Ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Di&&(i=ai),i===void 0&&h===Ms&&(i=Ii),super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:nn,this.minFilter=c!==void 0?c:nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},vu=new xn,Mu=new Co(1,1);Mu.compareFunction=mu;Eu=new Eo,bu=new cc,Su=new Ro,Ch=[],Ph=[],Lh=new Float32Array(16),Ih=new Float32Array(9),Dh=new Float32Array(4);uc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=eg(e.type)}},dc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Mg(e.type)}},fc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Xa=/(\w+)(\])?(\[|\.)?/g;ys=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Eg(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};bg=37297,Sg=0;Dg=/^[ \t]*#include +<([\w\d./]+)>/gm;Ug=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);Og=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Wg=0,mc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new gc(t),e.set(t,i)),i}},gc=class{constructor(t){this.id=Wg++,this.code=t,this.usedTimes=0}};Kg=0;xc=class extends mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=af,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},yc=class extends mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},ex=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nx=`uniform sampler2D shadow_pass;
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
}`;_c=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},te=class extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}},ax={type:"move"},er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),f=this._getHandJoint(l,x);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,g=.005;l.inputState.pinching&&d>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ax)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new te;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},vc=class extends pi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,m=null,g=null,x=e.getContextAttributes(),p=null,f=null,v=[],_=[],E=new nt,S=null,b=new Ze;b.layers.enable(1),b.viewport=new xe;let w=new Ze;w.layers.enable(2),w.viewport=new xe;let A=[b,w],y=new _c;y.layers.enable(1),y.layers.enable(2);let M=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let Y=v[V];return Y===void 0&&(Y=new er,v[V]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(V){let Y=v[V];return Y===void 0&&(Y=new er,v[V]=Y),Y.getGripSpace()},this.getHand=function(V){let Y=v[V];return Y===void 0&&(Y=new er,v[V]=Y),Y.getHandSpace()};function z(V){let Y=_.indexOf(V.inputSource);if(Y===-1)return;let it=v[Y];it!==void 0&&(it.update(V.inputSource,V.frame,l||o),it.dispatchEvent({type:V.type,data:V.inputSource}))}function G(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",C);for(let V=0;V<v.length;V++){let Y=_[V];Y!==null&&(_[V]=null,v[V].disconnect(Y))}M=null,I=null,t.setRenderTarget(p),m=null,d=null,u=null,s=null,f=null,K.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",G),s.addEventListener("inputsourceschange",C),x.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(E),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let Y={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Y),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),f=new $n(m.framebufferWidth,m.framebufferHeight,{format:wn,type:ui,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let Y=null,it=null,ut=null;x.depth&&(ut=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Y=x.stencil?Ms:Di,it=x.stencil?Ii:ai);let ht={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(ht),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),f=new $n(d.textureWidth,d.textureHeight,{format:wn,type:ui,depthTexture:new Co(d.textureWidth,d.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0});let At=t.properties.get(f);At.__ignoreDepthValues=d.ignoreDepthValues}f.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),K.setContext(s),K.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function C(V){for(let Y=0;Y<V.removed.length;Y++){let it=V.removed[Y],ut=_.indexOf(it);ut>=0&&(_[ut]=null,v[ut].disconnect(it))}for(let Y=0;Y<V.added.length;Y++){let it=V.added[Y],ut=_.indexOf(it);if(ut===-1){for(let At=0;At<v.length;At++)if(At>=_.length){_.push(it),ut=At;break}else if(_[At]===null){_[At]=it,ut=At;break}if(ut===-1)break}let ht=v[ut];ht&&ht.connect(it)}}let B=new L,D=new L;function O(V,Y,it){B.setFromMatrixPosition(Y.matrixWorld),D.setFromMatrixPosition(it.matrixWorld);let ut=B.distanceTo(D),ht=Y.projectionMatrix.elements,At=it.projectionMatrix.elements,Pt=ht[14]/(ht[10]-1),bt=ht[14]/(ht[10]+1),St=(ht[9]+1)/ht[5],N=(ht[9]-1)/ht[5],lt=(ht[8]-1)/ht[0],Q=(At[8]+1)/At[0],ct=Pt*lt,et=Pt*Q,vt=ut/(-lt+Q),pt=vt*-lt;Y.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(pt),V.translateZ(vt),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert();let R=Pt+vt,T=bt+vt,q=ct-pt,at=et+(ut-pt),rt=St*bt/T*R,st=N*bt/T*R;V.projectionMatrix.makePerspective(q,at,rt,st,R,T),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}function F(V,Y){Y===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(Y.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;y.near=w.near=b.near=V.near,y.far=w.far=b.far=V.far,(M!==y.near||I!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),M=y.near,I=y.far);let Y=V.parent,it=y.cameras;F(y,Y);for(let ut=0;ut<it.length;ut++)F(it[ut],Y);it.length===2?O(y,b,w):y.projectionMatrix.copy(b.projectionMatrix),k(V,y,Y)};function k(V,Y,it){it===null?V.matrix.copy(Y.matrixWorld):(V.matrix.copy(it.matrixWorld),V.matrix.invert(),V.matrix.multiply(Y.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(Y.projectionMatrix),V.projectionMatrixInverse.copy(Y.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=rc*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(V){c=V,d!==null&&(d.fixedFoveation=V),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=V)};let X=null;function Z(V,Y){if(h=Y.getViewerPose(l||o),g=Y,h!==null){let it=h.views;m!==null&&(t.setRenderTargetFramebuffer(f,m.framebuffer),t.setRenderTarget(f));let ut=!1;it.length!==y.cameras.length&&(y.cameras.length=0,ut=!0);for(let ht=0;ht<it.length;ht++){let At=it[ht],Pt=null;if(m!==null)Pt=m.getViewport(At);else{let St=u.getViewSubImage(d,At);Pt=St.viewport,ht===0&&(t.setRenderTargetTextures(f,St.colorTexture,d.ignoreDepthValues?void 0:St.depthStencilTexture),t.setRenderTarget(f))}let bt=A[ht];bt===void 0&&(bt=new Ze,bt.layers.enable(ht),bt.viewport=new xe,A[ht]=bt),bt.matrix.fromArray(At.transform.matrix),bt.matrix.decompose(bt.position,bt.quaternion,bt.scale),bt.projectionMatrix.fromArray(At.projectionMatrix),bt.projectionMatrixInverse.copy(bt.projectionMatrix).invert(),bt.viewport.set(Pt.x,Pt.y,Pt.width,Pt.height),ht===0&&(y.matrix.copy(bt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ut===!0&&y.cameras.push(bt)}}for(let it=0;it<v.length;it++){let ut=_[it],ht=v[it];ut!==null&&ht!==void 0&&ht.update(ut,Y,l||o)}X&&X(V,Y),Y.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Y}),g=null}let K=new _u;K.setAnimationLoop(Z),this.setAnimationLoop=function(V){X=V},this.dispose=function(){}}};Oi=class{constructor(t={}){let{canvas:e=yf(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=o;let m=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,f=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=fe,this._useLegacyLights=!1,this.toneMapping=hi,this.toneMappingExposure=1;let _=this,E=!1,S=0,b=0,w=null,A=-1,y=null,M=new xe,I=new xe,z=null,G=new _t(0),C=0,B=e.width,D=e.height,O=1,F=null,k=null,X=new xe(0,0,B,D),Z=new xe(0,0,B,D),K=!1,V=new ar,Y=!1,it=!1,ut=null,ht=new re,At=new nt,Pt=new L,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function St(){return w===null?O:1}let N=i;function lt(P,W){for(let J=0;J<P.length;J++){let j=P[J],$=e.getContext(j,W);if($!==null)return $}return null}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",H,!1),e.addEventListener("webglcontextcreationerror",gt,!1),N===null){let W=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&W.shift(),N=lt(W,P),N===null)throw lt(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&N instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),N.getShaderPrecisionFormat===void 0&&(N.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Q,ct,et,vt,pt,R,T,q,at,rt,st,Tt,mt,Et,Dt,Vt,ot,ie,Qt,zt,It,wt,Xt,se;function be(){Q=new R0(N),ct=new E0(N,Q,t),Q.init(ct),wt=new ox(N,Q,ct),et=new sx(N,Q,ct),vt=new L0(N),pt=new qg,R=new rx(N,Q,et,pt,ct,wt,vt),T=new S0(_),q=new A0(_),at=new Bf(N,ct),Xt=new v0(N,Q,at,ct),rt=new C0(N,at,vt,Xt),st=new N0(N,rt,at,vt),Qt=new U0(N,ct,R),Vt=new b0(pt),Tt=new Xg(_,T,q,Q,ct,Xt,Vt),mt=new cx(_,pt),Et=new Zg,Dt=new tx(Q,ct),ie=new _0(_,T,q,et,st,d,c),ot=new ix(_,st,ct),se=new lx(N,vt,ct,et),zt=new M0(N,Q,vt,ct),It=new P0(N,Q,vt,ct),vt.programs=Tt.programs,_.capabilities=ct,_.extensions=Q,_.properties=pt,_.renderLists=Et,_.shadowMap=ot,_.state=et,_.info=vt}be();let $t=new vc(_,N);this.xr=$t,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let P=Q.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Q.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(P){P!==void 0&&(O=P,this.setSize(B,D,!1))},this.getSize=function(P){return P.set(B,D)},this.setSize=function(P,W,J=!0){if($t.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=P,D=W,e.width=Math.floor(P*O),e.height=Math.floor(W*O),J===!0&&(e.style.width=P+"px",e.style.height=W+"px"),this.setViewport(0,0,P,W)},this.getDrawingBufferSize=function(P){return P.set(B*O,D*O).floor()},this.setDrawingBufferSize=function(P,W,J){B=P,D=W,O=J,e.width=Math.floor(P*J),e.height=Math.floor(W*J),this.setViewport(0,0,P,W)},this.getCurrentViewport=function(P){return P.copy(M)},this.getViewport=function(P){return P.copy(X)},this.setViewport=function(P,W,J,j){P.isVector4?X.set(P.x,P.y,P.z,P.w):X.set(P,W,J,j),et.viewport(M.copy(X).multiplyScalar(O).floor())},this.getScissor=function(P){return P.copy(Z)},this.setScissor=function(P,W,J,j){P.isVector4?Z.set(P.x,P.y,P.z,P.w):Z.set(P,W,J,j),et.scissor(I.copy(Z).multiplyScalar(O).floor())},this.getScissorTest=function(){return K},this.setScissorTest=function(P){et.setScissorTest(K=P)},this.setOpaqueSort=function(P){F=P},this.setTransparentSort=function(P){k=P},this.getClearColor=function(P){return P.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor.apply(ie,arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha.apply(ie,arguments)},this.clear=function(P=!0,W=!0,J=!0){let j=0;if(P){let $=!1;if(w!==null){let Mt=w.texture.format;$=Mt===uu||Mt===hu||Mt===lu}if($){let Mt=w.texture.type,Ct=Mt===ui||Mt===ai||Mt===Gc||Mt===Ii||Mt===au||Mt===cu,Nt=ie.getClearColor(),Ft=ie.getClearAlpha(),Zt=Nt.r,kt=Nt.g,Gt=Nt.b;Ct?(m[0]=Zt,m[1]=kt,m[2]=Gt,m[3]=Ft,N.clearBufferuiv(N.COLOR,0,m)):(g[0]=Zt,g[1]=kt,g[2]=Gt,g[3]=Ft,N.clearBufferiv(N.COLOR,0,g))}else j|=N.COLOR_BUFFER_BIT}W&&(j|=N.DEPTH_BUFFER_BIT),J&&(j|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",H,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Et.dispose(),Dt.dispose(),pt.dispose(),T.dispose(),q.dispose(),st.dispose(),Xt.dispose(),se.dispose(),Tt.dispose(),$t.dispose(),$t.removeEventListener("sessionstart",je),$t.removeEventListener("sessionend",ue),ut&&(ut.dispose(),ut=null),Qe.stop()};function dt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function H(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let P=vt.autoReset,W=ot.enabled,J=ot.autoUpdate,j=ot.needsUpdate,$=ot.type;be(),vt.autoReset=P,ot.enabled=W,ot.autoUpdate=J,ot.needsUpdate=j,ot.type=$}function gt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function xt(P){let W=P.target;W.removeEventListener("dispose",xt),Ot(W)}function Ot(P){Ut(P),pt.remove(P)}function Ut(P){let W=pt.get(P).programs;W!==void 0&&(W.forEach(function(J){Tt.releaseProgram(J)}),P.isShaderMaterial&&Tt.releaseShaderCache(P))}this.renderBufferDirect=function(P,W,J,j,$,Mt){W===null&&(W=bt);let Ct=$.isMesh&&$.matrixWorld.determinant()<0,Nt=fd(P,W,J,j,$);et.setMaterial(j,Ct);let Ft=J.index,Zt=1;if(j.wireframe===!0){if(Ft=rt.getWireframeAttribute(J),Ft===void 0)return;Zt=2}let kt=J.drawRange,Gt=J.attributes.position,Te=kt.start*Zt,cn=(kt.start+kt.count)*Zt;Mt!==null&&(Te=Math.max(Te,Mt.start*Zt),cn=Math.min(cn,(Mt.start+Mt.count)*Zt)),Ft!==null?(Te=Math.max(Te,0),cn=Math.min(cn,Ft.count)):Gt!=null&&(Te=Math.max(Te,0),cn=Math.min(cn,Gt.count));let Oe=cn-Te;if(Oe<0||Oe===1/0)return;Xt.setup($,j,Nt,J,Ft);let Fn,ve=zt;if(Ft!==null&&(Fn=at.get(Ft),ve=It,ve.setIndex(Fn)),$.isMesh)j.wireframe===!0?(et.setLineWidth(j.wireframeLinewidth*St()),ve.setMode(N.LINES)):ve.setMode(N.TRIANGLES);else if($.isLine){let Jt=j.linewidth;Jt===void 0&&(Jt=1),et.setLineWidth(Jt*St()),$.isLineSegments?ve.setMode(N.LINES):$.isLineLoop?ve.setMode(N.LINE_LOOP):ve.setMode(N.LINE_STRIP)}else $.isPoints?ve.setMode(N.POINTS):$.isSprite&&ve.setMode(N.TRIANGLES);if($.isBatchedMesh)ve.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else if($.isInstancedMesh)ve.renderInstances(Te,Oe,$.count);else if(J.isInstancedBufferGeometry){let Jt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,ha=Math.min(J.instanceCount,Jt);ve.renderInstances(Te,Oe,ha)}else ve.render(Te,Oe)};function le(P,W,J){P.transparent===!0&&P.side===Pe&&P.forceSinglePass===!1?(P.side=He,P.needsUpdate=!0,Ur(P,W,J),P.side=In,P.needsUpdate=!0,Ur(P,W,J),P.side=Pe):Ur(P,W,J)}this.compile=function(P,W,J=null){J===null&&(J=P),p=Dt.get(J),p.init(),v.push(p),J.traverseVisible(function($){$.isLight&&$.layers.test(W.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),P!==J&&P.traverseVisible(function($){$.isLight&&$.layers.test(W.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),p.setupLights(_._useLegacyLights);let j=new Set;return P.traverse(function($){let Mt=$.material;if(Mt)if(Array.isArray(Mt))for(let Ct=0;Ct<Mt.length;Ct++){let Nt=Mt[Ct];le(Nt,J,$),j.add(Nt)}else le(Mt,J,$),j.add(Mt)}),v.pop(),p=null,j},this.compileAsync=function(P,W,J=null){let j=this.compile(P,W,J);return new Promise($=>{function Mt(){if(j.forEach(function(Ct){pt.get(Ct).currentProgram.isReady()&&j.delete(Ct)}),j.size===0){$(P);return}setTimeout(Mt,10)}Q.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let he=null;function Ne(P){he&&he(P)}function je(){Qe.stop()}function ue(){Qe.start()}let Qe=new _u;Qe.setAnimationLoop(Ne),typeof self!="undefined"&&Qe.setContext(self),this.setAnimationLoop=function(P){he=P,$t.setAnimationLoop(P),P===null?Qe.stop():Qe.start()},$t.addEventListener("sessionstart",je),$t.addEventListener("sessionend",ue),this.render=function(P,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),$t.enabled===!0&&$t.isPresenting===!0&&($t.cameraAutoUpdate===!0&&$t.updateCamera(W),W=$t.getCamera()),P.isScene===!0&&P.onBeforeRender(_,P,W,w),p=Dt.get(P,v.length),p.init(),v.push(p),ht.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),V.setFromProjectionMatrix(ht),it=this.localClippingEnabled,Y=Vt.init(this.clippingPlanes,it),x=Et.get(P,f.length),x.init(),f.push(x),Pn(P,W,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(F,k),this.info.render.frame++,Y===!0&&Vt.beginShadows();let J=p.state.shadowsArray;if(ot.render(J,P,W),Y===!0&&Vt.endShadows(),this.info.autoReset===!0&&this.info.reset(),ie.render(x,P),p.setupLights(_._useLegacyLights),W.isArrayCamera){let j=W.cameras;for(let $=0,Mt=j.length;$<Mt;$++){let Ct=j[$];yl(x,P,Ct,Ct.viewport)}}else yl(x,P,W);w!==null&&(R.updateMultisampleRenderTarget(w),R.updateRenderTargetMipmap(w)),P.isScene===!0&&P.onAfterRender(_,P,W),Xt.resetDefaultState(),A=-1,y=null,v.pop(),v.length>0?p=v[v.length-1]:p=null,f.pop(),f.length>0?x=f[f.length-1]:x=null};function Pn(P,W,J,j){if(P.visible===!1)return;if(P.layers.test(W.layers)){if(P.isGroup)J=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(W);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||V.intersectsSprite(P)){j&&Pt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(ht);let Ct=st.update(P),Nt=P.material;Nt.visible&&x.push(P,Ct,Nt,J,Pt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||V.intersectsObject(P))){let Ct=st.update(P),Nt=P.material;if(j&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Pt.copy(P.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),Pt.copy(Ct.boundingSphere.center)),Pt.applyMatrix4(P.matrixWorld).applyMatrix4(ht)),Array.isArray(Nt)){let Ft=Ct.groups;for(let Zt=0,kt=Ft.length;Zt<kt;Zt++){let Gt=Ft[Zt],Te=Nt[Gt.materialIndex];Te&&Te.visible&&x.push(P,Ct,Te,J,Pt.z,Gt)}}else Nt.visible&&x.push(P,Ct,Nt,J,Pt.z,null)}}let Mt=P.children;for(let Ct=0,Nt=Mt.length;Ct<Nt;Ct++)Pn(Mt[Ct],W,J,j)}function yl(P,W,J,j){let $=P.opaque,Mt=P.transmissive,Ct=P.transparent;p.setupLightsView(J),Y===!0&&Vt.setGlobalState(_.clippingPlanes,J),Mt.length>0&&dd($,Mt,W,J),j&&et.viewport(M.copy(j)),$.length>0&&Dr($,W,J),Mt.length>0&&Dr(Mt,W,J),Ct.length>0&&Dr(Ct,W,J),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function dd(P,W,J,j){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;let Mt=ct.isWebGL2;ut===null&&(ut=new $n(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")?rr:ui,minFilter:sr,samples:Mt?4:0})),_.getDrawingBufferSize(At),Mt?ut.setSize(At.x,At.y):ut.setSize(oc(At.x),oc(At.y));let Ct=_.getRenderTarget();_.setRenderTarget(ut),_.getClearColor(G),C=_.getClearAlpha(),C<1&&_.setClearColor(16777215,.5),_.clear();let Nt=_.toneMapping;_.toneMapping=hi,Dr(P,J,j),R.updateMultisampleRenderTarget(ut),R.updateRenderTargetMipmap(ut);let Ft=!1;for(let Zt=0,kt=W.length;Zt<kt;Zt++){let Gt=W[Zt],Te=Gt.object,cn=Gt.geometry,Oe=Gt.material,Fn=Gt.group;if(Oe.side===Pe&&Te.layers.test(j.layers)){let ve=Oe.side;Oe.side=He,Oe.needsUpdate=!0,_l(Te,J,j,cn,Oe,Fn),Oe.side=ve,Oe.needsUpdate=!0,Ft=!0}}Ft===!0&&(R.updateMultisampleRenderTarget(ut),R.updateRenderTargetMipmap(ut)),_.setRenderTarget(Ct),_.setClearColor(G,C),_.toneMapping=Nt}function Dr(P,W,J){let j=W.isScene===!0?W.overrideMaterial:null;for(let $=0,Mt=P.length;$<Mt;$++){let Ct=P[$],Nt=Ct.object,Ft=Ct.geometry,Zt=j===null?Ct.material:j,kt=Ct.group;Nt.layers.test(J.layers)&&_l(Nt,W,J,Ft,Zt,kt)}}function _l(P,W,J,j,$,Mt){P.onBeforeRender(_,W,J,j,$,Mt),P.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),$.onBeforeRender(_,W,J,j,P,Mt),$.transparent===!0&&$.side===Pe&&$.forceSinglePass===!1?($.side=He,$.needsUpdate=!0,_.renderBufferDirect(J,W,j,$,P,Mt),$.side=In,$.needsUpdate=!0,_.renderBufferDirect(J,W,j,$,P,Mt),$.side=Pe):_.renderBufferDirect(J,W,j,$,P,Mt),P.onAfterRender(_,W,J,j,$,Mt)}function Ur(P,W,J){W.isScene!==!0&&(W=bt);let j=pt.get(P),$=p.state.lights,Mt=p.state.shadowsArray,Ct=$.state.version,Nt=Tt.getParameters(P,$.state,Mt,W,J),Ft=Tt.getProgramCacheKey(Nt),Zt=j.programs;j.environment=P.isMeshStandardMaterial?W.environment:null,j.fog=W.fog,j.envMap=(P.isMeshStandardMaterial?q:T).get(P.envMap||j.environment),Zt===void 0&&(P.addEventListener("dispose",xt),Zt=new Map,j.programs=Zt);let kt=Zt.get(Ft);if(kt!==void 0){if(j.currentProgram===kt&&j.lightsStateVersion===Ct)return Ml(P,Nt),kt}else Nt.uniforms=Tt.getUniforms(P),P.onBuild(J,Nt,_),P.onBeforeCompile(Nt,_),kt=Tt.acquireProgram(Nt,Ft),Zt.set(Ft,kt),j.uniforms=Nt.uniforms;let Gt=j.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Gt.clippingPlanes=Vt.uniform),Ml(P,Nt),j.needsLights=md(P),j.lightsStateVersion=Ct,j.needsLights&&(Gt.ambientLightColor.value=$.state.ambient,Gt.lightProbe.value=$.state.probe,Gt.directionalLights.value=$.state.directional,Gt.directionalLightShadows.value=$.state.directionalShadow,Gt.spotLights.value=$.state.spot,Gt.spotLightShadows.value=$.state.spotShadow,Gt.rectAreaLights.value=$.state.rectArea,Gt.ltc_1.value=$.state.rectAreaLTC1,Gt.ltc_2.value=$.state.rectAreaLTC2,Gt.pointLights.value=$.state.point,Gt.pointLightShadows.value=$.state.pointShadow,Gt.hemisphereLights.value=$.state.hemi,Gt.directionalShadowMap.value=$.state.directionalShadowMap,Gt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Gt.spotShadowMap.value=$.state.spotShadowMap,Gt.spotLightMatrix.value=$.state.spotLightMatrix,Gt.spotLightMap.value=$.state.spotLightMap,Gt.pointShadowMap.value=$.state.pointShadowMap,Gt.pointShadowMatrix.value=$.state.pointShadowMatrix),j.currentProgram=kt,j.uniformsList=null,kt}function vl(P){if(P.uniformsList===null){let W=P.currentProgram.getUniforms();P.uniformsList=ys.seqWithValue(W.seq,P.uniforms)}return P.uniformsList}function Ml(P,W){let J=pt.get(P);J.outputColorSpace=W.outputColorSpace,J.batching=W.batching,J.instancing=W.instancing,J.instancingColor=W.instancingColor,J.skinning=W.skinning,J.morphTargets=W.morphTargets,J.morphNormals=W.morphNormals,J.morphColors=W.morphColors,J.morphTargetsCount=W.morphTargetsCount,J.numClippingPlanes=W.numClippingPlanes,J.numIntersection=W.numClipIntersection,J.vertexAlphas=W.vertexAlphas,J.vertexTangents=W.vertexTangents,J.toneMapping=W.toneMapping}function fd(P,W,J,j,$){W.isScene!==!0&&(W=bt),R.resetTextureUnits();let Mt=W.fog,Ct=j.isMeshStandardMaterial?W.environment:null,Nt=w===null?_.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Zn,Ft=(j.isMeshStandardMaterial?q:T).get(j.envMap||Ct),Zt=j.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,kt=!!J.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Gt=!!J.morphAttributes.position,Te=!!J.morphAttributes.normal,cn=!!J.morphAttributes.color,Oe=hi;j.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Oe=_.toneMapping);let Fn=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ve=Fn!==void 0?Fn.length:0,Jt=pt.get(j),ha=p.state.lights;if(Y===!0&&(it===!0||P!==y)){let dn=P===y&&j.id===A;Vt.setState(j,P,dn)}let Se=!1;j.version===Jt.__version?(Jt.needsLights&&Jt.lightsStateVersion!==ha.state.version||Jt.outputColorSpace!==Nt||$.isBatchedMesh&&Jt.batching===!1||!$.isBatchedMesh&&Jt.batching===!0||$.isInstancedMesh&&Jt.instancing===!1||!$.isInstancedMesh&&Jt.instancing===!0||$.isSkinnedMesh&&Jt.skinning===!1||!$.isSkinnedMesh&&Jt.skinning===!0||$.isInstancedMesh&&Jt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Jt.instancingColor===!1&&$.instanceColor!==null||Jt.envMap!==Ft||j.fog===!0&&Jt.fog!==Mt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==Vt.numPlanes||Jt.numIntersection!==Vt.numIntersection)||Jt.vertexAlphas!==Zt||Jt.vertexTangents!==kt||Jt.morphTargets!==Gt||Jt.morphNormals!==Te||Jt.morphColors!==cn||Jt.toneMapping!==Oe||ct.isWebGL2===!0&&Jt.morphTargetsCount!==ve)&&(Se=!0):(Se=!0,Jt.__version=j.version);let Ei=Jt.currentProgram;Se===!0&&(Ei=Ur(j,W,$));let El=!1,Gs=!1,ua=!1,Xe=Ei.getUniforms(),bi=Jt.uniforms;if(et.useProgram(Ei.program)&&(El=!0,Gs=!0,ua=!0),j.id!==A&&(A=j.id,Gs=!0),El||y!==P){Xe.setValue(N,"projectionMatrix",P.projectionMatrix),Xe.setValue(N,"viewMatrix",P.matrixWorldInverse);let dn=Xe.map.cameraPosition;dn!==void 0&&dn.setValue(N,Pt.setFromMatrixPosition(P.matrixWorld)),ct.logarithmicDepthBuffer&&Xe.setValue(N,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Xe.setValue(N,"isOrthographic",P.isOrthographicCamera===!0),y!==P&&(y=P,Gs=!0,ua=!0)}if($.isSkinnedMesh){Xe.setOptional(N,$,"bindMatrix"),Xe.setOptional(N,$,"bindMatrixInverse");let dn=$.skeleton;dn&&(ct.floatVertexTextures?(dn.boneTexture===null&&dn.computeBoneTexture(),Xe.setValue(N,"boneTexture",dn.boneTexture,R)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}$.isBatchedMesh&&(Xe.setOptional(N,$,"batchingTexture"),Xe.setValue(N,"batchingTexture",$._matricesTexture,R));let da=J.morphAttributes;if((da.position!==void 0||da.normal!==void 0||da.color!==void 0&&ct.isWebGL2===!0)&&Qt.update($,J,Ei),(Gs||Jt.receiveShadow!==$.receiveShadow)&&(Jt.receiveShadow=$.receiveShadow,Xe.setValue(N,"receiveShadow",$.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(bi.envMap.value=Ft,bi.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),Gs&&(Xe.setValue(N,"toneMappingExposure",_.toneMappingExposure),Jt.needsLights&&pd(bi,ua),Mt&&j.fog===!0&&mt.refreshFogUniforms(bi,Mt),mt.refreshMaterialUniforms(bi,j,O,D,ut),ys.upload(N,vl(Jt),bi,R)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(ys.upload(N,vl(Jt),bi,R),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Xe.setValue(N,"center",$.center),Xe.setValue(N,"modelViewMatrix",$.modelViewMatrix),Xe.setValue(N,"normalMatrix",$.normalMatrix),Xe.setValue(N,"modelMatrix",$.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let dn=j.uniformsGroups;for(let fa=0,gd=dn.length;fa<gd;fa++)if(ct.isWebGL2){let bl=dn[fa];se.update(bl,Ei),se.bind(bl,Ei)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ei}function pd(P,W){P.ambientLightColor.needsUpdate=W,P.lightProbe.needsUpdate=W,P.directionalLights.needsUpdate=W,P.directionalLightShadows.needsUpdate=W,P.pointLights.needsUpdate=W,P.pointLightShadows.needsUpdate=W,P.spotLights.needsUpdate=W,P.spotLightShadows.needsUpdate=W,P.rectAreaLights.needsUpdate=W,P.hemisphereLights.needsUpdate=W}function md(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(P,W,J){pt.get(P.texture).__webglTexture=W,pt.get(P.depthTexture).__webglTexture=J;let j=pt.get(P);j.__hasExternalTextures=!0,j.__hasExternalTextures&&(j.__autoAllocateDepthBuffer=J===void 0,j.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(P,W){let J=pt.get(P);J.__webglFramebuffer=W,J.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(P,W=0,J=0){w=P,S=W,b=J;let j=!0,$=null,Mt=!1,Ct=!1;if(P){let Ft=pt.get(P);Ft.__useDefaultFramebuffer!==void 0?(et.bindFramebuffer(N.FRAMEBUFFER,null),j=!1):Ft.__webglFramebuffer===void 0?R.setupRenderTarget(P):Ft.__hasExternalTextures&&R.rebindTextures(P,pt.get(P.texture).__webglTexture,pt.get(P.depthTexture).__webglTexture);let Zt=P.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Ct=!0);let kt=pt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(kt[W])?$=kt[W][J]:$=kt[W],Mt=!0):ct.isWebGL2&&P.samples>0&&R.useMultisampledRTT(P)===!1?$=pt.get(P).__webglMultisampledFramebuffer:Array.isArray(kt)?$=kt[J]:$=kt,M.copy(P.viewport),I.copy(P.scissor),z=P.scissorTest}else M.copy(X).multiplyScalar(O).floor(),I.copy(Z).multiplyScalar(O).floor(),z=K;if(et.bindFramebuffer(N.FRAMEBUFFER,$)&&ct.drawBuffers&&j&&et.drawBuffers(P,$),et.viewport(M),et.scissor(I),et.setScissorTest(z),Mt){let Ft=pt.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ft.__webglTexture,J)}else if(Ct){let Ft=pt.get(P.texture),Zt=W||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ft.__webglTexture,J||0,Zt)}A=-1},this.readRenderTargetPixels=function(P,W,J,j,$,Mt,Ct){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=pt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ct!==void 0&&(Nt=Nt[Ct]),Nt){et.bindFramebuffer(N.FRAMEBUFFER,Nt);try{let Ft=P.texture,Zt=Ft.format,kt=Ft.type;if(Zt!==wn&&wt.convert(Zt)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Gt=kt===rr&&(Q.has("EXT_color_buffer_half_float")||ct.isWebGL2&&Q.has("EXT_color_buffer_float"));if(kt!==ui&&wt.convert(kt)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_TYPE)&&!(kt===ci&&(ct.isWebGL2||Q.has("OES_texture_float")||Q.has("WEBGL_color_buffer_float")))&&!Gt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=P.width-j&&J>=0&&J<=P.height-$&&N.readPixels(W,J,j,$,wt.convert(Zt),wt.convert(kt),Mt)}finally{let Ft=w!==null?pt.get(w).__webglFramebuffer:null;et.bindFramebuffer(N.FRAMEBUFFER,Ft)}}},this.copyFramebufferToTexture=function(P,W,J=0){let j=Math.pow(2,-J),$=Math.floor(W.image.width*j),Mt=Math.floor(W.image.height*j);R.setTexture2D(W,0),N.copyTexSubImage2D(N.TEXTURE_2D,J,0,0,P.x,P.y,$,Mt),et.unbindTexture()},this.copyTextureToTexture=function(P,W,J,j=0){let $=W.image.width,Mt=W.image.height,Ct=wt.convert(J.format),Nt=wt.convert(J.type);R.setTexture2D(J,0),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,J.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,J.unpackAlignment),W.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,j,P.x,P.y,$,Mt,Ct,Nt,W.image.data):W.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,j,P.x,P.y,W.mipmaps[0].width,W.mipmaps[0].height,Ct,W.mipmaps[0].data):N.texSubImage2D(N.TEXTURE_2D,j,P.x,P.y,Ct,Nt,W.image),j===0&&J.generateMipmaps&&N.generateMipmap(N.TEXTURE_2D),et.unbindTexture()},this.copyTextureToTexture3D=function(P,W,J,j,$=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Mt=P.max.x-P.min.x+1,Ct=P.max.y-P.min.y+1,Nt=P.max.z-P.min.z+1,Ft=wt.convert(j.format),Zt=wt.convert(j.type),kt;if(j.isData3DTexture)R.setTexture3D(j,0),kt=N.TEXTURE_3D;else if(j.isDataArrayTexture||j.isCompressedArrayTexture)R.setTexture2DArray(j,0),kt=N.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,j.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,j.unpackAlignment);let Gt=N.getParameter(N.UNPACK_ROW_LENGTH),Te=N.getParameter(N.UNPACK_IMAGE_HEIGHT),cn=N.getParameter(N.UNPACK_SKIP_PIXELS),Oe=N.getParameter(N.UNPACK_SKIP_ROWS),Fn=N.getParameter(N.UNPACK_SKIP_IMAGES),ve=J.isCompressedTexture?J.mipmaps[$]:J.image;N.pixelStorei(N.UNPACK_ROW_LENGTH,ve.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ve.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,P.min.x),N.pixelStorei(N.UNPACK_SKIP_ROWS,P.min.y),N.pixelStorei(N.UNPACK_SKIP_IMAGES,P.min.z),J.isDataTexture||J.isData3DTexture?N.texSubImage3D(kt,$,W.x,W.y,W.z,Mt,Ct,Nt,Ft,Zt,ve.data):J.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),N.compressedTexSubImage3D(kt,$,W.x,W.y,W.z,Mt,Ct,Nt,Ft,ve.data)):N.texSubImage3D(kt,$,W.x,W.y,W.z,Mt,Ct,Nt,Ft,Zt,ve),N.pixelStorei(N.UNPACK_ROW_LENGTH,Gt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Te),N.pixelStorei(N.UNPACK_SKIP_PIXELS,cn),N.pixelStorei(N.UNPACK_SKIP_ROWS,Oe),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Fn),$===0&&j.generateMipmaps&&N.generateMipmap(kt),et.unbindTexture()},this.initTexture=function(P){P.isCubeTexture?R.setTextureCube(P,0):P.isData3DTexture?R.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?R.setTexture2DArray(P,0):R.setTexture2D(P,0),et.unbindTexture()},this.resetState=function(){S=0,b=0,w=null,et.reset(),Xt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Wc?"display-p3":"srgb",e.unpackColorSpace=ae.workingColorSpace===Go?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===fe?Ui:fu}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Ui?fe:Zn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Mc=class extends Oi{};Mc.prototype.isWebGL1Renderer=!0;Kn=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new _t(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Fi=class extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},Ec=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ic,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Yn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},tn=new L,Po=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Xn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Xn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Xn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Xn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array),s=ce(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array),s=ce(s,this.array),r=ce(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Hi=class extends mi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new _t(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Zs=new L,ls=new L,hs=new L,us=new nt,$s=new nt,wu=new re,io=new L,Js=new L,so=new L,Wh=new nt,qa=new nt,Xh=new nt,ws=class extends $e{constructor(t=new Hi){if(super(),this.isSprite=!0,this.type="Sprite",cs===void 0){cs=new Be;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ec(e,5);cs.setIndex([0,1,2,0,2,3]),cs.setAttribute("position",new Po(i,3,0,!1)),cs.setAttribute("uv",new Po(i,2,3,!1))}this.geometry=cs,this.material=t,this.center=new nt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ls.setFromMatrixScale(this.matrixWorld),wu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),hs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ls.multiplyScalar(-hs.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;ro(io.set(-.5,-.5,0),hs,o,ls,s,r),ro(Js.set(.5,-.5,0),hs,o,ls,s,r),ro(so.set(.5,.5,0),hs,o,ls,s,r),Wh.set(0,0),qa.set(1,0),Xh.set(1,1);let a=t.ray.intersectTriangle(io,Js,so,!1,Zs);if(a===null&&(ro(Js.set(-.5,.5,0),hs,o,ls,s,r),qa.set(0,1),a=t.ray.intersectTriangle(io,so,Js,!1,Zs),a===null))return;let c=t.ray.origin.distanceTo(Zs);c<t.near||c>t.far||e.push({distance:c,point:Zs.clone(),uv:Li.getInterpolation(Zs,io,Js,so,Wh,qa,Xh,new nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};Lo=class extends Ge{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ds=new re,qh=new re,oo=[],Yh=new Jn,hx=new re,Ks=new tt,js=new Ni,cr=class extends tt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Lo(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,hx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ds),Yh.copy(t.boundingBox).applyMatrix4(ds),this.boundingBox.union(Yh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ni),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ds),js.copy(t.boundingSphere).applyMatrix4(ds),this.boundingSphere.union(js)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ks.geometry=this.geometry,Ks.material=this.material,Ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),js.copy(this.boundingSphere),js.applyMatrix4(i),t.ray.intersectsSphere(js)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ds),qh.multiplyMatrices(i,ds),Ks.matrixWorld=qh,Ks.raycast(t,oo);for(let o=0,a=oo.length;o<a;o++){let c=oo[o];c.instanceId=r,c.object=this,e.push(c)}oo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Lo(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends xn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,m=(o-h)/d;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new nt:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new L,s=[],r=[],o=[],a=new L,c=new re;for(let m=0;m<=t;m++){let g=m/t;s[m]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ve(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,g))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Ve(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],m*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},lr=class extends yn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e){let i=e||new nt,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,m=l-this.aY;c=d*h-m*u+this.aX,l=d*u+m*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},bc=class extends lr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};ao=new L,Ya=new qc,Za=new qc,$a=new qc,Ts=class extends yn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new L){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(ao.subVectors(s[0],s[1]).add(s[0]),l=ao);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ao.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ao),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),m),x=Math.pow(u.distanceToSquared(d),m),p=Math.pow(d.distanceToSquared(h),m);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Ya.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,x,p),Za.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,x,p),$a.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(Ya.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Za.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),$a.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(Ya.calc(c),Za.calc(c),$a.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Io=class extends yn{constructor(t=new nt,e=new nt,i=new nt,s=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new nt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ir(t,s.x,r.x,o.x,a.x),ir(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Sc=class extends yn{constructor(t=new L,e=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ir(t,s.x,r.x,o.x,a.x),ir(t,s.y,r.y,o.y,a.y),ir(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Do=class extends yn{constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wc=class extends yn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uo=class extends yn{constructor(t=new nt,e=new nt,i=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new nt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(nr(t,s.x,r.x,o.x),nr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},No=class extends yn{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(nr(t,s.x,r.x,o.x),nr(t,s.y,r.y,o.y),nr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bi=class extends yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Zh(a,c.x,l.x,h.x,u.x),Zh(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new nt().fromArray(s))}return this}},Oo=Object.freeze({__proto__:null,ArcCurve:bc,CatmullRomCurve3:Ts,CubicBezierCurve:Io,CubicBezierCurve3:Sc,EllipseCurve:lr,LineCurve:Do,LineCurve3:wc,QuadraticBezierCurve:Uo,QuadraticBezierCurve3:No,SplineCurve:Bi}),Tc=class extends yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Oo[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Oo[s.type]().fromJSON(s))}return this}},gi=class extends Tc{constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Do(this.currentPoint.clone(),new nt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Uo(this.currentPoint.clone(),new nt(t,e),new nt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Io(this.currentPoint.clone(),new nt(t,e),new nt(i,s),new nt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Bi(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new lr(t,e,i,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},We=class n extends Be{constructor(t=[new nt(0,-.5),new nt(.5,0),new nt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ve(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new L,d=new nt,m=new L,g=new L,x=new L,p=0,f=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,f=t[v+1].y-t[v].y,m.x=f*1,m.y=-p,m.z=f*0,x.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:p=t[v+1].x-t[v].x,f=t[v+1].y-t[v].y,m.x=f*1,m.y=-p,m.z=f*0,g.copy(m),m.x+=x.x,m.y+=x.y,m.z+=x.z,m.normalize(),c.push(m.x,m.y,m.z),x.copy(g)}for(let v=0;v<=e;v++){let _=i+v*h*s,E=Math.sin(_),S=Math.cos(_);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*E,u.y=t[b].y,u.z=t[b].x*S,o.push(u.x,u.y,u.z),d.x=v/e,d.y=b/(t.length-1),a.push(d.x,d.y);let w=c[3*b+0]*E,A=c[3*b+1],y=c[3*b+0]*S;l.push(w,A,y)}}for(let v=0;v<e;v++)for(let _=0;_<t.length-1;_++){let E=_+v*t.length,S=E,b=E+t.length,w=E+t.length+1,A=E+1;r.push(S,b,A),r.push(w,A,b)}this.setIndex(r),this.setAttribute("position",new jt(o,3)),this.setAttribute("uv",new jt(a,2)),this.setAttribute("normal",new jt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},hr=class n extends We{constructor(t=1,e=1,i=4,s=8){let r=new gi;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}},As=class n extends Be{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new L,h=new nt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let m=i+u/e*s;l.x=t*Math.cos(m),l.y=t*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new jt(o,3)),this.setAttribute("normal",new jt(a,3)),this.setAttribute("uv",new jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ue=class n extends Be{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],m=[],g=0,x=[],p=i/2,f=0;v(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(d,3)),this.setAttribute("uv",new jt(m,2));function v(){let E=new L,S=new L,b=0,w=(e-t)/i;for(let A=0;A<=r;A++){let y=[],M=A/r,I=M*(e-t)+t;for(let z=0;z<=s;z++){let G=z/s,C=G*c+a,B=Math.sin(C),D=Math.cos(C);S.x=I*B,S.y=-M*i+p,S.z=I*D,u.push(S.x,S.y,S.z),E.set(B,w,D).normalize(),d.push(E.x,E.y,E.z),m.push(G,1-M),y.push(g++)}x.push(y)}for(let A=0;A<s;A++)for(let y=0;y<r;y++){let M=x[y][A],I=x[y+1][A],z=x[y+1][A+1],G=x[y][A+1];h.push(M,I,G),h.push(I,z,G),b+=6}l.addGroup(f,b,0),f+=b}function _(E){let S=g,b=new nt,w=new L,A=0,y=E===!0?t:e,M=E===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,p*M,0),d.push(0,M,0),m.push(.5,.5),g++;let I=g;for(let z=0;z<=s;z++){let C=z/s*c+a,B=Math.cos(C),D=Math.sin(C);w.x=y*D,w.y=p*M,w.z=y*B,u.push(w.x,w.y,w.z),d.push(0,M,0),b.x=B*.5+.5,b.y=D*.5*M+.5,m.push(b.x,b.y),g++}for(let z=0;z<s;z++){let G=S+z,C=I+z;E===!0?h.push(C,C+1,G):h.push(C+1,C,G),A+=3}l.addGroup(f,A,E===!0?1:2),f+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ur=class n extends Ue{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fo=class n extends Be{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new jt(r,3)),this.setAttribute("normal",new jt(r.slice(),3)),this.setAttribute("uv",new jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let _=new L,E=new L,S=new L;for(let b=0;b<e.length;b+=3)m(e[b+0],_),m(e[b+1],E),m(e[b+2],S),c(_,E,S,v)}function c(v,_,E,S){let b=S+1,w=[];for(let A=0;A<=b;A++){w[A]=[];let y=v.clone().lerp(E,A/b),M=_.clone().lerp(E,A/b),I=b-A;for(let z=0;z<=I;z++)z===0&&A===b?w[A][z]=y:w[A][z]=y.clone().lerp(M,z/I)}for(let A=0;A<b;A++)for(let y=0;y<2*(b-A)-1;y++){let M=Math.floor(y/2);y%2===0?(d(w[A][M+1]),d(w[A+1][M]),d(w[A][M])):(d(w[A][M+1]),d(w[A+1][M+1]),d(w[A+1][M]))}}function l(v){let _=new L;for(let E=0;E<r.length;E+=3)_.x=r[E+0],_.y=r[E+1],_.z=r[E+2],_.normalize().multiplyScalar(v),r[E+0]=_.x,r[E+1]=_.y,r[E+2]=_.z}function h(){let v=new L;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let E=p(v)/2/Math.PI+.5,S=f(v)/Math.PI+.5;o.push(E,1-S)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){let _=o[v+0],E=o[v+2],S=o[v+4],b=Math.max(_,E,S),w=Math.min(_,E,S);b>.9&&w<.1&&(_<.2&&(o[v+0]+=1),E<.2&&(o[v+2]+=1),S<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function m(v,_){let E=v*3;_.x=t[E+0],_.y=t[E+1],_.z=t[E+2]}function g(){let v=new L,_=new L,E=new L,S=new L,b=new nt,w=new nt,A=new nt;for(let y=0,M=0;y<r.length;y+=9,M+=6){v.set(r[y+0],r[y+1],r[y+2]),_.set(r[y+3],r[y+4],r[y+5]),E.set(r[y+6],r[y+7],r[y+8]),b.set(o[M+0],o[M+1]),w.set(o[M+2],o[M+3]),A.set(o[M+4],o[M+5]),S.copy(v).add(_).add(E).divideScalar(3);let I=p(S);x(b,M+0,v,I),x(w,M+2,_,I),x(A,M+4,E,I)}}function x(v,_,E,S){S<0&&v.x===1&&(o[_]=v.x-1),E.x===0&&E.z===0&&(o[_]=S/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function f(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},xi=class extends gi{constructor(t){super(t),this.uuid=Yn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new gi().fromJSON(s))}return this}},yx={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Tu(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,d,m;if(i&&(r=bx(n,t,r,e)),n.length>80*e){a=l=n[0],c=h=n[1];for(let g=e;g<s;g+=e)u=n[g],d=n[g+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);m=Math.max(l-a,h-c),m=m!==0?32767/m:0}return dr(r,o,e,a,c,m,0),o}};di=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Jh(t),Kh(i,t);let o=t.length;e.forEach(Jh);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Kh(i,e[c]);let a=yx.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};mr=class n extends Be{constructor(t=new xi([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new jt(s,3)),this.setAttribute("uv",new jt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:m-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Nx,_,E=!1,S,b,w,A;f&&(_=f.getSpacedPoints(h),E=!0,d=!1,S=f.computeFrenetFrames(h,!1),b=new L,w=new L,A=new L),d||(p=0,m=0,g=0,x=0);let y=a.extractPoints(l),M=y.shape,I=y.holes;if(!di.isClockWise(M)){M=M.reverse();for(let N=0,lt=I.length;N<lt;N++){let Q=I[N];di.isClockWise(Q)&&(I[N]=Q.reverse())}}let G=di.triangulateShape(M,I),C=M;for(let N=0,lt=I.length;N<lt;N++){let Q=I[N];M=M.concat(Q)}function B(N,lt,Q){return lt||console.error("THREE.ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(lt,Q)}let D=M.length,O=G.length;function F(N,lt,Q){let ct,et,vt,pt=N.x-lt.x,R=N.y-lt.y,T=Q.x-N.x,q=Q.y-N.y,at=pt*pt+R*R,rt=pt*q-R*T;if(Math.abs(rt)>Number.EPSILON){let st=Math.sqrt(at),Tt=Math.sqrt(T*T+q*q),mt=lt.x-R/st,Et=lt.y+pt/st,Dt=Q.x-q/Tt,Vt=Q.y+T/Tt,ot=((Dt-mt)*q-(Vt-Et)*T)/(pt*q-R*T);ct=mt+pt*ot-N.x,et=Et+R*ot-N.y;let ie=ct*ct+et*et;if(ie<=2)return new nt(ct,et);vt=Math.sqrt(ie/2)}else{let st=!1;pt>Number.EPSILON?T>Number.EPSILON&&(st=!0):pt<-Number.EPSILON?T<-Number.EPSILON&&(st=!0):Math.sign(R)===Math.sign(q)&&(st=!0),st?(ct=-R,et=pt,vt=Math.sqrt(at)):(ct=pt,et=R,vt=Math.sqrt(at/2))}return new nt(ct/vt,et/vt)}let k=[];for(let N=0,lt=C.length,Q=lt-1,ct=N+1;N<lt;N++,Q++,ct++)Q===lt&&(Q=0),ct===lt&&(ct=0),k[N]=F(C[N],C[Q],C[ct]);let X=[],Z,K=k.concat();for(let N=0,lt=I.length;N<lt;N++){let Q=I[N];Z=[];for(let ct=0,et=Q.length,vt=et-1,pt=ct+1;ct<et;ct++,vt++,pt++)vt===et&&(vt=0),pt===et&&(pt=0),Z[ct]=F(Q[ct],Q[vt],Q[pt]);X.push(Z),K=K.concat(Z)}for(let N=0;N<p;N++){let lt=N/p,Q=m*Math.cos(lt*Math.PI/2),ct=g*Math.sin(lt*Math.PI/2)+x;for(let et=0,vt=C.length;et<vt;et++){let pt=B(C[et],k[et],ct);ht(pt.x,pt.y,-Q)}for(let et=0,vt=I.length;et<vt;et++){let pt=I[et];Z=X[et];for(let R=0,T=pt.length;R<T;R++){let q=B(pt[R],Z[R],ct);ht(q.x,q.y,-Q)}}}let V=g+x;for(let N=0;N<D;N++){let lt=d?B(M[N],K[N],V):M[N];E?(w.copy(S.normals[0]).multiplyScalar(lt.x),b.copy(S.binormals[0]).multiplyScalar(lt.y),A.copy(_[0]).add(w).add(b),ht(A.x,A.y,A.z)):ht(lt.x,lt.y,0)}for(let N=1;N<=h;N++)for(let lt=0;lt<D;lt++){let Q=d?B(M[lt],K[lt],V):M[lt];E?(w.copy(S.normals[N]).multiplyScalar(Q.x),b.copy(S.binormals[N]).multiplyScalar(Q.y),A.copy(_[N]).add(w).add(b),ht(A.x,A.y,A.z)):ht(Q.x,Q.y,u/h*N)}for(let N=p-1;N>=0;N--){let lt=N/p,Q=m*Math.cos(lt*Math.PI/2),ct=g*Math.sin(lt*Math.PI/2)+x;for(let et=0,vt=C.length;et<vt;et++){let pt=B(C[et],k[et],ct);ht(pt.x,pt.y,u+Q)}for(let et=0,vt=I.length;et<vt;et++){let pt=I[et];Z=X[et];for(let R=0,T=pt.length;R<T;R++){let q=B(pt[R],Z[R],ct);E?ht(q.x,q.y+_[h-1].y,_[h-1].x+Q):ht(q.x,q.y,u+Q)}}}Y(),it();function Y(){let N=s.length/3;if(d){let lt=0,Q=D*lt;for(let ct=0;ct<O;ct++){let et=G[ct];At(et[2]+Q,et[1]+Q,et[0]+Q)}lt=h+p*2,Q=D*lt;for(let ct=0;ct<O;ct++){let et=G[ct];At(et[0]+Q,et[1]+Q,et[2]+Q)}}else{for(let lt=0;lt<O;lt++){let Q=G[lt];At(Q[2],Q[1],Q[0])}for(let lt=0;lt<O;lt++){let Q=G[lt];At(Q[0]+D*h,Q[1]+D*h,Q[2]+D*h)}}i.addGroup(N,s.length/3-N,0)}function it(){let N=s.length/3,lt=0;ut(C,lt),lt+=C.length;for(let Q=0,ct=I.length;Q<ct;Q++){let et=I[Q];ut(et,lt),lt+=et.length}i.addGroup(N,s.length/3-N,1)}function ut(N,lt){let Q=N.length;for(;--Q>=0;){let ct=Q,et=Q-1;et<0&&(et=N.length-1);for(let vt=0,pt=h+p*2;vt<pt;vt++){let R=D*vt,T=D*(vt+1),q=lt+ct+R,at=lt+et+R,rt=lt+et+T,st=lt+ct+T;Pt(q,at,rt,st)}}}function ht(N,lt,Q){c.push(N),c.push(lt),c.push(Q)}function At(N,lt,Q){bt(N),bt(lt),bt(Q);let ct=s.length/3,et=v.generateTopUV(i,s,ct-3,ct-2,ct-1);St(et[0]),St(et[1]),St(et[2])}function Pt(N,lt,Q,ct){bt(N),bt(lt),bt(ct),bt(lt),bt(Q),bt(ct);let et=s.length/3,vt=v.generateSideWallUV(i,s,et-6,et-3,et-2,et-1);St(vt[0]),St(vt[1]),St(vt[3]),St(vt[1]),St(vt[2]),St(vt[3])}function bt(N){s.push(c[N*3+0]),s.push(c[N*3+1]),s.push(c[N*3+2])}function St(N){r.push(N.x),r.push(N.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Ox(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Oo[s.type]().fromJSON(s)),new n(i,t.options)}},Nx={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new nt(r,o),new nt(a,c),new nt(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],m=t[s*3+1],g=t[s*3+2],x=t[r*3],p=t[r*3+1],f=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new nt(o,1-c),new nt(l,1-u),new nt(d,1-g),new nt(x,1-f)]:[new nt(a,1-c),new nt(h,1-u),new nt(m,1-g),new nt(p,1-f)]}};Rs=class n extends Fo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},ki=class n extends Fo{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},gr=class n extends Be{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,d=(e-t)/s,m=new L,g=new nt;for(let x=0;x<=s;x++){for(let p=0;p<=i;p++){let f=r+p/i*o;m.x=u*Math.cos(f),m.y=u*Math.sin(f),c.push(m.x,m.y,m.z),l.push(0,0,1),g.x=(m.x/e+1)/2,g.y=(m.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){let p=x*(i+1);for(let f=0;f<i;f++){let v=f+p,_=v,E=v+i+1,S=v+i+2,b=v+1;a.push(_,E,b),a.push(E,S,b)}}this.setIndex(a),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(l,3)),this.setAttribute("uv",new jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ho=class n extends Be{constructor(t=new xi([new nt(0,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new jt(s,3)),this.setAttribute("normal",new jt(r,3)),this.setAttribute("uv",new jt(o,2));function l(h){let u=s.length/3,d=h.extractPoints(e),m=d.shape,g=d.holes;di.isClockWise(m)===!1&&(m=m.reverse());for(let p=0,f=g.length;p<f;p++){let v=g[p];di.isClockWise(v)===!0&&(g[p]=v.reverse())}let x=di.triangulateShape(m,g);for(let p=0,f=g.length;p<f;p++){let v=g[p];m=m.concat(v)}for(let p=0,f=m.length;p<f;p++){let v=m[p];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let p=0,f=x.length;p<f;p++){let v=x[p],_=v[0]+u,E=v[1]+u,S=v[2]+u;i.push(_,E,S),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Fx(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};un=class n extends Be{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new L,d=new L,m=[],g=[],x=[],p=[];for(let f=0;f<=i;f++){let v=[],_=f/i,E=0;f===0&&o===0?E=.5/e:f===i&&c===Math.PI&&(E=-.5/e);for(let S=0;S<=e;S++){let b=S/e;u.x=-t*Math.cos(s+b*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+b*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),p.push(b+E,1-_),v.push(l++)}h.push(v)}for(let f=0;f<i;f++)for(let v=0;v<e;v++){let _=h[f][v+1],E=h[f][v],S=h[f+1][v],b=h[f+1][v+1];(f!==0||o>0)&&m.push(_,E,b),(f!==i-1||c<Math.PI)&&m.push(E,S,b)}this.setIndex(m),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(x,3)),this.setAttribute("uv",new jt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},jn=class n extends Be{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new L,u=new L,d=new L;for(let m=0;m<=i;m++)for(let g=0;g<=s;g++){let x=g/s*r,p=m/i*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(x),u.y=(t+e*Math.cos(p))*Math.sin(x),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(m/i)}for(let m=1;m<=i;m++)for(let g=1;g<=s;g++){let x=(s+1)*m+g-1,p=(s+1)*(m-1)+g-1,f=(s+1)*(m-1)+g,v=(s+1)*m+g;o.push(x,p,v),o.push(p,f,v)}this.setIndex(o),this.setAttribute("position",new jt(a,3)),this.setAttribute("normal",new jt(c,3)),this.setAttribute("uv",new jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},xr=class n extends Be{constructor(t=new No(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,c=new L,l=new nt,h=new L,u=[],d=[],m=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(d,3)),this.setAttribute("uv",new jt(m,2));function x(){for(let _=0;_<e;_++)p(_);p(r===!1?e:0),v(),f()}function p(_){h=t.getPointAt(_/e,h);let E=o.normals[_],S=o.binormals[_];for(let b=0;b<=s;b++){let w=b/s*Math.PI*2,A=Math.sin(w),y=-Math.cos(w);c.x=y*E.x+A*S.x,c.y=y*E.y+A*S.y,c.z=y*E.z+A*S.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function f(){for(let _=1;_<=e;_++)for(let E=1;E<=s;E++){let S=(s+1)*(_-1)+(E-1),b=(s+1)*_+(E-1),w=(s+1)*_+E,A=(s+1)*(_-1)+E;g.push(S,b,A),g.push(b,w,A)}}function v(){for(let _=0;_<=e;_++)for(let E=0;E<=s;E++)l.x=_/e,l.y=E/s,m.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Oo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},ne=class extends mi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new _t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pu,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};Cs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Cc=class extends Cs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eh,endingEnd:eh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case nh:r=t,a=2*e-i;break;case ih:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case nh:o=t,c=2*i-e;break;case ih:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(i-e)/(s-e),x=g*g,p=x*g,f=-d*p+2*d*x-d*g,v=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*g+1,_=(-1-m)*p+(1.5+m)*x+.5*g,E=m*p-m*x;for(let S=0;S!==a;++S)r[S]=f*o[h+S]+v*o[l+S]+_*o[c+S]+E*o[u+S];return r}},Pc=class extends Cs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Lc=class extends Cs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},An=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ho(e,this.TimeBufferType),this.values=ho(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ho(t.times,Array),values:ho(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Cc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case fo:e=this.InterpolantFactoryMethodDiscrete;break;case po:e=this.InterpolantFactoryMethodLinear;break;case Ma:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fo;case this.InterpolantFactoryMethodLinear:return po;case this.InterpolantFactoryMethodSmooth:return Ma}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Hx(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ma,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*i,d=u-i,m=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[m+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let m=0;m!==i;++m)e[d+m]=e[u+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=po;Vi=class extends An{};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=fo;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;Ic=class extends An{};Ic.prototype.ValueTypeName="color";Dc=class extends An{};Dc.prototype.ValueTypeName="number";Uc=class extends Cs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Tn.slerpFlat(r,0,o,l-a,o,l,c);return r}},yr=class extends An{InterpolantFactoryMethodLinear(t){return new Uc(this.times,this.values,this.getValueSize(),t)}};yr.prototype.ValueTypeName="quaternion";yr.prototype.DefaultInterpolation=po;yr.prototype.InterpolantFactoryMethodSmooth=void 0;Gi=class extends An{};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=fo;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;Nc=class extends An{};Nc.prototype.ValueTypeName="vector";Oc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let m=l[u],g=l[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}},Bx=new Oc,Fc=class{constructor(t){this.manager=t!==void 0?t:Bx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Fc.DEFAULT_MATERIAL_NAME="__DEFAULT";_r=class extends $e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new _t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Ps=class extends _r{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ja=new re,jh=new L,Qh=new L,Bo=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ar,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;jh.setFromMatrixPosition(t.matrixWorld),e.position.copy(jh),Qh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qh),e.updateMatrixWorld(),Ja.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ja),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ja)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},tu=new re,Qs=new L,Ka=new L,Hc=class extends Bo{constructor(){super(new Ze(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new nt(4,2),this._viewportCount=6,this._viewports=[new xe(2,1,1,1),new xe(0,1,1,1),new xe(3,1,1,1),new xe(1,1,1,1),new xe(3,0,1,1),new xe(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Qs.setFromMatrixPosition(t.matrixWorld),i.position.copy(Qs),Ka.copy(i.position),Ka.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Ka),i.updateMatrixWorld(),s.makeTranslation(-Qs.x,-Qs.y,-Qs.z),tu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tu)}},ze=class extends _r{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Hc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Bc=class extends Bo{constructor(){super(new bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ls=class extends _r{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new Bc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},zo=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=eu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=eu();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};Yc="\\[\\]\\.:\\/",zx=new RegExp("["+Yc+"]","g"),Zc="[^"+Yc+"]",kx="[^"+Yc.replace("\\.","")+"]",Vx=/((?:WC+[\/:])*)/.source.replace("WC",Zc),Gx=/(WCOD+)?/.source.replace("WCOD",kx),Wx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zc),Xx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zc),qx=new RegExp("^"+Vx+Gx+Wx+Xx+"$"),Yx=["material","materials","bones","map"],zc=class{constructor(t,e,i){let s=i||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ge=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zx,"")}static parseTrackName(t){let e=qx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Yx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=zc;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Oy=new Float32Array(1),ko=class{constructor(t,e,i=0,s=1/0){this.ray=new bo(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new or,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,i=[]){return kc(t,this,i,e),i.sort(nu),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)kc(t[s],this,i,e);return i.sort(nu),i}};typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160")});function Ds(n){let t=new we;return t.color.setScalar(n),t}var Yo,Cu=pa(()=>{qo();Yo=class extends Fi{constructor(t=null){super();let e=new Le;e.deleteAttribute("uv");let i=new ne({side:He}),s=new ne,r=5;t!==null&&t._useLegacyLights===!1&&(r=900);let o=new ze(16777215,r,28,2);o.position.set(.418,16.199,.3),this.add(o);let a=new tt(e,i);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let c=new tt(e,s);c.position.set(-10.906,2.009,1.846),c.rotation.set(0,-.195,0),c.scale.set(2.328,7.905,4.651),this.add(c);let l=new tt(e,s);l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),this.add(l);let h=new tt(e,s);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let u=new tt(e,s);u.position.set(-2.017,.018,6.124),u.rotation.set(0,.333,0),u.scale.set(2.002,4.566,2.064),this.add(u);let d=new tt(e,s);d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),this.add(d);let m=new tt(e,s);m.position.set(-2.193,-.369,-5.547),m.rotation.set(0,.516,0),m.scale.set(3.875,3.487,2.986),this.add(m);let g=new tt(e,Ds(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let x=new tt(e,Ds(50));x.position.set(-16.109,18.021,-8.207),x.scale.set(.1,2.425,2.751),this.add(x);let p=new tt(e,Ds(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let f=new tt(e,Ds(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let v=new tt(e,Ds(20));v.position.set(3.235,11.486,-12.541),v.scale.set(2.5,2,.1),this.add(v);let _=new tt(e,Ds(100));_.position.set(0,20,0),_.scale.set(1,.1,1),this.add(_)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}}});function _n(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;vr.copy(t),vr[i]=0,vr.normalize();let l=.5*o/(o+a),h=1-vr.angleTo(n)/c;return Math.sign(vr[e])===1?h*l:a/(o+a)+l+l*(1-h)}var vr,yi,Pu=pa(()=>{qo();vr=new L;yi=class extends Le{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new L,c=new L,l=new L(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,m=h.length/6,g=new L,x=.5/s;for(let p=0,f=0;p<h.length;p+=3,f+=2)switch(a.fromArray(h,p),c.copy(a),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),h[p+0]=l.x*Math.sign(a.x)+c.x*r,h[p+1]=l.y*Math.sign(a.y)+c.y*r,h[p+2]=l.z*Math.sign(a.z)+c.z*r,u[p+0]=c.x,u[p+1]=c.y,u[p+2]=c.z,Math.floor(p/m)){case 0:g.set(1,0,0),d[f+0]=_n(g,c,"z","y",r,i),d[f+1]=1-_n(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),d[f+0]=1-_n(g,c,"z","y",r,i),d[f+1]=1-_n(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),d[f+0]=1-_n(g,c,"x","z",r,t),d[f+1]=_n(g,c,"z","x",r,i);break;case 3:g.set(0,-1,0),d[f+0]=1-_n(g,c,"x","z",r,t),d[f+1]=1-_n(g,c,"z","x",r,i);break;case 4:g.set(0,0,1),d[f+0]=1-_n(g,c,"x","y",r,t),d[f+1]=1-_n(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),d[f+0]=_n(g,c,"x","y",r,t),d[f+1]=1-_n(g,c,"y","x",r,e);break}}}});var Uy=xd(()=>{qo();Cu();Pu();var Lu=["#0b2aa8","#a8081c","#077a3a","#078288","#ff9e14","#6614a8","#1a48d8","#f2f6ff"],$x={hall:"#120c08",jordan:"#4a4a46",altar:"#3a4034",house:"#3a3026",stones:"#6a5a4a",ending:"#4a4640"},ky=new _t,Zo=new _t,Jx=n=>n<=.0031308?n*12.92:1.055*Math.pow(n,1/2.4)-.055;function Re(n,t){let e=o=>(o=Math.round(255*Math.min(1,Jx(Math.max(0,o)))),isFinite(o)?o:0),i=e(n.r),s=e(n.g),r=e(n.b);return t!==void 0&&!isFinite(t)&&(t=0),t===void 0?`rgb(${i},${s},${r})`:`rgba(${i},${s},${r},${t})`}function Iu(n){if(!n)return null;if(n.userData.swAvg)return n.userData.swAvg;let t=n.image,e=new _t(1,1,1);try{if(t&&t.width){let i=document.createElement("canvas");i.width=i.height=6;let s=i.getContext("2d");s.drawImage(t,0,0,6,6);let r=s.getImageData(0,0,6,6).data,o=0,a=0,c=0;for(let h=0;h<r.length;h+=4)o+=r[h],a+=r[h+1],c+=r[h+2];let l=r.length/4;e=new _t().setRGB(o/l/255,a/l/255,c/l/255,fe)}}catch{}return n.userData.swAvg=e,e}function Kx(n){if(n.userData.swVC)return n.userData.swVC;let t=n.attributes.color,e=new _t(1,1,1);if(t){let i=0,s=0,r=0,o=Math.max(1,Math.floor(t.count/400)),a=0;for(let c=0;c<t.count;c+=o)i+=t.getX(c),s+=t.getY(c),r+=t.getZ(c),a++;e=new _t(i/a,s/a,r/a)}return n.userData.swVC=e,e}var jx=[[0,1,3,2,[-1,0,0]],[4,6,7,5,[1,0,0]],[0,4,5,1,[0,-1,0]],[2,3,7,6,[0,1,0]],[0,2,6,4,[0,0,-1]],[1,5,7,3,[0,0,1]]],sl=class{constructor(){this.domElement=document.createElement("canvas"),this.ctx=this.domElement.getContext("2d"),this.isSoftware=!0,this.autoClear=!0,this.outputColorSpace="srgb",this.toneMapping=0,this.toneMappingExposure=1,this.pr=1,this.w=300,this.h=150,this.info={render:{frame:0}},this.VM=new re,this.MV=new re,this.v=new L,this.items=[],this.lights=[]}setPixelRatio(t){this.pr=Math.min(t||1,1)}getPixelRatio(){return this.pr}setSize(t,e){this.w=t,this.h=e,this.domElement.width=Math.max(1,Math.round(t*this.pr)),this.domElement.height=Math.max(1,Math.round(e*this.pr)),this.domElement.style.width=t+"px",this.domElement.style.height=e+"px"}getSize(t){return t?t.set(this.w,this.h):{width:this.w,height:this.h}}setClearColor(){}dispose(){}compile(){}render(t,e){if(this.info.render.frame++,typeof ta!="undefined"&&t===ta)return this.drawKaleido();this.drawScene(t,e)}proj(t){let e=this.P,i=this.W2,s=this.H2,r=e[0]*t.x+e[8]*t.z,o=e[5]*t.y+e[9]*t.z,a=-t.z;return[i+r/a*i,s-o/a*s]}clipNear(t){let e=-this.near,i=[];for(let s=0;s<t.length;s++){let r=t[s],o=t[(s+1)%t.length],a=r.z<=e,c=o.z<=e;if(a&&i.push(r),a!==c){let l=(e-r.z)/(o.z-r.z);i.push(new L(r.x+(o.x-r.x)*l,r.y+(o.y-r.y)*l,e))}}return i}fogK(t){let e=this.fog;if(!e)return 0;if(e.isFogExp2){let i=e.density*t;return 1-Math.exp(-i*i)}return Math.min(1,Math.max(0,(t-e.near)/(e.far-e.near)))}shade(t,e,i,s,r,o){var h;let a=this.amb.r,c=this.amb.g,l=this.amb.b;if(i)for(let u of this.lights)if(u.dir){let d=Math.max(0,i.x*u.dir.x+i.y*u.dir.y+i.z*u.dir.z)*u.i;a+=u.c.r*d,c+=u.c.g*d,l+=u.c.b*d}else{let d=u.p.x-s.x,m=u.p.y-s.y,g=u.p.z-s.z,x=Math.hypot(d,m,g)+.001;if(u.dist&&x>u.dist)continue;let p=Math.max(.25,(i.x*d+i.y*m+i.z*g)/x),f=u.i/Math.max(.6,Math.pow(x,u.decay||2));if(u.dist){let v=1-Math.pow(x/u.dist,4);f*=v*v}f*=p,a+=u.c.r*f,c+=u.c.g*f,l+=u.c.b*f}else a+=this.dirSum.r,c+=this.dirSum.g,l+=this.dirSum.b;if((r.isMeshBasicMaterial||r.isSpriteMaterial)&&(a=c=l=1),t.setRGB(e.r*a,e.g*c,e.b*l),r.emissive){let u=(h=r.emissiveIntensity)!=null?h:1;t.r+=r.emissive.r*u,t.g+=r.emissive.g*u,t.b+=r.emissive.b*u}if(r.toneMapped!==!1){let u=this.ex;t.r=t.r*u/(1+t.r*u)*1.15,t.g=t.g*u/(1+t.g*u)*1.15,t.b=t.b*u/(1+t.b*u)*1.15}if(r.fog!==!1&&this.fog){let u=this.fogK(o);t.lerp(this.fogC,u)}return t}albedo(t,e){let i=new _t().copy(e.color||Zo.setRGB(1,1,1));if(e.map){let s=Iu(e.map);i.r*=s.r,i.g*=s.g,i.b*=s.b}if(e.vertexColors&&t.geometry.attributes.color){let s=Kx(t.geometry);i.r*=s.r,i.g*=s.g,i.b*=s.b}return t.userData.infected&&!t.userData.out&&i.lerp(Zo.setRGB(.16,.32,.08),.7),i}background(t,e){let i=this.ctx,s=this.W,r=this.H,o=e.getWorldPosition(new L),a=e.getWorldDirection(new L);a.y=0,a.lengthSq()<1e-6&&a.set(0,0,-1),a.normalize();let c=this.v.copy(o).addScaledVector(a,400).applyMatrix4(this.VM),l=r/2;c.z<0&&(l=this.proj(c)[1]),this.hy=l;let h=typeof U!="undefined"&&U.area||"hall",u=typeof U!="undefined"&&U.sky&&U.sky.userData.u,d=this.fogC;if(h==="hall"||!u){let A=i.createLinearGradient(0,l-r,0,l+r);A.addColorStop(0,"#050302"),A.addColorStop(.5,Re(d.clone().multiplyScalar(1.5))),A.addColorStop(1,"#080504"),i.fillStyle=A,i.fillRect(0,0,s,r);return}let m=u.uTop.value,g=u.uHor.value,x=u.uOpen.value,p=u.uShaft.value,f=i.createLinearGradient(0,Math.min(l-r*.9,0),0,l);f.addColorStop(0,Re(m)),f.addColorStop(.75,Re(g.clone().lerp(d,.3))),f.addColorStop(1,Re(d)),i.fillStyle=f,i.fillRect(0,0,s,Math.max(0,l)+1);let v=u.uTime.value;i.save(),i.globalAlpha=.18;for(let A=0;A<7;A++){let y=(A*s*.37+v*6*(1+A%3))%(s*1.6)-s*.3,M=l-r*(.12+.09*(A%4)),I=i.createRadialGradient(y,M,0,y,M,s*.28);I.addColorStop(0,Re(u.uCloud.value.clone().multiplyScalar(1.3))),I.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=I,i.fillRect(y-s*.3,M-s*.3,s*.6,s*.6)}i.restore();let _=u.uSun.value,E=this.v.copy(o).addScaledVector(_,400).applyMatrix4(this.VM),S=Math.min(1,p*.45+x*.9);if(S>.05){let A=s/2,y=-r*.3;E.z<0&&([A,y]=this.proj(E)),i.save(),i.beginPath(),i.rect(0,0,s,Math.max(0,l+r*.04)),i.clip(),i.globalCompositeOperation="lighter";let M=u.uLit.value;for(let I=0;I<16;I++){let z=Math.PI*.5+(I/15-.5)*2.4+Math.sin(v*.07+I*1.7)*.03,G=.025+.02*(I*7%3),C=r*1.8;i.beginPath(),i.moveTo(A,y),i.lineTo(A+Math.cos(z-G)*C,y+Math.sin(z-G)*C),i.lineTo(A+Math.cos(z+G)*C,y+Math.sin(z+G)*C),i.closePath();let B=i.createRadialGradient(A,y,0,A,y,C*.8);B.addColorStop(0,Re(M,.22*S)),B.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=B,i.fill()}if(x>.02){let I=i.createLinearGradient(0,0,0,l);I.addColorStop(0,`rgba(255,246,222,${.75*x})`),I.addColorStop(1,"rgba(255,246,222,0)"),i.fillStyle=I,i.fillRect(0,0,s,l)}i.restore()}let b=new _t($x[h]||"#3a3530"),w=i.createLinearGradient(0,l,0,r+Math.max(0,r-l));w.addColorStop(0,Re(d)),w.addColorStop(.35,Re(b.clone().lerp(d,.35))),w.addColorStop(1,Re(b.multiplyScalar(.7))),i.fillStyle=w,i.fillRect(0,Math.max(0,l),s,r)}drawScene(t,e){let i=this.ctx;this.W=this.domElement.width,this.H=this.domElement.height,this.W2=this.W/2,this.H2=this.H/2,t.updateMatrixWorld(),e.updateMatrixWorld(),this.VM.copy(e.matrixWorldInverse),this.P=e.projectionMatrix.elements,this.near=Math.max(.02,e.near),this.fog=t.fog,this.fogC=this.fog?this.fog.color.clone():t.background&&t.background.isColor?t.background.clone():new _t(0),this.ex=(this.toneMappingExposure||1)*1.25,this.autoClear&&(i.setTransform(1,0,0,1,0,0),i.globalAlpha=1,i.globalCompositeOperation="source-over",this.background(t,e)),this.lights=[],this.amb=new _t(.03,.03,.03),this.dirSum=new _t(0,0,0),t.traverseVisible(l=>{if(!l.isLight)return;let h=l.color.clone(),u=l.intensity;if(!(u<=0))if(l.isHemisphereLight)this.amb.r+=(l.color.r*.6+l.groundColor.r*.4)*u*.55,this.amb.g+=(l.color.g*.6+l.groundColor.g*.4)*u*.55,this.amb.b+=(l.color.b*.6+l.groundColor.b*.4)*u*.55;else if(l.isAmbientLight)this.amb.r+=h.r*u,this.amb.g+=h.g*u,this.amb.b+=h.b*u;else if(l.isDirectionalLight){let d=l.getWorldPosition(new L),m=l.target.getWorldPosition(new L),g=d.sub(m).normalize();this.lights.push({dir:g,c:h,i:u*.8}),this.dirSum.r+=h.r*u*.4,this.dirSum.g+=h.g*u*.4,this.dirSum.b+=h.b*u*.4}else(l.isPointLight||l.isSpotLight)&&this.lights.push({p:l.getWorldPosition(new L),c:h,i:u,dist:l.distance,decay:l.decay})});let s=[],r=e.getWorldPosition(new L),o=[],a=[];for(let l=0;l<8;l++)o.push(new L),a.push(new L);let c=l=>this.fog&&this.fogK(l)>.992;t.traverseVisible(l=>{if(l.isSprite){let C=l.material;if(!C.visible||C.opacity<=.01)return;let B=l.getWorldPosition(new L),D=B.distanceTo(r);if(c(D))return;let O=B.clone().applyMatrix4(this.VM);if(O.z>-this.near)return;let F=new L;l.matrixWorld.decompose(new L,new Tn,F);let k=Math.abs(F.x)*.5*this.P[5]/-O.z*this.H2;if(k<.6)return;let[X,Z]=this.proj(O),K=C.color.clone();if(C.map&&!C.blending){let V=Iu(C.map);K.multiply(V)}this.fog&&C.fog!==!1&&K.lerp(this.fogC,this.fogK(D)*.8),s.push({z:O.z,k:"spr",x:X,y:Z,r:k,ry:k*Math.abs(F.y/F.x||1),col:Re(K),a:C.opacity*(C.blending===gn?.8:.55),add:C.blending===gn});return}if(!l.isMesh||l.isInstancedMesh)return;let h=Array.isArray(l.material)?l.material[0]:l.material;if(!h||h.visible===!1)return;let u=l.geometry;if(u.userData.terrain||l.userData.swSkip)return;let d=null;if((h.isShaderMaterial||h.isRawShaderMaterial)&&(d=h.userData.swColor,!d)||h.transparent&&h.opacity<=.02)return;u.boundingBox||u.computeBoundingBox();let m=u.boundingBox;if(!isFinite(m.min.x))return;let g=m.getCenter(new L).applyMatrix4(l.matrixWorld),x=m.getSize(new L),p=l.matrixWorld.getMaxScaleOnAxis(),f=x.length()*.5*p;if(f>120)return;let v=Math.max(0,g.distanceTo(r)-f);if(c(v))return;this.MV.multiplyMatrices(this.VM,l.matrixWorld);let _=g.clone().applyMatrix4(this.VM);if(_.z-f>-this.near||-_.z>0&&f*this.P[5]/-_.z*this.H2<.7)return;let E=h.transparent?h.opacity:1,S=h.blending===gn;if(d==="caustic"){let[C,B]=this.proj(_),D=f*this.P[5]/Math.max(.05,-_.z)*this.H2*.75;s.push({z:_.z-f,k:"caustic",x:C,y:B,r:D,t:h.uniforms.uTime.value});return}let b=d?new _t(d):this.albedo(l,h),w=u.type,A=g.distanceTo(r),y=/Sphere|Icosahedron|Octahedron|Dodecahedron|Torus/.test(w)||w==="CapsuleGeometry"||w==="LatheGeometry"&&x.x*p<.42&&x.y*p<.42&&x.z*p<.42,M=/Cylinder|Lathe|Cone|Capsule/.test(w)&&!y;if(y||M&&x.x*p<.25&&x.z*p<.25&&x.y*p<.25){let C=Math.max(x.x,x.z)*.5,B=x.y*.5,D=new L;l.matrixWorld.decompose(new L,new Tn,D);let O=this.P[5]/-_.z*this.H2,[F,k]=this.proj(_),X=r.clone().sub(g).normalize();X.y+=.5,X.normalize();let Z=this.shade(new _t,b,X,g,h,A),K=Z.clone().multiplyScalar(1.45).addScalar(.03),V=Z.clone().multiplyScalar(.45);s.push({z:_.z,k:"ball",x:F,y:k,rx:Math.max(.6,C*Math.max(Math.abs(D.x),Math.abs(D.z))*O),ry:Math.max(.6,B*Math.abs(D.y)*O),hi:Re(K),mid:Re(Z),lo:Re(V),a:E,add:S});return}if(M){let C=[x.x,x.y,x.z],B=[[0,1,2],[0,2,1],[1,2,0]],D=B[0],O=1e9;for(let vt of B){let pt=Math.abs(C[vt[0]]-C[vt[1]])/(C[vt[0]]+C[vt[1]]+1e-6);pt<O&&(O=pt,D=vt)}let F=D[2],k=m.getCenter(new L),X=k.clone(),Z=k.clone();X.setComponent(F,m.min.getComponent(F)),Z.setComponent(F,m.max.getComponent(F));let K=(C[D[0]]+C[D[1]])*.25*p,V=X.clone().applyMatrix4(this.MV),Y=Z.clone().applyMatrix4(this.MV),it=-this.near;if(V.z>it&&Y.z>it)return;V.z>it&&V.lerp(Y,(V.z-it)/(V.z-Y.z)+.001),Y.z>it&&Y.lerp(V,(Y.z-it)/(Y.z-V.z)+.001);let ut=this.proj(V),ht=this.proj(Y),At=K*this.P[5]/-V.z*this.H2,Pt=K*this.P[5]/-Y.z*this.H2,bt=ht[0]-ut[0],St=ht[1]-ut[1],N=Math.hypot(bt,St)||1,lt=-St/N,Q=bt/N,ct=r.clone().sub(g).normalize(),et=this.shade(new _t,b,ct,g,h,A);s.push({z:(V.z+Y.z)/2,k:"tube",pts:[[ut[0]+lt*At,ut[1]+Q*At],[ht[0]+lt*Pt,ht[1]+Q*Pt],[ht[0]-lt*Pt,ht[1]-Q*Pt],[ut[0]-lt*At,ut[1]-Q*At]],mid:Re(et),lo:Re(et.clone().multiplyScalar(.5)),hi:Re(et.clone().multiplyScalar(1.3)),a:E,add:S});return}for(let C=0;C<8;C++)o[C].set(C&4?m.max.x:m.min.x,C&2?m.max.y:m.min.y,C&1?m.max.z:m.min.z),a[C].copy(o[C]).applyMatrix4(this.MV),o[C].applyMatrix4(l.matrixWorld);let I=[x.x,x.y,x.z].map(C=>C*p<1e-4),z=I.some(Boolean),G=w==="PlaneGeometry"&&h.map&&h.map.image&&h.map.image.width&&h.map.repeat.x===1&&h.map.repeat.y===1&&I[2]?h.map.image:null;for(let C of jx){let B=C[4];if(z){let St=B[0]?0:B[1]?1:2;if(!I[St]||B[0]+B[1]+B[2]<0)continue}let D=[a[C[0]],a[C[1]],a[C[2]],a[C[3]]],O=D[1].clone().sub(D[0]),F=D[3].clone().sub(D[0]),k=O.cross(F);if(!z&&k.dot(D[0])>=0)continue;let X=o[C[1]].clone().sub(o[C[0]]).cross(o[C[3]].clone().sub(o[C[0]])),Z=X.length();if(Z<1e-8)continue;X.multiplyScalar(1/Z),z&&X.dot(r.clone().sub(o[C[0]]))<0&&X.negate();let K=o[C[0]],V=o[C[1]],Y=o[C[3]],it=V.distanceTo(K),ut=Y.distanceTo(K),ht=G?1:Math.min(12,Math.max(1,Math.ceil(it/1.4))),At=G?1:Math.min(12,Math.max(1,Math.ceil(ut/1.4))),Pt=(St,N,lt)=>{let Q=N/ht,ct=lt/At,et=St[0].clone().lerp(St[1],Q),vt=St[3].clone().lerp(St[2],Q);return et.lerp(vt,ct)},bt=[o[C[0]],o[C[1]],o[C[2]],o[C[3]]];for(let St=0;St<ht;St++)for(let N=0;N<At;N++){let lt=ht===1&&At===1?D:[Pt(D,St,N),Pt(D,St+1,N),Pt(D,St+1,N+1),Pt(D,St,N+1)],Q=this.clipNear(lt);if(Q.length<3)continue;let ct=ht===1&&At===1?o[C[0]].clone().add(o[C[2]]).multiplyScalar(.5):Pt(bt,St+.5,N+.5),et=this.shade(new _t,b,X,ct,h,ct.distanceTo(r)),vt=0,pt=0;for(let T of Q)vt+=T.z,pt=Math.min(pt,T.z);vt/=Q.length,(Z*p*p>1.5||ht*At>1)&&(vt=pt);let R={z:vt,k:"poly",pts:Q.map(T=>this.proj(T)),col:Re(et),a:E,add:S};G&&Q.length===4&&D.every(T=>T.z<-this.near)&&(R.img=G,R.uv=C,R.fade=this.fog?this.fogK(A):0,R.fcol=Re(this.fogC)),s.push(R)}}}),s.sort((l,h)=>l.z-h.z);for(let l of s)this.drawItem(i,l);i.globalAlpha=1,i.globalCompositeOperation="source-over"}drawItem(t,e){var i;if(t.globalAlpha=Math.max(0,Math.min(1,(i=e.a)!=null?i:1)),t.globalCompositeOperation=e.add?"lighter":"source-over",e.k==="poly"){t.beginPath(),t.moveTo(e.pts[0][0],e.pts[0][1]);for(let s=1;s<e.pts.length;s++)t.lineTo(e.pts[s][0],e.pts[s][1]);t.closePath(),t.fillStyle=e.col,t.fill(),!e.add&&e.a>=.99&&(t.strokeStyle=e.col,t.lineWidth=.8,t.stroke()),e.img&&this.texQuad(t,e);return}if(e.k==="ball"){let s=t.createRadialGradient(e.x-e.rx*.3,e.y-e.ry*.35,0,e.x,e.y,Math.max(e.rx,e.ry));s.addColorStop(0,e.hi),s.addColorStop(.55,e.mid),s.addColorStop(1,e.lo),t.fillStyle=s,t.beginPath(),t.ellipse(e.x,e.y,e.rx,e.ry,0,0,Math.PI*2),t.fill();return}if(e.k==="tube"){let s=e.pts,r=t.createLinearGradient(s[0][0],s[0][1],s[3][0],s[3][1]);r.addColorStop(0,e.lo),r.addColorStop(.35,e.hi),r.addColorStop(.6,e.mid),r.addColorStop(1,e.lo),t.fillStyle=r,t.beginPath(),t.moveTo(s[0][0],s[0][1]);for(let o=1;o<4;o++)t.lineTo(s[o][0],s[o][1]);t.closePath(),t.fill();return}if(e.k==="spr"){let s=Math.max(e.r,e.ry),r=t.createRadialGradient(e.x,e.y,0,e.x,e.y,s);r.addColorStop(0,e.col),r.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=r,t.save(),t.translate(e.x,e.y),t.scale(1,e.ry/s||1),t.translate(-e.x,-e.y),t.fillRect(e.x-s,e.y-s,s*2,s*2),t.restore();return}if(e.k==="caustic"){t.globalCompositeOperation="lighter",t.globalAlpha=.55;let s;try{s=t.createConicGradient(e.t*.3,e.x,e.y);for(let o=0;o<=12;o++)s.addColorStop(o/12,`hsla(${o*97%360},100%,60%,${o%2?0:.9})`)}catch{s=null}t.save(),t.beginPath(),t.ellipse(e.x,e.y,e.r,e.r*.45,0,0,Math.PI*2),t.clip(),s&&(t.fillStyle=s,t.fillRect(e.x-e.r,e.y-e.r,e.r*2,e.r*2));let r=t.createRadialGradient(e.x,e.y,0,e.x,e.y,e.r);r.addColorStop(0,"rgba(255,240,210,.5)"),r.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=r,t.fillRect(e.x-e.r,e.y-e.r,e.r*2,e.r*2),t.restore()}}texQuad(t,e){var u;let i=e.img,s=i.width,r=i.height,o=e.pts,a=e.uv,c=d=>[(d&4?1:0)*s,(d&2?0:1)*r],l=[c(a[0]),c(a[1]),c(a[2]),c(a[3])],h=(d,m,g)=>{let[x,p]=o[d],[f,v]=o[m],[_,E]=o[g],[S,b]=l[d],[w,A]=l[m],[y,M]=l[g],I=(w-S)*(M-b)-(y-S)*(A-b);if(Math.abs(I)<1e-6)return;let z=((f-x)*(M-b)-(_-x)*(A-b))/I,G=((_-x)*(w-S)-(f-x)*(y-S))/I,C=((v-p)*(M-b)-(E-p)*(A-b))/I,B=((E-p)*(w-S)-(v-p)*(y-S))/I;t.save(),t.beginPath(),t.moveTo(x,p),t.lineTo(f,v),t.lineTo(_,E),t.closePath(),t.clip(),t.setTransform(z,C,G,B,x-z*S-G*b,p-C*S-B*b),t.drawImage(i,0,0),t.restore()};t.globalAlpha=Math.max(0,Math.min(1,((u=e.a)!=null?u:1)*(1-e.fade*.85))),t.globalCompositeOperation="source-over",h(0,1,2),h(0,2,3)}drawKaleido(){let t=Rn.uniforms,e=this.ctx,i=this.domElement.width,s=this.domElement.height,r=t.uRaise.value;if(r<=.01)return;let o=t.uTurn.value,a=t.uTime.value,c=t.uLock.value,l=t.uTint.value,h=t.uMerge.value*c,u=t.uDots.value;if(!this.shards){let b=me(1212);this.shards=[];for(let w=0;w<46;w++)this.shards.push({r:Math.sqrt(b())*.98,a:b(),s:.05+b()*.13,ci:b()*Lu.length|0,rot:b()*6.3,spin:(b()-.5)*2,spd:.4+b()*.9,dia:b()<.4})}e.save(),e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation="source-over",e.globalAlpha=Math.min(1,r),e.fillStyle="#000",e.fillRect(0,0,i,s);let d=s*.5*.86,m=s*.5;e.translate(i/2,s/2);let g=Math.PI/6,x=g/2,p=new _t,f=Lu.map(b=>{let w=new _t(b);return w.lerp(w.clone().multiply(l).multiplyScalar(1.25).addScalar(.06),c*.38),w.lerp(Zo.setRGB(1,.97,.92),h*.85),Re(w)}),v=Re(p.setRGB(.36,.25,.06).lerp(Zo.setRGB(.9,.85,.7),h*.6));for(let b=0;b<12;b++)for(let w of[1,-1]){e.save(),e.rotate(b*g),e.scale(1,w),e.beginPath(),e.moveTo(0,0),e.arc(0,0,d,-.002,x+.004),e.closePath(),e.clip(),e.fillStyle="#120c06",e.fillRect(0,0,d,d);for(let A of this.shards){let y=(A.a*x*2+o*.55*A.spd)%(x*2);y<0&&(y+=x*2),y>x&&(y=x*2-y);let M=A.r*d,I=Math.cos(y)*M,z=Math.sin(y)*M,G=A.s*d*(.7+.3*A.r),C=A.rot+o*A.spin;if(e.beginPath(),A.dia)e.moveTo(I+Math.cos(C)*G,z+Math.sin(C)*G),e.lineTo(I+Math.cos(C+1.57)*G*.5,z+Math.sin(C+1.57)*G*.5),e.lineTo(I-Math.cos(C)*G,z-Math.sin(C)*G),e.lineTo(I-Math.cos(C+1.57)*G*.5,z-Math.sin(C+1.57)*G*.5);else for(let B=0;B<3;B++){let D=C+B*2.094;B?e.lineTo(I+Math.cos(D)*G,z+Math.sin(D)*G):e.moveTo(I+Math.cos(D)*G,z+Math.sin(D)*G)}e.closePath(),e.fillStyle=f[A.ci],e.globalAlpha=Math.min(1,r)*.88,e.fill(),e.globalAlpha=Math.min(1,r),e.strokeStyle=v,e.lineWidth=Math.max(1,d*.006),e.stroke()}for(let A=0;A<6;A++){let y=Math.pow(Math.max(0,Math.sin(A*7.3+o*9+a*1.5)),30);if(y<.05)continue;let M=(.15+A*.14)*d,I=A*.37%x;e.fillStyle=`rgba(255,250,235,${y})`,e.beginPath(),e.arc(Math.cos(I)*M,Math.sin(I)*M,d*.012,0,7),e.fill()}e.restore()}if(u>.5&&c>.05){let b=Math.round(u);e.fillStyle=Re(l.clone().multiplyScalar(1.3),c*.55);for(let w=0;w<b;w++){let A=w/b*Math.PI*2+a*.06;e.beginPath(),e.arc(Math.cos(A)*d*.6,Math.sin(A)*d*.6,d*.035,0,7),e.fill()}}let _=e.createRadialGradient(0,0,0,0,0,d*(.25+h*.6));_.addColorStop(0,`rgba(255,250,240,${.35+h*.65})`),_.addColorStop(1,"rgba(255,250,240,0)"),e.fillStyle=_,e.beginPath(),e.arc(0,0,d,0,7),e.fill();let E=e.createRadialGradient(0,0,d*.7,0,0,d);E.addColorStop(0,"rgba(0,0,0,0)"),E.addColorStop(1,"rgba(0,0,0,.45)"),e.fillStyle=E,e.beginPath(),e.arc(0,0,d,0,7),e.fill();let S=e.createRadialGradient(0,0,d,0,0,m);S.addColorStop(0,"#5a3c10"),S.addColorStop(.35,"#e0b058"),S.addColorStop(.6,"#9a6a20"),S.addColorStop(.85,"#f0c870"),S.addColorStop(1,"#3a260a"),e.fillStyle=S,e.beginPath(),e.arc(0,0,m,0,Math.PI*2),e.arc(0,0,d,Math.PI*2,0,!0),e.fill(),e.fillStyle="#ffe6a8";for(let b=0;b<64;b++){let w=b/64*Math.PI*2;e.beginPath(),e.arc(Math.cos(w)*m*.93,Math.sin(w)*m*.93,m*.012,0,7),e.fill()}e.strokeStyle="rgba(60,36,8,.8)",e.lineWidth=2,e.beginPath(),e.arc(0,0,d,0,7),e.stroke(),e.restore()}},Wi=JSON.parse(document.getElementById("stoning-data").textContent),Qx=JSON.parse(document.getElementById("extra-data").textContent),ty=new URLSearchParams(location.search),Rr=ty.has("fast")?.15:1;function Ns(n){let t=Wi.verses[n]||Qx[n];return t||(console.warn("verse not in data:",n),{ref:n,text:""})}function Du(n){return Wi.cards.find(t=>t.id===n)}var Lt=n=>({lab:"TEXT",id:n}),ye=n=>String(n).replace(/[&<>]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[t]);function me(n){return function(){n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Vy=me(7),ei=(n,t,e)=>Math.max(t,Math.min(e,n)),Ke=(n,t,e)=>n+(t-n)*e,Je=n=>new Promise(t=>setTimeout(t,n*Rr)),yt=n=>document.getElementById(n),ey=new URLSearchParams(location.search),vi=ey.has("2d"),Uu=vi?"requested with ?2d":"",ny=()=>{try{let n=document.createElement("canvas");return!!(n.getContext("webgl2")||n.getContext("webgl",{failIfMajorPerformanceCaveat:!1})||n.getContext("experimental-webgl"))}catch{return!1}},_e=null;if(!vi)if(!ny())Uu="WebGL is not available in this browser";else for(let n of[()=>new Oi({antialias:!0,powerPreference:"high-performance"}),()=>new Oi({antialias:!1,failIfMajorPerformanceCaveat:!1,powerPreference:"default"}),()=>{let t=document.createElement("canvas"),e={failIfMajorPerformanceCaveat:!1,antialias:!1},i=t.getContext("webgl",e)||t.getContext("experimental-webgl",e);if(!i)throw new Error("no WebGL1 context");return new Oi({canvas:t,context:i})}])try{if(_e=n(),_e&&_e.getContext&&_e.getContext())break;_e=null}catch(t){Uu=String(t&&t.message||t),_e=null}_e||(vi=!0,_e=new sl);window.NO_WEBGL=vi;vi||(_e.domElement.addEventListener("webglcontextlost",n=>{n.preventDefault();try{Wt.toast("The graphics context was lost. Restoring\u2026",4e3)}catch{}},!1),_e.domElement.addEventListener("webglcontextrestored",()=>{try{Wt.toast("Graphics restored.",2e3)}catch{}},!1));_e.setPixelRatio(Math.min(devicePixelRatio||1,2));_e.setSize(innerWidth,innerHeight);_e.outputColorSpace=fe;_e.toneMapping=Vc;_e.toneMappingExposure=1.15;document.body.prepend(_e.domElement);var Un=new Fi,pe=new Ze(70,innerWidth/innerHeight,.03,300);Un.add(pe);addEventListener("resize",()=>{_e.setSize(innerWidth,innerHeight),pe.aspect=innerWidth/innerHeight,pe.updateProjectionMatrix(),Rn.uniforms.uRes.value.set(innerWidth,innerHeight)});function Tr(n,t=[1,1]){let e=new Dn(n);return e.colorSpace=fe,e.wrapS=e.wrapT=fi,e.repeat.set(t[0],t[1]),e.anisotropy=4,e}function ul({w:n=512,h:t=512,base:e=[74,66,58],vary:i=28,rows:s=6,mortar:r="#120d0a",seed:o=1,minW:a=60,maxW:c=150,gap:l=4,tint:h=null}={}){let u=document.createElement("canvas");u.width=n,u.height=t;let d=u.getContext("2d"),m=me(o);d.fillStyle=r,d.fillRect(0,0,n,t);let g=t/s;for(let x=0;x<s;x++){let p=-m()*c;for(;p<n;){let f=a+m()*(c-a),v=(m()-.5)*i,_=`rgb(${e[0]+v|0},${e[1]+v*.95|0},${e[2]+v*.9|0})`;for(let E of[0,n,-n]){d.fillStyle=_,d.beginPath();let S=()=>(m()-.5)*l*1.4;d.moveTo(p+E+l+S(),x*g+l+S()),d.lineTo(p+E+f-l+S(),x*g+l+S()),d.lineTo(p+E+f-l+S(),(x+1)*g-l+S()),d.lineTo(p+E+l+S(),(x+1)*g-l+S()),d.closePath(),d.fill()}p+=f}}for(let x=0;x<n*t/22;x++){let p=m();d.fillStyle=p<.5?`rgba(0,0,0,${m()*.22})`:`rgba(255,240,220,${m()*.06})`,d.fillRect(m()*n,m()*t,1+m()*2.5,1+m()*2.5)}return h&&(d.fillStyle=h,d.fillRect(0,0,n,t)),u}function Nu(n,{w:t=512,h:e=160,size:i=34,color:s="rgba(215,200,170,.75)",font:r="italic"}={}){let o=document.createElement("canvas");o.width=t,o.height=e;let a=o.getContext("2d"),c=me(n.join("").length);return a.font=`${r} ${i}px Georgia, serif`,a.textAlign="center",a.textBaseline="middle",n.forEach((l,h)=>{let u=e/2+(h-(n.length-1)/2)*i*1.25;for(let d=0;d<3;d++)a.fillStyle=d<2?"rgba(0,0,0,.35)":s,a.fillText(l,t/2+(d<2?(c()-.5)*3:0),u+(d<2?2:0))}),o}var iy=Tr(ul({seed:3}),[2,1]),$c=Tr(ul({seed:11,rows:4,minW:110,maxW:200,base:[58,52,46],vary:20}),[1,6]),sy=Tr(ul({seed:5,rows:12,minW:400,maxW:500,base:[44,30,20],vary:10,gap:1,mortar:"#0b0705"}),[1,1]);function ry(n,t,e=.75){let i=new Rs(n,1),s=i.attributes.position,r=me(t),o=new Map;for(let a=0;a<s.count;a++){let c=s.getX(a).toFixed(3)+","+s.getY(a).toFixed(3)+","+s.getZ(a).toFixed(3),l=o.get(c);l===void 0&&(l=.72+r()*.5,o.set(c,l)),s.setXYZ(a,s.getX(a)*l*1.15,s.getY(a)*l*e,s.getZ(a)*l)}return i.computeVertexNormals(),i}var Qu=new ne({color:9076592,roughness:.95,flatShading:!0});function rl(n=.25,t=1,e=null){let i=new tt(ry(n,t),e?new ne({color:e,roughness:.95,flatShading:!0}):Qu);return i.userData.r=n,i}function Ou(n=2759184){let t=new te,e=new ne({color:n,roughness:.8}),i=new tt(new Le(.15,2.3,.2),e);i.position.set(-.6,1.15,0);let s=i.clone();s.position.x=.6;let r=new tt(new Le(1.35,.15,.2),e);r.position.y=2.3;let o=new tt(new Ae(1.05,2.25),new we({color:0}));o.position.set(0,1.12,-.02);let a=new tt(new Ae(1.05,.03),new we({color:16767392}));return a.position.set(0,.02,.01),t.add(i,s,r,o,a),t}function Qo(){let n=new te,t=new we({color:16752704,transparent:!0,opacity:.9,blending:gn,depthWrite:!1}),e=new tt(new ur(.07,.26,6),t);e.position.y=.13;let i=new tt(new ur(.04,.16,6),new we({color:16773280,transparent:!0,opacity:.9,blending:gn,depthWrite:!1}));return i.position.y=.09,n.add(e,i),n.userData.f=e,n}var ee={ctx:null,bpm:54,next:0,beatGain:.55,start(){if(this.ctx){try{this.ctx.resume&&this.ctx.resume()}catch{}return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;let t;try{t=this.ctx=new n}catch{return}try{let u=t.resume&&t.resume();u&&u.catch&&u.catch(()=>{})}catch{}try{let u=t.createBufferSource();u.buffer=t.createBuffer(1,1,22050),u.connect(t.destination),u.start(0)}catch{}this.master=t.createGain(),this.master.gain.value=.7,this.master.connect(t.destination);let e=this.lp=t.createBiquadFilter();e.type="lowpass",e.frequency.value=320,e.Q.value=4;let i=this.drone=t.createGain();i.gain.value=.11,e.connect(i),i.connect(this.master),this.oscs=[55,55.35,82.6,41.2].map((u,d)=>{let m=t.createOscillator();return m.type=d==3?"sine":"sawtooth",m.frequency.value=u,m.connect(e),m.start(),m});let s=t.createOscillator();s.frequency.value=.07;let r=t.createGain();r.gain.value=140,s.connect(r),r.connect(e.frequency),s.start();let o=t.createBuffer(1,t.sampleRate*2,t.sampleRate),a=o.getChannelData(0);for(let u=0;u<a.length;u++)a[u]=Math.random()*2-1;this.noiseBuf=o;let c=t.createBufferSource();c.buffer=o,c.loop=!0;let l=this.wind=t.createBiquadFilter();l.type="bandpass",l.frequency.value=500,l.Q.value=.6;let h=this.windG=t.createGain();h.gain.value=.025,c.connect(l),l.connect(h),h.connect(this.master),c.start(),this.next=t.currentTime+.5,setInterval(()=>this.tick(),50),document.addEventListener("visibilitychange",()=>{if(!document.hidden)try{t.resume()}catch{}})},tick(){let n=this.ctx;if(n)for(;this.next<n.currentTime+.2;)this.beat(this.next,1),this.beat(this.next+.26,.7),this.next+=60/this.bpm},beat(n,t){let e=this.ctx,i=e.createOscillator(),s=e.createGain();i.type="sine",i.frequency.setValueAtTime(62,n),i.frequency.exponentialRampToValueAtTime(34,n+.14),s.gain.setValueAtTime(1e-4,n),s.gain.exponentialRampToValueAtTime(this.beatGain*t,n+.02),s.gain.exponentialRampToValueAtTime(1e-4,n+.2),i.connect(s),s.connect(this.master),i.start(n),i.stop(n+.25)},thud(n=1){let t=this.ctx;if(!t)return;let e=t.currentTime,i=t.createBufferSource();i.buffer=this.noiseBuf;let s=t.createBiquadFilter();s.type="lowpass",s.frequency.value=260;let r=t.createGain();r.gain.setValueAtTime(.9*n,e),r.gain.exponentialRampToValueAtTime(.001,e+.35),i.connect(s),s.connect(r),r.connect(this.master),i.start(e),i.stop(e+.4);let o=t.createOscillator();o.frequency.setValueAtTime(90,e),o.frequency.exponentialRampToValueAtTime(40,e+.2);let a=t.createGain();a.gain.setValueAtTime(.5*n,e),a.gain.exponentialRampToValueAtTime(.001,e+.25),o.connect(a),a.connect(this.master),o.start(e),o.stop(e+.3)},chime(n=660){let t=this.ctx;if(!t)return;let e=t.currentTime;[1,1.5,2.01].forEach((i,s)=>{let r=t.createOscillator();r.type="sine",r.frequency.value=n*i;let o=t.createGain();o.gain.setValueAtTime(1e-4,e),o.gain.exponentialRampToValueAtTime(.12/(s+1),e+.02),o.gain.exponentialRampToValueAtTime(1e-4,e+2.5),r.connect(o),o.connect(this.master),r.start(e),r.stop(e+2.6)})},whisper(){let n=this.ctx;if(!n)return;let t=n.currentTime,e=n.createBufferSource();e.buffer=this.noiseBuf;let i=n.createBiquadFilter();i.type="bandpass",i.frequency.setValueAtTime(1800,t),i.frequency.linearRampToValueAtTime(900,t+1.5),i.Q.value=8;let s=n.createGain();s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(.18,t+.4),s.gain.linearRampToValueAtTime(1e-4,t+1.6);let r=n.createStereoPanner?n.createStereoPanner():null;e.connect(i),r?(r.pan.value=Math.random()*2-1,i.connect(r),r.connect(s)):i.connect(s),s.connect(this.master),e.start(t),e.stop(t+1.7)},mood({bpm:n=54,filter:t=320,wind:e=.025,pitch:i=1,beat:s=.55}={}){if(this.bpm=n,this.beatGain=s,!this.ctx)return;let r=this.ctx.currentTime;this.lp.frequency.setTargetAtTime(t,r,1.5),this.windG.gain.setTargetAtTime(e,r,1.5),this.oscs.forEach((o,a)=>o.frequency.setTargetAtTime([55,55.35,82.6,41.2][a]*i,r,2))}},ol=!0,al=n=>document.body.classList.contains("touch")?String(n).replace("Right-click or K: raise it to the eye. Scroll or Q/E: turn it.<br>T: draw it out as a telescope. Scroll: zoom.","KALEID: raise it to the eye. TURN \u25C2 \u25B8: turn it.<br>SCOPE: draw it out as a telescope. TURN \u25C2 \u25B8: zoom.").replace(" Shift: hurry.","").replace("E takes a stone out.","USE takes a stone out.").replace("The telescope (T)","The telescope (SCOPE)").replace("R opens the scroll","SCROLL opens the scroll").replace(/^E · /,"USE \xB7 ").replace("scroll or Q/E to turn","TURN \u25C2 \u25B8"):n,Wt={toastT:0,toast(n,t=4500){let e=yt("toast");e.innerHTML=al(n),e.style.opacity=1,clearTimeout(this.toastT),this.toastT=setTimeout(()=>e.style.opacity=0,t*Math.max(Rr,.4))},prompt(n){let t=yt("prompt");t._s!==n&&(t._s=n,t.textContent=al(n||""),t.style.opacity=n?1:0)},hud(){let n=["jordan","altar","house","stones"],t={jordan:"JORDAN",altar:"ALTAR",house:"HOUSE",stones:"STONES"};yt("hud").innerHTML=`LOOP ${String(U.loop).padStart(2,"0")}<br>`+n.map(e=>`<span class="m ${U.done[e]?"on":""}"></span>${U.done[e]?t[e]:"\xB7 \xB7 \xB7"}`).join("<br>")+(U.attuned&&U.area==="hall"?`<br><span style="color:#e8d29a">THE DOOR: ${t[U.attuned]}</span>`:"")},help(){yt("help").style.display=ol?"block":"none",yt("help").innerHTML=U.hasScope?"WASD move \xB7 mouse look \xB7 E use<br>Right-click / K kaleidoscope \xB7 scroll or Q/E turn<br>T telescope \xB7 scroll or Q/E zoom \xB7 R scroll of the Law \xB7 H hide":"WASD move \xB7 mouse look \xB7 E use \xB7 H hide hints"}};function td(n){if(n.lab==="TEXT"){let e=Ns(n.id);return`<div><span class="lab TEXT">TEXT</span><span class="ref">${ye(e.ref)}</span><div class="vt kjv">${ye(e.text)}</div></div>`}let t=n.lab==="SARA"?`<span class="lab SARA">${ye(n.labText||"SARA'S READING")}</span>`:`<span class="lab ${n.lab}">${{OBS:"OBSERVATION",VISION:"IMAGINED VISION"}[n.lab]||n.lab}</span>`;return`<div>${n.title?`<div class="title">${ye(n.title)}</div>`:""}${n.lab?t:""}<div class="vt">${ye(n.text)}</div></div>`}var On=null,Fu=!1,jo=0;async function Ee(n,{hold:t=!1}={}){let e=jo;Fu=!0;let i=yt("narr"),s=i.querySelector(".c");for(let r of n){if(e!==jo)break;s.innerHTML=td(r),i.style.opacity=1;let o=r.lab==="TEXT"?Ns(r.id).text.length:(r.text||"").length,a=ei(2600+o*48,4200,15e3);await new Promise(c=>{let l=!1,h=()=>{l||(l=!0,On=null,c())};On=h,setTimeout(h,a*Rr)})}return t||(i.style.opacity=0),Fu=!1,e===jo}function Cr(){document.body.classList.remove("choosing"),jo++,yt("narr").style.opacity=0,On&&On(),yt("choices").style.display="none",document.querySelectorAll("#touch .ch").forEach(n=>n.style.display="none")}yt("narr").addEventListener("click",n=>{n.stopPropagation(),On&&On()});function Hu(n){return new Promise(t=>{let e=yt("choices");e.innerHTML="",document.body.classList.add("choosing"),U.choosing=i=>{n[i]&&(document.body.classList.remove("choosing"),e.style.display="none",document.querySelectorAll("#touch .ch").forEach(s=>s.style.display="none"),U.choosing=null,t(i))},n.forEach((i,s)=>{let r=document.createElement("button");r.innerHTML=`<b>${s+1}</b>${ye(i)}`,r.onclick=o=>{o.stopPropagation(),U.choosing&&U.choosing(s)},e.appendChild(r)}),e.style.display="flex",document.querySelectorAll("#touch .ch").forEach((i,s)=>i.style.display=s<n.length?"inline-block":"none"),ra()})}async function Cn(n=1,t=700){yt("fade").style.transition=`opacity ${t*Rr}ms`,yt("fade").style.opacity=n,await Je(t+50)}var U=window.G={area:"title",loop:0,done:{},attuned:null,hasScope:!1,mode:"walk",turn:0,zoom:1,merged:!1,ended:!1,carry:null,pick:[],near:[],update:null,walk:null,ground:()=>0,eye:1.62,frozen:!1,readScroll:!1,choosing:null,outcomeStones:null},Rt={pos:new L(0,0,0),yaw:0,pitch:0,bob:0},Pr=/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)||(navigator.maxTouchPoints||0)>1,oy=Pr?256:512;function vn(n){let t=me(n),e=new Uint8Array(512),i=[...Array(256).keys()];for(let l=255;l>0;l--){let h=t()*(l+1)|0;[i[l],i[h]]=[i[h],i[l]]}for(let l=0;l<512;l++)e[l]=i[l&255];let s=(l,h,u)=>(l=(l%u+u)%u,h=(h%u+u)%u,e[e[l&255]+(h&255)&511]/255),r=(l,h,u=4096)=>{let d=Math.floor(l),m=Math.floor(h),g=l-d,x=h-m,p=g*g*(3-2*g),f=x*x*(3-2*x),v=s(d,m,u),_=s(d+1,m,u),E=s(d,m+1,u),S=s(d+1,m+1,u);return v+(_-v)*p+(E-v)*f+(v-_-E+S)*p*f};return{n2:r,fbm:(l,h,u=4096,d=5)=>{let m=0,g=.5,x=1,p=0;for(let f=0;f<d;f++)m+=g*r(l*x,h*x,u*x),p+=g,g*=.5,x*=2;return m/p},ridge:(l,h,u=4096,d=4)=>{let m=0,g=.5,x=1,p=0;for(let f=0;f<d;f++)m+=g*(1-Math.abs(r(l*x,h*x,u*x)*2-1)),p+=g,g*=.5,x*=2;return m/p},vor:(l,h,u)=>{let d=Math.floor(l),m=Math.floor(h),g=9,x=9,p=0;for(let f=-1;f<=1;f++)for(let v=-1;v<=1;v++){let _=d+v,E=m+f,S=s(_*7+3,E*13+1,u*20),b=s(_*11+5,E*3+7,u*20),w=_+S-l,A=E+b-h,y=Math.sqrt(w*w+A*A);y<g?(x=g,g=y,p=s(_*5+1,E*9+2,u*20)):y<x&&(x=y)}return[g,x,p]}}}var Xy=vn(2026),Jc={};function ay(n){if(Jc[n])return Jc[n];let t=oy,e=vn(n.length*97+n.charCodeAt(0)),i=()=>{let d=document.createElement("canvas");return d.width=d.height=t,d},s=i(),r=i(),o=i(),a=s.getContext("2d").createImageData(t,t),c=r.getContext("2d").createImageData(t,t),l=o.getContext("2d").createImageData(t,t),h=8;for(let d=0;d<t;d++)for(let m=0;m<t;m++){let g=m/t*h,x=d/t*h,p=.5,f=.5,v=.5,_=.5,E=.8,S=e.fbm(g,x,h,5),b=e.fbm(g*2+5,x*2+3,h*2,4);switch(n){case"basalt":{let y=e.ridge(g*1.5,x*1.5,h*1.5,4);_=S*.7+(1-y)*.3;let M=.2+S*.16;p=M*.95,f=M,v=M*1.08,y>.93&&(p*=.5,f*=.5,v*=.5,_-=.2),E=.45+b*.35;break}case"cobbles":{let[y,M,I]=e.vor(g*2.2,x*2.2,h*2.2),z=M-y,G=Math.min(1,z*3.2);_=G*.8+b*.2;let C=(.24+I*.12+S*.08)*(.8+.2*G);p=C*1,f=C*.98,v=C*.95,z<.07?(p=.07,f=.06,v=.05,_=0,E=.35):E=.3+(1-G)*.4+b*.2;break}case"soil":{_=S;let y=.22+S*.13;p=y*1.15,f=y*.95,v=y*.75,E=.7+b*.25,b>.62&&(p*=.85,f*=.85,v*=.85,E=.88);break}case"moss":{let y=e.fbm(g*.7+9,x*.7+4,h*.7,4);_=S*.8+b*.2;let M=.14+S*.14;if(p=M,f=M*1.02,v=M*.98,y>.52){let I=Math.min(1,(y-.52)*6);p=Ke(p,.12,I),f=Ke(f,.2+b*.08,I),v=Ke(v,.09,I),E=Ke(.75,.95,I)}else E=.55+b*.3;break}case"wall":{let y=Math.floor(x*1.5),M=y%2*.5,I=(g*.9+M)%1,z=x*1.5%1,G=Math.min(I,1-I)*1.8,C=Math.min(z,1-z)*1.8,B=Math.min(G,C)<.06+b*.04;_=B?.1:.55+S*.45;let D=B?.12:.3+S*.18;p=D*1.04,f=D*.98,v=D*.9,!B&&b>.66&&(p*=.85,f*=.9,v*=.8),E=.85+b*.1;break}case"block":{_=S*.8+b*.2;let y=.52+S*.2;p=y*1.05,f=y*.98,v=y*.88,e.ridge(g*2,x*2,h*2,3)>.92&&(p*=.6,f*=.6,v*=.6,_-=.25),E=.88;break}case"plaster":{_=.6+S*.2;let y=.7+S*.12;if(p=y,f=y*.97,v=y*.9,e.ridge(g*1.3,x*1.3,h*1.3,3)>.95&&(p*=.55,f*=.55,v*=.55,_=.2),b>.6){let I=(b-.6)*2;p-=I*.15,f-=I*.13,v-=I*.16}E=.92;break}case"mildew":{let y=.32+S*.15;p=y*1.03,f=y*.97,v=y*.88,_=.55+S*.3;let M=Math.abs(Math.sin(g*2.2+e.fbm(g,x*.5,h,3)*6)),I=Math.pow(1-M,6)*(b>.42?1:0);if(I>.05){let z=e.n2(g*.5,x*.5,h*.5)>.5;p=Ke(p,z?.38:.16,I),f=Ke(f,z?.14:.3,I),v=Ke(v,.12,I),_-=I*.45}E=.9;break}case"linen":{let y=(Math.sin(m*Math.PI*.9)*.5+.5)*(Math.sin(d*Math.PI*.9+1)*.5+.5);_=.5+y*.3+S*.2;let M=.8+y*.08+S*.08;p=M,f=M*.985,v=M*.95,E=.9;break}case"wool":{let y=e.fbm(g*6,x*1.5,h*6,3);_=y*.6+S*.4;let M=.55+y*.25+S*.15;p=M,f=M,v=M,E=.97;break}case"wood":{let y=e.fbm(g*.6,x*9,h*.6,4),M=Math.sin(y*28)*.5+.5;_=M*.5+S*.5;let I=.24+M*.1+S*.06;p=I*1.25,f=I*.95,v=I*.65,E=.75;break}case"gold":{let[y,M]=e.vor(g*3,x*3,h*3),I=Math.min(1,y*1.6);_=I*.7+S*.3;let z=.78+I*.18-S*.1;p=z,f=z*.78,v=z*.38,E=.22+(1-I)*.18+b*.1;break}case"skin":{_=S;let y=.86+S*.12;p=y,f=y,v=y,E=.6;break}}let w=(d*t+m)*4,A=y=>Math.max(0,Math.min(255,y*255));a.data[w]=A(p),a.data[w+1]=A(f),a.data[w+2]=A(v),a.data[w+3]=255,c.data[w]=c.data[w+1]=c.data[w+2]=A(_),c.data[w+3]=255,l.data[w]=l.data[w+1]=l.data[w+2]=A(E),l.data[w+3]=255}s.getContext("2d").putImageData(a,0,0),r.getContext("2d").putImageData(c,0,0),o.getContext("2d").putImageData(l,0,0);let u=(d,m)=>{let g=new Dn(d);return m&&(g.colorSpace=fe),g.wrapS=g.wrapT=fi,g.anisotropy=4,g};return Jc[n]={map:u(s,!0),bump:u(r,!1),rough:u(o,!1)}}var Kc={};function oe(n,{color:t=16777215,rep:e=1,bump:i=.03,metal:s=0,env:r=!1,envI:o=.8,side:a=In,vc:c=!1,key:l=""}={}){let h=[n,t,e,i,s,r,a,c,l].join("|");if(Kc[h])return Kc[h];let u=ay(n),d=g=>{if(e===1)return g;let x=g.clone();return x.needsUpdate=!0,x.repeat.set(e,e),x},m=new ne({map:d(u.map),bumpMap:d(u.bump),bumpScale:i,roughnessMap:d(u.rough),roughness:1,metalness:s,color:t,side:a,vertexColors:c});return r&&(m.envMap=zs(),m.envMapIntensity=o),Kc[h]=m}var $o=null;function zs(){if(vi)return null;if($o)return $o;let n=new Ss(_e);return $o=n.fromScene(new Yo(_e),.04).texture,n.dispose(),$o}function ed({top:n=6121072,hor:t=10988976,sun:e=[.3,.25,-1],shaft:i=.35,cloud:s=8226188,lit:r=15265007}={}){let o=new sn({side:He,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uTop:{value:new _t(n)},uHor:{value:new _t(t)},uCloud:{value:new _t(s)},uLit:{value:new _t(r)},uSun:{value:new L(...e).normalize()},uShaft:{value:i},uOpen:{value:0}},vertexShader:"varying vec3 vD; void main(){ vD=normalize(position); vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position=p.xyww; }",fragmentShader:`varying vec3 vD; uniform float uTime,uShaft,uOpen; uniform vec3 uTop,uHor,uCloud,uLit,uSun;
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
        gl_FragColor=vec4(col,1.); }`}),a=new tt(new un(160,32,16),o);return a.frustumCulled=!1,a.renderOrder=-1,a.userData.u=o.uniforms,a}var Jo=null;function cy(){if(Jo)return Jo;let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=me(5);for(let i=0;i<18;i++){let s=30+e()*68,r=40+e()*48,o=20+e()*34,a=t.createRadialGradient(s,r,0,s,r,o);a.addColorStop(0,"rgba(255,255,255,.22)"),a.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=a,t.fillRect(0,0,128,128)}return Jo=new Dn(n),Jo}var Ko=null;function Bu(){if(Ko)return Ko;let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(255,255,255,.45)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Ko=new Dn(n),Ko}function nd({count:n=26,radius:t=22,y:e=[.2,1.6],size:i=[6,12],color:s=13160146,opacity:r=.35,center:o=[0,0],rise:a=0,spread:c=null}={}){let l=new te,h=me(n*13+t),u=[];for(let d=0;d<n;d++){let m=new Hi({map:cy(),color:s,transparent:!0,opacity:r*(.5+h()*.5),depthWrite:!1}),g=new ws(m),x=h()*Math.PI*2,p=Math.sqrt(h())*t,f=c?c[0]*(h()-.5):Math.cos(x)*p,v=c?c[1]*(h()-.5):Math.sin(x)*p;g.position.set(o[0]+f,e[0]+h()*(e[1]-e[0]),o[1]+v);let _=i[0]+h()*(i[1]-i[0]);g.scale.set(_,_*.45,1),g.material.rotation=h()*6,g.userData={vx:(h()-.5)*.25,vz:(h()-.5)*.15,base:g.position.clone(),ph:h()*6,op:g.material.opacity,rise:a*(.5+h())},l.add(g),u.push(g)}return l.userData.update=(d,m)=>{for(let g of u){let x=g.userData;if(g.position.x+=x.vx*d,g.position.z+=x.vz*d,x.rise){g.position.y+=x.rise*d;let p=(g.position.y-x.base.y)/6;g.material.opacity=x.op*Math.max(0,1-p),g.scale.x+=d*.6,g.scale.y+=d*.3,p>1&&(g.position.copy(x.base),g.scale.set(4,2,1))}else Math.hypot(g.position.x-x.base.x,g.position.z-x.base.z)>6&&(x.vx*=-1,x.vz*=-1),g.material.opacity=x.op*(.75+.25*Math.sin(m*.3+x.ph));g.material.rotation+=d*.01}},l}function Lr({size:n=80,seg:t=110,hf:e,kind:i="soil",rep:s=10,colorFn:r=null,bump:o=.05}){let a=new Ae(n,n,t,t);a.rotateX(-Math.PI/2);let c=a.attributes.position,l=a.attributes.uv,h=new Float32Array(c.count*3),u=new _t;for(let m=0;m<c.count;m++){let g=c.getX(m),x=c.getZ(m),p=e(g,x);c.setY(m,p),l.setXY(m,g/n*s,x/n*s),u.setRGB(1,1,1),r&&r(g,x,p,u),h.set([u.r,u.g,u.b],m*3)}a.setAttribute("color",new Ge(h,3)),a.computeVertexNormals(),a.userData.terrain=!0;let d=new tt(a,oe(i,{vc:!0,bump:o,key:"ter"}));return d.receiveShadow=!1,d}var jc={};function ly(n,t=.72,e=2){let i=n+"|"+t+"|"+e;if(jc[i])return jc[i];let s=new Rs(1,e),r=s.attributes.position,o=vn(n),a=new L;for(let c=0;c<r.count;c++){a.fromBufferAttribute(r,c);let l=o.fbm(a.x*1.3+4,a.y*1.3+a.z*1.1+7,4096,4),h=Math.max(.78,1-Math.max(0,a.y*-1-.55)*.8),u=(.74+l*.55)*h;a.multiplyScalar(u),a.x*=1.12,a.y*=t,r.setXYZ(c,a.x,a.y,a.z)}return s.computeVertexNormals(),s.userData.keep=!0,jc[i]=s}function on(n=.25,t=1,e="basalt",i=16777215){let s=new tt(ly(t%23),oe(e,{color:i,bump:.02}));return s.scale.setScalar(n),s.userData.r=n,s.rotation.y=t*1.7,s}function id(n){let t=new yi(.5,.32,.36,2,.025),e=new tt(t,oe("block",{color:14997696,bump:.015,key:"hewn"}));e.userData.r=.3;let i=t.attributes.position;for(let s=0;s<i.count;s++){let r=i.getY(s),o=i.getX(s);i.setY(s,r+Math.sin(o*90+n)*.002)}return t.computeVertexNormals(),e}function hy(){let n=new te,t=new xi;t.moveTo(-.95,0),t.lineTo(.95,0),t.lineTo(.95,2.9),t.lineTo(-.95,2.9),t.lineTo(-.95,0);let e=new gi;e.moveTo(-.55,0),e.lineTo(-.55,1.75),e.absarc(0,1.75,.55,Math.PI,0,!0),e.lineTo(.55,0),e.lineTo(-.55,0),t.holes.push(e);let i=new mr(t,{depth:.5,bevelEnabled:!0,bevelSize:.04,bevelThickness:.04,bevelSegments:2,curveSegments:16});i.translate(0,0,-.25);let s=i.attributes.uv;for(let l=0;l<s.count;l++)s.setXY(l,s.getX(l)*.5,s.getY(l)*.5);let r=new tt(i,oe("wall",{color:10130828,bump:.04}));n.add(r);let o=new xi;o.moveTo(-.55,0),o.lineTo(-.55,1.75),o.absarc(0,1.75,.55,Math.PI,0,!0),o.lineTo(.55,0),o.lineTo(-.55,0);let a=new tt(new Ho(o,16),new we({color:0,side:Pe}));n.add(a);let c=new tt(new Ae(1.1,.04),new we({color:16767392}));return c.position.set(0,.02,.26),n.add(c),n}(()=>{let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createImageData(128,128);for(let o=0;o<e.data.length;o+=4){let a=Math.random()*255;e.data[o]=e.data[o+1]=e.data[o+2]=a,e.data[o+3]=255}t.putImageData(e,0,0);let i=document.createElement("style");i.textContent=`#grain{position:fixed;inset:-50%;z-index:4;pointer-events:none;opacity:0;transition:opacity 1s;background-image:url(${n.toDataURL()});mix-blend-mode:overlay;animation:grain .5s steps(4) infinite}
  body.cine #grain{opacity:.16} #vig{position:fixed;inset:0;z-index:4;pointer-events:none;opacity:0;transition:opacity 1s;background:radial-gradient(ellipse at center,rgba(0,0,0,0) 55%,rgba(0,0,0,.55) 100%)} body.cine #vig{opacity:1}
  @keyframes grain{0%{transform:translate(0,0)}25%{transform:translate(-7%,5%)}50%{transform:translate(4%,-8%)}75%{transform:translate(-3%,9%)}100%{transform:translate(6%,-2%)}}`,document.head.appendChild(i);let s=document.createElement("div");s.id="grain";let r=document.createElement("div");r.id="vig",document.body.appendChild(s),document.body.appendChild(r)})();function uy(n,{sky:t=12108488,ground:e=2763302,hemi:i=1.15,rim:s=14673642,rimI:r=1.6,rimPos:o=[-6,9,-12],fill:a=.75}={}){n.add(new Ps(t,e,i));let c=new Ls(s,r);c.position.set(...o),n.add(c);let l=new Ls(13159632,a);return l.position.set(4,5,8),n.add(l),c}var Qc={},Bt=(n,t)=>{if(Qc[n])return Qc[n];let e=t();return e&&e.isBufferGeometry&&(e.userData.keep=!0),Qc[n]=e},zu=[12093534,11041362,12751464,10120262,11567704];function ku(n,t,e){return Bt("robe"+n+t+e,()=>{let i=n==="cloak"?[[.37,.02],[.36,.1],[.33,.45],[.29,.85],[.265,1.1],[.26,1.3],[.24,1.42],[.17,1.5],[.09,1.545]]:n==="overrobe"?[[.305,.24],[.295,.32],[.268,.55],[.228,.82],[.186,.98],[.2,1.12],[.21,1.26],[.225,1.37],[.198,1.435],[.125,1.485],[.068,1.505]]:[[.29,.09],[.285,.16],[.262,.45],[.22,.8],[.178,.98],[.192,1.12],[.202,1.26],[.216,1.37],[.192,1.432],[.122,1.482],[.066,1.502]],s=new Bi(i.map(([l,h])=>new nt(l,h))).getPoints(30),r=new We(s,44),o=r.attributes.position,a=vn(t+3),c=new Float32Array(o.count*3);for(let l=0;l<o.count;l++){let h=o.getX(l),u=o.getY(l),d=o.getZ(l),m=Math.atan2(h,d),g=Math.hypot(h,d),x=Math.max(0,1-u/1),p=(Math.sin(m*9+t)*.6+Math.sin(m*5+t*2.3)*.4)*.024*Math.pow(x,1.25)+(a.n2(m*2.5+9,u*3.5)-.5)*.022*x;g+=u<1?p:(a.n2(m*4,u*9)-.5)*.006;let f=.74;u>1.3&&(f=.74-(u-1.3)*.9),o.setXYZ(l,Math.sin(m)*g,u,Math.cos(m)*g*f);let v=1;e&&u<.3&&(v=.45+.55*Math.min(1,(u-.08)/.22)+(a.n2(m*6,u*20)-.5)*.15),c.set([v,v*.96,v*.9],l*3)}return r.setAttribute("color",new Ge(c,3)),r.computeVertexNormals(),r})}function dy(n){return Bt("head"+n,()=>{let t=new un(.1,30,24),e=t.attributes.position,i=new L;for(let s=0;s<e.count;s++){i.fromBufferAttribute(e,s);let{x:r,y:o,z:a}=i;if(o*=1.2,r*=.86,a*=1,o<-.02){let l=Math.min(1,(-.02-o)/.1);r*=1-.3*l,a*=1-.1*l}a>.05&&o>.018&&o<.05&&(a+=.009*Math.max(0,1-Math.abs(r)/.06));let c=Math.abs(r)/.017;a>.06&&c<1&&o>-.04&&o<.035&&(a+=.024*(1-c*c)*Math.max(0,1-Math.abs(o+.004)/.038)*(o<-.025?.7:1)),a>.06&&Math.abs(Math.abs(r)-.034)<.015&&o>0&&o<.028&&(a-=.007),a>.05&&Math.abs(r)<.03&&o<-.05&&o>-.075&&(a+=.004),a<-.02&&o>-.02&&(a*=1.06),e.setXYZ(s,r,o,a)}return t.computeVertexNormals(),t})}function Vu(n,t,e,i=0){let s=new Ts(n),r=12,o=10,a=new xr(s,r,1,o,!1),c=a.attributes.position,l=new L,h=new L;for(let u=0;u<=r;u++){s.getPointAt(u/r,l);let d=u/r,m=Ke(t,e,d)+Math.max(0,d-.75)*i;for(let g=0;g<=o;g++){let x=u*(o+1)+g;h.fromBufferAttribute(c,x).sub(l).multiplyScalar(m).add(l),c.setXYZ(x,h.x,h.y,h.z)}}return a.computeVertexNormals(),a}function tl(n,t=!1){let e="stripe"+n.join()+t;return Bt(e,()=>{let i=document.createElement("canvas");i.width=i.height=64;let s=i.getContext("2d");n.forEach((o,a)=>{s.fillStyle="#"+o.toString(16).padStart(6,"0"),t?s.fillRect(a*64/n.length,0,64/n.length+1,64):s.fillRect(0,a*64/n.length,64,64/n.length+1)});for(let o=0;o<900;o++)s.fillStyle=`rgba(${Math.random()<.5?0:255},${Math.random()<.5?0:255},${Math.random()<.5?0:200},.08)`,s.fillRect(Math.random()*64,Math.random()*64,1,2);let r=new Dn(i);return r.colorSpace=fe,r.wrapS=r.wrapT=fi,r})}var cl=[10691100,14204992,9112094,2067020,1982376,15267071,13789470,9075562,8011680,7321768,1842204,11549230],Gu={},wr=n=>Gu[n]||(Gu[n]=Object.assign(new ne({color:n,emissive:n,emissiveIntensity:.28,roughness:.08,metalness:.25,flatShading:!0}),{envMap:zs(),envMapIntensity:1.4})),Qn=()=>oe("gold",{color:16777215,metal:1,env:!0,envI:1.1,bump:.004,key:"gold"}),fy=n=>oe("skin",{color:n,bump:.003,key:"skin"});function Os({dress:n="wool",color:t=9075300,h:e=1.75,head:i="headcloth",beard:s=2759698,skin:r=null,pose:o="stand",poleX:a=.2,mud:c=!1,seed:l=1,bent:h=0,sash:u=null,hoodColor:d=null}={}){let m=me(l*31+7),g=new te,x=new te;g.add(x);let p=e/1.75;g.scale.setScalar(p);let f=r!=null?r:zu[l%zu.length],v=fy(f),_=n==="cloak"?"cloak":"tunic",E=n==="linen"||n==="high"?oe("linen",{color:15920868,vc:!0,bump:.004,rep:3,key:"robe"}):n==="cloak"?oe("wool",{color:t,vc:!0,bump:.006,rep:3,key:"robe"}):oe("wool",{color:t,vc:!0,bump:.006,rep:3,key:"robe"}),S=new tt(ku(_,l%5,c),E);if(x.add(S),n!=="cloak")for(let D of[-1,1]){let O=new tt(Bt("foot",()=>{let k=new hr(.032,.11,4,10);return k.rotateX(Math.PI/2),k.scale(1,.62,1),k}),v);O.position.set(D*.075,.022,.08),O.rotation.y=D*.12,x.add(O);let F=new tt(Bt("ankle",()=>new Ue(.03,.034,.13,10)),v);F.position.set(D*.075,.08,.01),x.add(F)}if(n==="high"){let D=new tt(ku("overrobe",l%5,!1),oe("wool",{color:2244486,bump:.006,rep:3,vc:!0,key:"meil"}));x.add(D);let O=[3035056,6957706,11542560];for(let K=0;K<36;K++){let V=K/36*Math.PI*2,Y=.312,it=new L(Math.sin(V)*Y,.225,Math.cos(V)*Y*.74);if(K%2===0){let ut=new tt(Bt("pom",()=>{let ht=new un(.017,8,6);return ht.scale(1,1.15,1),ht}),wr(O[K/2%3]));ut.position.copy(it),x.add(ut)}else{let ut=new tt(Bt("bell",()=>new We([new nt(0,0),new nt(.016,0),new nt(.012,.018),new nt(.004,.03)],10)),Qn());ut.position.copy(it).y-=.012,x.add(ut)}}let F=new Bi([[.205,.8],[.188,.95],[.205,1.12],[.214,1.26],[.229,1.37],[.205,1.43]].map(([K,V])=>new nt(K+.012,V))).getPoints(16),k=new tt(Bt("ephod",()=>{let K=new We(F,40),V=K.attributes.position;for(let Y=0;Y<V.count;Y++){let it=V.getY(Y);V.setZ(Y,V.getZ(Y)*(it>1.3?.74-(it-1.3)*.9:.74))}return K.computeVertexNormals(),K}),new ne({map:tl([13213746,2244486,5909114,10492956,13213746,15789280],!0),roughness:.7,metalness:.25}));x.add(k);for(let K of[-1,1]){let V=new tt(Bt("onyx",()=>{let it=new un(.022,12,8);return it.scale(1.2,.5,1),it}),wr(1450524));V.position.set(K*.135,1.43,.01),x.add(V);let Y=new tt(Bt("onyxset",()=>new jn(.026,.005,6,16)),Qn());Y.rotation.x=Math.PI/2,Y.position.copy(V.position),x.add(Y)}let X=new te;X.position.set(0,1.2,.158),X.rotation.x=-.1,x.add(X);let Z=new tt(Bt("bpf",()=>new yi(.2,.23,.014,2,.006)),Qn());X.add(Z),cl.forEach((K,V)=>{let Y=Math.floor(V/3),it=V%3,ut=new tt(Bt("bgem",()=>{let ht=new ki(.02,0);return ht.scale(1,1.15,.55),ht}),wr(K));ut.position.set((it-1)*.058,.08-Y*.054,.011),X.add(ut)});for(let K of[-1,1]){let V=new tt(Vu([new L(K*.09,1.31,.16),new L(K*.12,1.38,.12),new L(K*.135,1.43,.02)],.003,.003),Qn());x.add(V)}u=[15789280,2244486,5909114,10492956]}if(u||n==="linen"){let D=u||[15789280,2244486,5909114,10492956,15789280],O=new ne({map:tl(D),roughness:.85}),F=new tt(Bt("sash",()=>{let k=new We([[.183,.9],[.196,.95],[.196,1],[.186,1.04]].map(([Z,K])=>new nt(Z,K)),40),X=k.attributes.position;for(let Z=0;Z<X.count;Z++)X.setZ(Z,X.getZ(Z)*.76);return k.computeVertexNormals(),k}),O);x.add(F);for(let[k,X,Z]of[[-.05,.42,.04],[-.015,.36,-.03]]){let K=new tt(Bt("sashend"+X,()=>{let V=new Ae(.045,X,1,6);V.translate(0,-X/2,0);let Y=V.attributes.position;for(let it=0;it<Y.count;it++){let ut=Y.getY(it);Y.setZ(it,Math.sin(ut*9)*.01-ut*.06)}return V.computeVertexNormals(),V}),new ne({map:tl(D),roughness:.85,side:Pe}));K.position.set(k,.96,.152),K.rotation.z=Z,x.add(K)}}else if(n==="wool"){let D=new tt(Bt("belt",()=>{let O=new jn(.186,.016,6,36);return O.rotateX(Math.PI/2),O.scale(1,1,.76),O}),oe("wool",{color:4864554,key:"belt"}));D.position.y=.97,x.add(D)}let b=new tt(Bt("neck",()=>new Ue(.045,.055,.12,12)),v);b.position.y=1.53,x.add(b);let w=new te;if(w.position.set(0,1.66,.005),x.add(w),w.add(new tt(dy(l%4),v)),s!==null){let D=oe("wool",{color:s,bump:.008,key:"beard"}),O=new tt(Bt("beard"+l%3,()=>{let k=.11+l%3*.03,X=new We([[.083,.01],[.088,-.035],[.075,-.08],[.05,-.08-k*.5],[.022,-.08-k],[0,-.085-k]].map(([K,V])=>new nt(K,V)),18,-Math.PI*.5,Math.PI),Z=X.attributes.position;for(let K=0;K<Z.count;K++)Z.setX(K,Z.getX(K)*.92);return X.computeVertexNormals(),X}),D);O.position.z=.012,w.add(O);let F=new tt(Bt("hair",()=>{let k=new un(.104,20,14,0,Math.PI*2,0,Math.PI*.55);return k.scale(.9,1.2,1.04),k}),D);F.position.set(0,.012,-.006),i==="bare"&&w.add(F)}if(i==="turban"||n==="high"){let D=oe("linen",{color:16184298,bump:.006,rep:2,key:"turban"});for(let F=0;F<5;F++){let k=new tt(Bt("turb"+F,()=>{let X=new jn(.094-F*.004,.03,10,28);return X.rotateX(Math.PI/2),X}),D);k.position.y=.045+F*.03,k.rotation.z=F%2?.12:-.1,k.rotation.x=F%2?-.08:.1,w.add(k)}let O=new tt(Bt("turbtop",()=>{let F=new un(.098,18,10,0,Math.PI*2,0,Math.PI/2);return F.scale(1,.55,1),F}),D);if(O.position.y=.165,w.add(O),n==="high"){let F=new tt(Bt("plate",()=>new yi(.075,.026,.006,1,.003)),Qn());F.position.set(0,.09,.118),F.rotation.x=-.12,w.add(F)}}else if(i==="headcloth"||i==="hood"){let D=oe("wool",{color:d!=null?d:i==="hood"?t:12103064,bump:.006,side:Pe,rep:2,key:"hc"+i}),O=new tt(Bt("hc"+i,()=>{let F=i==="hood"?1.25:1,k=new We([[0,.14],[.06,.135],[.11,.09],[.122,.02],[.125,-.06],[.15,-.13],[.2,-.18]].map(([K,V])=>new nt(K*F,V*F+(F-1)*.03)),26,Math.PI*.3,Math.PI*1.4),X=k.attributes.position,Z=vn(9);for(let K=0;K<X.count;K++){let V=X.getX(K),Y=X.getY(K),it=X.getZ(K),ut=Math.atan2(V,it),ht=(Z.n2(ut*3,Y*8)-.5)*.02*Math.max(0,-Y*4);X.setXYZ(K,V*(1+ht),Y,it*(1+ht))}return k.computeVertexNormals(),k}),D);if(O.position.y=.008,w.add(O),i==="headcloth"){let F=new tt(Bt("cord",()=>{let k=new jn(.112,.01,6,24);return k.rotateX(Math.PI/2),k}),oe("wool",{color:2760728,key:"cord"}));F.position.y=.075,w.add(F)}}let A=n==="cloak"?[.07,.085,.06]:[.052,.064,.05],y=n==="high"?oe("wool",{color:2244486,bump:.006,key:"meilarm"}):n==="linen"?oe("linen",{color:15920868,bump:.004,rep:3,key:"arm"}):oe("wool",{color:t,bump:.006,rep:3,key:"arm"}),M=(D,O,F)=>{let k=new te,X=new L(D*.2,1.37,0);k.position.copy(X),x.add(k);let Z=new L(...O).sub(X),K=Z.clone().multiplyScalar(.5).add(new L(...F)),V=new tt(Vu([new L(0,0,0),new L(0,0,0).lerp(K,.5),K,Z.clone().multiplyScalar(.92)],A[0],A[1],A[2]),y);k.add(V);let Y=new tt(Bt("hand",()=>{let it=new hr(.027,.055,4,8);return it.scale(1,1,.62),it}),v);return Y.position.copy(Z),Y.quaternion.setFromUnitVectors(new L(0,1,0),Z.clone().sub(K).normalize()),k.add(Y),k.userData={hand:Z.clone(),bx:0,by:0,bz:0},k},I={stand:[[.26,.84,.07],[.03,-.02,.03],[-.26,.84,.07],[-.03,-.02,.03]],carry:[[a,1.46,.24],[a*.4+.05,-.14,.12],[a,1.46,.1],[-a*.2-.1,-.16,.2]],raise:[[.24,1.98,-.04],[.12,.06,-.06],[-.26,.86,.08],[-.03,-.02,.03]],hold:[[.08,1.08,.27],[.1,-.06,.03],[-.08,1.08,.27],[-.1,-.06,.03]],inspect:[[.2,1.3,.36],[.06,-.12,.05],[-.24,.86,.08],[-.03,-.02,.03]]}[o],z=M(1,I[0],I[1]),G=M(-1,I[2],I[3]),C=null;o==="raise"&&(C=on(.085,l+40,"basalt",10130054),C.position.copy(z.userData.hand).add(new L(0,.07,0)),z.add(C)),o==="hold"&&(C=on(.15,4242,"block",14208180),C.position.set(0,1.12,.31),x.add(C)),x.rotation.x=h;let B=m()*6;return g.userData={up:x,body:x,ra:z,la:G,head:w,stone:C,walk:!1,sp:1,anim(D){let O=Math.sin(D*1.5+B);if(x.scale.y=1+O*.005,x.rotation.z=Math.sin(D*.45+B)*.012,w.rotation.y=Math.sin(D*.23+B)*.12,g.userData.walk){let F=D*4.2*g.userData.sp+B;x.position.y=Math.abs(Math.sin(F))*.025,x.rotation.z=Math.sin(F)*.03,S.rotation.y=Math.sin(F)*.05,G.rotation.x=Math.sin(F)*.3,z.rotation.x=-Math.sin(F)*.3}}},g}function py(n){let t=new te,e=new tt(Bt("bulb",()=>new We([[0,0],[.022,.003],[.042,.022],[.052,.05],[.05,.08],[.038,.105],[.022,.125],[.019,.15],[.019,.16]].map(([l,h])=>new nt(l,h)),24)),Object.assign(new ne({color:16774888,transparent:!0,opacity:.26,roughness:.04,metalness:0,depthWrite:!1,emissive:n,emissiveIntensity:.18}),{envMap:zs(),envMapIntensity:1.6}));t.add(e);let i=new we({color:n,toneMapped:!1}),s=new tt(Bt("fil",()=>{let l=[];for(let h=0;h<=16;h++){let u=h/16*Math.PI*2;l.push(new L(Math.cos(u)*.022,.055+Math.sin(h*1.9)*.012+h%2*.01,Math.sin(u)*.022))}return new xr(new Ts(l,!0),64,.0018,4,!0)}),i);t.add(s);for(let l of[-1,1]){let h=new tt(Bt("wire",()=>new Ue(9e-4,9e-4,.09,4)),new we({color:5917242}));h.position.set(l*.012,.105,0),h.rotation.z=l*.12,t.add(h)}let r=new tt(Bt("cap",()=>{let l=[];for(let h=0;h<=12;h++){let u=.155+h*.0045;l.push(new nt(.021+Math.sin(h*1.6)*.0025,u))}return l.push(new nt(.008,.21)),new We(l,16)}),Qn());t.add(r);let o=new tt(Bt("cord3",()=>{let l=new Ue(.0035,.0035,4,5);return l.translate(0,2.2,0),l}),new ne({color:1709586,roughness:.8}));t.add(o);let a=new ws(new Hi({map:Bu(),color:n,transparent:!0,opacity:.55,blending:gn,depthWrite:!1}));a.scale.set(.55,.55,1),a.position.y=.065,t.add(a);let c=new ws(new Hi({map:Bu(),color:16777215,transparent:!0,opacity:.7,blending:gn,depthWrite:!1}));return c.scale.set(.11,.11,1),c.position.y=.065,t.add(c),t.scale.setScalar(1.6),t.userData={setColor(l){i.color.set(l),a.material.color.set(l),e.material.emissive.set(l)},setOn(l){s.visible=l,a.visible=l,c.visible=l,e.material.emissiveIntensity=l?.18:0},halo:a,core:c,cord:o},t}function my(){let n=new te,t=1.15,e=.69,i=.69,s=Qn(),r=new tt(new yi(e,.12,t,2,.02),s);r.position.y=.06,n.add(r);let o=new Le(e+.06,i+.06,t+.06,10,10,16),a=o.attributes.position,c=vn(77);for(let d=0;d<a.count;d++){let m=a.getX(d),g=a.getY(d),x=a.getZ(d),p=(g+(i+.06)/2)/(i+.06);if(p>.98){let b=Math.max(0,1-Math.hypot(m/.16,(Math.abs(x)-.36)/.13));g+=b*.22;let w=Math.max(0,1-Math.abs(Math.abs(m)-e/2)*10)*0;g+=w}let f=1-p,v=(c.n2(m*7+x*5,g*3)-.5)*.05*f+Math.sin((m+x)*22)*.008*f,_=Math.max(0,.25-p)*.25,E=Math.abs(m)>=(e+.06)/2-.001,S=Math.abs(x)>=(t+.06)/2-.001;E&&(m+=Math.sign(m)*(v+_)),S&&(x+=Math.sign(x)*(v+_)),p<.02&&(g+=.02),a.setXYZ(d,m,g,x)}o.computeVertexNormals();let l=new tt(o,oe("wool",{color:1849996,bump:.01,rep:2,key:"blue"}));l.position.y=.12+(i+.06)/2,n.add(l);let h=new tt(new jn(.5,.018,6,40),s);h.rotation.x=Math.PI/2,h.scale.set(e/1+.08,t/1+.08,1),h.position.y=.125,n.add(h);for(let d of[-1,1])for(let m of[-1,1]){let g=new tt(Bt("ring",()=>new jn(.045,.012,8,18)),s);g.position.set(d*(e/2+.02),.08,m*(t/2-.12)),g.rotation.y=Math.PI/2,n.add(g)}let u=[];for(let d of[-1,1]){let m=new tt(Bt("pole",()=>{let g=new Ue(.028,.028,3.3,12);return g.rotateX(Math.PI/2),g}),s);m.position.set(d*(e/2+.02),.08,0),n.add(m),u.push(m)}return n.userData={poles:u,poleX:e/2+.02},n}function Wu(){return Bt("mandala",()=>{let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d");e.translate(256/2,256/2);let i=["#1e3fa8","#b01c2c","#1f8a4c","#d8a030","#7a3fa0","#e8f4ff","#2aa0a0","#d2691e"],s=me(12);e.fillStyle="#0a0806",e.beginPath(),e.arc(0,0,256/2,0,7),e.fill();for(let a=0;a<7;a++){let c=10+a*16,l=c+18,h=12;for(let u=0;u<h;u++)for(let d of[1,-1]){e.save(),e.rotate(u/h*Math.PI*2),e.scale(1,d),e.beginPath();let m=Math.PI/h*(.4+s()*.5);e.moveTo(c,0),e.lineTo(l*Math.cos(m),l*Math.sin(m)),e.lineTo(l+6,0),e.closePath(),e.fillStyle=i[(a*3+u%2)%i.length],e.globalAlpha=.9,e.fill(),e.strokeStyle="rgba(200,160,60,.7)",e.lineWidth=1,e.stroke(),e.restore()}}let r=e.createRadialGradient(0,0,0,0,0,256/2);r.addColorStop(0,"rgba(255,255,255,.5)"),r.addColorStop(.25,"rgba(255,255,255,0)"),r.addColorStop(.9,"rgba(0,0,0,0)"),r.addColorStop(1,"rgba(0,0,0,.9)"),e.fillStyle=r,e.beginPath(),e.arc(0,0,256/2,0,7),e.fill();let o=new Dn(t);return o.colorSpace=fe,o})}function Xu(){return Bt("shards",()=>{let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d"),i=me(44),s=["#1e3fa8","#b01c2c","#1f8a4c","#d8a030","#7a3fa0","#e0f0ff","#2aa0a0"];e.fillStyle="#14100c",e.fillRect(0,0,256,256);for(let o=0;o<140;o++){e.beginPath();let a=i()*256,c=i()*256,l=8+i()*26;e.moveTo(a,c),e.lineTo(a+l*(i()-.5)*2,c+l),e.lineTo(a+l*(i()-.5)*2,c-l*.4),e.closePath(),e.fillStyle=s[i()*s.length|0],e.globalAlpha=.75,e.fill()}let r=new Dn(t);return r.colorSpace=fe,r.wrapS=r.wrapT=fi,r})}function gy(){let n=new te,t=Qn(),e=Object.assign(new ne({color:15398143,transparent:!0,opacity:.42,roughness:.03,metalness:.1,flatShading:!0,depthWrite:!1}),{envMap:zs(),envMapIntensity:2.2}),i=new ne({map:Xu(),emissiveMap:Xu(),emissive:16777215,emissiveIntensity:.55,roughness:.3}),s=(p,f,v=7,_=.0035)=>{let E=[],S=v*4;for(let w=0;w<=S;w++){let A=w/S;E.push(new nt(p+Math.abs(Math.sin(A*Math.PI*v))*_+Math.sin(A*Math.PI)*.002,(A-.5)*f))}let b=new We(E,36);return b.rotateX(Math.PI/2),b},r=(p,f,v=26,_=.0034)=>{let E=new cr(Bt("bead",()=>new un(1,8,6)),t,v),S=new re;for(let b=0;b<v;b++){let w=b/v*Math.PI*2;S.makeScale(_,_,_).setPosition(Math.cos(w)*p,Math.sin(w)*p,f),E.setMatrixAt(b,S)}return n.add(E),E},o=[[-.115,-.05],[-.03,.03],[.05,.115]];for(let[p,f]of o){let v=new tt(new Ue(.036,.036,f-p,10,1),e);v.rotation.x=Math.PI/2,v.position.z=(p+f)/2,n.add(v);let _=new tt(new Ue(.024,.024,f-p,12,1),i);_.rotation.x=Math.PI/2,_.position.z=(p+f)/2,n.add(_)}for(let p of[-.04,.04]){let f=new tt(s(.04,.02,5),t);f.position.z=p,n.add(f),r(.043,p-.011,28),r(.043,p+.011,28),cl.forEach((v,_)=>{let E=_/12*Math.PI*2,S=new tt(Bt("sgem",()=>{let b=new ki(.0065,0);return b.scale(1,1.3,.55),b}),wr(v===1842204?2763322:v));S.position.set(Math.cos(E)*.0445,Math.sin(E)*.0445,p),S.lookAt(S.position.x*3,S.position.y*3,p),n.add(S)})}let a=new tt(s(.042,.04,9,.004),t);a.position.z=.135,n.add(a),r(.045,.115,30),r(.045,.155,30,.003);let c=new tt(Bt("cup",()=>{let p=new We([[0,0],[.03,0],[.036,.012],[.04,.024]].map(([f,v])=>new nt(f,v)),28);return p.rotateX(Math.PI/2),p}),t);c.position.z=.13,n.add(c);let l=new tt(Bt("mandisc",()=>new As(.031,32)),new we({map:Wu(),toneMapped:!1}));l.position.z=.131,n.add(l);let h=new te;h.position.z=-.15,n.add(h);let u=new tt(s(.046,.045,9,.005),t);h.add(u);let d=new tt(Bt("lens",()=>{let p=new un(.04,16,8,0,Math.PI*2,0,Math.PI*.35);return p.rotateX(-Math.PI/2),p}),e);d.position.z=-.008,h.add(d);let m=new tt(Bt("omand",()=>new As(.038,32)),new we({map:Wu(),toneMapped:!1,side:Pe,transparent:!0,opacity:.85}));m.position.z=-.02,m.rotation.y=Math.PI,h.add(m),cl.forEach((p,f)=>{let v=f/12*Math.PI*2,_=new tt(Bt("cgem",()=>{let E=new ki(.008,0);return E.scale(1,1,.6),E}),wr(p===1842204?2763322:p));_.position.set(Math.cos(v)*.05,Math.sin(v)*.05,0),_.lookAt(_.position.x*3,_.position.y*3,0),h.add(_)});let g=new cr(Bt("bead",()=>new un(1,8,6)),t,32);{let p=new re;for(let f=0;f<32;f++){let v=f/32*Math.PI*2;p.makeScale(.0036,.0036,.0036).setPosition(Math.cos(v)*.05,Math.sin(v)*.05,-.022),g.setMatrixAt(f,p)}}h.add(g);let x=[];for(let p=0;p<2;p++){let f=new te,v=new tt(new Ue(.031-p*.005,.031-p*.005,.16,18),t);v.rotation.x=Math.PI/2,f.add(v);let _=new tt(s(.033-p*.005,.012,3,.002),t);_.position.z=-.08,f.add(_),f.position.z=-.05,n.add(f),x.push(f)}return n.scale.setScalar(.95),{g:n,sleeves:x,chamber:h}}function xy(n,t){let e=new sn({transparent:!0,depthWrite:!1,blending:gn,uniforms:{uTime:{value:0},uSrc:{value:new nt(.42,.5)},uK:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 vUv; uniform float uTime,uK; uniform vec2 uSrc;
      vec3 hue(float h){ return clamp(abs(mod(h*6.+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.); }
      float hs(float x){ return fract(sin(x*91.7)*43758.5); }
      void main(){ vec2 d=(vUv-uSrc)*vec2(${(n/t).toFixed(3)},1.); float r=length(d); float a=atan(d.y,d.x);
        float rays=0.; for(int i=0;i<3;i++){ float fi=float(i); float n=11.+fi*7.; float ph=uTime*(.15+fi*.07)+fi*2.1; float s=sin(a*n+ph+sin(a*3.+uTime*.3)*1.5); rays+=pow(max(s,0.),18.+fi*10.)*(.7-fi*.15); }
        float net=pow(abs(sin(d.x*90.+sin(d.y*70.+uTime*1.3)*2.)*sin(d.y*85.+sin(d.x*60.-uTime)*2.)),6.)*.5;
        float fall=smoothstep(.62,.05,r)*smoothstep(.0,.06,r);
        vec3 c=hue(a*.55+r*3.-uTime*.08)*rays*1.25 + hue(r*6.+uTime*.1)*net*smoothstep(.3,.04,r)*.7;
        c*= fall*(0.75+0.25*sin(uTime*3.1+r*20.));
        c+= vec3(1.,.9,.7)*smoothstep(.09,0.,r)*.25;
        gl_FragColor=vec4(c*uK,1.); }`});e.userData.swColor="caustic";let i=new tt(new Ae(n,t),e);return i.rotation.x=-Math.PI/2,i.userData.u=e.uniforms,i}var _i=gy(),ta=new Fi,yy=new bs(-1,1,1,-1,0,1),Rn=new sn({depthTest:!1,depthWrite:!1,transparent:!0,uniforms:{uTime:{value:0},uTurn:{value:0},uFold:{value:12},uLock:{value:0},uTint:{value:new _t(1,1,1)},uDots:{value:0},uMerge:{value:0},uRes:{value:new nt(innerWidth,innerHeight)},uRaise:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`precision highp float; varying vec2 vUv; uniform float uTime,uTurn,uFold,uLock,uDots,uMerge,uRaise; uniform vec3 uTint; uniform vec2 uRes;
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
    gl_FragColor=vec4(col,uRaise); }`});ta.add(new tt(new Ae(2,2),Rn));var na=[{id:"jordan",a:Math.PI*.25,name:"THE JORDAN",ref:"Joshua 3\u20134 \xB7 twelve stones",tint:new _t(.35,.6,1),dots:12},{id:"altar",a:Math.PI*.75,name:"THE ALTAR",ref:"Exodus 20:25 \xB7 Deuteronomy 27:5\u20136",tint:new _t(1,.55,.25),dots:6},{id:"house",a:Math.PI*1.25,name:"THE HOUSE",ref:"Leviticus 14:33\u201348",tint:new _t(.45,.9,.4),dots:7},{id:"stones",a:Math.PI*1.75,name:"THE STONES",ref:"Leviticus 20:10 \xB7 Deuteronomy 17:6\u20137 \xB7 Romans 6:23",tint:new _t(1,.25,.2),dots:3}],_y={id:"merge",a:0,name:"FOUR BECOME ONE",ref:"",tint:new _t(1,.92,.7),dots:0},ll=()=>na.every(n=>U.done[n.id]),vy=(n,t)=>{let e=((n-t)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI;return Math.abs(e)},Sr=0,el=null,Mr=0,Fs=(()=>{let n=[],e=Wi.intro_interpretation.split(". ").find(r=>r.startsWith("The LORD gave the command"));n.push({title:"The order of judgment",sub:"The LORD \xB7 the judges \xB7 the witnesses \xB7 the people",items:[Lt("Leviticus.24.13"),Lt("Leviticus.24.14"),Lt("Deuteronomy.17.8"),Lt("Deuteronomy.17.9"),Lt("Deuteronomy.17.6"),Lt("Deuteronomy.17.7"),{lab:"INFERENCE",text:e?e.replace(/\.?$/,"."):""}]});let i=Du("blasphemer_lev24");n.push({title:"Leviticus 24",sub:i.title,items:[{lab:"OBS",text:i.law_observation},Lt("Leviticus.24.14"),Lt("Leviticus.24.16")]});let s=Du("woman_adultery_john8");n.push({title:"The charge in John 8",sub:s.title,items:[{lab:"OBS",text:s.law_observation},...s.law_ids.filter(r=>!/Deuteronomy\.17/.test(r)).map(Lt)]});for(let r of Wi.cards.filter(o=>/^What the Law said/.test(o.group))){let o=r.law_ids.filter(a=>!/Deuteronomy\.17\.[67]$/.test(a)||r.id==="idolater_deut17");n.push({title:r.title,sub:`${r.outcome}`,items:[{lab:"OBS",text:r.law_observation},...o.map(Lt)],note:r.law_ids.length!==o.length?"With the witness rule, Deuteronomy 17:6\u20137 (page 1).":""})}return n})(),Xi=0;function dl(){let n=Fs[Xi];yt("scroll").querySelector(".pg").innerHTML=`<h2>${ye(n.title)}</h2><div class="sub">${ye(n.sub||"")}</div>`+n.items.map(t=>`<div class="v">${td(t)}</div>`).join("")+(n.note?`<div style="font-size:12px;opacity:.7">${ye(n.note)}</div>`:""),yt("snum").textContent=`THE SCROLL OF THE LAW \xB7 ${Xi+1} / ${Fs.length}`}function ia(n=null){n!==null&&(Xi=n),dl(),yt("scroll").style.display="flex",U.scrollOpen=!0,U.readScroll=!0,ra()}function sa(){yt("scroll").style.display="none",U.scrollOpen=!1}yt("sprev").onclick=n=>{n.stopPropagation(),Xi=(Xi+Fs.length-1)%Fs.length,dl()};yt("snext").onclick=n=>{n.stopPropagation(),Xi=(Xi+1)%Fs.length,dl()};yt("scroll").addEventListener("click",n=>{n.target.id==="scroll"&&sa()});var ke={},Mi=window.matchMedia&&matchMedia("(pointer:coarse)").matches||"ontouchstart"in window||(navigator.maxTouchPoints||0)>0;function sd(){if(!Mi)try{let n=Hs.requestPointerLock&&Hs.requestPointerLock();n&&n.catch&&n.catch(()=>{})}catch{}}function ra(){try{document.pointerLockElement&&document.exitPointerLock&&document.exitPointerLock()}catch{}}addEventListener("keydown",n=>{if(U.area==="title")return;let t=n.code;if(ke[t]=!0,U.scrollOpen){(t==="KeyR"||t==="Escape")&&sa(),(t==="KeyA"||t==="ArrowLeft")&&yt("sprev").click(),(t==="KeyD"||t==="ArrowRight")&&yt("snext").click();return}if(U.choosing&&/^Digit[1-9]$/.test(t)){U.choosing(+t.slice(5)-1);return}(t==="Enter"||t==="Space")&&(On&&On(),U.ledgerNext&&U.ledgerNext()),t==="KeyH"&&(ol=!ol,Wt.help()),t==="KeyK"&&Ar("kaleido"),t==="KeyT"&&Ar("scope"),t==="Escape"&&U.mode!=="walk"&&ks("walk"),t==="KeyR"&&(U.readScroll||U.area==="stones"?ia(U.area==="stones"?0:null):Wt.toast("The scroll of the Law lies on the lectern, past the corner.")),t==="KeyE"&&U.mode==="walk"&&oa()});addEventListener("keyup",n=>{ke[n.code]=!1});var Hs=_e.domElement;Hs.addEventListener("contextmenu",n=>n.preventDefault());var rn={on:!1,x:0,y:0,moved:0};Hs.addEventListener("mousedown",n=>{if(U.area!=="title"){if(n.button===2){Ar("kaleido");return}if(n.button===0){if(document.pointerLockElement===Hs){U.mode==="walk"&&oa();return}rn.on=!0,rn.x=n.clientX,rn.y=n.clientY,rn.moved=0}}});addEventListener("mouseup",n=>{!rn.on||n.button!==0||(rn.on=!1,rn.moved<6&&!Mi&&!U.choosing&&!U.scrollOpen&&(U.mode==="walk"&&oa(),sd()))});addEventListener("mousemove",n=>{if(document.pointerLockElement===Hs){let s=.0022/(U.mode==="scope"?U.zoom*.7:1);Rt.yaw-=n.movementX*s,Rt.pitch=ei(Rt.pitch-n.movementY*s,-1.45,1.45);return}if(!rn.on)return;let t=n.clientX-rn.x,e=n.clientY-rn.y;if(rn.x=n.clientX,rn.y=n.clientY,rn.moved+=Math.abs(t)+Math.abs(e),rn.moved<6)return;let i=.0045/(U.mode==="scope"?U.zoom*.7:1);Rt.yaw-=t*i,Rt.pitch=ei(Rt.pitch-e*i,-1.45,1.45)});addEventListener("wheel",n=>{let t=Math.sign(n.deltaY);U.mode==="kaleido"?U.turn+=t*.045:U.mode==="scope"&&(U.zoom=ei(U.zoom*(t<0?1.18:1/1.18),1,12))},{passive:!0});var Yt={move:null,look:null,mx:0,mz:0};function fl(){Mi=!0,document.body.classList.add("touch"),yt("touch").style.display="flex"}addEventListener("touchstart",()=>{document.body.classList.contains("touch")||fl()},{passive:!0,capture:!0});document.addEventListener("touchmove",n=>{n.target.closest&&n.target.closest("#scroll .parch,#ledger .in")||n.preventDefault()},{passive:!1});["gesturestart","gesturechange","dblclick"].forEach(n=>document.addEventListener(n,t=>t.preventDefault(),{passive:!1}));Mi&&fl();{let n=()=>{let s=yt("stick");s.classList.remove("drag"),s.style.left=s.style.top=s.style.bottom="",s.firstChild.style.transform=""},t=()=>{Yt.move=null,Yt.mx=Yt.mz=0,n()},e="#touch,#choices,#narr,#scroll,#ledger,#end,#title,#cardp";addEventListener("touchstart",s=>{for(let r of s.changedTouches){let o=r.target;if(o.closest&&o.closest(e))continue;let a=yt("stick"),c=o.closest&&o.closest("#stick");if(!Yt.move&&(c||r.clientX<innerWidth*.46&&r.clientY>innerHeight*.32))if(c){let l=a.getBoundingClientRect();Yt.move={id:r.identifier,x:l.left+l.width/2,y:l.top+l.height/2}}else Yt.move={id:r.identifier,x:r.clientX,y:r.clientY},a.classList.add("drag"),a.style.left=r.clientX-54+"px",a.style.top=r.clientY-54+"px",a.style.bottom="auto";else Yt.look||(Yt.look={id:r.identifier,x:r.clientX,y:r.clientY})}},{passive:!0}),addEventListener("touchmove",s=>{for(let r of s.changedTouches){if(Yt.move&&r.identifier===Yt.move.id){let o=(r.clientX-Yt.move.x)/42,a=(r.clientY-Yt.move.y)/42,c=Math.hypot(o,a);c>1&&(o/=c,a/=c);let l=Math.min(1,c),h=l<.1?0:(l-.1)/.9/(l||1);Yt.mx=o*h*(c>1,1),Yt.mz=a*h,yt("stick").firstChild.style.transform=`translate(${o*Math.min(1,c)*34}px,${a*Math.min(1,c)*34}px)`}if(Yt.look&&r.identifier===Yt.look.id){let o=.0055/(U.mode==="scope"?U.zoom*.7:1);Rt.yaw-=(r.clientX-Yt.look.x)*o,Rt.pitch=ei(Rt.pitch-(r.clientY-Yt.look.y)*o,-1.45,1.45),Yt.look.x=r.clientX,Yt.look.y=r.clientY}}},{passive:!0}),addEventListener("touchend",s=>{for(let r of s.changedTouches)Yt.move&&r.identifier===Yt.move.id&&t(),Yt.look&&r.identifier===Yt.look.id&&(Yt.look=null)}),addEventListener("touchcancel",()=>{t(),Yt.look=null});let i={};yt("touch").querySelectorAll("button").forEach(s=>{let r=s.dataset.k,o=()=>{U.area!=="title"&&(r==="use"&&oa(),r==="kal"&&Ar("kaleido"),r==="tel"&&Ar("scope"),r==="scr"&&(U.scrollOpen?sa():U.readScroll||U.area==="stones"?ia(U.area==="stones"?0:null):Wt.toast("The scroll of the Law lies on the lectern, past the corner.")),r==="next"&&(On&&On(),U.ledgerNext&&U.ledgerNext()),r==="c1"&&U.choosing&&U.choosing(0),r==="c2"&&U.choosing&&U.choosing(1),(r==="l"||r==="r")&&(i[r]=!0))};s.addEventListener("touchstart",a=>{a.preventDefault(),a.stopPropagation(),o(),s.classList.add("on")},{passive:!1}),s.addEventListener("touchend",a=>{a.preventDefault(),a.stopPropagation(),i[r]=!1,s.classList.remove("on")},{passive:!1}),s.addEventListener("touchcancel",()=>{i[r]=!1,s.classList.remove("on")}),s.addEventListener("click",a=>{a.stopPropagation(),s._t||o(),setTimeout(()=>i[r]=!1,150)})}),Yt.hold=i}function ks(n){if(n!=="walk"&&!U.hasScope){Wt.toast("Nothing is in your hands yet.");return}n==="kaleido"&&U.area!=="hall"&&Wt.toast("Here the kaleidoscope shows only stones. It turns in the hallway."),U.mode=n,document.body.classList.toggle("using-scope",n==="kaleido"||n==="scope"),yt("scope").style.display=n==="scope"?"block":"none",yt("kh").style.display=n==="kaleido"?"block":"none",yt("cross").style.display=n==="walk"?"block":"none",n!=="scope"&&(U.zoom=1),n!=="kaleido"&&(Sr=0),n==="kaleido"&&ee.chime(220)}function Ar(n){ks(U.mode===n?"walk":n)}var nl=new ko,My=new nt(0,0),an=new L,ti=new L;function rd(){if(pe.getWorldDirection(ti),U.pick.length){nl.setFromCamera(My,pe),nl.far=2.8;let e=nl.intersectObjects(U.pick.filter(i=>i.visible&&i.userData.interact&&(!i.userData.interact.can||i.userData.interact.can())),!0);if(e.length){let i=e[0].object;for(;i&&!i.userData.interact;)i=i.parent;if(i)return i.userData.interact}}let n=null,t=.82;for(let e of U.near){if(e.can&&!e.can())continue;let i=e.pos();an.copy(i).sub(pe.position);let s=Math.hypot(an.x,an.z);if(s>(e.r||2.2))continue;let r=Math.hypot(ti.x,ti.z)||1,o=s<.3?1:(an.x*ti.x+an.z*ti.z)/(s*r);o>t&&(t=o,n=e)}return n}function oa(){if(U.frozen||U.choosing)return;let n=rd();n&&n.act()}function pl(n){U.carry=n,n.removeFromParent(),pe.add(n),n.position.set(0,-.38,-.62),n.rotation.set(.3,.2,0),ee.thud(.3)}function aa(){let n=U.carry;return U.carry=null,n&&n.removeFromParent(),n}var Er=null;function Vs(n,t,{fog:e,bg:i,walk:s,ground:r=()=>0,eye:o=1.62}={}){Er&&Er!==Ht.g&&(Er.removeFromParent(),Er.traverse(a=>{a.geometry&&!a.geometry.userData.keep&&a.geometry.dispose()})),Ht.g.visible=n==="hall",n!=="hall"&&t&&Un.add(t),Er=n==="hall"?Ht.g:t,U.area=n,U.walk=s,U.ground=r,U.eye=o,U.update=null,U.pick=[],U.near=[],U.frozen=!1,U.sky=null,U.fx=[],U.figs=[],document.body.classList.toggle("cine",n!=="hall"),Un.fog=e||null,Un.background=i!==void 0?new _t(i):new _t(0),yt("cardp").style.display="none",yt("count").textContent="",Wt.hud()}var Ey=(n,t,e)=>n.some(i=>t>=i[0]&&t<=i[1]&&e>=i[2]&&e<=i[3]),Ht=(()=>{let n=new te,t=3.2,e={},i=y=>{let M=iy.clone();return M.needsUpdate=!0,M.repeat.set(y/3.2,1),new ne({map:M,bumpMap:M,bumpScale:.04,roughness:.95,color:13616824})},s=(y,M,I,z)=>{let G=new tt(new Ae(y,t),i(y));return G.position.set(M,t/2,I),G.rotation.y=z,n.add(G),G};e.walls=[s(23,1.5,-9.5,-Math.PI/2),s(20,-1.5,-8,Math.PI/2),s(3,0,2,Math.PI),s(13.5,-5.25,-21,0),s(10.5,-6.75,-18,Math.PI),s(3,-12,-19.5,Math.PI/2)];let r=new tt(new Ae(13.5,23),new ne({map:$c,bumpMap:$c,bumpScale:.03,roughness:.9}));r.rotation.x=-Math.PI/2,r.position.set(-5.25,0,-9.5),$c.repeat.set(4,7),n.add(r);let o=new tt(new Ae(13.5,23),new ne({color:1708556,roughness:1}));o.rotation.x=Math.PI/2,o.position.set(-5.25,t,-9.5),n.add(o);let a=new ne({map:sy,color:9071184,roughness:.9});for(let y=0;y>-21;y-=2.6){let M=new tt(new Le(3,.22,.25),a);M.position.set(0,t-.11,y),n.add(M)}for(let y=-2.6;y>-12;y-=2.6){let M=new tt(new Le(.25,.22,3),a);M.position.set(y,t-.11,-19.5),n.add(M)}let c=me(21);for(let y=0;y<30;y++){let M=rl(.08+c()*.1,100+y),I=c()<.65;M.position.set(I?c()<.5?-1.4:1.4:-1.5-c()*10,.04,I?-c()*20:c()<.5?-18.1:-20.9),M.rotation.y=c()*6,n.add(M)}e.torches=[];let l=(y,M,I)=>{let z=new te,G=new tt(new Ue(.03,.05,.4,6),new ne({color:2234384,metalness:.5,roughness:.6}));G.rotation.z=.5,z.add(G);let C=Qo();C.position.set(.1,.2,0),z.add(C);let B=new ze(16751189,9,11,1.7);B.position.set(.15,.35,0),z.add(B),z.position.set(y,2,M),z.rotation.y=I,n.add(z),e.torches.push({t:z,f:C,l:B,base:9})};l(1.38,-5,Math.PI),l(-1.38,-12.5,0),l(.2,-20.85,Math.PI/2),l(-7.5,-20.85,Math.PI/2),e.amb=new Ps(5917242,657414,.5),n.add(e.amb),e.doorPivot=new te,e.doorPivot.position.set(-.62,0,1.96),n.add(e.doorPivot);let h=new ne({color:3810326,roughness:.8}),u=new tt(new Le(1.24,2.3,.08),h);u.position.set(.62,1.15,0),e.doorPivot.add(u);let d=new tt(new un(.035,8,6),new ne({color:11570519,metalness:.9,roughness:.3}));d.position.set(1.1,1.05,-.06),e.doorPivot.add(d);let m=Ou(2364941);m.position.set(0,0,1.99),m.rotation.y=Math.PI,m.children[3].visible=!1,m.children[4].visible=!1,n.add(m),e.redLight=new ze(16722448,0,6,2),e.redLight.position.set(0,1.2,2.6),n.add(e.redLight),e.endDoor=Ou(),e.endDoor.position.set(-11.98,0,-19.5),e.endDoor.rotation.y=Math.PI/2,n.add(e.endDoor),e.marks=na.map((y,M)=>{let I=new tt(new ki(.06,0),new ne({color:3353120,emissive:y.tint,emissiveIntensity:0,roughness:.5}));return I.position.set(-11.9,2.65,-19.95+M*.3),n.add(I),I});let g=new ne({color:3021840,roughness:.85}),x=new tt(new Le(.6,.05,.9),g);x.position.set(1.05,.82,-3),n.add(x);for(let[y,M]of[[-.25,-.4],[.25,-.4],[-.25,.4],[.25,.4]]){let I=new tt(new Le(.05,.8,.05),g);I.position.set(1.05+y,.4,-3+M),n.add(I)}e.table=x,_i.g.position.set(1,.889,-3),_i.g.rotation.set(0,.4,0),n.add(_i.g),e.caustic=xy(.56,.86),e.caustic.position.set(1.05,.8455,-3),n.add(e.caustic),e.prism=new ze(16773852,.6,1.4,2),e.prism.position.set(1,1.05,-3),n.add(e.prism);let p=new tt(new Ue(.025,.025,.12,8),new ne({color:14208432}));p.position.set(1.15,.905,-3.3),n.add(p);let f=Qo();f.scale.setScalar(.35),f.position.set(1.15,.97,-3.3),n.add(f),e.candleL=new ze(16756848,2.2,4,1.6),e.candleL.position.set(1.1,1.15,-3.2),n.add(e.candleL),e.pebbles=new te,e.pebbles.position.set(1.12,.845,-2.7),n.add(e.pebbles);let v=new te,_=new tt(new Ue(.06,.14,1,6),g);_.position.y=.5,v.add(_);let E=new tt(new Le(.6,.04,.42),g);E.position.y=1.04,E.rotation.x=-.35,v.add(E);let S=new tt(new Ae(.46,.3),new ne({map:Tr(Nu(["THE LAW","Deut. 17:6-7 \xB7 Lev. 24"],{w:256,h:160,size:22,color:"rgba(60,35,15,.9)",font:"bold"})),color:15259824,roughness:.9}));S.position.set(0,1.065,0),S.rotation.x=-Math.PI/2+.35,S.position.z+=0,v.add(S);for(let y of[-1,1]){let M=new tt(new Ue(.025,.025,.36,8),new ne({color:5913120}));M.rotation.x=Math.PI/2,M.rotation.z=Math.PI/2,M.position.set(y*.24,1.08,0),v.add(M)}v.position.set(-4.5,0,-20.55),n.add(v),e.lectern=v;let b=new ze(16760960,2.5,4,1.6);b.position.set(-4.5,1.7,-20.1),n.add(b),e.head=rl(.26,4242,10129020),e.head.position.set(1.22,2.82,-20.72),n.add(e.head);let w=new ze(16763024,3.2,4,1.5);w.position.set(.6,2.2,-20.2),n.add(w),e.headGlow=new ze(16769184,0,3,2),e.headGlow.position.set(.9,2.6,-20.4),n.add(e.headGlow),e.clues=[];let A=(y,M,I,z,G,{w:C=.42,ref:B="",vid:D=null,minLoop:O=0,minDone:F=0}={})=>{C*=1.3;let k=new tt(new Ae(C,C*.31),new we({map:Tr(Nu(y)),transparent:!0,depthWrite:!1,opacity:.9,fog:!1}));k.position.set(M,I,z),k.rotation.y=G,n.add(k);let X={m:k,text:y.join(" "),ref:B,vid:D,minLoop:O,minDone:F};return e.clues.push(X),X};return A(["the stone which the builders refused"],1.49,1.55,-11,-Math.PI/2,{ref:"Psalm 118:22",vid:"Psalms.118.22"}),A(["What mean these stones?"],-1.49,1.3,-7,Math.PI/2,{ref:"Joshua 4:21",vid:"Joshua.4.21"}),A(["no iron tool"],1.49,.6,-15.5,-Math.PI/2,{w:.3,ref:"Deuteronomy 27:5",vid:"Deuteronomy.27.5"}),A(["hollow strakes, greenish or reddish"],-2.2,.9,-20.99,0,{ref:"Leviticus 14:37",vid:"Leviticus.14.37"}),A(["He that is without sin among you"],-1.49,2.4,-15.5,Math.PI/2,{ref:"John 8:7",vid:"John.8.7"}),A(["four become one"],-10.4,2.45,-20.99,0,{w:.3,minDone:1}),A(["then look up, to the head of the corner"],-3.2,.35,-18.01,Math.PI,{w:.45,minDone:2}),A(["turn it until the pattern is still"],1.49,1,-1.2,-Math.PI/2,{w:.4,minLoop:1}),e.fig=Os({dress:"cloak",color:789001,head:"hood",beard:null,skin:1709330,h:1.85,seed:3}),e.fig.position.set(-11.2,0,-19.5),e.fig.rotation.y=Math.PI/2,n.add(e.fig),e.fig.visible=!1,e.cairn=new te,e.cairn.position.set(.3,0,-9.5),n.add(e.cairn),Un.add(n),n.visible=!1,{g:n,...e}})(),by=[[-1.2,1.2,-20.7,1.7],[-11.9,1.2,-20.7,-18.3]];function ca(n){let t=me(1e3+n*31);Ht.torches.forEach((o,a)=>{o.base=9,o.l.color.set(16751189),o.f.visible=!0}),Ht.doorPivot.rotation.y=0,Ht.redLight.intensity=0,Ht.fig.visible=!1,Ht.amb.intensity=.5;let e=.075,i=460036;n>=1&&(Ht.torches[1].base=5),n>=2&&(Ht.doorPivot.rotation.y=-.35,Ht.redLight.intensity=6),n>=3&&n%2===1&&(Ht.torches.forEach((o,a)=>{a!==2&&(o.base=0,o.f.visible=!1)}),Ht.amb.intensity=.32,e=.1),n>=3&&n%2===0&&Ht.torches.forEach(o=>o.l.color.set(13656128)),n>=2&&(n%3===2||Object.keys(U.done).length>=2)&&(Ht.fig.visible=!0);let s={jordan:660512,altar:1314828,house:529418,stones:1706502}[U.attuned];for(s&&(i=s,e+=.02),Un.fog=new Kn(i,e),Un.background=new _t(i);Ht.cairn.children.length<Math.min(n,14);){let o=Ht.cairn.children.length,a=rl(.09+t()*.05,500+o),c=o*2.4;a.position.set(Math.cos(c)*.25*(o>6?.5:1),.06+(o>6?.13:0)+(o>11?.12:0),Math.sin(c)*.25*(o>6?.5:1)),Ht.cairn.add(a)}for(;Ht.pebbles.children.length<Math.min(n,10);){let o=Ht.pebbles.children.length,a=new tt(new Rs(.012,0),Qu);a.position.set(o%5*.03,0,Math.floor(o/5)*.03),Ht.pebbles.add(a)}Ht.marks.forEach((o,a)=>{o.material.emissiveIntensity=U.done[na[a].id]?2.2:0}),Ht.clues.forEach(o=>{o.m.visible=n>=o.minLoop&&Object.keys(U.done).length>=o.minDone}),Ht.headGlow.intensity=0;let r=Object.keys(U.done).length;ee.mood({bpm:54+n*4+r*3,filter:320-Math.min(n,6)*25,wind:.025+n*.006,pitch:1-Math.min(n,8)*.015})}function Ir(n=!1){Vs("hall",null,{walk:(t,e)=>Ey(by,t,e)}),ca(U.loop),Rt.pos.set(0,0,.8),Rt.yaw=0,Rt.pitch=0,U.merged=!1,U.near=[{pos:()=>Ht.table.position,r:2,can:()=>!U.hasScope,label:"E \xB7 take the kaleidoscope",act:od},{pos:()=>Ht.lectern.position,r:2.2,label:"E \xB7 read the scroll of the Law",act:()=>ia()},{pos:()=>new L(0,1,1.9),r:1.6,label:"E \xB7 the door is shut",act:()=>{ee.thud(.4),Wt.toast(U.loop>=2?"Red light under the door. It does not open from this side.":"It does not open.")}}],U.update=Sy,Wt.hud(),U.loop===4&&setTimeout(()=>ee.whisper(),3e3)}function od(){U.hasScope=!0,_i.g.removeFromParent(),pe.add(_i.g),_i.g.rotation.set(0,0,0),Ht.caustic.visible=!1,Ht.prism.visible=!1,ee.chime(440),Wt.help(),Ee([{lab:"",title:"The kaleidoscope",text:"Gold and cut crystal, cold, heavier than it looks. Turned, it shows stones. Drawn out, it shows what is far."}]),Wt.toast("Right-click or K: raise it to the eye. Scroll or Q/E: turn it.<br>T: draw it out as a telescope. Scroll: zoom.",9e3)}function Sy(n,t){if(Rt.pos.x<-11.25){ad();return}Ht.fig.visible&&(Ht.fig.rotation.y=Math.PI/2+Math.sin(t*.3)*.05,Math.hypot(Rt.pos.x-Ht.fig.position.x,Rt.pos.z-Ht.fig.position.z)<6.5&&U.mode!=="scope"&&(Ht.fig.visible=!1,ee.whisper(),ee.bpm+=10)),Ht.caustic.visible&&(Ht.caustic.userData.u.uTime.value=t,_i.chamber.rotation.z=t*.05),U.merged&&(Ht.headGlow.intensity=2+Math.sin(t*3)*.8)}async function ad(){if(!U.frozen){if(U.frozen=!0,ks("walk"),Cr(),ee.thud(.5),await Cn(1,600),U.attuned){let n=U.attuned;U.attuned=null,cd(n)}else U.loop++,Ir(),U.loop===1&&setTimeout(()=>Wt.toast("The same hallway. Not quite the same."),900);await Cn(0,900)}}var Nn=(n,t,e)=>{let i=ei((e-n)/(t-n),0,1);return i*i*(3-2*i)},ea=null;function ml(n,t,e,i=0,s=0){let r=hy();r.position.set(t,s,e),r.rotation.y=i,n.add(r),ea=r,Wt.toast("A door stands where there was none."),ee.chime(330)}function Bs(n,t){U.done[n]=t,ee.chime(523),Wt.hud()}async function hl(){if(U.returning)return;U.returning=!0,U.frozen=!0,Cr(),await Cn(1,800),ea=null,U.loop++,Ir(!0),U.returning=!1;let n=Object.keys(U.done).length;await Cn(0,900),Wt.toast(n<4?`The hallway again. ${["","One mark","Two marks","Three marks"][n]} burn${n===1?"s":""} above the far door.`:"Four marks burn above the far door. The loop has not broken.",6e3)}function gl(){if(!ea||U.returning)return;let n=ea.getWorldPosition(an);Math.hypot(Rt.pos.x-n.x,Rt.pos.z-n.z)<.75&&hl()}function la(n,{sky:t,mist:e=[],rim:i}={}){let s=ed(t);n.add(s),U.sky=s;for(let r of e){let o=nd(r);n.add(o),U.fx.push(o.userData.update)}return uy(n,i||{}),s}var wy=()=>new sn({uniforms:{uTime:{value:0}},transparent:!0,side:Pe,vertexShader:`varying vec2 vUv; varying vec3 vN; varying vec3 vW; uniform float uTime;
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
      gl_FragColor=vec4(c,a); }`}),Ty=()=>new sn({uniforms:{uTime:{value:0}},transparent:!0,vertexShader:"varying vec2 vUv; varying vec3 vW; void main(){ vUv=uv; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`varying vec2 vUv; varying vec3 vW; uniform float uTime; float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
    void main(){ vec2 p=vW.xz; float r=n(p*.9+vec2(0.,uTime*.6))*.6+n(p*2.3-vec2(uTime*.4,uTime*.9))*.4; vec3 c=mix(vec3(.03,.07,.08),vec3(.2,.27,.29),pow(r,2.)); c+=vec3(.8)*smoothstep(.82,.95,r)*.5; gl_FragColor=vec4(c,.92); }`});function Ay(){let n=new te,t=vn(31),e=(A,y)=>{let M=Math.abs(A),I=Nn(5.5,10.5,M+(t.n2(y*.12+9,1.7)-.5)*2.5);return I*(1.05+t.fbm(A*.07+3,y*.07)*1.1)+(t.fbm(A*.35,y*.35)-.5)*.22*(1-I)+Math.max(0,M-12.5)*.3+(t.n2(A*1.6,y*1.6)-.5)*.05};n.add(Lr({size:46,seg:Pr?90:130,hf:e,kind:"cobbles",rep:22,bump:.05,colorFn:(A,y,M,I)=>{let z=1-Nn(.15,.9,M),G=t.fbm(A*.2,y*.2);I.setRGB(.36+G*.12-z*.14,.34+G*.1-z*.12,.3+G*.08-z*.1)}}));let i=Object.assign(new ne({color:1054748,roughness:.04,metalness:.2,transparent:!0,opacity:.85}),{envMap:zs(),envMapIntensity:.9}),s=me(91);for(let A=0;A<14;A++){let y=(s()-.5)*9,M=-11+s()*22;if(Math.hypot(y,M+3)<2.2)continue;let I=new tt(Bt("pool",()=>{let z=new As(1,20);return z.rotateX(-Math.PI/2),z}),i);I.scale.set(.4+s()*.9,1,.25+s()*.6),I.rotation.y=s()*3,I.position.set(y,e(y,M)+.02,M),n.add(I)}let r=wy();r.userData.swColor="#24474e";let o=new tt(new Ae(30,9,90,40),r);o.position.set(0,4.1,-15.5),n.add(o);let a=Ty();a.userData.swColor="#18302f";let c=new tt(new Ae(30,40),a);c.rotation.x=-Math.PI/2,c.position.set(0,8.5,-36),n.add(c);let l=me(5);for(let A=0;A<34;A++){let y=(l()<.5?-1:1)*(7+l()*8),M=-13+l()*28,I=on(.35+l()*1.1,A*3+1,"moss",12105896);I.position.set(y,e(y,M)-.1,M),I.rotation.set(l()*.4,l()*6,l()*.4),n.add(I)}for(let A=0;A<26;A++){let y=(l()-.5)*12,M=-12+l()*26;if(Math.hypot(y,M+3)<2.4)continue;let I=on(.12+l()*.3,A*5+2,"basalt",10131086);I.position.set(y,e(y,M)-.03,M),n.add(I)}let h=my(),u=e(0,-3);h.position.set(0,u+1.47-.08,-3),n.add(h);let d=[],m=h.userData.poleX;for(let A of[-1,1])for(let y of[-1,1]){let M=Os({dress:"linen",head:"turban",pose:"carry",poleX:-A*.17,mud:!0,seed:11+d.length*3,beard:[2759698,3811866,5918792,1709072][d.length]});M.position.set(A*(m+.17),e(A*(m+.17),-3+y*1.15),-3+y*1.15),n.add(M),d.push(M)}let g=[],x=me(77),p=[10124896,8810586,11045480,8022618,11573368,9336416];for(let A=0;A<10;A++){let y=Os({dress:"wool",color:p[A%6],head:"headcloth",hoodColor:[12103064,9075298,13155492][A%3],pose:A%3?"stand":"hold",seed:30+A,h:1.62+x()*.2,beard:A%4===3?null:2759698});y.userData.walk=!0,y.userData.sp=.55+x()*.35,y.position.set(-14+x()*28,0,5.5+x()*6.5),y.rotation.y=Math.PI/2,n.add(y),g.push(y)}let f=[],v=me(12);for(let A=0;A<12;A++){let y=on(.17+v()*.06,900+A,"basalt",11050122),M=v()*Math.PI*2,I=1.6+v()*2.3;y.position.set(Math.cos(M)*I,0,-3+Math.sin(M)*I),y.position.y=e(y.position.x,y.position.z)+.1,n.add(y),y.userData.interact={label:"E \xB7 take up a stone upon the shoulder",can:()=>!U.carry&&!y.userData.placed,act:()=>pl(y)},f.push(y)}let _=new L(11.5,e(11.5,0),0),E=new tt(new gr(1,1.15,40),new we({color:15258266,transparent:!0,opacity:.3,side:Pe,fog:!1}));E.rotation.x=-Math.PI/2,E.position.copy(_).y+=.05,n.add(E);let S=[];for(let A=0;A<7;A++){let y=A/7*Math.PI*2;S.push(new L(Math.cos(y)*.5,.14,Math.sin(y)*.5))}for(let A=0;A<4;A++){let y=A/4*Math.PI*2+.3;S.push(new L(Math.cos(y)*.25,.42,Math.sin(y)*.25))}S.push(new L(0,.68,0));let b=0;Vs("jordan",n,{fog:new Kn(9344923,.034),bg:9344923,walk:(A,y)=>A>-14&&A<14&&y>-12.5&&y<14,ground:e}),la(n,{sky:{top:5200483,hor:10134439,cloud:7173756,sun:[.5,.3,-1],shaft:.55},mist:[{count:22,radius:20,y:[.2,1.3],size:[6,12],opacity:.28},{count:20,center:[0,-13.6],spread:[28,3],y:[.3,3.5],size:[3,7],rise:.6,color:15002348,opacity:.45}],rim:{rimPos:[6,9,-14],hemi:1.25,rimI:1.8}}),U.figs.push(...d,...g),U.pick=f,U.near=[{pos:()=>_,r:2.6,can:()=>!!U.carry,label:"E \xB7 leave the stone in the lodging place",act:()=>{let A=aa();n.add(A),A.position.copy(_).add(S[b]),A.userData.placed=!0,b++,ee.thud(.7),yt("count").textContent=`STONES ${b} / 12`,b===12&&w()}}],yt("count").textContent="STONES 0 / 12",Rt.pos.set(-3,0,4),Rt.yaw=-Math.PI*.12,Rt.pitch=-.05,ee.mood({bpm:50,filter:600,wind:.05,pitch:1.1}),U.update=(A,y)=>{r.uniforms.uTime.value=y,a.uniforms.uTime.value=y;for(let M of g)M.position.x+=M.userData.sp*A*.9,M.position.x>15&&(M.position.x=-15),M.position.y=e(M.position.x,M.position.z);gl()},(async()=>(await Ee([{lab:"SCENE",title:"Vision \xB7 The Jordan",text:"The river has stopped. The bed is dry under bare feet."},Lt("Joshua.3.16"),Lt("Joshua.3.17"),Lt("Joshua.4.3"),Lt("Joshua.4.5")]),U.area==="jordan"&&b<12&&Wt.toast("Twelve stones lie where the priests stand. Carry each across to the lodging place on the far bank (the pale ring). Shift: hurry.",8e3)))();async function w(){Bs("jordan","memorial"),await Ee([Lt("Joshua.4.20"),Lt("Joshua.4.21"),Lt("Joshua.4.22"),Lt("Joshua.4.7")]),U.area==="jordan"&&ml(n,13,4.5,-Math.PI/2,e(13,4.5))}}function Ry(){let n=new te,t=vn(57),e=(_,E)=>{let S=Math.hypot(_,E+3),b=Nn(9,30,S);return(t.fbm(_*.05+2,E*.05)-.5)*2.6*Nn(4,12,S)+t.ridge(_*.025+7,E*.025+1)*b*b*16+(t.fbm(_*.4,E*.4)-.5)*.18};n.add(Lr({size:90,seg:Pr?100:140,hf:e,kind:"moss",rep:26,bump:.05,colorFn:(_,E,S,b)=>{let w=t.fbm(_*.15,E*.15),A=Nn(2,10,S);b.setRGB(.55+w*.25+A*.15,.56+w*.22+A*.12,.5+w*.15+A*.14)}}));let i=me(19);for(let _=0;_<46;_++){let E=i()*Math.PI*2,S=8+i()*26,b=Math.cos(E)*S,w=-3+Math.sin(E)*S,A=on(.3+i()*(S>16?2.6:1.1),_*7+3,i()<.5?"moss":"basalt",11053216);A.position.set(b,e(b,w)-.15,w),A.rotation.set(i()*.5,i()*6,i()*.5),n.add(A)}let s=new L(0,e(0,-3),-3),r=new tt(new gr(.9,1,32),new we({color:15249530,transparent:!0,opacity:.3,side:Pe}));r.rotation.x=-Math.PI/2,r.position.copy(s).y+=.04,n.add(r);let o=[[-.3,.2,-.25],[.3,.2,-.25],[-.3,.2,.25],[.3,.2,.25],[0,.55,0],[0,.85,0]].map(_=>new L(..._)),a=me(33),c=[],l=_=>{let E=a()*Math.PI*2,S=3+a()*9;_.position.set(Math.cos(E)*S,0,-3+Math.sin(E)*S),_.position.y=e(_.position.x,_.position.z)+.15,_.rotation.y=a()*6};for(let _=0;_<10;_++){let E=on(.2+a()*.06,1300+_,"basalt",11577494);l(E),n.add(E),c.push(E)}for(let _=0;_<5;_++){let E=id(40+_);E.userData.hewn=!0,l(E),n.add(E),c.push(E)}c.forEach(_=>_.userData.interact={label:_.userData.hewn?"E \xB7 lift the squared stone":"E \xB7 lift the stone",can:()=>!U.carry&&!_.userData.placed,act:()=>pl(_)});let h=new te,u=Object.assign(new ne({color:8027780,metalness:.95,roughness:.32}),{envMap:zs(),envMapIntensity:1}),d=new tt(new We([[0,0],[.014,.01],[.016,.18],[.022,.26],[.002,.3]].map(([_,E])=>new nt(_,E)),6),u);d.scale.set(1.6,1,.45),d.rotation.x=Math.PI/2,d.position.z=0;let m=new tt(new We([[0,0],[.02,.01],[.022,.12],[.019,.22],[.024,.24],[0,.25]].map(([_,E])=>new nt(_,E)),10),oe("wood",{color:9071176,key:"tool"}));m.rotation.x=-Math.PI/2,m.position.z=0,h.add(d,m),h.position.set(2.2,e(2.2,1)+.03,1),h.rotation.y=.7,n.add(h);let g=new ze(13162751,1.2,2.5);g.position.set(2.2,.5,1),n.add(g),h.userData.interact={label:"E \xB7 take up the iron tool",act:()=>{Ee([Lt("Deuteronomy.27.5")]),Wt.toast("The tool stays where it lies."),ee.thud(.2)}};let x=[],p=Qo();p.scale.setScalar(4),p.visible=!1;let f=new ze(16744512,0,8,1.6);Vs("altar",n,{fog:new Kn(8160650,.03),bg:8160650,walk:(_,E)=>Math.hypot(_,E+3)<14,ground:e}),la(n,{sky:{top:4542039,hor:9081751,cloud:6252654,sun:[-.6,.28,-1],shaft:.6},mist:[{count:30,radius:24,y:[.1,1.4],size:[7,14],opacity:.3,center:[0,-3]}],rim:{rimPos:[-8,8,-14],hemi:1.1,rimI:1.7}}),U.pick=[...c,h],U.near=[{pos:()=>s,r:2.4,can:()=>!!U.carry,label:"E \xB7 set the stone on the altar",act:async()=>{let _=aa();if(n.add(_),ee.thud(.8),_.userData.hewn){_.position.copy(s).add(o[Math.min(x.length,5)]),Wt.toast("The cut face catches the light."),await Ee([Lt("Exodus.20.25")]);for(let E of[...x,_])E.userData.placed=!1,l(E);_.visible=!1,_.userData.placed=!0,x=[],yt("count").textContent="WHOLE STONES 0 / 6",ee.thud(1),Wt.toast("The altar falls apart. Begin again with whole stones.");return}_.position.copy(s).add(o[x.length]),_.userData.placed=!0,x.push(_),yt("count").textContent=`WHOLE STONES ${x.length} / 6`,x.length===6&&v()}}],yt("count").textContent="WHOLE STONES 0 / 6",Rt.pos.set(0,0,3.5),Rt.yaw=0,Rt.pitch=-.1,ee.mood({bpm:52,filter:420,wind:.07,pitch:.95}),U.update=(_,E)=>{g.intensity=1+Math.sin(E*5)*.6,p.visible&&(p.userData.f.scale.y=1+Math.sin(E*14)*.15,f.intensity=14+Math.sin(E*11)*4),gl()},(async()=>(await Ee([{lab:"SCENE",title:"Vision \xB7 The Altar",text:"Grey ground. Stones everywhere, some broken by hands, some not. Something iron glints in the grass."},Lt("Exodus.20.25"),Lt("Deuteronomy.27.5"),Lt("Deuteronomy.27.6")]),U.area==="altar"&&x.length<6&&Wt.toast("Build the altar on the pale ring from six whole stones. The telescope helps tell cut from uncut.",8e3)))();async function v(){p.position.copy(s).add(new L(0,1,0)),f.position.copy(p.position).y+=.5,p.visible=!0,n.add(p,f),Bs("altar","whole"),await Ee([Lt("Deuteronomy.27.6")]),U.area==="altar"&&ml(n,0,-7.5,0,e(0,-7.5))}}function Cy(){let n=new te,t=3.5,e=.78,i=.6,s=new tt(new Ae(7,7),oe("soil",{color:11048064,rep:3,key:"hfloor"}));s.rotation.x=-Math.PI/2,n.add(s);let r=new tt(new Ae(7.4,7.4),oe("wood",{color:5915696,rep:4,side:Pe,key:"roof"}));r.rotation.x=Math.PI/2,r.position.y=3,n.add(r);for(let D=-3;D<=3;D+=1.5){let O=new tt(Bt("beam",()=>{let F=new Ue(.1,.12,7.2,9,4),k=F.attributes.position;for(let X=0;X<k.count;X++)k.setX(X,k.getX(X)*(1+Math.sin(k.getY(X)*3+X)*.04));return F.computeVertexNormals(),F.rotateZ(Math.PI/2),F}),oe("wood",{color:6967352,key:"beam"}));O.position.set(0,2.88,D),O.rotation.x=D,n.add(O)}let o=vn(5),a=Lr({size:46,seg:60,hf:(D,O)=>Math.max(-.01,(o.fbm(D*.08,O*.08)-.45)*1.4*Nn(5,12,Math.hypot(D,O)))-.01,kind:"soil",rep:14});n.add(a);let c=[],l=me(144),h=[0,1,2,3].map(D=>{let O=new yi(e-.03,i-.03,.34,3,.05),F=O.attributes.position,k=vn(300+D);for(let X=0;X<F.count;X++){let Z=F.getX(X),K=F.getY(X),V=F.getZ(X),Y=(k.fbm(Z*6+D*3,K*6+V*4)-.5)*.05;F.setXYZ(X,Z*(1+Y*.4),K*(1+Y*.5),V+(V>0?Y:0))}return O.computeVertexNormals(),O.userData.keep=!1,O}),u=h[0],d=[0,1,2,3].map(D=>oe("block",{color:[14867663,14077888,15262420,13419700][D],bump:.03,key:"hb"+D})),m=oe("plaster",{color:15261906,bump:.02,key:"plas"}),g=oe("mildew",{color:16777215,bump:.04,key:"plague"}),x=oe("mildew",{color:14215368,bump:.03,key:"plague2"}),p=[{n:"N",pos:(D,O)=>[D,O,-t],ry:0},{n:"S",pos:(D,O)=>[D,O,t],ry:Math.PI},{n:"W",pos:(D,O)=>[-t,O,D],ry:Math.PI/2},{n:"E",pos:(D,O)=>[t,O,D],ry:-Math.PI/2}];for(let D of p)for(let O=0;O<5;O++)for(let F=0;F<9;F++){let k=-t+e/2+F*e+(O%2?e/2:0);if(k>t-.2)continue;let X=i/2+O*i;if(D.n==="S"&&Math.abs(k)<.75&&O<4)continue;let Z=new tt(h[l()*4|0],d[l()*4|0]),[K,V,Y]=D.pos(k,X);Z.position.set(K,V,Y),Z.rotation.y=D.ry,Z.userData.side=D,Z.userData.row=O,n.add(Z),c.push(Z)}let f=c.filter(D=>D.userData.row>=1&&D.userData.row<=3&&D.userData.side.n!=="S"),v=[];for(;v.length<5;){let D=f[l()*f.length|0];if(v.includes(D))continue;v.push(D),D.userData.infected=!0,D.material=g;let O=new L(0,0,-1).applyAxisAngle(new L(0,1,0),D.rotation.y);D.position.addScaledVector(O,-.06)}let _=new ze(16763024,7,9,1.5);_.position.set(0,2.3,0),n.add(_);let E=new ze(16767144,2.6,4.5,1.6);E.position.set(0,1.9,2.6),n.add(E);let S=Qo();S.scale.setScalar(.5),S.position.set(0,2.1,0),n.add(S);let b=new tt(new We([[0,0],[.07,.01],[.1,.04],[.09,.07],[.03,.08]].map(([D,O])=>new nt(D,O)),16),oe("soil",{color:11565648,key:"clay"}));b.position.set(0,2.02,0),n.add(b);for(let D of[-1,1]){let O=new tt(Bt("chain",()=>new Ue(.004,.004,.86,4)),Qn());O.position.set(D*.05,2.45,0),n.add(O)}n.add(new Ps(10127984,1709070,.6));let w=ed({top:4608090,hor:9081494,shaft:.3});n.add(w);{let D=nd({count:14,radius:14,center:[0,12],y:[.2,1.2],opacity:.3});n.add(D),U._houseMist=D}let A=new ze(15265522,3.5,7,1.4);A.position.set(-.8,2.6,6.2),n.add(A);let y=Os({dress:"high",head:"turban",pose:"inspect",beard:9077368,seed:7});y.position.set(0,0,5),y.rotation.y=Math.PI,n.add(y);let M="tell",I=[],z=[];Vs("house",n,{fog:new Kn(2763820,.045),bg:2763820,walk:(D,O)=>Math.abs(D)<3.1&&Math.abs(O)<3.1||Math.abs(D)<.5&&O<6.2&&O>2.9||M==="done"&&Math.abs(D)<5&&O>3.6&&O<9});for(let D of c)D.userData.interact={label:"E \xB7 take out this stone",can:()=>M==="remove"&&!D.userData.out,act:()=>{D.userData.out=!0,I.push(D),ee.thud(.6);let O=new L(0,0,1).applyAxisAngle(new L(0,1,0),D.rotation.y);z.push({b:D,v:O.multiplyScalar(1.6),vy:1,t:0}),yt("count").textContent=`STONES TAKEN OUT ${I.length}`}};U.sky=w,U._houseMist&&(U.fx.push(U._houseMist.userData.update),U._houseMist=null),U.figs.push(y),U.pick=c,U.near=[{pos:()=>y.position,r:2.4,can:()=>M==="tell"||M==="remove",label:"",act:()=>{M==="tell"?C():M==="remove"&&B()}}],Object.defineProperty(U.near[0],"label",{get:()=>M==="tell"?"E \xB7 tell the priest":"E \xB7 call the priest back to look"}),Rt.pos.set(0,0,-1.5),Rt.yaw=Math.PI,Rt.pitch=0,ee.mood({bpm:58,filter:280,wind:.02,pitch:.92});let G=null;U.update=(D,O)=>{if(_.intensity=7+Math.sin(O*9)*.6+Math.sin(O*23)*.3,y.userData.walk=!!G,G){let F=G.clone().sub(y.position);F.y=0;let k=F.length();k>.05?(y.position.addScaledVector(F.normalize(),Math.min(k,D*1.2)),y.rotation.y=Math.atan2(F.x,F.z)):G=null}for(let F of z){if(F.t>1.4){F.b.visible=!1;continue}F.t+=D,F.b.position.addScaledVector(F.v,D),F.vy-=9*D,F.b.position.y=Math.max(.17,F.b.position.y+F.vy*D),F.b.rotation.x+=D*2}gl()},(async()=>(await Ee([{lab:"SCENE",title:"Vision \xB7 The House",text:"A house of stone, your own. Something is in the walls."},Lt("Leviticus.14.34"),Lt("Leviticus.14.35")]),M==="tell"&&Wt.toast("The priest waits at the door.",6e3)))();async function C(){M="wait",G=new L(0,0,.5),await Ee([Lt("Leviticus.14.37"),Lt("Leviticus.14.38")]),U.area==="house"&&(G=new L(0,0,5),await Cn(1,900),yt("toast").style.opacity=0,Wt.toast('<span style="letter-spacing:.4em">SEVEN DAYS</span>',3e3),await Je(2200),await Cn(0,900),await Ee([Lt("Leviticus.14.39"),Lt("Leviticus.14.40")]),U.area==="house"&&(M="remove",yt("count").textContent="STONES TAKEN OUT 0",Wt.toast("Find the stones with hollow strakes, greenish or reddish, lower than the wall. E takes a stone out.<br>The telescope (T) shows the walls up close. Call the priest back when the work is done.",1e4)))}async function B(){if(M="judge",G=new L(0,0,.5),await Ee([Lt("Leviticus.14.42")]),U.area!=="house")return;for(let O of I){let F=new tt(u,m);F.position.copy(O.userData.home||O.position),F.rotation.y=O.rotation.y,n.add(F)}for(let O of I)O.visible=!1;let D=v.filter(O=>!O.userData.out);if(I.forEach(O=>{}),c.forEach(O=>{O.userData.out||(O.material=O.userData.infected?x:m)}),await Cn(1,800),Wt.toast('<span style="letter-spacing:.4em">AFTER DAYS</span>',2600),await Je(1800),await Cn(0,800),D.length){for(let O of D)O.material=g;if(yt("count").textContent=`MISSED ${D.length} OF 5`,await Ee([Lt("Leviticus.14.43"),Lt("Leviticus.14.44"),Lt("Leviticus.14.45")]),U.area!=="house")return;ee.thud(1),setTimeout(()=>ee.thud(.8),300),setTimeout(()=>ee.thud(.9),700);for(let O of c){if(O.userData.out)continue;let F=new L(O.position.x,0,O.position.z).normalize();z.push({b:O,v:F.multiplyScalar(1+Math.random()*2),vy:Math.random()*2,t:-Math.random()*.8})}r.visible=!1,Bs("house","torn"),Wt.toast("The house is broken down and carried out of the city.",6e3)}else yt("count").textContent="ALL 5 FOUND",A.intensity=12,await Ee([Lt("Leviticus.14.48")]),Bs("house","clean"),Wt.toast("The house is pronounced clean.",5e3);M="done",G=new L(-2,0,7),ml(n,0,7.5,0)}c.forEach(D=>D.userData.home=D.position.clone())}var qu=n=>/as commanded|under the ban/.test(n)?16773568:/misused|not presented|not a legal|not a formal|assault/.test(n)?16730672:6982399;function Py(){let n=new te,t=vn(64),e=(S,b)=>(t.fbm(S*.07+5,b*.07)-.5)*1.6*Nn(5,14,Math.hypot(S,b))+(t.fbm(S*.5,b*.5)-.5)*.08;n.add(Lr({size:80,seg:Pr?80:120,hf:e,kind:"soil",rep:22,bump:.05,colorFn:(S,b,w,A)=>{let y=t.fbm(S*.2,b*.2);A.setRGB(.7+y*.25,.62+y*.22,.54+y*.18)}}));{let S=new xi,b=me(4);S.moveTo(-26,0);for(let G=-26;G<=26;G+=1.3)S.lineTo(G,6.4+b()*1.1-(Math.abs(G)>18?b()*2:0));S.lineTo(26,0),S.lineTo(-26,0);let w=new gi;w.moveTo(-1.6,0),w.lineTo(-1.6,3.2),w.absarc(0,3.2,1.6,Math.PI,0,!0),w.lineTo(1.6,0),w.lineTo(-1.6,0),S.holes.push(w);let A=new mr(S,{depth:2,bevelEnabled:!1,curveSegments:14}),y=A.attributes.uv;for(let G=0;G<y.count;G++)y.setXY(G,y.getX(G)*.16,y.getY(G)*.16);let M=new tt(A,oe("wall",{color:12101264,bump:.05,key:"citywall"}));M.position.set(0,-.3,-18),n.add(M);let I=new tt(new Ae(3.2,4.8),new we({color:394243}));I.position.set(0,2.1,-17.2),n.add(I);let z=me(8);for(let G=0;G<30;G++){let C=(z()-.5)*44,B=-16+z()*4;if(Math.abs(C)<2.5)continue;let D=on(.3+z()*.9,G+60,"basalt",10523778);D.position.set(C,e(C,B)-.1,B),n.add(D)}}{let S=me(81);for(let b=0;b<40;b++){let w=S()*Math.PI*2,A=2+S()*16,y=Math.cos(w)*A,M=Math.sin(w)*A;if(A<2.5)continue;let I=on(.06+S()*.14,b*3+7,"basalt",10129022);I.position.set(y,e(y,M)-.02,M),n.add(I)}}let i=Wi.cards.filter(S=>(S.group==="Recorded events"||/^Attempts/.test(S.group))&&S.id!=="woman_adultery_john8"),s=[],r=me(808),o=[10124896,8810586,11045480,8022618,11573368,9336416];i.forEach((S,b)=>{let w=b/i.length*Math.PI*2+Math.PI/2,A=4.1+b%2*.5,y=b===0,M=Os({dress:"wool",color:o[b%6],head:b%5===4?"bare":"headcloth",hoodColor:[12103064,9075298,11048052,6969928][b%4],pose:"raise",h:1.66+r()*.18,seed:40+b,beard:y?15262940:[2759696,4864554,6974058][b%3],bent:y?.14:0});M.position.set(Math.sin(w)*A,0,Math.cos(w)*A),M.position.y=e(M.position.x,M.position.z),M.lookAt(0,M.position.y,0),n.add(M);let I=py(qu(S.practice_verdict));I.userData.cord.visible=!1,I.position.set(M.position.x,M.position.y+2.25,M.position.z),n.add(I),s.push({f:M,card:S,bulb:I,halo:I.userData.halo,seen:!1,a:w,r:A,leave:-1})});let a=[];Vs("stones",n,{fog:new Kn(8025200,.04),bg:8025200,walk:()=>!1,eye:.95});let c=la(n,{sky:{top:3949388,hor:10523274,cloud:6185062,lit:15785160,sun:[-.7,.16,-1],shaft:.7},mist:[{count:24,radius:18,y:[.1,1.1],size:[6,12],opacity:.28,color:13156536}],rim:{rimPos:[-10,5,-12],rim:16765608,rimI:1.9,hemi:1,ground:2761760}});U.figs.push(...s.map(S=>S.f)),Rt.pos.set(0,0,0),Rt.yaw=0,Rt.pitch=.12,ee.mood({bpm:84,filter:260,wind:.06,pitch:.88,beat:.75});let l=null,h=0,u=null,d=0,m="look",g=new L;function x(S){let b=S.card,w=(b.practice_ids&&b.practice_ids.length?b.practice_ids:b.passage_ids).slice(-1)[0],A=Ns(w);yt("cardp").innerHTML=`<div class="title">${ye(b.title)}</div><div>${ye(b.outcome)}</div><div class="verdict"><span style="color:#${qu(b.practice_verdict).toString(16).padStart(6,"0")}">\u25CF</span> Verdict in the text: ${ye(b.practice_verdict)}</div><div style="margin:6px 0"><span class="lab OBS">OBSERVATION</span>${ye(b.practice_observation.length>330?b.practice_observation.slice(0,330).replace(/\s\S*$/,"")+" \u2026":b.practice_observation)}</div><div><span class="lab TEXT">TEXT</span><span class="ref">${ye(A.ref)}</span><div style="font-style:italic;margin-top:4px">${ye(A.text)}</div></div>`,yt("cardp").style.display="block"}U.update=(S,b)=>{pe.getWorldDirection(ti);let w=null,A=.985;for(let y of s){if(y.leave>=0)continue;y.f.getWorldPosition(g),g.y=1.65,an.copy(g).sub(pe.position).normalize();let M=an.dot(ti);M>A&&(A=M,w=y)}w!==l&&(l=w,w&&m!=="end"?(x(w),w.seen||(w.seen=!0,d++,w.halo.scale.set(.9,.9,1))):yt("cardp").style.display="none");for(let y of s)if(y.halo.material.opacity=.42+Math.sin(b*3+y.a*5)*.12,y.f.userData.stone&&!y.f.userData.walk&&(y.f.userData.ra.rotation.x=Math.sin(b*2+y.a)*.06),y.leave>=0&&(y.leave+=S,y.leave>.6)){let M=new L(y.f.position.x,0,y.f.position.z).normalize();y.f.position.addScaledVector(M,S*1.3),y.f.rotation.y=Math.atan2(M.x,M.z),y.f.userData.walk=!0,y.f.position.y=e(y.f.position.x,y.f.position.z),y.bulb.position.set(y.f.position.x,y.f.position.y+2.25,y.f.position.z)}for(let y of a){if(y.done)continue;y.t+=S/y.dur;let M=Math.min(1,y.t);if(y.m.position.lerpVectors(y.from,y.to,M),y.m.position.y+=Math.sin(M*Math.PI)*1.2,y.m.rotation.x+=S*8,M>=1&&(y.done=!0,y.m.position.y=.1,y.hit)){h=.35,ee.thud(1);let I=yt("dark");I.style.transition="none",I.style.opacity=u?.45:.8,setTimeout(()=>{I.style.transition="opacity .9s",I.style.opacity=y.keepDark||0},60)}}if(h>0&&(h=Math.max(0,h-S),pe.position.x+=(Math.random()-.5)*h*.3,pe.position.y+=(Math.random()-.5)*h*.3),u){u.material.opacity=Math.min(.45,u.material.opacity+S*.15);let y=c.userData.u;y.uOpen.value=Math.min(1,y.uOpen.value+S*.25),y.uShaft.value=Math.min(1.6,y.uShaft.value+S*.3)}};function p(S,b=0){let w=S.f.userData.stone;if(!w)return;let A=w.getWorldPosition(new L);w.visible=!1;let y=on(.09,Math.random()*1e5|0,"basalt",10130054);y.position.copy(A),n.add(y),a.push({m:y,from:A,to:new L((Math.random()-.5)*.6,.9,(Math.random()-.5)*.6),t:0,dur:.55,hit:!0,keepDark:b})}function f(S){let b=S.f.userData.stone;if(!b)return;let w=b.getWorldPosition(new L);b.visible=!1;let A=on(.09,Math.random()*1e5|0,"basalt",10130054);n.add(A),a.push({m:A,from:w,to:new L(w.x,.1,w.z),t:0,dur:.45,hit:!1}),setTimeout(()=>ee.thud(.35),400)}let v=[s[0],s[1]];(async()=>{if(await Ee([{lab:"VISION",title:"Vision \xB7 The Stones",text:"Outside the city. Knees in the dust. A ring of faces, and every hand holds a stone. The charge is adultery, and the charge is true."},Lt("Leviticus.20.10")]),U.area!=="stones"||(Wt.toast("Look into each face: every light is a case from the Stonings tab. R opens the scroll of the Law.",8e3),await Je(5e3),U.area!=="stones"))return;let S=await Hu(["Ask for the witnesses (Deuteronomy 17:6\u20137)","Say nothing"]);if(U.area!=="stones")return;if(yt("cardp").style.display="none",S===0){for(let w of v)w.f.position.multiplyScalar(.6),w.f.position.y=e(w.f.position.x,w.f.position.z),w.bulb.position.set(w.f.position.x,w.f.position.y+2.25,w.f.position.z),w.halo.scale.set(1.1,1.1,1);await Ee([Lt("Deuteronomy.17.6"),{lab:"VISION",text:"Two witnesses step forward. The judges have heard the matter."},Lt("Deuteronomy.17.9")])}if(U.area!=="stones")return;Ee([Lt("Deuteronomy.17.7")]),m="end";for(let w of v)p(w),await Je(900);if(await Je(1200),U.area!=="stones")return;let b=await Hu(["Confess the sin and look up","Refuse: curse them, and throw a stone back"]);U.area==="stones"&&(b===0?await _():await E())})();async function _(){u=new tt(new Ue(.6,2.5,40,24,1,!0),new we({color:16774352,transparent:!0,opacity:0,blending:gn,depthWrite:!1,side:Pe})),u.position.set(0,20,0),n.add(u),Un.fog.color.set(10523782),Un.background.set(10523782),U.skyOpen=c,ee.chime(392),Rt.pitch=.9;let S=Ee([{lab:"VISION",text:"The stones still come. Above them, the heavens open \u2014 an imagined vision of a guilty sinner confessing under the Law\u2019s sentence, looking up for mercy."},Lt("Romans.6.23"),{lab:"OBS",title:"Stephen \xB7 Acts 7:54\u201360",text:"In Scripture, the opened heavens belong to Stephen, an innocent witness stoned on the word of false witnesses (Acts 6:13). He sees Jesus, and prays for the men stoning him."},Lt("Acts.7.55"),Lt("Acts.7.56"),Lt("Acts.7.59"),Lt("Acts.7.60")]);for(let b=0;b<s.length;b++)p(s[(b*5+2)%s.length],b>9?.45:0),await Je(700);await S,U.area==="stones"&&(await Je(1500),yt("white").style.opacity=1,await Je(2400),Bs("stones","repent"),yt("dark").style.opacity=0,await hl(),yt("white").style.opacity=0)}async function E(){let S=on(.1,555,"basalt",10130054);pl(S),await Je(900);let b=l||s[2];aa(),n.add(S);let w=pe.getWorldPosition(new L);a.push({m:S,from:w,to:b.f.position.clone().setY(1.2),t:0,dur:.5,hit:!1}),ee.thud(.6);for(let A of s)A.bulb.userData.setColor(16722448);Ee([Lt("Romans.6.23"),Lt("Matthew.10.28")]);for(let A=0;A<s.length;A++)p(s[(A*3+2)%s.length],A>8?.92:0),await Je(650);await Je(6e3),Bs("stones","refuse"),await Je(800),yt("dark").style.opacity=0,hl()}}function cd(n){Cr(),ks("walk"),aa(),{jordan:Ay,altar:Ry,house:Cy,stones:Py}[n](),Wt.help()}async function ld(){if(U.ended)return;U.ended=!0,U.frozen=!0,ks("walk"),Cr(),ee.chime(262),yt("white").style.opacity=1,await Je(2e3);let n=U.done.stones==="refuse",t=new te,e=me(99),i=vn(118),s=(u,d)=>Math.max(0,Math.hypot(u,d+1)-8)*.25+(i.fbm(u*.1,d*.1)-.5)*.8*Nn(3,9,Math.hypot(u,d+1));t.add(Lr({size:70,seg:Pr?70:100,hf:s,kind:"soil",rep:18,colorFn:(u,d,m,g)=>{let x=i.fbm(u*.3,d*.3),p=n?.45:.8;g.setRGB((.6+x*.3)*p,(.56+x*.28)*p,(.52+x*.24)*p)}}));for(let u=0;u<70;u++){let d=e()*Math.PI*2,m=2.4+e()*13,g=Math.cos(d)*m,x=Math.sin(d)*m-3,p=e()<.3?id(2e3+u):on(.1+e()*.32,2e3+u,"basalt",9076848);p.position.set(g,s(g,x)+.06,x),p.rotation.y=e()*6,t.add(p)}let r=on(.6,4242,"block",n?9076848:14734004);r.position.set(1.4,s(1.4,-4)+.35,-4),t.add(r);let o=Os({dress:"cloak",color:2235930,head:"hood",hoodColor:1709844,pose:"hold",h:1.95,beard:2761760,skin:6967360,seed:9});o.position.set(0,s(0,-3.2),-3.2),t.add(o);let a=o.userData.stone,c=new Ls(n?16734768:16773336,n?2.2:3.2);c.position.set(0,5,-12),c.target=o,t.add(c);let l=new ze(n?16722448:16767136,n?4:14,12,1.5);l.position.set(0,3,-1.5),t.add(l),Vs("ending",t,{fog:new Kn(n?2755078:11842220,n?.06:.04),bg:n?2755078:11842220,walk:(u,d)=>Math.hypot(u,d+1)<5.5,ground:s});let h=la(t,{sky:n?{top:1312774,hor:4856336,cloud:2757648,lit:16738864,sun:[0,.1,-1],shaft:.2}:{top:8029842,hor:14868698,cloud:12106944,lit:16774368,sun:[0,.45,-1],shaft:1.3},mist:[{count:26,radius:16,y:[.1,1.2],size:[6,12],opacity:n?.18:.35,color:n?5909024:15263972}],rim:n?{sky:5909024,ground:656386,hemi:.7,rim:16734768,rimI:1.2,rimPos:[0,6,-12]}:{sky:15265008,hemi:1.3,rimI:2,rimPos:[0,8,-14]}});n||(h.userData.u.uOpen.value=.55),U.figs.push(o),Rt.pos.set(0,0,2),Rt.yaw=0,Rt.pitch=.05,ee.mood({bpm:n?96:46,filter:n?220:520,wind:.03,pitch:n?.8:1.05,beat:n?.8:.35}),U.update=(u,d)=>{a.rotation.y+=u*.3,n&&(o.rotation.y=Ke(o.rotation.y,Math.PI,u*.4)),l.intensity=(n?4:14)+Math.sin(d*2)*1.2},yt("white").style.opacity=0,await Je(1500),n?(await Ee([{lab:"SCENE",title:"The Stone Mason",text:"The figure holds the rough stone, and turns away. In the vision of the stones, the debt was refused."}]),await Zu(["debt","bigger"]),await Ee([Lt("Revelation.20.14")]),Yu("THE LOOP HOLDS",'<p>The debt and the bigger debt stand on the ledger. The rows for who pays, and payment, stay unread.</p><p style="opacity:.7">The vision of the stones can be entered again.</p>',"RETURN TO THE HALLWAY",()=>{yt("end").style.display="none",delete U.done.stones,U.ended=!1,U.loop++,Cn(1,10),Ir(),Cn(0,1200)})):(await Ee([{lab:"SCENE",title:"The Stone Mason",text:"A cloaked figure turns a rough stone in its hands, the one the builders would not use."},Lt("Psalms.118.22"),Lt("1 Peter.2.4"),Lt("1 Peter.2.5"),Lt("1 Peter.2.6"),Lt("1 Peter.2.7")]),await Zu(["debt","bigger","who_pays","payment"]),await Ee([Lt("Romans.6.23")]),yt("white").style.opacity=1,await Je(2400),Yu("THE LOOP IS BROKEN",`<p>The rejected stone is the head of the corner.</p><p style="font-size:14px;opacity:.85">The debt on the ledger is real: <i>${ye(Ns("Romans.6.23").text)}</i> <span class="ref">(Romans 6:23)</span><br>Eternal life is God\u2019s gift through Jesus Christ, the stone the builders refused: <i>${ye(Ns("Psalms.118.22").text)}</i> <span class="ref">(Psalm 118:22)</span></p>${Ly()}`,"WALK THE HALLWAY AGAIN",()=>location.reload()))}function Ly(){return'<p style="font-size:12px;opacity:.6;letter-spacing:.1em;margin-top:30px">STONED \xB7 a companion to Scripture Ripples, by Sara<br>Stonings tab, ledger and readings from Scripture Ripples \xB7 KJV text \xB7 AI-assisted</p>'}function Yu(n,t,e,i){let s=yt("end");s.innerHTML=`<h2>${n}</h2>${t}<button>${e}</button>`,s.style.display="flex",s.querySelector("button").onclick=i,ra()}function Zu(n){return new Promise(t=>{let e=Wi.ledger,i=e.rows.filter(l=>n.includes(l.id)),s=yt("ledger").querySelector(".in");s.innerHTML=`<div class="title" style="font-size:15px">${ye(e.title)}</div>`+i.map(l=>`<div class="row"><div class="lbl">${ye(l.label)} <span class="lab ${l.claim}">${l.claim}</span></div><div class="vt" style="font-size:15px">${ye(l.summary)}</div>`+l.verse_ids.map(h=>{let u=Ns(h);return`<div class="vv"><span class="lab TEXT">TEXT</span><span class="ref">${ye(u.ref)}</span> ${ye(u.text)}</div>`}).join("")+(l.sara_reading?`<div style="margin-top:8px"><span class="lab SARA">${ye((l.sara_label||"Sara's reading").toUpperCase())}</span>${ye(l.sara_reading)}</div>`:"")+"</div>").join("")+'<div class="cont">ENTER / CLICK \u25B8</div>',yt("ledger").style.display="flex",ra();let r=[...s.querySelectorAll(".row")],o=0,a,c=()=>{clearTimeout(a),o<r.length?(r[o].classList.add("on"),r[o].scrollIntoView({behavior:"smooth",block:"nearest"}),o++,a=setTimeout(c,16e3*Rr)):(yt("ledger").style.display="none",U.ledgerNext=null,t())};U.ledgerNext=c,yt("ledger").onclick=c,c()})}var il=0,$u=null,br=0;function Iy(n){if(yt("zoom").textContent="\xD7"+U.zoom.toFixed(1),U.area!=="hall")return;pe.getWorldDirection(ti);let t=null,e=1e9,i=Ht.clues.filter(s=>s.m.visible).map(s=>({o:s.m,c:s}));i.push({o:Ht.head,c:{head:!0}}),Ht.fig.visible&&i.push({o:Ht.fig,c:{fig:!0}});for(let s of i){s.o.getWorldPosition(an),s.c.fig&&(an.y=1.4);let r=an.distanceTo(pe.position);an.sub(pe.position).normalize();let o=Math.acos(ei(an.dot(ti),-1,1)),a=Math.max(.015,Math.atan(.3/r)*1.2),c=s.c.head?3.5:ei(r/2.2,1.5,8);o<a&&U.zoom>=c&&o<e&&(e=o,t=s.c)}t!==$u?($u=t,il=0):il+=n,t&&il>.5&&!t._shown&&(t._shown=!0,setTimeout(()=>t._shown=!1,6e3),t.fig?(Wt.toast("A cloaked figure. It is holding something heavy, rough, unshaped. A stone.",5e3),ee.whisper()):t.head?Wt.toast(ll()&&U.merged?"The stone at the head of the corner. Uncut. Hold it in the glass\u2026":"High in the corner, one stone left rough. The builders passed it over.",5e3):Wt.toast(`\u201C${t.text}\u201D${t.ref?`<br><span class="ref">${t.ref}</span>`:""}`,6e3)),t&&t.head&&ll()&&U.merged?(br+=n,Ht.headGlow.intensity=2+br*6,br>2.6&&ld()):br=Math.max(0,br-n)}function Dy(n,t){var m,g;let e=(ke.KeyE?1:0)-(ke.KeyQ?1:0)+((m=Yt.hold)!=null&&m.r?1:0)-((g=Yt.hold)!=null&&g.l?1:0);U.turn+=e*n*.9;let i=(U.turn%(Math.PI*2)+Math.PI*2)%(Math.PI*2),s=[...na,_y],r=null,o=9;for(let x of s){let p=vy(i,x.a);p<o&&(o=p,r=x)}if(!e&&o<.2&&o>.002){let x=((r.a-i)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI;U.turn+=x*Math.min(1,n*3)}let a=1-Nn(.025,.13,o),c=U.area==="hall"&&(r.id==="merge"?ll():!U.done[r.id]);c||(a*=r.id==="merge"?0:.35),Rn.uniforms.uLock.value=a,Rn.uniforms.uTint.value.copy(r.tint),Rn.uniforms.uDots.value=r.dots,Rn.uniforms.uMerge.value=r.id==="merge"?1:0,Rn.uniforms.uFold.value=12;let l=yt("kh"),h=l.querySelector(".n"),u=l.querySelector(".r"),d=l.querySelector("i");a>.5&&U.area==="hall"?(h.textContent=r.id!=="merge"&&U.done[r.id]?r.name+" \xB7 SEEN":r.name,u.textContent=r.ref):(h.textContent="",u.textContent=U.area==="hall"?al("scroll or Q/E to turn"):""),a>.85&&c?(Sr+=n,d.style.width=Math.min(100,Sr/1.3*100)+"%",Sr>1.3&&el!==r.id&&(el=r.id,ee.chime(r.id==="merge"?784:494),r.id==="merge"?(U.merged=!0,Wt.toast("The four patterns fold into one stone. It stays, even when the eye is lowered.",7e3)):(U.attuned=r.id,Wt.hud(),ca(U.loop),Wt.toast(`The pattern holds: ${r.name}. The door at the end of the hall leads there now.`,6e3)))):(Sr=0,d.style.width="0%",a<.3&&(el=null))}var Ju=new zo,qy=new L;function Us(){var o,a;requestAnimationFrame(Us);let n=Math.min(Ju.getDelta(),.05),t=Ju.elapsedTime;if(U.area!=="title"&&!U.frozen&&!U.scrollOpen&&!U.choosing){let c=(ke.KeyW||ke.ArrowUp?1:0)-(ke.KeyS||ke.ArrowDown?1:0)-Yt.mz,l=(ke.KeyD?1:0)-(ke.KeyA?1:0)+Yt.mx;{let d=(ke.ArrowRight||ke.KeyL?1:0)-(ke.ArrowLeft||ke.KeyJ?1:0);d&&(Rt.yaw-=d*n*(U.mode==="scope"?.6/U.zoom:1.9))}U.mode==="kaleido"&&(c*=.3,l*=.3);let h=(ke.ShiftLeft||ke.ShiftRight?4.4:2.5)*(U.area==="hall"?.9:1);if(Yt.move){let d=Math.hypot(Yt.mx,Yt.mz);d>.75&&(h=Ke(h,U.area==="hall"?2.7:3.6,Math.min(1,(d-.75)/.25)))}let u=Math.hypot(c,l);if(u>1&&(c/=u,l/=u),u>.01&&U.walk){let d=Math.cos(Rt.yaw),m=Math.sin(Rt.yaw),g=(-m*c+d*l)*h*n,x=(-d*c-m*l)*h*n;U.walk(Rt.pos.x+g,Rt.pos.z)&&(Rt.pos.x+=g),U.walk(Rt.pos.x,Rt.pos.z+x)&&(Rt.pos.z+=x),Rt.bob+=n*h*2.4}}U.area==="hall"&&Rt.pos.x<-11.25&&!U.frozen&&ad();let e=U.ground(Rt.pos.x,Rt.pos.z);pe.position.set(Rt.pos.x,e+U.eye+Math.sin(Rt.bob)*.035,Rt.pos.z),pe.rotation.set(Rt.pitch,Rt.yaw,0,"YXZ");let i=U.mode==="kaleido",s=U.mode==="scope";Mr=Ke(Mr,i?1:0,n*6),Rn.uniforms.uRaise.value=Nn(.3,.95,Mr),Rn.uniforms.uTime.value=t,Rn.uniforms.uTurn.value=U.turn,i&&Dy(n,t);let r=s?U.zoom:1;if(pe.fov=Ke(pe.fov,70/r,n*8),pe.updateProjectionMatrix(),U.hasScope){let c=_i,l=i?[0,-.02,-.16]:s?[0,-.02,-.2]:[.26,-.25,-.55];c.g.position.lerp(an.set(...l),n*8),c.g.rotation.x=Ke(c.g.rotation.x,i||s?0:.15,n*6),c.g.rotation.y=Ke(c.g.rotation.y,i||s?0:.25,n*6),c.g.visible=Mr<.8&&!s,c.sleeves[0].position.z=Ke(c.sleeves[0].position.z,s?-.22:-.05,n*6),c.sleeves[1].position.z=Ke(c.sleeves[1].position.z,s?-.36:-.05,n*6),c.chamber.rotation.z=U.turn,U.carry&&(c.g.visible=!1)}if(s){let c=((o=Yt.hold)!=null&&o.r?1:0)-((a=Yt.hold)!=null&&a.l?1:0)+(ke.KeyE?1:0)-(ke.KeyQ?1:0);c&&(U.zoom=ei(U.zoom*Math.pow(2.2,c*n),1,12)),Iy(n)}if(U.area==="hall"){for(let c of Ht.torches)c.l.intensity=c.base*(.82+Math.sin(t*13+c.t.position.z)*.08+Math.sin(t*31+c.t.position.x)*.06+Math.random()*.06),c.f.userData.f.scale.y=1+Math.sin(t*17+c.t.position.z)*.15;Ht.candleL.intensity=2.2+Math.sin(t*11)*.3}if(U.update&&U.update(n,t),U.sky&&(U.sky.position.copy(pe.position),U.sky.userData.u.uTime.value=t),U.fx)for(let c of U.fx)c(n,t);if(U.figs)for(let c of U.figs)c.visible&&c.userData.anim(t);U.area==="hall"&&Ht.fig.visible&&Ht.fig.userData.anim(t);{let c=null;if(U.mode==="walk"&&!U.frozen&&!U.choosing?(c=rd(),Wt.prompt(c?c.label:"")):Wt.prompt(""),Mi){let l=!!c;if(l!==Us._hl){Us._hl=l;let u=document.querySelector("#touch button[data-k=use]");u&&u.classList.toggle("hl",l)}let h=U.area!=="title"&&!U.scrollOpen&&!U.choosing&&yt("ledger").style.display!=="flex"&&yt("end").style.display!=="flex";h!==Us._pl&&(Us._pl=h,document.body.classList.toggle("playing",h),!h&&Yt.move&&(Yt.move=null,Yt.mx=Yt.mz=0))}}_e.autoClear=!0,_e.render(Un,pe),Mr>.05&&(_e.autoClear=!1,_e.render(ta,yy))}async function hd(){U.area==="title"&&(U.area="starting",yt("title").style.display="none",ee.start(),Wt.help(),Ir(),U.loop=0,ca(0),Wt.hud(),await Cn(0,1400),sd(),await Ee([{lab:"",title:"Stoned",text:"A hallway of stone. A heartbeat that is not quite yours. At the far end, a door."}]),U.hasScope||Wt.toast("Something lies on the table to the right.",6e3))}var ud=n=>{n.type==="touchend"&&(n.preventDefault(),fl()),ee.start(),hd()};["click","touchend","pointerup"].forEach(n=>yt("title").addEventListener(n,ud,{passive:!1}));addEventListener("keydown",n=>{U.area==="title"&&(n.code==="Enter"||n.code==="Space")&&ud(n)});yt("go").textContent=(Mi?"TAP TO ENTER":"CLICK TO ENTER")+(vi?" \xB7 2D VIEW":"");if(vi){let n=yt("nojs");n.style.display="block",n.style.opacity=".9",n.textContent="3D WebGL is turned off or unsupported in this browser. Running in 2D compatibility mode so you can still play the full experience \u2014 enable WebGL/hardware acceleration for full 3D visuals.",document.body.classList.add("soft2d")}else yt("nojs").style.display="none";Mi&&(yt("ctl").innerHTML="Left side: drag to walk \xB7 right side: drag to look<br>USE \xB7 KALEID (kaleidoscope) \xB7 SCOPE (telescope) \xB7 TURN \u25C2 \u25B8 turns or zooms<br>NEXT continues the text \xB7 1 / 2 choose \xB7 headphones recommended");var Ku=0,ju=!1;function xl(){let n=Mi&&innerHeight>innerWidth*1.15&&U.area!=="title";n&&!ju&&(Ku=performance.now()),ju=n,yt("rot").style.display=n&&performance.now()-Ku<5e3?"block":"none"}addEventListener("resize",xl);addEventListener("orientationchange",()=>setTimeout(()=>{dispatchEvent(new Event("resize")),xl()},250));setInterval(xl,1e3);Us();Wt.hud();window.STONED={G:U,player:Rt,camera:pe,start:hd,startVision:cd,beginEnding:ld,setMode:ks,takeScope:od,enterHall:Ir,applyLoop:ca,openScroll:ia,closeScroll:sa,narrClear:Cr,lookAt(n,t,e){let i=pe.position,s=n-i.x,r=t-i.y,o=e-i.z;Rt.yaw=Math.atan2(-s,-o),Rt.pitch=Math.atan2(r,Math.hypot(s,o))},look(n,t){Rt.yaw=n,Rt.pitch=t},at(n,t){Rt.pos.set(n,0,t)},data:Wi,scrollPages:Fs}});Uy();})();
