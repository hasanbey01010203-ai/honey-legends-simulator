import * as THREE from 'three';
import { DUZ, TARLA, ZONES, PATHS, RIVER, HEYKEL, GALM } from '../data/zones.js';
import { fbm, noise, smooth, lerp, clamp, G } from '../core/state.js';
import { tex, U } from '../core/assets.js';

export const SIZE = 1045, N = 704, CELL = SIZE / N, HALF = SIZE / 2, OZ = 92.5; // N, 64 un kati olmali; hucre boyu ve kose eski dunyayla ayni kalir. OZ: dunya merkezinin z kaymasi
export const H = new Float32Array((N + 1) * (N + 1));
const COL = new Uint8Array((N + 1) * (N + 1) * 4); // rgb zemin, a cim yogunlugu
const MAT = new Uint8Array((N + 1) * (N + 1) * 4); // r kaya, g kum/toprak, b kar

// iki kita: yeryuzu ve galaksi; x > 700 galaksidir
export const DUNYA = { n: N, cell: CELL, x0: -HALF, z0: -HALF + OZ, boy: SIZE, H, COL, MAT };
const GN = 384, GL = (GN + 1) * (GN + 1); export const GAL = { n: GN, cell: GALM.boy / GN, x0: GALM.x, z0: GALM.z, boy: GALM.boy, H: new Float32Array(GL), COL: new Uint8Array(GL * 4), MAT: new Uint8Array(GL * 4) };
export const DENIZ = 72; // yildiz denizinin yuksekligi
const D_ = x => (x > 700 ? GAL : DUNYA);
function segDist(px, pz, a, b) { const dx = b[0] - a[0], dz = b[1] - a[1], t = clamp(((px - a[0]) * dx + (pz - a[1]) * dz) / (dx * dx + dz * dz)); return [Math.hypot(px - a[0] - dx * t, pz - a[1] - dz * t), t]; }
const LAND = ZONES.filter(z => !z.sky);
const TARLALAR = TARLA;
export const VOLC = { x: 178, z: -268, r: 74, h: 92, cr: 17 };
export const LAVA = [[150, -222, 7], [104, -232, 6], [146, -170, 5], [VOLC.x, VOLC.z, VOLC.cr + 1, 72]];

function height(x, z) {
  const nx = x + fbm(x * 0.012, z * 0.012) * 40, nz = z + fbm(x * 0.012 + 40, z * 0.012 + 9) * 40;
  const e = Math.hypot((nx - 5) / 305, (nz + 75) / 262);
  const e2 = Math.hypot((nx - 6) / 335, (nz - 350) / 150); // guney kitasi
  const coast = Math.max(1 - smooth(0.86, 1.02, e), 1 - smooth(0.84, 1.03, e2));
  let h = lerp(-9, 5 + fbm(x * 0.018, z * 0.018) * 7, coast);
  const hill = smooth(0.0, 0.5, fbm(x * 0.013 + 70, z * 0.013 + 31)) * 22; h += hill * coast;
  const north = smooth(-150, -290, z) * coast; h += north * (46 + 46 * Math.abs(fbm(x * 0.02, z * 0.02 + 5)) + 10 * noise(x * 0.05, z * 0.05));
  h += smooth(-190, -290, x) * smooth(225, 188, z) * coast * (26 + 26 * Math.abs(fbm(x * 0.022, z * 0.022)));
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
    c.copy(G1).lerp(G2, v); let grass = 1, kum = 0, kaya = 0, kar = 0, volcanic = 0;
    LAND.forEach((q, n) => { const w = 1 - smooth(q.r - 4, q.r + 24, Math.hypot(x - q.x, z - q.z) + noise(x * 0.06, z * 0.06) * 7); if (w > 0) { t.copy(zc[n][0]).lerp(zc[n][1], v); c.lerp(t, w); if (q.id === 'buz') { grass -= w; kar = Math.max(kar, w); } if (q.id === 'volkan') { grass -= w; volcanic = Math.max(volcanic, w); } if (q.cave) grass -= w * 1.2; if (q.kum) { grass -= w * 1.3; kum = Math.max(kum, w); } } });
    const vd = Math.hypot(x - VOLC.x, z - VOLC.z); if (vd < 100) { const w = 1 - smooth(70, 100, vd); volcanic = Math.max(volcanic, w); c.lerp(LAVAR, w); grass -= w; }
    const high = smooth(34, 52, h + noise(x * 0.05, z * 0.05) * 8) * (1 - volcanic); c.lerp(SNOW, high); kar = Math.max(kar, high); grass -= high;
    const rk = smooth(0.75, 1.25, sl + noise(x * 0.2, z * 0.2) * 0.15); t.copy(ROCK).lerp(ROCK2, v); if (volcanic > 0) t.lerp(hex('#3a2c30'), volcanic); if (x < -165 && z < -40 && z > -150 && Math.hypot(x + 215, z + 95) < 42) t.copy(CAVER); c.lerp(t, rk); grass -= rk * 1.4; kaya = rk; kar *= 1 - rk * 0.8;
    const beach = 1 - smooth(1.0, 2.3, h + noise(x * 0.15, z * 0.15) * 0.6); c.lerp(SAND, beach * (1 - rk * 0.6)); grass -= beach * 1.5; if (h < -0.5) c.lerp(BED, smooth(0.5, 5, -h) * 0.6);
    const p = paths[k]; if (p > 0) { t.copy(DIRT); if (kar > 0.5) t.set('#c4d4e4'); if (volcanic > 0.5) t.set('#6a5048'); c.lerp(t, p * 0.92 * (1 - beach * 0.5)); grass -= p * 1.6; }
    for (const q of [...LAND, ...TARLALAR]) if (Math.hypot(x - q.field.x, z - q.field.z) < q.field.r + 1.2) grass *= 0.28;
    const o = k * 4; t.copy(c).convertLinearToSRGB(); COL[o] = t.r * 255; COL[o + 1] = t.g * 255; COL[o + 2] = t.b * 255; COL[o + 3] = clamp(grass) * 255;
    MAT[o] = kaya * 255; MAT[o + 1] = Math.max(p, beach, kum * 0.9) * 255; MAT[o + 2] = kar * 255; MAT[o + 3] = volcanic * 255;
  }
  kitaKur(DUNYA); G.hTex = DUNYA.hT; G.cTex = DUNYA.cT; G.mTex = DUNYA.mT; G.colData = COL; G.terrain = DUNYA.g; galaksiKur();
}
function kitaKur(D) {
  const { n: N, cell: CELL, H, COL, MAT } = D, gal = D === GAL;
  const half = new Uint16Array(H.length); for (let i = 0; i < H.length; i++) half[i] = THREE.DataUtils.toHalfFloat(H[i]);
  const mk = (d, f, ty, srgb) => { const x = new THREE.DataTexture(d, N + 1, N + 1, f, ty); x.magFilter = x.minFilter = THREE.LinearFilter; if (srgb) x.colorSpace = THREE.SRGBColorSpace; x.needsUpdate = true; return x; };
  D.hT = mk(half, THREE.RedFormat, THREE.HalfFloatType); D.cT = mk(COL, THREE.RGBAFormat, THREE.UnsignedByteType, true); D.mT = mk(MAT, THREE.RGBAFormat, THREE.UnsignedByteType);

  const mat = new THREE.MeshStandardMaterial({ roughness: 0.95 });
  mat.customProgramCacheKey = () => 'arazi' + (gal ? 1 : 0); mat.onBeforeCompile = s => {
    Object.assign(s.uniforms, { cT: { value: D.cT }, mT: { value: D.mT }, dT: { value: tex.ground }, nT: { value: tex.noise }, uTime: U.time, uWet: G.uWet ||= { value: 0 } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 wP,wN;').replace('#include <begin_vertex>', '#include <begin_vertex>\nwP=(modelMatrix*vec4(position,1.)).xyz; wN=normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 wP,wN; uniform sampler2D cT,mT,dT,nT; uniform float uTime,uWet;`)
      .replace('#include <map_fragment>', `vec2 tuv=(wP.xz-vec2(${D.x0.toFixed(1)},${D.z0.toFixed(1)}))/${D.boy.toFixed(1)}*${(N / (N + 1)).toFixed(6)}+${(0.5 / (N + 1)).toFixed(6)};
        vec4 cc=texture2D(cT,tuv), mm=texture2D(mT,tuv); vec3 d1=texture2D(dT,wP.xz*.16).rgb, d2=texture2D(dT,wP.xz*.037+.3).rgb;
        vec3 rkS=mix(texture2D(dT,wP.zy*.09).rgb,texture2D(dT,wP.xy*.09).rgb,smoothstep(-.25,.25,abs(wN.z)-abs(wN.x))); d1=mix(d1,rkS,mm.r); d2=mix(d2,rkS,mm.r*.8);
        float gd=(d1.r-.5)*.62+(d2.r-.5)*.8, rd=(rkS.g-.5)*1.15+(d2.g-.5)*.4, sd=(d1.b-.5)*.5+(d1.g-.5)*.3*mm.g;
        float det=mix(mix(gd,sd,mm.g),rd,mm.r); det*=mix(1.,.35,mm.b);
        diffuseColor.rgb=cc.rgb*(1.+det)*mix(1.,.72,uWet);
        float cr=smoothstep(${gal ? '.016' : '.055'},.0,abs(texture2D(nT,wP.xz*.021).r-.5))*mm.a*(1.-mm.g)*step(12.,wP.y); vec3 lav=${gal ? 'mix(vec3(.25,.9,1.),vec3(.85,.3,1.),smoothstep(.35,.65,texture2D(nT,wP.xz*.004).g))' : 'vec3(1.,.28,.05)'}*cr*(1.2+.6*sin(uTime*1.3+wP.x*.2));`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(.95,.5,max(mm.b*.6,uWet*.7));')
      .replace('#include <emissivemap_fragment>', `totalEmissiveRadiance+=lav; float cau=texture2D(nT,wP.xz*.09+uTime*.02).r*texture2D(nT,wP.xz*.11-uTime*.025).g; totalEmissiveRadiance+=cc.rgb*smoothstep(.27,.42,cau)*smoothstep(0.,-1.,wP.y)*.5;`);
  };
  // Parcalar + LOD
  const C = 16, S = N / C; D.g = null;
  const W = N + 1, group = new THREE.Group();
  for (let cj = 0; cj < C; cj++) for (let ci = 0; ci < C; ci++) {
    const lod = new THREE.LOD(); let mx = -99;
    for (const [st, ds] of [[1, 0], [2, 130], [4, 260]]) {
      const n = S / st + 1, pos = [], nor = [], idx = [];
      const put = (gi, gj, dy) => { const y = H[gj * W + gi]; mx = Math.max(mx, y); pos.push(gi * CELL + D.x0, y - dy, gj * CELL + D.z0); const a = H[gj * W + Math.max(0, gi - 1)] - H[gj * W + Math.min(N, gi + 1)], b = H[Math.max(0, gj - 1) * W + gi] - H[Math.min(N, gj + 1) * W + gi], l = Math.hypot(a, b, 2 * CELL); nor.push(a / l, (2 * CELL) / l, b / l); };
      for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) put(ci * S + i * st, cj * S + j * st, 0);
      for (let j = 0; j < n - 1; j++) for (let i = 0; i < n - 1; i++) { const a = j * n + i; idx.push(a, a + n, a + 1, a + 1, a + n, a + n + 1); }
      // etek (LOD catlaklarini gizler)
      const edge = (list, f) => { const s0 = pos.length / 3; list.forEach(([i, j]) => put(ci * S + i * st, cj * S + j * st, 1.2 * st)); for (let q = 0; q < list.length - 1; q++) { const a = list[q][1] * n + list[q][0], b = list[q + 1][1] * n + list[q + 1][0]; f ? idx.push(a, b, s0 + q, b, s0 + q + 1, s0 + q) : idx.push(a, s0 + q, b, b, s0 + q, s0 + q + 1); } };
      if (st > 1 || 1) { const R = [...Array(n).keys()]; edge(R.map(i => [i, 0]), true); edge(R.map(i => [i, n - 1]), false); edge(R.map(j => [0, j]), false); edge(R.map(j => [n - 1, j]), true); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(idx);
      const m = new THREE.Mesh(g, mat); m.receiveShadow = true; m.castShadow = st === 1; lod.addLevel(m, ds);
      // LOD mesafesi parca merkezine gore
      const cx = (ci + 0.5) * S * CELL + D.x0, cz = (cj + 0.5) * S * CELL + D.z0; g.translate(-cx, 0, -cz); lod.position.set(cx, 0, cz);
    }
    if (mx > (gal ? DENIZ - 14 : -8.8)) group.add(lod);
  }
  G.scene.add(group); D.g = group;
}
// Tam olarak cizilen ucgenlerle uyusan yukseklik
export function terrainY(x, z) {
  const D = D_(x), N = D.n, H = D.H, u = (x - D.x0) / D.cell, v = (z - D.z0) / D.cell; if (u < 0 || v < 0 || u >= N || v >= N) return -1e4;
  const i = u | 0, j = v | 0, a = u - i, b = v - j, W = N + 1, h00 = H[j * W + i], h10 = H[j * W + i + 1], h01 = H[(j + 1) * W + i], h11 = H[(j + 1) * W + i + 1];
  return a + b <= 1 ? h00 + (h10 - h00) * a + (h01 - h00) * b : h11 + (h01 - h11) * (1 - a) + (h10 - h11) * (1 - b);
}
const kose = (D, x, z) => { const i = Math.round((x - D.x0) / D.cell), j = Math.round((z - D.z0) / D.cell); return i < 0 || j < 0 || i > D.n || j > D.n ? -1 : (j * (D.n + 1) + i) * 4; };
export const grassAt = (x, z) => { const D = D_(x), k = kose(D, x, z); return k < 0 ? 0 : D.COL[k + 3] / 255; };
export const pathAt = (x, z) => { const D = D_(x), k = kose(D, x, z); return k < 0 ? 0 : D.MAT[k + 1] / 255; };
export const slopeAt = (x, z) => { const e = 1.2; return Math.hypot(terrainY(x + e, z) - terrainY(x - e, z), terrainY(x, z + e) - terrainY(x, z - e)) / (2 * e); };

export function clearGrass(x, z, r) { const D = D_(x), { cell, n } = D, c = Math.ceil(r / cell) + 1, I = Math.round((x - D.x0) / cell), J = Math.round((z - D.z0) / cell); for (let j = J - c; j <= J + c; j++) for (let i = I - c; i <= I + c; i++) if (i >= 0 && j >= 0 && i <= n && j <= n && Math.hypot(i * cell + D.x0 - x, j * cell + D.z0 - z) < r + 0.7) D.COL[(j * (n + 1) + i) * 4 + 3] = 0; if (D.cT) D.cT.needsUpdate = true; }

// ---- Galaksi kitasi: kraterler, sivri siradaglar, yarik, halka dag ve yildiz denizi
const KRATER = [[1090, 1130, 26, 11], [1200, 1120, 17, 7], [900, 920, 30, 13], [1300, 1100, 34, 14], [1010, 860, 22, 9], [1390, 1010, 20, 8], [1130, 1230, 28, 12], [860, 1100, 18, 7], [1230, 940, 16, 6], [1060, 780, 19, 8], [1250, 1270, 21, 9]];
const YARIK = [[1240, 872], [1214, 822], [1170, 800], [1150, 760], [1132, 716]], GECIT = [[1330, 1150], [1366, 1184], [1376, 1212], [1400, 1226], [1416, 1238]], PATIKA = [[1000, 1062, 100], [1000, 1000, 100], [1046, 1000, 103], [1070, 1000, 104]], IZ = [[[1000, 1062], [1021, 1050], [1090, 1064], [1176, 1072], [1232, 1022], [1262, 1012]], [[974, 1000], [940, 1004], [898, 1010]], [[1176, 1072], [1214, 1120], [1236, 1172]]];
const DONEMEC = [...Array(15)].map((_, i) => { const a = 0.35 + i * 0.42, d = i > 13 ? 27 : 104 - i * 4.7, k = i / 14; return [962 + Math.cos(a) * d, 1222 + Math.sin(a) * d, i > 12 ? 172 : 99 + k * 80]; });
export const GDUZ = [[1000, 1000, 36, 100], [1000, 1060, 16, 100], [1070, 1000, 23, 104], [1262, 1015, 24, 108], ...HEYKEL.slice(1).map(q => [q.x, q.z, 5])];
const cizgi = (x, z, P) => { let b = 1e9, y = 0; for (let i = 0; i < P.length - 1; i++) { const [d, t] = segDist(x, z, P[i], P[i + 1]); if (d < b) { b = d; y = lerp(P[i][2] || 0, P[i + 1][2] || 0, t); } } return [b, y]; };
const SR = 14; // halka dagin boslugu denize bakar
function gyuk(x, z) {
  const nx = x + fbm(x * 0.011 + 3, z * 0.011) * 44, nz = z + fbm(x * 0.011, z * 0.011 + 51) * 44, coast = 1 - smooth(0.9, 1.02, Math.hypot((nx - 1140) / 356, (nz - 1000) / 350)), mer = Math.hypot(x - 1015, z - 1025), az = Math.hypot(x - 1132, z - 716), sd = Math.hypot(x - 1335, z - 835), kd = Math.hypot(x - 962, z - 1222);
  let h = 100 + fbm(x * 0.016, z * 0.016) * 12; const sr = clamp(1 - Math.abs(fbm(x * 0.0085 + 9, z * 0.0085 + 4)) * 2.6), dag = smooth(0.5, 0.97, sr) * smooth(80, 170, mer); h += dag * (44 + 30 * fbm(x * 0.03, z * 0.03 + 8) + 8 * noise(x * 0.09, z * 0.09));
  for (const [a, b, r, dp] of KRATER) { const d = Math.hypot(x - a, z - b) * (1 + noise(x * 0.05, z * 0.05) * 0.08); if (d < r * 1.7) { if (d < r) h = lerp(100 - dp, h, smooth(0.2, 1, d / r)); h += dp * 0.55 * Math.exp(-(((d - r) / (r * 0.24)) ** 2)); } }
  // yarik: etrafi yuksek plato, dibi duz
  h += smooth(135, 78, az) * 34; const yr = Math.min(cizgi(x, z, YARIK)[0] + noise(x * 0.08, z * 0.08) * 4, Math.max(0, az - 32)); h = lerp(88 + fbm(x * 0.06, z * 0.06) * 1.5, h, smooth(7, 22, yr));
  // halka dag: tek gecit, merkezin tersinde
  if (sd < 120) { const a = Math.atan2(z - 835, x - 1335), f = Math.abs(((a + 0.6 + 9.425) % 6.283) - 3.1416), kapi = 1 - smooth(0.1, 0.24, f); h = lerp(97, h, smooth(40, 58, sd)); h += Math.exp(-(((sd - 66) / SR) ** 2)) * (64 + 16 * noise(x * 0.07, z * 0.07)) * (1 - kapi); if (sd > 38) h = lerp(h, Math.min(h, 98), kapi * smooth(116, 96, sd)); }
  h = lerp(48, h, coast);
  // icinde krater olan yuksek dag
  if (kd < 112) { let c = lerp(194, 96, Math.pow(smooth(34, 112, kd), 0.8)) + noise(x * 0.06, z * 0.06) * 4 * smooth(40, 60, kd); if (kd < 40) c = lerp(170, 192, smooth(29, 40, kd)); h = kd < 40 ? c : Math.max(h, c); const [d, y] = cizgi(x, z, DONEMEC); if (d < 13) h = lerp(y, h, smooth(3.4, 13, d)); }
  // Ay Bahcesi: denizin icinde adacik ve ince yol
  const gd = Math.hypot(x - 1430, z - 1238); if (gd < 50) h = Math.max(h, lerp(78, 48, smooth(16, 38, gd + noise(x * 0.09, z * 0.09) * 4))); const gy = cizgi(x, z, GECIT)[0]; if (gy < 13) h = Math.max(h, lerp(74.2, 48, smooth(2.6, 12, gy)));
  for (const [a, b, r, y] of GDUZ) { const d = Math.hypot(x - a, z - b); if (d < r + 20) h = lerp(y ?? 101, h, smooth(r, r + 20, d)); }
  let yol = 0; { const [d, y] = cizgi(x, z, PATIKA); if (d < 14) { h = lerp(y, h, smooth(4, 14, d)); yol = 1 - smooth(2.2, 3.4, d + noise(x * 0.4, z * 0.4) * 0.7); } for (const P of IZ) yol = Math.max(yol, 1 - smooth(1.5, 2.6, cizgi(x, z, P)[0] + noise(x * 0.4, z * 0.4) * 0.8)); if (kd < 112) yol = Math.max(yol, 0.8 * (1 - smooth(1.8, 3.2, cizgi(x, z, DONEMEC)[0]))); }
  return [h, yol, yr];
}
function galaksiKur() {
  const { n, cell, H, COL, MAT } = GAL, W = n + 1, yol = new Float32Array(GL), yar = new Float32Array(GL); for (let j = 0, k = 0; j <= n; j++) for (let i = 0; i <= n; i++, k++) { const r = gyuk(i * cell + GAL.x0, j * cell + GAL.z0); H[k] = r[0]; yol[k] = r[1]; yar[k] = r[2]; }
  const c = new THREE.Color(), t = new THREE.Color(), T1 = hex('#2c2a66'), T2 = hex('#5a48a4'), CA = hex('#1c7a86'), CB = hex('#4cc4ae'), PA = hex('#8a3a90'), PB = hex('#d678c0'), KA = hex('#4a4570'), KB = hex('#9a93c4'), TEPE = hex('#cdd4ff'), KUL = hex('#a8a2cc'), KUM = hex('#cdb4f0'), YOL = hex('#b9a8e8');
  for (let j = 0, k = 0; j <= n; j++) for (let i = 0; i <= n; i++, k++) {
    const x = i * cell + GAL.x0, z = j * cell + GAL.z0, h = H[k], sl = Math.hypot(H[j * W + Math.min(n, i + 1)] - H[j * W + Math.max(0, i - 1)], H[Math.min(n, j + 1) * W + i] - H[Math.max(0, j - 1) * W + i]) / (2 * cell), v = clamp(0.5 + fbm(x * 0.035, z * 0.035) * 1.1 + noise(x * 0.3, z * 0.3) * 0.12);
    const b = fbm(x * 0.0075 + 20, z * 0.0075), cim = smooth(-0.06, 0.08, b + 0.1 * smooth(150, 60, Math.hypot(x - 1000, z - 1025))), pem = smooth(0.1, 0.24, fbm(x * 0.009, z * 0.009 + 77)) * cim; c.copy(T1).lerp(T2, v); t.copy(CA).lerp(CB, v); c.lerp(t, cim); t.copy(PA).lerp(PB, v); c.lerp(t, pem); let ot = 0.12 + cim * 0.88, dam = (1 - cim) * 0.9;
    let kul = 0; for (const [a, q, r] of KRATER) kul = Math.max(kul, 1 - smooth(r * 0.85, r * 1.35, Math.hypot(x - a, z - q))); c.lerp(KUL, kul * 0.85); ot -= kul * 1.2; dam = Math.max(dam, kul * 0.6);
    const tepe = smooth(140, 158, h + noise(x * 0.05, z * 0.05) * 9); c.lerp(TEPE, tepe); ot -= tepe; dam *= 1 - tepe;
    const kaya = smooth(0.7, 1.2, sl + noise(x * 0.2, z * 0.2) * 0.15); t.copy(KA).lerp(KB, v); c.lerp(t, kaya); ot -= kaya * 1.4; const dip = 1 - smooth(8, 16, yar[k]); dam = Math.max(dam, dip) * (1 - kaya) * 0.75;
    const kum = 1 - smooth(DENIZ + 1.6, DENIZ + 5.5, h + noise(x * 0.15, z * 0.15)); c.lerp(KUM, kum * (1 - kaya * 0.6)); ot -= kum * 1.5; dam *= 1 - kum; const p = yol[k]; c.lerp(YOL, p * 0.85); ot -= p * 1.6; dam *= 1 - p; const f = Math.hypot(x - 1000, z - 1000); if (f < 21.2) ot *= 0.28; if (f < 44 || Math.hypot(x - 1070, z - 1000) < 24) dam = 0;
    const o = k * 4; t.copy(c).convertLinearToSRGB(); COL[o] = t.r * 255; COL[o + 1] = t.g * 255; COL[o + 2] = t.b * 255; COL[o + 3] = clamp(ot) * 255; MAT[o] = kaya * 255; MAT[o + 1] = Math.max(p, kum) * 255; MAT[o + 2] = tepe * (1 - kaya * 0.8) * 255; MAT[o + 3] = clamp(dam) * 255;
  }
  kitaKur(GAL);
}
