import * as THREE from 'three';
import { DUZ, TARLA, ZONES, PATHS, RIVER } from '../data/zones.js';
import { fbm, noise, smooth, lerp, clamp, G } from '../core/state.js';
import { tex, U } from '../core/assets.js';

export const SIZE = 760, N = 512, CELL = SIZE / N, HALF = SIZE / 2, OZ = -50; // OZ: dunya merkezinin z kaymasi
export const H = new Float32Array((N + 1) * (N + 1));
const COL = new Uint8Array((N + 1) * (N + 1) * 4); // rgb zemin, a cim yogunlugu
const MAT = new Uint8Array((N + 1) * (N + 1) * 4); // r kaya, g kum/toprak, b kar

function segDist(px, pz, a, b) { const dx = b[0] - a[0], dz = b[1] - a[1], t = clamp(((px - a[0]) * dx + (pz - a[1]) * dz) / (dx * dx + dz * dz)); return [Math.hypot(px - a[0] - dx * t, pz - a[1] - dz * t), t]; }
const LAND = ZONES.filter(z => !z.sky);
const TARLALAR = TARLA;
export const VOLC = { x: 178, z: -268, r: 74, h: 92, cr: 17 };
export const LAVA = [[150, -222, 7], [104, -232, 6], [146, -170, 5], [VOLC.x, VOLC.z, VOLC.cr + 1, 72]];

function height(x, z) {
  const nx = x + fbm(x * 0.012, z * 0.012) * 40, nz = z + fbm(x * 0.012 + 40, z * 0.012 + 9) * 40;
  const e = Math.hypot((nx - 5) / 305, (nz + 75) / 262);
  const coast = 1 - smooth(0.86, 1.02, e);
  let h = lerp(-9, 5 + fbm(x * 0.018, z * 0.018) * 7, coast);
  const hill = smooth(0.0, 0.5, fbm(x * 0.013 + 70, z * 0.013 + 31)) * 22; h += hill * coast;
  const north = smooth(-150, -290, z) * coast; h += north * (46 + 46 * Math.abs(fbm(x * 0.02, z * 0.02 + 5)) + 10 * noise(x * 0.05, z * 0.05));
  h += smooth(-190, -290, x) * coast * (26 + 26 * Math.abs(fbm(x * 0.022, z * 0.022)));
  // volkan konisi
  const vd = Math.hypot(x - VOLC.x, z - VOLC.z), vr = VOLC.r * (1 + 0.12 * noise(Math.atan2(z - VOLC.z, x - VOLC.x) * 2.5 + 9, 3));
  if (vd < vr * 1.15) { let c = VOLC.h * Math.pow(clamp(1 - vd / (vr * 1.15)), 1.15) * 1.25 + 10; if (vd < VOLC.cr + 6) c = Math.min(c, lerp(68, 84, smooth(VOLC.cr - 4, VOLC.cr + 6, vd))); h = Math.max(h, c); }
  // sakura bogazi
  const sk = Math.hypot(x - 262, z - 92); if (sk < 92) h = lerp(-7, h, Math.max(smooth(66, 90, sk), 0)); if (sk < 56) h = lerp(5, -7, smooth(44, 56, sk + noise(x * 0.08, z * 0.08) * 3));
  // bolge duzlukleri
  for (const q of LAND) { const d = Math.hypot(x - q.x, z - q.z), b = q.id === 'buz' || q.id === 'tapinak' ? 16 : 22; if (d < q.r + b) h = lerp(q.y + fbm(x * 0.05, z * 0.05) * (q.cave ? 0.6 : 1.3) * smooth(0, 20, Math.hypot(x - q.field.x, z - q.field.z) - q.field.r + 8), h, smooth(q.r - 3, q.r + b, d + noise(x * 0.07, z * 0.07) * 4)); }
  for (const q of DUZ) { const d = Math.hypot(x - q.x, z - q.z); if (d < q.r + 18) h = lerp(q.y + fbm(x * 0.05, z * 0.05) * 0.25, h, smooth(q.r, q.r + 18, d)); }
  let path = 0; for (const q of DUZ) if (q.arena) path = Math.max(path, 1 - smooth(13, 14.5, Math.hypot(x - q.x, z - q.z) + noise(x * 0.4, z * 0.4) * 0.5));
  for (const P of PATHS) for (let i = 0; i < P.p.length - 1; i++) { const [d, t] = segDist(x, z, P.p[i], P.p[i + 1]); if (d < P.w + 11) { const y = lerp(P.p[i][2], P.p[i + 1][2], t); h = lerp(y, h, smooth(P.w * 0.75, P.w + 11, d)); path = Math.max(path, 1 - smooth(P.w * 0.55, P.w * 0.8, d + noise(x * 0.4, z * 0.4) * 0.7)); } }
  let rv = 1e9; for (let i = 0; i < RIVER.length - 1; i++) { const [d, t] = segDist(x, z, RIVER[i], RIVER[i + 1]), w = lerp(RIVER[i][2], RIVER[i + 1][2], t); rv = Math.min(rv, d - w + noise(x * 0.11, z * 0.11) * 1.4); }
  if (rv < 9) h = Math.min(h, lerp(-3.4, h, smooth(-4.5, 8, rv)));
  for (const l of LAVA) if (!l[3]) { const d = Math.hypot(x - l[0], z - l[1]); if (d < l[2] + 3) h = lerp(h - 2.2, h, smooth(l[2] - 1, l[2] + 2.5, d)); }
  return [h, path, rv];
}

const hex = c => new THREE.Color(c);
const SAND = hex('#ecd9a0'), ROCK = hex('#7c8792'), ROCK2 = hex('#a9b2b6'), DIRT = hex('#d9b878'), G1 = hex('#4a9a35'), G2 = hex('#93d050'), BED = hex('#8fb8a0'), SNOW = hex('#dbe8f4'), LAVAR = hex('#33262a'), CAVER = hex('#4a4080');
export function buildTerrain() {
  const paths = new Float32Array(H.length), riv = new Float32Array(H.length);
  for (let j = 0, k = 0; j <= N; j++) for (let i = 0; i <= N; i++, k++) { const r = height(i * CELL - HALF, j * CELL - HALF + OZ); H[k] = r[0]; paths[k] = r[1]; riv[k] = r[2]; }
  const c = new THREE.Color(), t = new THREE.Color(), zc = LAND.map(z => [hex(z.g1), hex(z.g2)]);
  for (let j = 0, k = 0; j <= N; j++) for (let i = 0; i <= N; i++, k++) {
    const x = i * CELL - HALF, z = j * CELL - HALF + OZ, h = H[k], i0 = Math.max(0, i - 1), i1 = Math.min(N, i + 1), j0 = Math.max(0, j - 1), j1 = Math.min(N, j + 1), W = N + 1;
    const sl = Math.hypot(H[j * W + i1] - H[j * W + i0], H[j1 * W + i] - H[j0 * W + i]) / (2 * CELL);
    const v = clamp(0.5 + fbm(x * 0.035, z * 0.035) * 1.1 + noise(x * 0.3, z * 0.3) * 0.12);
    c.copy(G1).lerp(G2, v); let grass = 1, kaya = 0, kar = 0, volcanic = 0;
    LAND.forEach((q, n) => { const w = 1 - smooth(q.r - 4, q.r + 24, Math.hypot(x - q.x, z - q.z) + noise(x * 0.06, z * 0.06) * 7); if (w > 0) { t.copy(zc[n][0]).lerp(zc[n][1], v); c.lerp(t, w); if (q.id === 'buz') { grass -= w; kar = Math.max(kar, w); } if (q.id === 'volkan') { grass -= w; volcanic = Math.max(volcanic, w); } if (q.cave) grass -= w * 1.2; } });
    const vd = Math.hypot(x - VOLC.x, z - VOLC.z); if (vd < 100) { const w = 1 - smooth(70, 100, vd); volcanic = Math.max(volcanic, w); c.lerp(LAVAR, w); grass -= w; }
    const high = smooth(34, 52, h + noise(x * 0.05, z * 0.05) * 8) * (1 - volcanic); c.lerp(SNOW, high); kar = Math.max(kar, high); grass -= high;
    const rk = smooth(0.75, 1.25, sl + noise(x * 0.2, z * 0.2) * 0.15); t.copy(ROCK).lerp(ROCK2, v); if (volcanic > 0) t.lerp(hex('#3a2c30'), volcanic); if (x < -165 && z < -40 && z > -150 && Math.hypot(x + 215, z + 95) < 42) t.copy(CAVER); c.lerp(t, rk); grass -= rk * 1.4; kaya = rk; kar *= 1 - rk * 0.8;
    const beach = 1 - smooth(1.0, 2.3, h + noise(x * 0.15, z * 0.15) * 0.6); c.lerp(SAND, beach * (1 - rk * 0.6)); grass -= beach * 1.5; if (h < -0.5) c.lerp(BED, smooth(0.5, 5, -h) * 0.6);
    const p = paths[k]; if (p > 0) { t.copy(DIRT); if (kar > 0.5) t.set('#c4d4e4'); if (volcanic > 0.5) t.set('#6a5048'); c.lerp(t, p * 0.92 * (1 - beach * 0.5)); grass -= p * 1.6; }
    for (const q of [...LAND, ...TARLALAR]) if (Math.hypot(x - q.field.x, z - q.field.z) < q.field.r + 1.2) grass *= 0.28;
    const o = k * 4; t.copy(c).convertLinearToSRGB(); COL[o] = t.r * 255; COL[o + 1] = t.g * 255; COL[o + 2] = t.b * 255; COL[o + 3] = clamp(grass) * 255;
    MAT[o] = kaya * 255; MAT[o + 1] = Math.max(p, beach) * 255; MAT[o + 2] = kar * 255; MAT[o + 3] = volcanic * 255;
  }
  const half = new Uint16Array(H.length); for (let i = 0; i < H.length; i++) half[i] = THREE.DataUtils.toHalfFloat(H[i]);
  const mk = (d, f, ty, srgb) => { const x = new THREE.DataTexture(d, N + 1, N + 1, f, ty); x.magFilter = x.minFilter = THREE.LinearFilter; if (srgb) x.colorSpace = THREE.SRGBColorSpace; x.needsUpdate = true; return x; };
  G.hTex = mk(half, THREE.RedFormat, THREE.HalfFloatType); G.cTex = mk(COL, THREE.RGBAFormat, THREE.UnsignedByteType, true); G.mTex = mk(MAT, THREE.RGBAFormat, THREE.UnsignedByteType);
  G.colData = COL;

  const mat = new THREE.MeshStandardMaterial({ roughness: 0.95 });
  mat.onBeforeCompile = s => {
    Object.assign(s.uniforms, { cT: { value: G.cTex }, mT: { value: G.mTex }, dT: { value: tex.ground }, nT: { value: tex.noise }, uTime: U.time, uWet: G.uWet ||= { value: 0 } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 wP,wN;').replace('#include <begin_vertex>', '#include <begin_vertex>\nwP=(modelMatrix*vec4(position,1.)).xyz; wN=normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 wP,wN; uniform sampler2D cT,mT,dT,nT; uniform float uTime,uWet;`)
      .replace('#include <map_fragment>', `vec2 tuv=(wP.xz-vec2(${(-HALF).toFixed(1)},${(-HALF + OZ).toFixed(1)}))/${SIZE.toFixed(1)}*${(N / (N + 1)).toFixed(6)}+${(0.5 / (N + 1)).toFixed(6)};
        vec4 cc=texture2D(cT,tuv), mm=texture2D(mT,tuv); vec3 d1=texture2D(dT,wP.xz*.16).rgb, d2=texture2D(dT,wP.xz*.037+.3).rgb;
        vec3 rkS=mix(texture2D(dT,wP.zy*.09).rgb,texture2D(dT,wP.xy*.09).rgb,smoothstep(-.25,.25,abs(wN.z)-abs(wN.x))); d1=mix(d1,rkS,mm.r); d2=mix(d2,rkS,mm.r*.8);
        float gd=(d1.r-.5)*.62+(d2.r-.5)*.8, rd=(rkS.g-.5)*1.15+(d2.g-.5)*.4, sd=(d1.b-.5)*.5+(d1.g-.5)*.3*mm.g;
        float det=mix(mix(gd,sd,mm.g),rd,mm.r); det*=mix(1.,.35,mm.b);
        diffuseColor.rgb=cc.rgb*(1.+det)*mix(1.,.72,uWet);
        float cr=smoothstep(.055,.0,abs(texture2D(nT,wP.xz*.021).r-.5))*mm.a*(1.-mm.g)*step(12.,wP.y); vec3 lav=vec3(1.,.28,.05)*cr*(1.2+.6*sin(uTime*1.3+wP.x*.2));`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(.95,.5,max(mm.b*.6,uWet*.7));')
      .replace('#include <emissivemap_fragment>', `totalEmissiveRadiance+=lav; float cau=texture2D(nT,wP.xz*.09+uTime*.02).r*texture2D(nT,wP.xz*.11-uTime*.025).g; totalEmissiveRadiance+=cc.rgb*smoothstep(.27,.42,cau)*smoothstep(0.,-1.,wP.y)*.5;`);
  };
  G.terrainMat = mat;
  // Parcalar + LOD
  const C = 16, S = N / C; G.chunks = [];
  const W = N + 1, group = new THREE.Group();
  for (let cj = 0; cj < C; cj++) for (let ci = 0; ci < C; ci++) {
    const lod = new THREE.LOD(); let mx = -99;
    for (const [st, ds] of [[1, 0], [2, 130], [4, 260]]) {
      const n = S / st + 1, pos = [], nor = [], idx = [];
      const put = (gi, gj, dy) => { const y = H[gj * W + gi]; mx = Math.max(mx, y); pos.push(gi * CELL - HALF, y - dy, gj * CELL - HALF + OZ); const a = H[gj * W + Math.max(0, gi - 1)] - H[gj * W + Math.min(N, gi + 1)], b = H[Math.max(0, gj - 1) * W + gi] - H[Math.min(N, gj + 1) * W + gi], l = Math.hypot(a, b, 2 * CELL); nor.push(a / l, (2 * CELL) / l, b / l); };
      for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) put(ci * S + i * st, cj * S + j * st, 0);
      for (let j = 0; j < n - 1; j++) for (let i = 0; i < n - 1; i++) { const a = j * n + i; idx.push(a, a + n, a + 1, a + 1, a + n, a + n + 1); }
      // etek (LOD catlaklarini gizler)
      const edge = (list, f) => { const s0 = pos.length / 3; list.forEach(([i, j]) => put(ci * S + i * st, cj * S + j * st, 1.2 * st)); for (let q = 0; q < list.length - 1; q++) { const a = list[q][1] * n + list[q][0], b = list[q + 1][1] * n + list[q + 1][0]; f ? idx.push(a, b, s0 + q, b, s0 + q + 1, s0 + q) : idx.push(a, s0 + q, b, b, s0 + q, s0 + q + 1); } };
      if (st > 1 || 1) { const R = [...Array(n).keys()]; edge(R.map(i => [i, 0]), true); edge(R.map(i => [i, n - 1]), false); edge(R.map(j => [0, j]), false); edge(R.map(j => [n - 1, j]), true); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(idx);
      const m = new THREE.Mesh(g, mat); m.receiveShadow = true; m.castShadow = st === 1; lod.addLevel(m, ds);
      // LOD mesafesi parca merkezine gore
      const cx = (ci + 0.5) * S * CELL - HALF, cz = (cj + 0.5) * S * CELL - HALF + OZ; g.translate(-cx, 0, -cz); lod.position.set(cx, 0, cz);
    }
    if (mx > -8.8) group.add(lod);
  }
  G.scene.add(group); G.terrain = group;
}
// Tam olarak cizilen ucgenlerle uyusan yukseklik
export function terrainY(x, z) {
  const u = (x + HALF) / CELL, v = (z + HALF - OZ) / CELL; if (u < 0 || v < 0 || u >= N || v >= N) return -1e4;
  const i = u | 0, j = v | 0, a = u - i, b = v - j, W = N + 1, h00 = H[j * W + i], h10 = H[j * W + i + 1], h01 = H[(j + 1) * W + i], h11 = H[(j + 1) * W + i + 1];
  return a + b <= 1 ? h00 + (h10 - h00) * a + (h01 - h00) * b : h11 + (h01 - h11) * (1 - a) + (h10 - h11) * (1 - b);
}
export const grassAt = (x, z) => { const i = Math.round((x + HALF) / CELL), j = Math.round((z + HALF - OZ) / CELL); return i < 0 || j < 0 || i > N || j > N ? 0 : COL[(j * (N + 1) + i) * 4 + 3] / 255; };
export const pathAt = (x, z) => { const i = Math.round((x + HALF) / CELL), j = Math.round((z + HALF - OZ) / CELL); return i < 0 || j < 0 || i > N || j > N ? 0 : MAT[(j * (N + 1) + i) * 4 + 1] / 255; };
export const slopeAt = (x, z) => { const e = 1.2; return Math.hypot(terrainY(x + e, z) - terrainY(x - e, z), terrainY(x, z + e) - terrainY(x, z - e)) / (2 * e); };

export function clearGrass(x, z, r) { const c = Math.ceil(r / CELL) + 1, I = Math.round((x + HALF) / CELL), J = Math.round((z + HALF - OZ) / CELL); for (let j = J - c; j <= J + c; j++) for (let i = I - c; i <= I + c; i++) if (i >= 0 && j >= 0 && i <= N && j <= N && Math.hypot(i * CELL - HALF - x, j * CELL - HALF + OZ - z) < r + 0.7) COL[(j * (N + 1) + i) * 4 + 3] = 0; if (G.cTex) G.cTex.needsUpdate = true; }
