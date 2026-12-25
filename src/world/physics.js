// Carpisma: her cisim bir "kati" (daire ya da donuk kutu) + ust yuzey + alt yuzey
import { terrainY } from './terrain.js';
import { clamp, lerp } from '../core/state.js';
import { ZBY } from '../data/zones.js';
const CS = 14, grid = new Map(), key = (i, j) => i * 4096 + j;
export const solids = [];
export function addSolid(s) {
  if (s.rot !== undefined) { s.c = Math.cos(s.rot); s.s = Math.sin(s.rot); s.br = Math.hypot(s.hx, s.hz); } else s.br = s.r;
  solids.push(s); s.id = solids.length;
  for (let i = Math.floor((s.x - s.br - 1) / CS); i <= Math.floor((s.x + s.br + 1) / CS); i++) for (let j = Math.floor((s.z - s.br - 1) / CS); j <= Math.floor((s.z + s.br + 1) / CS); j++) { const k = key(i, j); (grid.get(k) || grid.set(k, []).get(k)).push(s); }
  return s;
}
export const near = (x, z) => grid.get(key(Math.floor(x / CS), Math.floor(z / CS))) || [];
export const circle = (x, z, r, y0, y1, o) => addSolid({ x, z, r, y0, y1, ...o });
export const box = (x, z, hx, hz, rot, y0, y1, o) => addSolid({ x, z, hx, hz, rot, y0, y1, ...o });
const loc = (s, x, z) => { const dx = x - s.x, dz = z - s.z; return [dx * s.c - dz * s.s, dx * s.s + dz * s.c]; };
const topY = (s, lz) => (s.y2 !== undefined ? lerp(s.y1, s.y2, clamp((lz + s.hz) / (2 * s.hz))) : s.y1);
const inside = (s, x, z, m = 0) => { if (s.rot === undefined) return (x - s.x) ** 2 + (z - s.z) ** 2 < (s.r + m) ** 2 ? 0 : null; const [a, b] = loc(s, x, z); return Math.abs(a) < s.hx + m && Math.abs(b) < s.hz + m ? b : null; };

export function groundAt(x, z, y, step = 0.75) {
  let g = terrainY(x, z), hit = null;
  for (const s of near(x, z)) { if (s.off) continue; const l = inside(s, x, z, s.wall ? -0.05 : 0.1); if (l === null) continue; const t = topY(s, l); if (t <= y + step && t > g) { g = t; hit = s; } }
  groundAt.hit = hit; return g;
}
// Yatay itme: p {x,y,z}
export function collide(p, r, h) {
  let bump = null;
  for (const s of near(p.x, p.z)) {
    if (s.off || s.floor) continue; const l = inside(s, p.x, p.z, r); if (l === null) continue;
    const t = topY(s, l); if (p.y >= t - 0.72 || p.y + h < s.y0) continue; bump = s;
    if (s.rot === undefined) { let dx = p.x - s.x, dz = p.z - s.z, d = Math.hypot(dx, dz) || 0.01; const q = s.r + r; p.x = s.x + (dx / d) * q; p.z = s.z + (dz / d) * q; }
    else { let [a, b] = loc(s, p.x, p.z); const ox = s.hx + r - Math.abs(a), oz = s.hz + r - Math.abs(b); if (ox < oz) a += Math.sign(a) * ox; else b += Math.sign(b) * oz; p.x = s.x + a * s.c + b * s.s; p.z = s.z - a * s.s + b * s.c; }
  }
  const c = ZBY.kristal, dx = p.x - c.x, dz = p.z - c.z, d = Math.hypot(dx, dz); // magara duvari
  if (d > 30 && d < 48 && p.y < 32) { const gate = dx > 0 && Math.abs(dz) < 5.4; if (!gate) { const t = d < 40.5 ? 36 : 45.5; if (d < 40.5 ? d > t - r : d < t + r) { p.x = c.x + (dx / d) * (d < 40.5 ? t - r : t + r); p.z = c.z + (dz / d) * (d < 40.5 ? t - r : t + r); } } }
  return bump;
}
export const inCave = (x, y, z) => { const c = ZBY.kristal; return Math.hypot((x - c.x) / 38, (z - c.z) / 38, Math.max(0, y) / 25) < 1; };
export function blocked(x, y, z, cave) {
  if (terrainY(x, z) > y - 0.35) return true;
  if (cave && Math.hypot((x - ZBY.kristal.x) / 35, (z - ZBY.kristal.z) / 35, (y - 1) / 20.5) > 1 && !(x > ZBY.kristal.x + 30 && Math.abs(z - ZBY.kristal.z) < 5 && y < 10)) return true;
  if (!cave && inCave(x, y, z)) return true;
  for (const s of near(x, z)) { if (s.off || s.nocam) continue; const l = inside(s, x, z, 0.25); if (l !== null && y > s.y0 - 0.2 && y < topY(s, l) + 0.25) return true; }
  return false;
}
