// Dunya yerlesimi: tum sabit objeler InstancedMesh (hucre x model) + LOD
import * as THREE from 'three';
import { G, rng, noise, fbm, smooth, emit } from '../core/state.js';
import { geo, models, MAT_WORLD, MAT_SWAY, clone, makeMat } from '../core/assets.js';
import { terrainY, pathAt, slopeAt, grassAt, clearGrass, VOLC, LAVA, GDUZ, DENIZ } from './terrain.js';
import { guneyModel } from './guney3d.js';
import { buildMakine } from './makine3d.js';
import { buildBalon } from './balon.js';
import { circle, box, solids, groundAt } from './physics.js';
import { BOSSES } from '../data/bosses.js';
import { PATHS, ZONES, TARLA, ARENA, ZBY, BRIDGES, SKYBR, ISLANDS, ISL_R, ADALAR, HEYKEL, UPDRAFTS, adaVar } from '../data/zones.js';
import { PLACES, NCOMB } from '../data/places.js';
import { RACES, NPCS, CHESTS } from '../data/content.js';

const items = new Map(), CELL = 84, R = rng(1234);
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3(), _p = new THREE.Vector3();
const SMALL = /^(bush|fern|reed|lily|fence|shroom_mini|stone_lamp|bench|barrel|crate|sign|rock_|crystal_|stalag|pk_|d_|bush)/, SWAY = /^(tree_|bush|fern|reed|sunflower_big|daisy_big)/;
let ada = ''; // gizli adanin esyalari ayri kumede durur, ada bulunana kadar uzaktan cizilmez
export function put(n, x, y, z, ry = 0, s = 1, rx = 0) { const k = `${n}|${Math.floor(x / CELL)}|${Math.floor(z / CELL)}|${ada}`; (items.get(k) || items.set(k, []).get(k)).push([x, y, z, ry, s, rx]); }
const P = (n, x, z, ry = 0, s = 1, dy = 0) => { const y = terrainY(x, z) + dy; put(n, x, y, z, ry, s); return y; };
export const lamp = (x, y, z, c, a, i, p) => (G.lamps ||= []).push({ x, y, z, c, a, i, p });

const TR = { tree_oak: [0.6, 8], tree_round: [0.5, 7], tree_birch: [0.4, 7], tree_pine: [0.5, 7], tree_snow: [0.5, 8], tree_sakura: [0.6, 7], tree_sakura2: [0.6, 7], shroom_red: [0.7, 6], shroom_purple: [0.8, 8], shroom_teal: [0.5, 4.5], tree_burnt: [0.55, 5], tree_cloud: [0.45, 6], tree_galaxy: [0.5, 6], tree_ancient: [1.2, 9], sunflower_big: [0.25, 5], daisy_big: [0.2, 3], rock_a: [1.1, 1.5], rock_b: [0.9, 1.2], rock_snow: [1.2, 1.5], rock_lava: [1.2, 1.5], rock_moss: [1.3, 1.6], crystal_p: [0.9, 3], crystal_b: [0.9, 3], crystal_ice: [0.9, 3], stalag: [0.8, 3.4], vent: [1.6, 1.4], snowman: [0.8, 3], igloo: [2.5, 2.6], house_shroom: [2.4, 6], stone_lamp: [0.45, 2], lamp: [0.2, 3.5], barrel: [0.6, 1.2], column: [0.85, 6], column_b: [0.85, 2.8], bee_statue: [1.3, 4], well: [1.4, 3.4], windmill: [2.6, 10], kaktus: [0.7, 4], tree_palmiye: [0.45, 7], tree_guz: [0.5, 7], tree_guz2: [0.6, 8], tree_guz3: [0.4, 7], rock_kum: [1.1, 1.5], mercan_a: [0.7, 2], mercan_b: [0.7, 2], mercan_c: [0.9, 2] };
const solidOf = (n, x, y, z, s) => { const t = TR[n]; if (t) circle(x, z, t[0] * s, y - 1, y + t[1] * s, { nocam: t[0] < 0.7, wall: 1 }); };
const placed = []; const free = (x, z, r) => { for (const p of placed) if ((p[0] - x) ** 2 + (p[1] - z) ** 2 < (p[2] + r) ** 2) return false; return true; };
const reserve = (x, z, r) => placed.push([x, z, r]);

function scatter(list, n, area, { gap = 2.4, smin = 0.8, smax = 1.3, slope = 0.7, ymin = 1.4, ymax = 99, path = 0.12, tilt = 0 } = {}) {
  let c = 0; for (let t = 0; t < n * 7 && c < n; t++) {
    const [x, z] = area(); const y = terrainY(x, z); if (y < ymin || y > ymax || slopeAt(x, z) > slope || pathAt(x, z) > path) continue;
    if (TARLA.some(q => Math.hypot(x - q.field.x, z - q.field.z) < q.field.r + 1.6) || ZONES.some(q => !q.sky && Math.hypot(x - q.field.x, z - q.field.z) < q.field.r + 2.2) || LAVA.some(l => Math.hypot(x - l[0], z - l[1]) < l[2] + 3)) continue;
    const m = list[(R() * list.length) | 0], s = smin + R() * (smax - smin), g = gap * s; if (!free(x, z, g)) continue; reserve(x, z, g); put(m, x, y - 0.12 - slopeAt(x, z) * (TR[m]?.[0] || 0.3), z, R() * 6.28, s, tilt); solidOf(m, x, y, z, s); c++;
  }
}
const ringA = (z, a, b) => () => { const t = R() * 6.283, r = Math.sqrt(a * a + R() * (b * b - a * a)); return [z.x + Math.cos(t) * r, z.z + Math.sin(t) * r]; };

function bridge(b) {
  let [x0, y0, z0] = b.a.length === 3 && b.m !== 'bridge' && b.m !== 'bridge_red' ? b.a : [b.a[0], b.a[2], b.a[1]], [x1, y1, z1] = b.b.length === 3 && b.m !== 'bridge' && b.m !== 'bridge_red' ? b.b : [b.b[0], b.b[2], b.b[1]];
  // uclar karaya otursun: kiyi uzaksa ya da alcaksa kopru disari dogru uzar; adalarda uca duz bir sahanlik eklenir
  { const l = Math.hypot(x1 - x0, z1 - z0), ux = (x1 - x0) / l, uz = (z1 - z0) / l;
    const fit = (x, y, z, s) => {
      if (b.m === 'bridge_sky' || b.m === 'bridge_star') { put(b.m, x + ux * s * 0.9, y + 0.14, z + uz * s * 0.9, Math.atan2(ux, uz), [1, 1, 0.5]); return [x, y, z]; }
      let bd = 0, by = -99; for (let d = 0; d <= 9; d += 0.5) { const g = Math.min(...[-2.3, 0, 2.3].map(o => terrainY(x + ux * s * d - uz * o, z + uz * s * d + ux * o))); if (g >= y - 0.1) { bd = d + 0.6; by = y; break; } if (g > by + 0.05) { by = g; bd = d; } }
      for (let d = -3; d <= bd + 0.5; d += 1.5) clearGrass(x + ux * s * d, z + uz * s * d, 2.9);
      return [x + ux * s * bd, Math.min(y, by + 0.06), z + uz * s * bd];
    };
    [x0, y0, z0] = fit(x0, y0, z0, -1); [x1, y1, z1] = fit(x1, y1, z1, 1); }
  const dx = x1 - x0, dz = z1 - z0, L = Math.hypot(dx, dz), n = Math.max(1, Math.round(L / 4)), ry = Math.atan2(dx, dz), sl = L / n, pitch = -Math.atan2(y1 - y0, L), arch = b.m === 'bridge_red' ? 2.4 : 0.6;
  let py = y0; for (let i = 0; i < n; i++) { const t0 = i / n, t1 = (i + 1) / n, f = t => y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * arch, a = f(t0), c = f(t1), mx = x0 + dx * (t0 + t1) / 2, mz = z0 + dz * (t0 + t1) / 2; put(b.m, mx, (a + c) / 2, mz, ry, [1, 1, (Math.hypot(sl, c - a) + 0.12) / 4.0], -Math.atan2(c - a, sl)); box(mx, mz, 2.55, sl / 2 + 0.12, ry, Math.min(a, c) - 0.6, a, { y2: c, floor: 1, nocam: 1 }); py = c; }
  reserve((x0 + x1) / 2, (z0 + z1) / 2, L / 2);
}

const yolda = ([x, z], a, b) => { const u = b[0] - a[0], w = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * u + (z - a[1]) * w) / (u * u + w * w))); return Math.hypot(x - a[0] - u * t, z - a[1] - w * t); };
// Guney kitasi: col, mercan sahili, sonbahar ormani
function guneySus(A) {
  { const [x, z] = [138, 352], y = terrainY(x, z); put('col_piramit', x, y - 0.3, z, Math.PI); for (let i = 0; i < 6; i++) { const w = (19 - i * 3) / 2; box(x, z, w, w, 0, y - 1, y - 0.3 + (i + 1) * 2); } lamp(x, y + 15, z, '#ffd060', 1, 120); lamp(x, y + 4, z - 11, '#5fe0ff', 1, 40); reserve(x, z, 14); }
  { const [x, z] = [-226, 352], y = terrainY(x, z); put('fener_kule', x, y - 0.4, z, 2.2); circle(x, z, 3.4, y - 1, y + 13.2, { wall: 1 }); lamp(x, y + 14, z, '#ffe08a', 1, 160); reserve(x, z, 6); }
  for (const [n, x, z, r] of [['house_c', -58, 372, 0.8], ['house_a', 4, 376, -0.9], ['house_b', -64, 424, 2.2]]) { const y = P(n, x, z, r, 1, -0.1); box(x, z, 3.1, 2.6, r, y - 1, y + 5.4); box(x, z, 3.2, 1.2, r, y + 5, y + 6.6); reserve(x, z, 5.5); lamp(x + Math.sin(r) * 4, y + 2.5, z + Math.cos(r) * 4, '#ffb060', 0, 40); }
  for (const [x, z, r] of [[-14, 246, 0.6], [74, 296, -1.2], [-150, 308, 1.4], [-18, 350, 2.9]]) { P('sign', x, z, r); reserve(x, z, 1.4); } for (const [x, z] of [[-28, 250], [-14, 196], [44, 284], [-104, 294], [-36, 312], [-18, 366], [-42, 366]]) { const y = P('lamp', x, z, R() * 6); solidOf('lamp', x, y, z, 1); lamp(x, y + 3.2, z, '#ffc870', 0, 50); reserve(x, z, 1); }
  // kum zemin yol sayildigindan burada yoldan uzaklik elle olculur
  const ac = f => () => { for (let i = 0; i < 12; i++) { const p = f(); if (!PATHS.some(P => P.p.some((q, j) => j && yolda(p, P.p[j - 1], q) < P.w))) return p; } return [650, 0]; };
  scatter(['kaktus', 'kaktus', 'rock_kum'], 60, ac(ringA(A.col, 22, 62)), { path: 2, gap: 2.6, smin: 0.7, smax: 1.4 }); scatter(['tree_palmiye'], 14, ac(ringA({ x: 112, z: 310 }, 23, 29)), { path: 2, gap: 2.4, smin: 0.8, smax: 1.1 }); scatter(['rock_kum'], 40, ac(ringA(A.col, 24, 66)), { path: 2, gap: 1.4, smin: 0.4, smax: 0.9 });
  scatter(['tree_palmiye', 'tree_palmiye', 'mercan_a', 'mercan_b', 'mercan_c'], 74, ac(ringA(A.mercan, 23, 62)), { path: 2, gap: 2.2, smin: 0.7, smax: 1.3 }); scatter(['mercan_a', 'mercan_b', 'mercan_c', 'rock_kum'], 60, ac(ringA(A.mercan, 30, 84)), { path: 2, gap: 1.5, ymin: -2.2, ymax: 1.6, slope: 1.2, smin: 0.6, smax: 1.5 });
  scatter(['tree_guz', 'tree_guz2', 'tree_guz3', 'tree_guz'], 90, ringA(A.guz, 24, 66), { gap: 2.7, smin: 0.8, smax: 1.5 }); scatter(['bush_guz', 'shroom_mini', 'rock_moss', 'bush_guz'], 90, ringA(A.guz, 23, 62), { gap: 1, smin: 0.6, smax: 1.2 });
  const g = () => [(R() - 0.5) * 660 + 6, 196 + R() * 304], uzak = L => () => { for (let i = 0; i < 8; i++) { const p = g(); if (L(p[0], p[1])) return p; } return g(); };
  scatter(['tree_palmiye', 'rock_kum', 'kaktus'], 90, uzak((x, z) => x > 60), { gap: 2.8 }); scatter(['tree_guz', 'tree_guz2', 'tree_guz3'], 110, uzak((x, z) => Math.abs(x + 30) < 95 && z > 320), { gap: 2.8, ymax: 34 }); scatter(['tree_oak', 'tree_round', 'tree_birch'], 120, uzak((x, z) => x < 60 && z < 330), { gap: 2.7, ymax: 34 });
  scatter(['bush', 'bush_fl', 'fern', 'rock_b', 'daisy_big'], 260, uzak(x => x < 60), { gap: 1.1, ymax: 34, smin: 0.5, smax: 1.2 });
}
export function buildWorld() {
  guneyModel();
  const V = ZBY.vadi;
  // ---- Baslangic vadisi
  G.hivePos = { x: -27, z: 50, ry: Math.PI / 2 }; const hy = terrainY(-27, 50) + 0.02; G.hivePos.y = hy;
  circle(-26.5, 50, 7.1, hy - 1, hy + 0.42, { floor: 1 }); box(-29.6, 50, 5.6, 0.6, Math.PI / 2, hy, hy + 10); reserve(-27, 50, 10);
  put('honey_pad', -21.6, hy + 0.42, 50, 0); circle(-21.6, 50, 2.1, hy, hy + 0.72, { floor: 1 }); G.padPos = { x: -21.6, y: hy + 0.7, z: 50 };
  const shop = (n, x, z, ry, id) => { const y = P(n, x, z, ry); box(x, z, 2.7, 1.9, ry, y, y + 4.5, { nocam: 0 }); reserve(x, z, 4.5); (G.spots ||= []).push({ x: x + Math.sin(ry) * 3.6, y, z: z + Math.cos(ry) * 3.6, r: 3.6, id, shop: 1 }); lamp(x + Math.sin(ry) * 2.4, y + 3, z + Math.cos(ry) * 2.4, '#ffd090', 0, 30); };
  shop('shop_tool', 19, 41, -Math.PI / 2, 'arac'); shop('shop_bag', 19, 50, -Math.PI / 2, 'canta'); shop('shop_egg', 19, 59, -Math.PI / 2, 'yumurta'); shop('shop_deco', 10, 72, Math.PI, 'dekor');
  const house = (n, x, z, ry) => { const y = P(n, x, z, ry, 1, -0.1); box(x, z, 3.1, 2.6, ry, y - 1, y + 5.4); box(x, z, 3.2, 1.2, ry, y + 5, y + 6.6); reserve(x, z, 5.5); lamp(x + Math.sin(ry) * 4, y + 2.5, z + Math.cos(ry) * 4, '#ffd48a', 0, 35); };
  house('house_a', 34, 47, -1.75); house('house_b', 33, 63, -2.1); house('house_c', -14, 78, 2.7); house('house_a', -40, 71, 2.1); house('house_c', -42, 34, 1.5);
  { const y = P('windmill', -26, 6, 0.6); solidOf('windmill', -26, y, 6, 1); reserve(-26, 6, 5); const b = clone('windmill_blades'); b.position.set(-26 + Math.sin(0.6) * 2.9, y + 7.6, 6 + Math.cos(0.6) * 2.9); b.rotation.y = 0.6; G.scene.add(b); G.blades = b; }
  buildMakine((x, z) => { const y = terrainY(x, z); circle(x, z, 2.2, y - 1, y + 3.4); reserve(x, z, 4.2); clearGrass(x, z, 3.2); clearGrass(x, z - 3, 2.4); lamp(x, y + 2.6, z - 1.5, '#ffe0b0', 0, 45); return y; });
  { const y = P('well', -8, 38, 0.4); solidOf('well', -8, y, 38, 1); reserve(-8, 38, 2.5); }
  for (const [x, z, ry] of [[-5, 28, 0.9], [5, 44, -1.5], [-6, 58, 1.4], [6, 67, -2.2]]) { P('bench', x, z, ry); reserve(x, z, 1.8); }
  for (const [x, z] of [[4, 20], [-4.5, 46], [4.5, 57], [3, -6], [-20, 31], [-44, 24], [32, 36], [36, 33], [70, 19], [-70, 18], [5, -24]]) { const y = P('lamp', x, z, R() * 6); solidOf('lamp', x, y, z, 1); lamp(x, y + 3.2, z, '#ffc870', 0, 50); reserve(x, z, 1); }
  for (const [x, z, n] of [[14, 46, 'barrel'], [15, 47.4, 'barrel'], [22, 45, 'crate'], [16, 63, 'crate'], [22, 55, 'barrel'], [-20, 40, 'barrel'], [-21.5, 39.6, 'crate']]) { const y = P(n, x, z, R() * 6); circle(x, z, 0.65, y - 1, y + 1.15); reserve(x, z, 1); }
  const fenceRing = (f, r, gaps) => { const n = Math.round((2 * Math.PI * r) / 3.15); for (let i = 0; i < n; i++) { const a = ((i + 0.5) / n) * 6.283; if (gaps.some(g => Math.abs(((a - g + 9.425) % 6.283) - 3.1416) < 0.32)) continue; const x = f.x + Math.cos(a) * r, z = f.z + Math.sin(a) * r, y = terrainY(x, z); put('fence', x, y, z, Math.PI / 2 - a); box(x, z, 1.55, 0.14, Math.PI / 2 - a, y - 1, y + 1.05, { nocam: 1 }); } };
  fenceRing(V.field, V.field.r + 1.8, [2.4, 3.4, 0.9, 5.2]); fenceRing(ZBY.papatya.field, 25.5, [1.6, 4.7, 0.1, 3.1, 5.5]); fenceRing(ZBY.aycicek.field, 26.5, [2.8, 1.0, 4.6]);
  for (const [x, z, ry] of [[5, 12, 2.4], [-5, 22, -2.2], [33.5, 24, 0.4], [-48, 20, 3.5], [6, -22, 3.1], [30, -84, 2.6], [-20, -88, 3.9], [120, 34, 0.7], [-136, -14, 3.8]]) { const y = P('sign', x, z, ry); reserve(x, z, 1.2); }
  buildBalon();
  BRIDGES.forEach(bridge);
  // ---- Bolge sus varliklari
  for (const [x, z, s] of [[-140, -18, 1], [-134, 34, 0.9], [-86, -26, 1.1], [-94, 36, 0.85]]) { const y = P('house_shroom', x, z, Math.atan2(-112 - x, 2 - z), s); solidOf('house_shroom', x, y, z, s); reserve(x, z, 4.4); lamp(x, y + 3, z, '#ffb0a0', 0, 40); }
  house('house_b', 92, 40, -2.6 + Math.PI); { const y = P('windmill', 140, -14, -1.2); solidOf('windmill', 140, y, -14, 1); reserve(140, -14, 5); const b = clone('windmill_blades'); b.position.set(140 - Math.sin(1.2) * 2.9, y + 7.6, -14 + Math.cos(1.2) * 2.9); b.rotation.y = -1.2; G.scene.add(b); G.blades2 = b; }
  { const y = P('pagoda', 272, 62, 0.2); box(272, 62, 3.7, 3.7, 0.2, y - 1, y + 0.62, { floor: 1 }); box(272, 62, 2.75, 2.75, 0.2, y, y + 12); reserve(272, 62, 7); lamp(272, y + 3, 67, '#ffb070', 0, 60); const tr = (x, z, r) => { const y = P('torii', x, z, r); for (const s of [-3, 3]) circle(x + Math.cos(r) * s, z - Math.sin(r) * s, 0.5, y - 1, y + 7); reserve(x, z, 4); }; tr(228, 80, 1.1); tr(244, 88, 1.2); for (const [x, z] of [[232, 74], [226, 87], [250, 82], [246, 96], [266, 72], [280, 72], [292, 96], [262, 126]]) { const y = P('stone_lamp', x, z); solidOf('stone_lamp', x, y, z, 1); lamp(x, y + 1.6, z, '#ffc070', 0, 34); reserve(x, z, 1.2); } }
  for (const [x, z, r] of [[-104, -232, 1.2], [-46, -236, -1.3], [-92, -258, 0.5]]) { const y = P('igloo', x, z, r); solidOf('igloo', x, y, z, 1); reserve(x, z, 4); } for (const [x, z] of [[-60, -192], [-50, -214], [-100, -214]]) { const y = P('snowman', x, z, R() * 6); solidOf('snowman', x, y, z, 1); reserve(x, z, 1.6); }
  { const c = ZBY.kristal; put('cave_dome', c.x, c.y - 0.6, c.z, 0); for (let i = 0; i < 26; i++) { const a = i * 0.2417 * 6.283 + 0.35, r = 27 + (i % 3) * 3.2, x = c.x + Math.cos(a) * r, z = c.z + Math.sin(a) * r; if (x > c.x + 18 && Math.abs(z - c.z) < 7) continue; const n = ['crystal_p', 'crystal_b', 'stalag'][i % 3], s = 0.8 + R() * 0.8, y = terrainY(x, z); put(n, x, y, z, R() * 6, s); solidOf(n, x, y, z, s); if (i % 3 < 2) lamp(x, y + 3, z, i % 3 ? '#7fd8ff' : '#b86bff', 1, 60); } for (let i = 0; i < 16; i++) { const a = R() * 6.28, r = 23 + R() * 10, x = c.x + Math.cos(a) * r, z = c.z + Math.sin(a) * r; P('shroom_mini', x, z, a, 1.2 + R()); } }
  for (const [x, z] of [[104, -178], [148, -210], [98, -216], [140, -240], [164, -204], [120, -172]]) { const y = P('vent', x, z, R() * 6, 1.1); solidOf('vent', x, y, z, 1.1); lamp(x, y + 2.5, z, '#ff7a2a', 1, 50); (G.vents ||= []).push([x, y + 1.6, z]); reserve(x, z, 2.6); }
  // tapinak ve selale kemeri
  { const t = ZBY.tapinak, y = P('temple', 25, -322, 0, 1, -0.2); for (let i = 0; i < 5; i++) { const w = 10 - 1.7 * i; box(25, -322, w, w, 0, y - 1, y + 1.95 * (i + 1) + 0.15); } box(25, -322 + 7.15, 2.3, 4.0, 0, y - 1, y + 10.1, { y2: y + 0.1 }); box(25, -322.4, 2.6, 2.6, 0, y + 9, y + 15); lamp(25, y + 13, -314, '#7affd0', 1, 90); reserve(25, -322, 13);
    put('rock_arch', 25, -1, -243, 0, 1); for (const s of [-1, 1]) { circle(25 + s * 11.6, -243, 5.8, -5, 26, { wall: 1 }); circle(25 + s * 11, -249, 6, -5, 30, { wall: 1 }); }
    for (const [x, z, n] of [[14, -276, 'column'], [36, -276, 'column'], [8, -288, 'column_b'], [42, -288, 'column'], [10, -302, 'column'], [41, -302, 'column_b']]) { const y = P(n, x, z, R() * 6); solidOf(n, x, y, z, 1); reserve(x, z, 2); lamp(x, y + 5, z, '#7affd0', 1, 30); } for (const x of [14, 36]) { const y = P('bee_statue', x, -309, 0); solidOf('bee_statue', x, y, -309, 1); reserve(x, -309, 2.4); } }
  // ---- Adalar
  for (const s of ISLANDS) { ada = s.ada || ''; put((s.b || (s.g ? 'gisl_' : 'isl_')) + s.s, s.x, s.y, s.z, R() * 6); circle(s.x, s.z, ISL_R[s.s] * 0.97, s.y - (s.s === 'l' ? 9 : 4), s.y, { floor: 0, isl: 1 }); } ada = '';
  SKYBR.forEach(bridge);
  const onIsl = (n, s, a, r, sc = 1, ry) => { const x = s.x + Math.cos(a) * r, z = s.z + Math.sin(a) * r; put(n, x, s.y - 0.05, z, ry ?? R() * 6, sc); solidOf(n, x, s.y, z, sc); };
  const near = (s, a) => SKYBR.some(b => [b.a, b.b].some(e => { const x = s.x + Math.cos(a) * ISL_R[s.s], z = s.z + Math.sin(a) * ISL_R[s.s]; return Math.hypot(e[0] - x, e[2] - z) < 5.5; }));
  for (const s of ISLANDS) { ada = s.ada || ''; const r = ISL_R[s.s], n = { l: 15, m: 6, s: 2 }[s.s], T = s.t || (s.g ? ['tree_galaxy', 'crystal_p', 'crystal_b', 'tree_galaxy'] : ['tree_cloud', 'tree_birch', 'tree_cloud', 'rock_b', 'tree_round']); for (let i = 0; i < n; i++) { const a = (i / n) * 6.283 + 0.2; if (near(s, a) || UPDRAFTS.some(q => q.ada && q.ada === s.ada && Math.hypot(q.x - s.x - Math.cos(a) * r, q.z - s.z - Math.sin(a) * r) < 9)) continue; onIsl(T[i % T.length], s, a, r * (s.s === 'l' ? 0.87 : 0.78), 0.7 + R() * 0.45); } for (let i = 0; i < n * 3.2; i++) { const a = R() * 6.283; if (near(s, a)) continue; onIsl(s.g ? 'shroom_mini' : ['bush_fl', 'fern', 'bush', 'fern'][i % 4], s, a, r * (s.s === 'l' ? 0.8 + R() * 0.13 : 0.55 + R() * 0.35), 0.55 + R() * 0.5); } } ada = '';
  // portal
  const por = (x, y, z, ry, id) => { put('portal', x, y, z, ry); (G.spots ||= []).push({ x, y, z, r: 3.6, id, portal: 1 }); lamp(x, y + 4, z, '#a86bff', 1, 60); };
  por(-152, 110, 214, Math.PI, 'portal_galaksi'); por(1000, 100, 1062.5, Math.PI, 'portal_gok');
  // boss sunaklari
  for (const q of BOSSES) { const [x, z] = q.altar, y = ZBY[q.zone].sky ? groundAt(x, z, ZBY[q.zone].y + 8, 9) : terrainY(x, z); ada = ZBY[q.zone].gizli ? q.zone : ''; put('altar', x, y, z, 0, 1.2); circle(x, z, 2.5, y - 1, y + 0.5, { floor: 1 }); circle(x, z, 0.7, y, y + 2.4); reserve(x, z, q.en || q.son || q.yer ? 12 : 7); lamp(x, y + 3, z, q.son ? '#b04aff' : '#ff4a6a', 1, 50); (G.spots ||= []).push({ x, y, z, r: 4.5, id: 'boss_' + q.id, boss: q.id, zone: q.zone, ada }); } ada = '';
  // yaris platformlari ve bayraklari
  for (const r of RACES) { const [x, z] = r.start, y = r.sy ?? terrainY(x, z); r.sy = y; put('flag', x + 1.6, y, z, 0); put('honey_pad', x, y - 0.1, z, 0, 0.8); circle(x, z, 1.7, y - 1, y + 0.15, { floor: 1 }); reserve(x, z, 3); G.spots.push({ x, y, z, r: 3, id: 'race_' + r.id, race: r }); r.plats?.forEach(p => { put('pk_plat', p[0], p[1], p[2], R() * 3); circle(p[0], p[2], 1.85, p[1] - 0.7, p[1], { nocam: 1 }); }); }
  for (const n of NPCS) reserve(n.x, n.z, 2.2); for (const c of CHESTS) reserve(c.x, c.z, 1.6);

  for (const t of TARLA) reserve(t.field.x, t.field.z, t.field.r + 1);
  for (const q of ARENA) { const y = q.sky ? q.y : terrainY(q.x, q.z); ada = q.gizli ? q.id : ''; if (!q.sky) reserve(q.x, q.z, 17); for (let i = 0; i < 12; i++) { const a = i * 0.5236 + 0.26, x = q.x + Math.cos(a) * 15.5, z = q.z + Math.sin(a) * 15.5; put(q.sky || i % 3 ? 'column' : 'column_b', x, q.sky ? y : terrainY(x, z) - 0.1, z, a, 1); circle(x, z, 0.7, y - 1, y + 4, { nocam: 1 }); if (i % 3 === 1) { const f = [q.x + Math.cos(a) * 17.6, q.z + Math.sin(a) * 17.6]; put('flag', f[0], q.sky ? y : terrainY(...f), f[1], -a, 1.3); } } put('altar', q.x, y, q.z, 0.4, 1.35); circle(q.x, q.z, 2.8, y - 1, y + 0.55, { floor: 1 }); circle(q.x, q.z, 0.8, y, y + 2.6); lamp(q.x, y + 3, q.z, '#ffd24a', 1, 60); G.spots.push({ x: q.x, y, z: q.z, r: 4.8, id: 'arena_' + q.id, arena: q, ada }); } ada = '';

  placeLandmarks();
  // ---- Serpme bitki ortusu
  const A = ZONES.reduce((o, z) => ((o[z.id] = z), o), {});
  scatter(['tree_oak', 'tree_round', 'tree_oak', 'tree_birch'], 34, ringA(V, 26, 64), { gap: 3 }); scatter(['bush', 'bush_fl', 'rock_b', 'bush_fl', 'fern'], 70, ringA(V, 12, 62), { gap: 1.2, smin: 0.6, smax: 1.1 });
  scatter(['tree_oak', 'tree_birch', 'daisy_big', 'daisy_big', 'daisy_big'], 50, ringA(A.papatya, 28, 52), { gap: 1.9 }); scatter(['bush_fl', 'daisy_big', 'fern', 'rock_b'], 60, ringA(A.papatya, 26, 52), { gap: 1, smin: 0.5, smax: 1 });
  scatter(['sunflower_big'], 110, ringA(A.aycicek, 28, 56), { gap: 1.1, smin: 0.7, smax: 1.25 }); scatter(['tree_round', 'rock_b', 'bush', 'tree_birch'], 36, ringA(A.aycicek, 28, 60), { gap: 2 });
  scatter(['shroom_purple', 'shroom_red', 'shroom_teal', 'shroom_red'], 62, ringA(A.mantar, 26, 58), { gap: 2.7, smin: 0.7, smax: 1.7 }); scatter(['shroom_mini', 'fern', 'shroom_mini', 'rock_moss', 'fern'], 120, ringA(A.mantar, 25, 58), { gap: 0.9, smin: 0.6, smax: 1.5 });
  scatter(['tree_sakura', 'tree_sakura2'], 34, ringA(A.sakura, 25, 45), { gap: 3, smin: 0.8, smax: 1.25 }); scatter(['bush_fl', 'rock_a', 'fern', 'bush'], 46, ringA(A.sakura, 24, 46), { gap: 1.1, smin: 0.5, smax: 1 });
  scatter(['tree_snow', 'tree_snow', 'crystal_ice', 'rock_snow'], 70, ringA(A.buz, 26, 66), { gap: 2.4, slope: 1.1 }); scatter(['bush_snow', 'crystal_ice', 'rock_snow'], 60, ringA(A.buz, 25, 60), { gap: 1.2, smin: 0.4, smax: 0.9, slope: 1 });
  scatter(['tree_burnt', 'rock_lava', 'tree_burnt', 'rock_lava'], 64, ringA(A.volkan, 25, 62), { gap: 2.4, slope: 1 }); scatter(['bush_ember', 'rock_lava'], 80, ringA(A.volkan, 24, 60), { gap: 1.1, smin: 0.5, smax: 1.2, slope: 1 }); scatter(['rock_lava'], 40, ringA(VOLC, 26, 88), { gap: 3, smin: 1, smax: 2.6, slope: 3 });
  scatter(['tree_ancient', 'tree_ancient', 'rock_moss'], 26, ringA(A.tapinak, 19, 40), { gap: 3.6, slope: 1.2, smin: 0.7, smax: 1.1 }); scatter(['fern', 'bush', 'rock_moss', 'fern', 'shroom_mini'], 90, ringA(A.tapinak, 18, 38), { gap: 1, smin: 0.6, smax: 1.3, slope: 1 });
  const all = () => [(R() - 0.5) * 660 + 0, (R() - 0.5) * 620 - 60];
  scatter(['tree_oak', 'tree_round', 'tree_birch', 'tree_oak'], 330, () => { for (let i = 0; i < 9; i++) { const p = all(); if (fbm(p[0] * 0.02 + 9, p[1] * 0.02) > 0.0 && p[1] > -165) return p; } return all(); }, { gap: 2.7, ymax: 30, smin: 0.8, smax: 1.5, slope: 0.8 });
  scatter(['tree_pine'], 260, () => { const p = all(); p[1] = -60 - R() * 260; return p; }, { gap: 2.4, ymin: 9, ymax: 52, slope: 1.2, smin: 0.8, smax: 1.5 }); scatter(['tree_snow', 'rock_snow'], 170, () => { const p = all(); p[1] = -160 - R() * 180; return p; }, { gap: 2.6, ymin: 44, slope: 1.5, smin: 0.8, smax: 1.5 });
  scatter(['bush', 'bush_fl', 'fern', 'rock_a', 'rock_b', 'daisy_big', 'fern'], 620, all, { gap: 1.1, ymax: 34, smin: 0.5, smax: 1.25 }); scatter(['rock_a', 'rock_a', 'rock_snow'], 200, all, { gap: 2.4, smin: 1, smax: 3, slope: 2.4 });
  scatter(['reed'], 210, all, { gap: 0.7, ymin: -0.8, ymax: 0.7, slope: 1, smin: 0.8, smax: 1.4 }); scatter(['rock_a', 'rock_b'], 80, all, { gap: 1.6, ymin: -1.2, ymax: 1.4, slope: 1.2, smin: 0.5, smax: 1.2 });
  for (let c = 0, t = 0; c < 80 && t < 4000; t++) { const [x, z] = all(), y = terrainY(x, z); if (y < -0.7 && y > -2.6 && free(x, z, 1.2)) { put('lily', x, 0.04, z, R() * 6, 0.7 + R() * 0.6); reserve(x, z, 1.2); c++; } }
  hideCombs(); galaksiSus(); guneySus(A); buildBatches();
}

// Kesif yerleri: verilen noktanin yakinindaki en duz yeri bulur, cevresini susler
function placeLandmarks() {
  G.placePos = PLACES.map(([k, , X, Z]) => {
    let b = null, bs = 1e9; for (let r = 0; r < 30; r += 3) for (let a = 0; a < 6.28; a += r ? 3 / r : 7) { const x = X + Math.cos(a) * r, z = Z + Math.sin(a) * r, y = terrainY(x, z); if (y < 1.5 || pathAt(x, z) > 0.1 || !free(x, z, 7) || ZONES.some(q => !q.sky && Math.hypot(x - q.x, z - q.z) < q.r + 9)) continue; let d = r * 0.02; for (let t = 0; t < 8; t++) d = Math.max(d, Math.abs(terrainY(x + Math.cos(t * 0.785) * 5, z + Math.sin(t * 0.785) * 5) - y)); if (d < bs) { bs = d; b = [x, y, z]; } }
    if (!b) throw new Error('kesif yeri sigmadi: ' + k + X + ',' + Z); const [x, y0, z] = b, y = y0 + Math.min(0.5, bs * 0.3); put('lm_' + k, x, y, z, 0); reserve(x, z, k === 'rune' ? 9 : 7.5); b[1] = y; clearGrass(x, z, { spring: 4.4, well: 3, rune: 6.4, dock: 3.6, titan: 2.4, tramp: 3 }[k]);
    if (k === 'well') circle(x, z, 1.95, y - 1, y + 4.5, { nocam: 1 }); if (k === 'titan') circle(x, z, 0.8, y - 1, y + 5, { nocam: 1 }); if (k === 'rune') { circle(x, z, 0.95, y - 1, y + 2.4, { nocam: 1 }); for (let i = 0; i < 8; i++) circle(x + Math.cos(i * 0.785 + 0.39) * 6.2, z - Math.sin(i * 0.785 + 0.39) * 6.2, 0.6, y - 1, y + 4, { nocam: 1 }); } if (k === 'dock') circle(x, z, 3, y - 1.5, y + 0.52, { floor: 1 }); if (k === 'spring') circle(x, z - 3.2, 1.3, y - 1, y + 2.5, { nocam: 1 });
    const n = 9; for (let i = 0; i < n; i++) { const a = i / n * 6.283 + R(), r = 8 + R() * 3.4, u = x + Math.cos(a) * r, w = z + Math.sin(a) * r; if (terrainY(u, w) < 1.2 || pathAt(u, w) > 0.1 || slopeAt(u, w) > 0.8 || !free(u, w, 0.9)) continue; P(['bush_fl', 'daisy_big', 'bush_fl', 'stone_lamp', 'daisy_big', 'tree_sakura', 'bush_fl', 'shroom_teal', 'daisy_big'][i], u, w, a, 0.75 + R() * 0.4, -0.1); reserve(u, w, 1.4); }
    lamp(x, y + 3, z, { well: '#7ae0ff', tramp: '#ff9ac0', spring: '#ffc060', titan: '#ff9ad8', rune: '#7affd0', dock: '#ffd890' }[k], 0, 26); return b;
  });
}
// Kayip petekler: tohumlu rastgelelik, her surumde ayni yerler
function hideCombs() {
  const Q = rng(4242), L = [], far = (x, z, d) => L.every(c => Math.hypot(c[0] - x, c[2] - z) > d) && !G.placePos.some(c => Math.hypot(c[0] - x, c[2] - z) < 16) && !(G.spots || []).some(c => Math.hypot(c.x - x, c.z - z) < 12);
  for (let t = 0; t < 60000 && L.length < NCOMB; t++) { const x = (Q() - 0.5) * 630 + 10, z = (Q() - 0.5) * 570 - 50, y = terrainY(x, z); if (z > 188 || y < 1.4 || y > 62 || slopeAt(x, z) > 0.6 || !free(x, z, 1.6) || LAVA.some(l => Math.hypot(x - l[0], z - l[1]) < l[2] + 6) || ZONES.some(q => !q.sky && Math.hypot(x - q.x, z - q.z) < (q.secret || q.cave ? q.r + 8 : q.need ? q.r + 3 : 0) || Math.hypot(x - q.field.x, z - q.field.z) < q.field.r + 5) || !far(x, z, t < 30000 ? 34 : 24)) continue; L.push([x, y, z]); reserve(x, z, 1.6); }
  G.combPos = L;
}

// Galaksi kitasi: ormanlar, kristal colleri, piramit, dev gezegenler, bilmece heykelleri
function galaksiSus() {
  for (const [x, z, r] of GDUZ) reserve(x, z, r + 1); for (const q of UPDRAFTS) if (q.ada) reserve(q.x, q.z, 7);
  { const x = 1262, z = 1015, y = terrainY(x, z); put('temple', x, y - 0.2, z, 0); for (let i = 0; i < 5; i++) { const w = 10 - 1.7 * i; box(x, z, w, w, 0, y - 1, y + 1.95 * (i + 1) + 0.15); } box(x, z + 7.15, 2.3, 4.0, 0, y - 1, y + 10.1, { y2: y + 0.1 }); box(x, z - 0.4, 2.6, 2.6, 0, y + 9, y + 15); G.piramit = [x, y + 9.9, z - 5.4]; G.piramit[2] = z + 2.7; lamp(x, y + 13, z + 8, '#8affea', 1, 90); for (let i = 0; i < 8; i++) { const a = i * 0.785 + 0.39, u = x + Math.cos(a) * 20, w = z + Math.sin(a) * 20; put(i % 3 ? 'column' : 'column_b', u, terrainY(u, w), w, a); circle(u, w, 0.8, y - 1, y + 5, { nocam: 1 }); if (i % 2) lamp(u, y + 5, w, '#c08aff', 1, 40); } }
  HEYKEL.forEach((q, i) => { const y = terrainY(q.x, q.z); q.y = y; put('bee_statue', q.x, y, q.z, Math.atan2(1000 - q.x, 1062 - q.z)); circle(q.x, q.z, 1.4, y - 1, y + 4.6); for (const s of [-1, 1]) { put('stone_lamp', q.x + s * 2.6, terrainY(q.x + s * 2.6, q.z), q.z, 0); lamp(q.x + s * 2.6, y + 2, q.z, '#8affea', 1, 34); } G.spots.push({ x: q.x, y, z: q.z, r: 4.6, id: 'heykel_' + q.ada, place: 1, label: () => 'Heykeli dinle', fn: () => G.heykel(q) }); });
  // taht: en yuksek doruklardan biri
  { let b = null; for (let x = 800; x < 1480; x += 4) for (let z = 660; z < 1340; z += 4) { if (Math.hypot(x - 962, z - 1222) < 125 || Math.hypot(x - 1335, z - 835) < 120 || Math.hypot(x - 1132, z - 716) < 130) continue; const y = terrainY(x, z) - slopeAt(x, z) * 14; if (!b || y > b[3]) b = [x, terrainY(x, z), z, y]; } G.tahtYer = b.slice(0, 3); reserve(b[0], b[2], 4); for (let i = 0; i < 6; i++) { const a = i * 1.047, x = b[0] + Math.cos(a) * 4.4, z = b[2] + Math.sin(a) * 4.4; put('crystal_b', x, terrainY(x, z) - 0.3, z, a, 0.8); } }
  for (const [x, y, z, s, n] of [[820, 330, 720, 7, 'planet'], [1500, 300, 1060, 4.4, 'planet'], [1190, 250, 1330, 8, 'moonlet'], [900, 270, 1330, 5, 'moonlet'], [1290, 340, 660, 6, 'moonlet']]) put(n, x, y, z, x, s);
  put('moonlet', 1300, terrainY(1300, 1100) + 2, 1100, 1, 3.4); circle(1300, 1100, 7.2, 60, terrainY(1300, 1100) + 9); reserve(1300, 1100, 9); // kratere dusmus ay
  const hep = () => [785 + R() * 710, 645 + R() * 710], cim = v => () => { let p; for (let i = 0; i < 9; i++) { p = hep(); if (v ? grassAt(...p) > 0.5 : grassAt(...p) < 0.3) return p; } return p; }, o = { ymin: DENIZ + 3, ymax: 400 };
  scatter(['tree_galaxy', 'tree_galaxy', 'shroom_teal', 'tree_galaxy'], 420, cim(1), { ...o, gap: 2.8, smin: 0.8, smax: 1.9, slope: 0.7 }); scatter(['tree_sakura', 'tree_sakura2', 'shroom_purple'], 130, cim(1), { ...o, gap: 3, smin: 0.8, smax: 1.5 });
  scatter(['crystal_p', 'crystal_b', 'crystal_p'], 260, cim(0), { ...o, gap: 1.7, smin: 0.7, smax: 2.6, slope: 1.1 }); scatter(['crystal_b', 'crystal_p'], 26, cim(0), { ...o, gap: 2.4, smin: 4, smax: 7.5, slope: 0.9, tilt: 0.12 });
  scatter(['shroom_mini', 'shroom_mini', 'bush_fl', 'crystal_b'], 420, cim(1), { ...o, gap: 0.9, smin: 0.5, smax: 1.4 }); scatter(['rock_a', 'rock_b', 'stalag'], 260, hep, { ...o, gap: 1.8, smin: 0.9, smax: 3, slope: 1.6 });
  for (let i = 0, c = 0; i < 900 && c < 46; i++) { const [x, z] = hep(), y = terrainY(x, z); if (y < DENIZ + 6) continue; if (R() < 0.5) { lamp(x, y + 3, z, ['#8affea', '#c08aff', '#ff8af0'][c % 3], 1, 46); c++; } }
}
function buildBatches() {
  G.batches = []; let inst = 0;
  for (const [k, L] of items) {
    const n = k.split('|')[0], hi = geo(n), lo = models[n + '_lod']?.geometry, small = SMALL.test(n), mat = /^(planet|moonlet)/.test(n) && L[0][1] > 200 ? (G.gokMat ||= Object.assign(makeMat(), { fog: false })) : SWAY.test(n) ? MAT_SWAY : MAT_WORLD; inst += L.length;
    const mk = g => { const m = new THREE.InstancedMesh(g, mat, L.length); L.forEach((q, i) => { const s = q[4]; _m.compose(_p.set(q[0], q[1], q[2]), _q.setFromEuler(_e.set(q[5], q[3], 0, 'YXZ')), Array.isArray(s) ? _s.set(...s) : _s.setScalar(s)); m.setMatrixAt(i, _m); }); m.castShadow = true; m.receiveShadow = true; m.computeBoundingSphere(); if (small) m.layers.set(1); m.matrixAutoUpdate = false; G.scene.add(m); return m; };
    const a = mk(hi), b = lo ? mk(lo) : null, big = /col_piramit|fener_kule|cave|planet|moonlet|isl_|temple|rock_arch|balloon|hive_base|lm_/.test(n), sp = a.boundingSphere;
    if (b) b.castShadow = false; if (/^(fern|lily|reed|shroom_mini)/.test(n)) a.castShadow = false;
    G.batches.push({ ada: ADALAR.find(q => q.id === k.split('|')[3]), a, b, c: sp.center, r: sp.radius, near: big ? 1e9 : small ? 60 : 85, far: big ? 1e9 : small ? 150 : 480 });
  }
  items.clear(); G.instCount = inst;
}
let tm = 0;
export function updateProps(dt) {
  if (G.blades) { G.blades.rotation.z += dt * 0.7 * G.windV; G.blades2.rotation.z += dt * 0.8 * G.windV; }
  if ((tm -= dt) > 0) return; tm = 0.2; const c = G.camera.position, L = G.gfx.lod;
  for (const a of ADALAR) { const d = Math.hypot(a.x - c.x, a.y - c.y, a.z - c.z), v = adaVar(G.save, a.id); if (d < 26 && !v && c.x > 700) { G.save.ada[a.id] = 1; if (a.id === 'efsane') G.adaBuldu?.(a); } const g = d < (v ? 240 : 82); if (g && !a.acik && !v && G.started) emit('adaGor', a); a.acik = g; } const gal = c.x > 700;
  for (const b of G.batches) { if (b.c.x > 700 !== gal || b.ada && !b.ada.acik) { b.a.visible = false; if (b.b) b.b.visible = false; continue; } const d = Math.hypot(b.c.x - c.x, b.c.y - c.y, b.c.z - c.z) - b.r; const v = d < b.far * L, h = !b.b || d < b.near * L; b.a.visible = v && h; if (b.b) b.b.visible = v && !h; }
  if (G.vents && G.zone?.id === 'volkan') G.smoke = true;
}
