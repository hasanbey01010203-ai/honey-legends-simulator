import { RENK } from '../data/equipment.js';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const FILES = ['characters', 'bees', 'equipment', 'enemies', 'nature', 'build', 'icons', 'land'];
const TEX = ['ground', 'water_n', 'noise'];
export const models = {}, tex = {}, U = { time: { value: 0 }, wind: { value: 1 }, glow: { value: 1 }, rim: { value: new THREE.Color(0x9fc8ff) }, playerPos: { value: new THREE.Vector3() } };

// Tum modellerin ortak malzemesi: vertex color, alfa = 1 - isima; ruzgar ve ornek rengi destegi
export function makeMat({ det = 0, sway = 0, tint = false, rough = 0.72, side = THREE.FrontSide, metal = 0, hit = false } = {}) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: rough, metalness: metal, side });
  m.userData.hit = { value: 0 };
  m.onBeforeCompile = s => {
    s.uniforms.uTime = U.time; s.uniforms.uWind = U.wind; s.uniforms.uGlow = U.glow; s.uniforms.uRim = U.rim; s.uniforms.uHit = m.userData.hit; s.uniforms.uPl = U.playerPos;
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nuniform float uTime,uWind; uniform vec3 uPl;`);
    if (tint) s.vertexShader = s.vertexShader.replace('#include <color_vertex>', `vColor=color;\n#ifdef USE_INSTANCING_COLOR\n float mk=smoothstep(.55,.8,min(color.r,min(color.g,color.b))/max(.001,max(color.r,max(color.g,color.b))))*step(.3,color.g);\n vColor.rgb=mix(color.rgb,color.rgb*instanceColor.rgb,mk);\n#endif`);
    if (sway) s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      #ifdef USE_INSTANCING
        vec3 ip=instanceMatrix[3].xyz;
      #else
        vec3 ip=modelMatrix[3].xyz;
      #endif
      float sw=${sway.toFixed(3)}*uWind*max(0.,position.y)*${tint ? '1.' : '.3'};
      transformed.x+=sin(uTime*1.7+ip.x*.31+ip.z*.17+position.y*.4)*sw; transformed.z+=cos(uTime*1.3+ip.z*.29+ip.x*.11)*sw*.7;
      ${tint ? 'vec2 dp=ip.xz-uPl.xz; float dd=length(dp); if(abs(ip.y-uPl.y)<3.) transformed.xz+=dp/max(dd,.1)*max(0.,1.3-dd)*.35*max(0.,position.y);' : ''}`);
    if (det) { // dunya objelerine yuzey dokusu: renk ve kabartma ayni gurultuden, uc eksenden
      s.uniforms.nD = { value: tex.noise };
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vDp,vDn;').replace('#include <project_vertex>', `#include <project_vertex>
        #ifdef USE_INSTANCING
          vDp=position*length(instanceMatrix[1].xyz)+instanceMatrix[3].xyz*.37;
        #else
          vDp=position;
        #endif
        vDn=normal;`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        varying vec3 vDp,vDn; uniform sampler2D nD;
        float dN(vec3 p,vec3 w){return dot(w,vec3(texture2D(nD,p.zy).g,texture2D(nD,p.xz).g,texture2D(nD,p.xy).g));}`)
        .replace('#include <color_fragment>', `#include <color_fragment>
        vec3 dW=pow(abs(normalize(vDn)),vec3(4.)); dW/=dW.x+dW.y+dW.z; float dFar=1.-smoothstep(45.,130.,length(vViewPosition));
        float d1=dN(vDp*.55,dW)-.5, d2=dN(vDp*.17+.3,dW)-.5; float dH=(d1*.65+d2*.5)*dFar; diffuseColor.rgb*=1.+(dH*.26+d2*.16)*vColor.a;`)
        .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        { vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx); float dt=dot(sx,r1); vec3 gr=sign(dt)*(dFdx(dH)*r1+dFdy(dH)*r2); normal=normalize(abs(dt)*normal-clamp(gr*.05,-abs(dt)*.6,abs(dt)*.6)); }`)
        .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+dH*.35,.35,1.);');
      if (sway) s.fragmentShader = s.fragmentShader.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
        #if NUM_DIR_LIGHTS > 0
          float bk=pow(saturate(dot(-normalize(vViewPosition),directionalLights[0].direction)),3.); reflectedLight.directDiffuse+=diffuseColor.rgb*directionalLights[0].color*bk*.12;
        #endif`);
    }
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nuniform float uGlow,uHit; uniform vec3 uRim;`)
      .replace('#include <emissivemap_fragment>', `float em=1.-vColor.a; totalEmissiveRadiance+=vColor.rgb*em*1.15*uGlow;
        float rf=pow(1.-saturate(dot(normalize(vViewPosition),normal)),3.); totalEmissiveRadiance+=uRim*rf*.1+vec3(uHit);`);
  };
  m.customProgramCacheKey = () => `vc${sway}${tint}${det}`;
  return m;
}
export let MAT, MAT_WORLD, MAT_SWAY, MAT_FLOWER, MAT_TINT, MAT_WING;

const b64buf = s => { const b = atob(s), a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a.buffer; };

export async function loadAssets(onProg) {
  MAT = makeMat(); MAT_SWAY = makeMat({ sway: 0.03, det: 1 }); MAT_WORLD = makeMat({ det: 1 }); MAT_FLOWER = makeMat({ sway: 0.16, tint: true, side: THREE.DoubleSide }); MAT_TINT = makeMat({ tint: true }); MAT_WING = makeMat({ side: THREE.DoubleSide, rough: 0.4 });
  const inl = window.__HL_ASSETS, L = new GLTFLoader(), n = FILES.length + TEX.length; let done = 0;
  const tick = x => { onProg?.(++done / n, x); };
  const base = import.meta.env?.BASE_URL ?? './';
  await Promise.all([...FILES.map(async f => {
    const buf = inl ? b64buf(inl[f]) : await fetch(`${base}models/${f}.glb`).then(r => { if (!r.ok) throw new Error(`${f}.glb yüklenemedi (${r.status})`); return r.arrayBuffer(); });
    const g = await L.parseAsync(buf, '');
    for (const o of [...g.scene.children]) {
      o.removeFromParent();
      o.traverse(c => { if (c.isMesh) { c.material = /_wing/.test(c.name) || /^wing_/.test(c.name) ? MAT_WING : MAT; c.castShadow = true; c.receiveShadow = true; c.geometry.computeBoundingSphere(); } });
      models[o.name] = o;
    }
    if (inl) delete inl[f];
    tick(f);
  }), ...TEX.map(async t => {
    const url = inl ? 'data:image/png;base64,' + inl[t] : `${base}textures/${t}.png`;
    const x = await new THREE.TextureLoader().loadAsync(url); x.wrapS = x.wrapT = THREE.RepeatWrapping; x.anisotropy = 8; tex[t] = x; tick(t);
  })]);
  for (const n in RENK) { const [k, c, e] = RENK[n], m = makeMat({ rough: 0.45, metal: 0.15 }); m.color.set(c); if (e) { m.emissive.set(c); m.emissiveIntensity = e; } const o = models[k].clone(); o.name = n; o.traverse(x => { if (x.isMesh) x.material = m; }); models[n] = o; }
}
export const geo = n => { const m = models[n]; if (!m?.geometry) throw new Error('model yok: ' + n); return m.geometry; };
export function clone(n, mat) { const s = models[n]; if (!s) throw new Error('model yok: ' + n); const o = s.clone(); if (mat) o.traverse(c => { if (c.isMesh) c.material = mat; }); return o; }
