import * as THREE from 'three';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import { G } from '../core/state.js';
import { U, tex } from '../core/assets.js';
import { SIZE, HALF, OZ, terrainY, LAVA, GAL, DENIZ, DUNYA } from './terrain.js';
import { UPDRAFTS, adaVar } from '../data/zones.js';

const shader = {
  uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null }, uTime: { value: 0 }, hT: { value: null }, nT: { value: null }, noT: { value: null }, sunD: { value: null }, sunC: { value: null }, hor: { value: null }, top: { value: null }, refl: { value: 1 }, fogN: { value: 0 }, fogF: { value: 1 }, fogC: { value: null }, lum: { value: 1 }, rain: { value: 0 } },
  vertexShader: 'uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 w; void main(){vUv=textureMatrix*vec4(position,1.); vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p;}',
  fragmentShader: `uniform sampler2D tDiffuse,hT,nT,noT; uniform float uTime,refl,fogN,fogF,lum,rain; uniform vec3 sunD,sunC,hor,top,fogC; varying vec4 vUv; varying vec3 w;
    void main(){ vec2 huv=(w.xz-vec2(${(-HALF).toFixed(1)},${(-HALF + OZ).toFixed(1)}))/${SIZE.toFixed(1)}; float inb=step(0.,huv.x)*step(huv.x,1.)*step(0.,huv.y)*step(huv.y,1.); float dep=mix(9.,-texture2D(hT,huv).r,inb);
      vec3 V=cameraPosition-w; float dist=length(V); V/=dist;
      vec2 a=texture2D(nT,w.xz*.045+uTime*vec2(.012,.02)).xy, b=texture2D(nT,w.xz*.11-uTime*vec2(.022,.013)).xy, c=texture2D(nT,w.xz*.013+uTime*.004).xy; float nf=1./(1.+dist*.011); vec2 n2=((a-.5)+(b-.5)*.8*nf+(c-.5)*.7)*(1.+rain)*mix(.35,1.,nf);
      vec3 N=normalize(vec3(n2.x*.55,1.,n2.y*.55)); float fr=.03+.97*pow(1.-max(dot(N,V),0.),4.2);
      vec3 R=reflect(-V,N); vec3 sky=mix(hor,top,pow(clamp(R.y,0.,1.),.6)); vec2 ruv=vUv.xy/vUv.w+N.xz*.05; vec3 rc=mix(sky,texture2D(tDiffuse,ruv).rgb,refl);
      float dd=1.-exp(-max(dep,0.)*.42); vec3 body=mix(vec3(.22,.78,.74),vec3(.02,.24,.5),dd)*lum; float al=clamp(.35+dd*.6,0.,.94);
      vec3 col=mix(body,rc,clamp(fr*1.05,0.,.85)); float sp=pow(max(dot(R,sunD),0.),260.)*3.; col+=sunC*sp*lum;
      float fn=texture2D(noT,w.xz*.12+uTime*.03).g+.4*texture2D(noT,w.xz*.31-uTime*.02).r; float fo=smoothstep(1.05,.0,dep+.5*sin(uTime*1.1+fn*7.)*.5)*smoothstep(.42,.75,fn); fo+=smoothstep(.22,.0,dep)*.7; col=mix(col,vec3(1.)*max(lum,.35),clamp(fo,0.,.9)); al=max(al,fo);
      float cap=smoothstep(.8,.92,fn)*smoothstep(3.,8.,dep)*.35*nf*nf; col+=cap*lum; al=mix(al,.97,fr);
      float fg=smoothstep(fogN,fogF,dist); col=mix(col,fogC,fg); gl_FragColor=vec4(col,mix(al,1.,fg)); }`,
};
export function buildWater() {
  const mk = r => { const g = new THREE.PlaneGeometry(2600, 2600); const o = r ? new Reflector(g, { textureWidth: 1024, textureHeight: 576, clipBias: 0.02, multisample: 0, shader }) : new THREE.Mesh(g, new THREE.ShaderMaterial({ ...shader, uniforms: THREE.UniformsUtils.clone(shader.uniforms) })); const m = o.material; m.transparent = true; m.depthWrite = true; const u = m.uniforms; if (!r) { u.textureMatrix.value = new THREE.Matrix4(); } u.uTime = U.time; u.hT.value = G.hTex; u.nT.value = tex.water_n; u.noT.value = tex.noise; u.sunD.value = G.sky.u.sun.value; u.sunC.value = G.sky.u.sunC.value; u.hor.value = G.sky.u.hor.value; u.top.value = G.sky.u.top.value; u.fogC.value = G.scene.fog.color; u.refl.value = r ? 1 : 0; o.rotation.x = -Math.PI / 2; o.position.set(0, 0, OZ); o.renderOrder = 1; G.scene.add(o); return o; };
  G.water = { hi: mk(true), lo: mk(false) }; G.water.hi.getReflectionCamera(G.camera).layers.set(0);
  // selale ve lav malzemeleri
  const fall = c => new THREE.ShaderMaterial({ transparent: true, side: THREE.DoubleSide, depthWrite: false, uniforms: { uTime: U.time, nT: { value: tex.noise }, lum: G.uLum ||= { value: 1 }, c1: { value: new THREE.Color(c[0]) }, c2: { value: new THREE.Color(c[1]) } }, vertexShader: 'varying vec2 v; uniform float uTime; void main(){v=uv; vec3 p=position; p.z+=sin(uv.y*9.+uTime*5.)*.12+(1.-uv.y)*(1.-uv.y)*.9; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}', fragmentShader: 'varying vec2 v; uniform float uTime,lum; uniform vec3 c1,c2; uniform sampler2D nT; void main(){float a=texture2D(nT,vec2(v.x*1.2,v.y*.5+uTime*.55)).r,b=texture2D(nT,vec2(v.x*2.7+.3,v.y*.9+uTime*.85)).g; float f=smoothstep(.5,.78,a*.6+b*.5); vec3 c=mix(c1,c2,f+smoothstep(.16,.0,v.y)); float e=smoothstep(0.,.1,v.x+a*.06)*smoothstep(1.,.9,v.x-a*.06); gl_FragColor=vec4(c*max(lum,.3),(.72+.28*f)*e);}' });
  const W = fall(['#5ac0ee', '#f4fdff']); G.falls = [];
  const add = (x, y0, y1, z, w, ry) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, y1 - y0, 6, 18), W); m.position.set(x, (y0 + y1) / 2, z); m.rotation.y = ry; m.renderOrder = 2; G.scene.add(m); G.falls.push({ x, y: y0, z, w }); };
  add(25, -0.6, 25, -238.5, 13, 0); // gizli gecidin perdesi
  for (const [x, z, ry] of [[-150 + 24, 160 + 6, 1.35], [-150 - 12, 160 - 22.4, 3.6]]) add(x, 60, 94.8, z, 5, ry);
  add(-196 - 10.6, 70, 100.8, 184, 3.4, -1.57); add(-105 + 6, 66, 89.8, 128 - 9.6, 3, 2.6);
  // lav
  const lm = new THREE.ShaderMaterial({ uniforms: { uTime: U.time, nT: { value: tex.noise } }, vertexShader: 'varying vec3 w; void main(){vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p;}', fragmentShader: 'varying vec3 w; uniform float uTime; uniform sampler2D nT; void main(){float a=texture2D(nT,w.xz*.05+uTime*.012).r,b=texture2D(nT,w.xz*.09-uTime*.016).g; float k=a*.6+b*.5; vec3 c=mix(vec3(.35,.03,.01),vec3(1.6,.42,.06),smoothstep(.38,.62,k)); c=mix(c,vec3(2.2,1.3,.35),smoothstep(.62,.8,k)); gl_FragColor=vec4(c,1.);}' });
  G.lavaMat = lm; for (const [x, z, r, y] of LAVA) { const m = new THREE.Mesh(new THREE.CircleGeometry(r + 2, 32), lm); m.rotation.x = -Math.PI / 2; m.position.set(x, y ?? 27.1, z); G.scene.add(m); G.lamps.push({ x, y: (y ?? 27) + 3, z, c: '#ff6a1f', a: 1, i: 90, p: 1.4 }); }
  // yukari hava akimi
  const um = new THREE.ShaderMaterial({ transparent: true, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uTime: U.time, nT: { value: tex.noise } }, vertexShader: 'varying vec2 v; void main(){v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 v; uniform float uTime; uniform sampler2D nT; void main(){float a=texture2D(nT,vec2(v.x*2.+v.y*1.5,v.y*2.-uTime*.5)).r; float f=smoothstep(.55,.8,a)*smoothstep(1.,.7,v.y)*smoothstep(0.,.05,v.y); gl_FragColor=vec4(vec3(.7,.9,1.)*f*.55,f);}' });
  G.akim = UPDRAFTS.map(q => { const y = terrainY(q.x, q.z), h = q.ada ? q.top - y - 4 : 96, m = new THREE.Mesh(new THREE.CylinderGeometry(q.r, q.r * 0.8, h, 24, 1, true), um); q.y = y; m.position.set(q.x, y + h / 2 - 1, q.z); G.scene.add(m); return m; });
  // yildiz denizi
  const dz = new THREE.Mesh(new THREE.PlaneGeometry(2400, 2400), new THREE.ShaderMaterial({ transparent: true, uniforms: { uTime: U.time, nT: { value: tex.noise }, wT: { value: tex.water_n }, hT: { value: GAL.hT }, kt: { value: new THREE.Vector3(GAL.x0, GAL.z0, GAL.boy) }, fogC: { value: G.scene.fog.color }, fn: { value: 0 }, ff: { value: 1 } }, vertexShader: 'varying vec3 w; void main(){vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p;}',
    fragmentShader: `varying vec3 w; uniform float uTime,fn,ff; uniform vec3 kt,fogC; uniform sampler2D nT,wT,hT; float h21(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      void main(){ vec2 u=(w.xz-kt.xy)/kt.z; float ic=step(0.,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.), dep=mix(24.,${DENIZ.toFixed(1)}-texture2D(hT,u).r,ic); vec3 V=cameraPosition-w; float ds=length(V); V/=ds; vec2 a=texture2D(wT,w.xz*.03+uTime*vec2(.01,.016)).xy-.5, b=texture2D(wT,w.xz*.085-uTime*vec2(.02,.01)).xy-.5; vec3 N=normalize(vec3((a+b*.7).x*.5,1.,(a+b*.7).y*.5)); float fr=pow(1.-max(dot(N,V),0.),3.);
        float n=texture2D(nT,w.xz*.006+uTime*.004).r, m=texture2D(nT,w.xz*.015-uTime*.006+N.xz*.05).g; vec3 c=mix(vec3(.03,.02,.14),vec3(.22,.08,.5),smoothstep(.35,.75,n)); c+=vec3(.05,.35,.6)*smoothstep(.5,.8,m)*.7; vec2 g=(w.xz+N.xz*3.)*.55, gi=floor(g); float r=h21(gi); c+=vec3(1.1,1.15,1.5)*step(.965,r)*smoothstep(.34,.02,length(fract(g)-.5))*(.5+.5*sin(uTime*2.+r*900.))*smoothstep(150.,30.,ds);
        c+=mix(vec3(.3,.15,.6),vec3(.7,.5,1.),fr)*fr*.55; float k=smoothstep(3.4,.0,dep+.8*sin(uTime*.9+m*9.)); c+=vec3(.3,.85,1.)*k*.75; float f=smoothstep(fn,ff,ds); gl_FragColor=vec4(mix(c,fogC,f),mix(.93,1.,f)); }` }));
  dz.rotation.x = -Math.PI / 2; dz.position.set(1140, DENIZ, 1000); dz.renderOrder = 1; G.scene.add(dz); G.ydeniz = dz;
}
export function updateWater() {
  const { hi, lo } = G.water, ref = G.gfx.refl && G.player.pos.y < 60, vis = G.player.pos.x < 700; { const P = G.player.pos, u = G.ydeniz.material.uniforms; G.ydeniz.visible = !vis; u.fn.value = G.scene.fog.near; u.ff.value = G.scene.fog.far; DUNYA.g.visible = vis; GAL.g.visible = !vis; G.akim.forEach((m, i) => { const q = UPDRAFTS[i]; m.visible = q.ada ? !vis && Math.hypot(P.x - q.x, P.z - q.z) < (adaVar(G.save, q.ada) ? 200 : 55) : vis; }); }
  hi.visible = vis && ref; lo.visible = vis && !ref;
  const m = (ref ? hi : lo).material.uniforms, f = G.scene.fog; m.fogN.value = f.near; m.fogF.value = f.far; m.lum.value = G.uLum.value = 1 - G.night * 0.72; m.rain.value = G.weather?.rain || 0;
}
