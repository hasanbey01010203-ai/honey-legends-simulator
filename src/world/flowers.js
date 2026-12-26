// Cicek tarlalari: her tarla tek InstancedMesh; toplaninca kuculur, zamanla buyur
import * as THREE from 'three';
import { G, rng, clamp, rand, emit } from '../core/state.js';
import { geo, MAT_FLOWER, clone } from '../core/assets.js';
import { ZONES, TARLA, ADALAR } from '../data/zones.js';
import { terrainY } from './terrain.js';
import { part, burst, ring } from './fx.js';
export const SP = 1.55, fields = {};
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3(), _p = new THREE.Vector3(), c = new THREE.Color();
export function buildFlowers() {
  for (const z of [...ZONES, ...TARLA]) {
    const R = rng(z.i * 77 + 3 + (z.tarla ? 31 : 0)), F = { z, x: z.field.x, z0: z.field.z, r: z.field.r, list: [], n: Math.ceil(z.field.r / SP), dirty: new Set(), low: new Set() }; F.w = F.n * 2 + 1; F.cells = new Array(F.w * F.w).fill(null);
    for (let j = -F.n; j <= F.n; j++) for (let i = -F.n; i <= F.n; i++) {
      const x = F.x + i * SP + (R() - 0.5) * 0.7, zz = F.z0 + j * SP + (R() - 0.5) * 0.7; if (Math.hypot(x - F.x, zz - F.z0) > F.r) continue;
      const b = Math.sin(x * 0.23 + z.i) + Math.cos(zz * 0.27 + z.i * 2) + (R() - 0.5) * 1.1, el = b > 0.55 ? 1 : b < -0.6 ? 2 : 0; // ogeler: 0 gunes, 1 ciy, 2 koz -> obekler halinde
      const f = { i: F.list.length, x, z: zz, y: z.sky ? z.y : terrainY(x, zz), v: 1, d: 1, el, r: R() * 6.28, s: 0.95 + R() * 0.55, F }; F.list.push(f); F.cells[(j + F.n) * F.w + i + F.n] = f;
    }
    const m = new THREE.InstancedMesh(geo('fl_' + (z.flm || z.id)), MAT_FLOWER, F.list.length); F.m = m; m.castShadow = true; m.receiveShadow = true; m.layers.set(1);
    for (const f of F.list) { write(F, f); c.set(z.fl[f.el]).offsetHSL((R() - 0.5) * 0.02, 0, (R() - 0.5) * 0.06); m.setColorAt(f.i, c); } m.computeBoundingSphere(); m.boundingSphere.radius += 2; G.scene.add(m); fields[z.id] = F;
  }
  G.golds = []; G.fields = fields;
}
function write(F, f) { const s = f.s * (0.28 + 0.72 * f.d); _m.compose(_p.set(f.x, f.y - 0.02, f.z), _q.setFromEuler(_e.set(0, f.r, 0)), _s.set(s, s * (0.75 + 0.25 * f.d), s)); F.m.setMatrixAt(f.i, _m); }
export function fieldAt(x, z, y) { for (const k in fields) { const F = fields[k]; if (F.z.need <= Math.max(G.beeCount || 0, G.save.visited[k] ? 99 : 0) && Math.abs(x - F.x) < F.r + 3 && Math.abs(z - F.z0) < F.r + 3 && Math.hypot(x - F.x, z - F.z0) < F.r + 2 && Math.abs(y - (F.z.sky ? F.z.y : F.list[0].y)) < 9) return F; } return null; }
export function query(F, x, z, r, fn) { const i0 = Math.max(0, Math.floor((x - r - F.x) / SP + F.n)), i1 = Math.min(F.w - 1, Math.ceil((x + r - F.x) / SP + F.n)), j0 = Math.max(0, Math.floor((z - r - F.z0) / SP + F.n)), j1 = Math.min(F.w - 1, Math.ceil((z + r - F.z0) / SP + F.n)); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const f = F.cells[j * F.w + i]; if (f && (f.x - x) ** 2 + (f.z - z) ** 2 <= r * r) fn(f); } }
// Cicekten al: donen deger alinan doluluk (0..1)
export function take(f, a) { const t = Math.min(f.v, a); f.v -= t; f.F.low.add(f); return t; }
export function regrow(F, x, z, r, a = 1) { query(F, x, z, r, f => { f.v = clamp(f.v + a); F.low.add(f); }); }
export function updateFlowers(dt) {
  const rate = 0.045 * (G.stats.regen || 1) * (G.weather?.grow || 1), P = G.player.pos;
  for (const k in fields) { const F = fields[k], near = Math.hypot(P.x - F.x, P.z - F.z0) < 260 && Math.abs(P.y - F.z.y) < 130 && (!F.z.gizli || ADALAR.find(a => a.id === F.z.id).acik); F.m.visible = near; if (!F.low.size) continue;
    for (const f of F.low) { f.v = Math.min(1, f.v + rate * dt); const p = f.d; f.d += (f.v - f.d) * Math.min(1, dt * 9); if (f.v >= 1 && f.d > 0.995) { f.d = 1; F.low.delete(f); } if (near && Math.abs(p - f.d) > 0.0004 || f.d === 1) write(F, f); } if (near) F.m.instanceMatrix.needsUpdate = true; }
  // Altin cicek: ozgun mekanik
  if ((G.goldT = (G.goldT ?? 14) - dt) < 0) { G.goldT = rand(22, 40) / (G.stats.goldRate || 1); const F = fieldAt(P.x, P.z, P.y); if (F && G.golds.length < 3) spawnGold(F); }
  for (let i = G.golds.length - 1; i >= 0; i--) { const g = G.golds[i]; g.t -= dt; g.o.rotation.y += dt; const s = Math.min(1, (24 - g.t) * 2.5, g.t * 2) * (1 + Math.sin(G.time * 3) * 0.04); g.o.scale.setScalar(Math.max(0.01, s * (0.6 + 0.4 * g.hp / g.max))); if (Math.random() < dt * 12) part(g.x + rand(-1.2, 1.2), g.y + rand(1, 3), g.z + rand(-1.2, 1.2), { c: '#ffe14a', t: 'star', size: 0.5, vy: 1, sp: 0.3, life: 1, b: 2 }); if (g.t <= 0 || g.hp <= 0) { G.scene.remove(g.o); G.golds.splice(i, 1); } }
}
export function spawnGold(F, near) { const f = F.list[(Math.random() * F.list.length) | 0]; const x = near ? near.x + rand(-5, 5) : f.x, z = near ? near.z + rand(-5, 5) : f.z; const o = clone('honeyflower'); o.position.set(x, f.y, z); G.scene.add(o); const g = { x, y: f.y, z, F, t: 24, hp: 8, max: 8, o }; G.golds.push(g); ring(x, f.y, z, 6, '#ffe14a', 0.8, 2); burst(x, f.y + 2, z, 30, { c: '#ffe14a', t: 'star', sp: 5, size: 0.5, b: 2 }); emit('goldSpawn', g); return g; }
