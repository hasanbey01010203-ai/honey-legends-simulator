// Oyuncunun etrafinda sarilan GPU cimi: tek cizim cagrisi, yukseklik/renk dokudan
import * as THREE from 'three';
import { G, rng } from '../core/state.js';
import { U, tex } from '../core/assets.js';
import { DUNYA, GAL, terrainY } from './terrain.js';
let mesh; const UB = { hT: { value: null }, cT: { value: null }, kt: { value: new THREE.Vector4() } }; let kita;
const kitaSec = D => { if (kita === D) return; kita = D; UB.hT.value = D.hT; UB.cT.value = D.cT; UB.kt.value.set(D.x0, D.z0, D.boy, D.n); };
export function buildGrass(count, R) {
  if (mesh) { G.scene.remove(mesh); mesh.geometry.dispose(); mesh.material.dispose(); mesh = null; G.grass = null; }
  G.grassC ||= { value: new THREE.Vector2() }; if (!count) return;
  const g = new THREE.InstancedBufferGeometry(), pos = [], idx = [], S = 3;
  for (let i = 0; i <= S; i++) { const t = i / S, w = 0.5 * (1 - t * t * 0.95); if (i < S) pos.push(-w, t, 0, w, t, 0); else pos.push(0, 1, 0); }
  for (let i = 0; i < S - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } idx.push(S * 2 - 2, S * 2 - 1, S * 2);
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
  const o = new Float32Array(count * 4), r = rng(5); for (let i = 0; i < count; i++) { o[i * 4] = r() * 2 * R; o[i * 4 + 1] = r() * 2 * R; o[i * 4 + 2] = r() * 6.283; o[i * 4 + 3] = r(); }
  g.setAttribute('off', new THREE.InstancedBufferAttribute(o, 4)); g.instanceCount = count;
  const m = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.85 });
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, { uTime: U.time, uWind: U.wind, pl: U.playerPos, hT: UB.hT, cT: UB.cT, kt: UB.kt, nT: { value: tex.noise }, cen: G.grassC });
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
      attribute vec4 off; uniform float uTime,uWind; uniform vec3 pl; uniform vec4 kt; uniform vec2 cen; uniform sampler2D hT,cT,nT; varying vec3 gc; varying float gt;`)
      .replace('#include <beginnormal_vertex>', 'vec3 objectNormal=vec3(0.,1.,0.);')
      .replace('#include <begin_vertex>', `float R=${R.toFixed(1)}; vec2 p=mod(off.xy-cen,2.*R)-R+cen; vec2 uv2=((p-kt.xy)/kt.z*kt.w+.5)/(kt.w+1.);
        vec4 cc=texture2D(cT,uv2); float hh=texture2D(hT,uv2).r; float d=distance(p,cen); float fade=1.-smoothstep(R*.7,R*.98,d); float keep=step(off.w*.9+.05,cc.a);
        float hgt=(.34+.5*fract(off.w*7.3))*fade*keep*(.6+.6*cc.a), wd=(.075+.05*fract(off.w*13.))*(1.+d*.025)*step(.03,hgt); float t=position.y; float ca=cos(off.z),sa=sin(off.z);
        vec3 transformed=vec3(position.x*wd*ca,t*hgt,position.x*wd*sa); vec2 lean=vec2(sa,ca)*.22*t*t*hgt;
        float gust=texture2D(nT,p*.012-uTime*.05*vec2(1.,.4)).r; float w=(gust-.35)*1.3*uWind+sin(uTime*2.4+p.x*.7+p.y*.5)*.1; lean+=vec2(.9,.35)*w*t*t*hgt;
        vec2 dp=p-pl.xz; float dl=length(dp); if(abs(hh-pl.y)<2.) lean+=dp/max(dl,.1)*max(0.,1.25-dl)*.65*t; transformed.xz+=lean; transformed.y-=dot(lean,lean)*.5; transformed+=vec3(p.x,hh-.03,p.y);
        gc=cc.rgb*mix(.62,1.32+gust*.25,t)*(.88+.24*fract(off.w*31.)); gt=t;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 gc; varying float gt;').replace('#include <color_fragment>', 'diffuseColor.rgb=gc;')
      .replace('#include <normal_fragment_begin>', 'float faceDirection=1.; vec3 normal=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz); vec3 nonPerturbedNormal=normal;');
  };
  kitaSec(DUNYA); mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.receiveShadow = true; mesh.layers.set(1); G.scene.add(mesh); G.grass = mesh;
}
export function updateGrass() { if (!mesh) return; const p = G.player.pos; kitaSec(p.x > 700 ? GAL : DUNYA); mesh.visible = p.x > 700 ? p.y - terrainY(p.x, p.z) < 40 : p.y < 82; const c = G.camera; const dx = p.x - c.position.x, dz = p.z - c.position.z, l = Math.hypot(dx, dz) || 1; G.grassC.value.set(p.x + (dx / l) * 14, p.z + (dz / l) * 14); }
