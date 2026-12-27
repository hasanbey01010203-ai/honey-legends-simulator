// Havuzlanmis parcaciklar, halkalar, simsekler, uyarilar
import * as THREE from 'three';
import { G, rand, pick, clamp } from '../core/state.js';
import { U } from '../core/assets.js';
import { groundAt } from './physics.js';
const N = 2600, pos = new Float32Array(N * 3), col = new Float32Array(N * 4), siz = new Float32Array(N * 2), D = []; let head = 0, pts;
const cc = new THREE.Color(), cache = {}; const colr = h => (cache[h] ||= new THREE.Color(h));
const TYPE = { dot: 0, star: 1, petal: 2, streak: 3, ring: 4 };
const rings = [], bolts = [], tele = [];
export function buildFx() {
  for (let i = 0; i < N; i++) D.push({ l: 0 });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(35048)); g.setAttribute('col', new THREE.BufferAttribute(col, 4).setUsage(35048)); g.setAttribute('siz', new THREE.BufferAttribute(siz, 2).setUsage(35048));
  pts = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { sc: G.ptScale = { value: 500 }, uTime: U.time }, vertexShader: 'attribute vec4 col; attribute vec2 siz; uniform float sc; varying vec4 c; varying float t; void main(){c=col; t=siz.y; vec4 p=modelViewMatrix*vec4(position,1.); gl_PointSize=min(siz.x*sc/max(-p.z,.2),180.); gl_Position=projectionMatrix*p;}',
    fragmentShader: 'varying vec4 c; varying float t; uniform float uTime; void main(){vec2 p=gl_PointCoord*2.-1.; float r=length(p),a; if(t<.5) a=smoothstep(1.,.1,r); else if(t<1.5){float s=.06/(abs(p.x*p.y)+.05)*(1.-r); a=clamp(s,0.,1.);} else if(t<2.5){a=step(length(p*vec2(1.,1.9)+vec2(0.,p.x*.7)),.9);} else if(t<3.5) a=smoothstep(.16,.0,abs(p.x))*smoothstep(1.,.2,abs(p.y)); else a=smoothstep(.16,.0,abs(r-.8)); if(a*c.a<.01) discard; gl_FragColor=vec4(c.rgb,a*c.a);\n#include <colorspace_fragment>\n}'.replace('#include <colorspace_fragment>', '') }));
  pts.frustumCulled = false; pts.renderOrder = 5; pts.layers.set(1); G.scene.add(pts);
  const rg = new THREE.RingGeometry(0.82, 1, 48).rotateX(-Math.PI / 2);
  for (let i = 0; i < 24; i++) { const m = new THREE.Mesh(rg, new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, side: 2, toneMapped: false })); m.visible = false; m.renderOrder = 4; m.layers.set(1); G.scene.add(m); rings.push({ m, l: 0 }); }
  for (let i = 0; i < 14; i++) { const g2 = new THREE.BufferGeometry(); g2.setAttribute('position', new THREE.BufferAttribute(new Float32Array(9 * 4 * 3), 3)); const id = []; for (let k = 0; k < 8; k++) for (const o of [0, 2]) { const a = k * 4 + o; id.push(a, a + 1, a + 4, a + 1, a + 5, a + 4); } g2.setIndex(id); const m = new THREE.Mesh(g2, new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, side: 2, toneMapped: false, blending: THREE.AdditiveBlending })); m.frustumCulled = false; m.visible = false; m.layers.set(1); G.scene.add(m); bolts.push({ m, l: 0 }); }
  const cg = new THREE.CircleGeometry(1, 40).rotateX(-Math.PI / 2);
  for (let i = 0; i < 16; i++) { const m = new THREE.Mesh(cg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, uniforms: { k: { value: 0 }, c: { value: new THREE.Color('#ff3a2e') } }, vertexShader: 'varying vec2 p; void main(){p=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 p; uniform float k; uniform vec3 c; void main(){float r=length(p); float a=.18+.42*step(r,k)+.55*smoothstep(.9,.97,r); gl_FragColor=vec4(c*1.3,a*.75);}' })); m.visible = false; m.renderOrder = 3; m.layers.set(1); G.scene.add(m); tele.push({ m, l: 0 }); }
}
export function part(x, y, z, o = {}) {
  const d = D[head], i = head; head = (head + 1) % N; const s = o.sp ?? 1;
  d.x = x; d.y = y; d.z = z; d.vx = (o.vx || 0) + rand(-s, s); d.vy = (o.vy || 0) + rand(-s, s) * (o.fy ?? 1); d.vz = (o.vz || 0) + rand(-s, s); d.l = d.m = (o.life ?? 0.8) * rand(0.7, 1.2); d.g = o.g ?? 0; d.s = (o.size ?? 0.3) * rand(0.7, 1.25); d.dr = o.drag ?? 1.5; d.a = o.a ?? 1; d.tw = o.tw || 0; d.gr = o.grow || 0; d.home = o.home;
  const c = colr(Array.isArray(o.c) ? pick(o.c) : o.c || '#ffe14a'), b = o.b ?? 1.3; col[i * 4] = c.r * b; col[i * 4 + 1] = c.g * b; col[i * 4 + 2] = c.b * b; siz[i * 2 + 1] = TYPE[o.t || 'dot'];
}
export const burst = (x, y, z, n, o) => { n = Math.ceil(n * (G.gfx?.parts ?? 1)); for (let i = 0; i < n; i++) part(x, y, z, o); };
export function ring(x, y, z, r, c, life = 0.5, b = 1.4) { const q = rings.find(q => q.l <= 0) || rings[0]; q.l = q.t = life; q.r = r; q.m.position.set(x, y + 0.15, z); q.m.material.color.copy(colr(c)).multiplyScalar(b); q.m.visible = true; }
export function bolt(a, b, c = '#fff04a', w = 0.16, life = 0.28) { const q = bolts.find(q => q.l <= 0) || bolts[0], p = q.m.geometry.attributes.position; for (let k = 0; k < 9; k++) { const t = k / 8, j = k && k < 8 ? 0.55 : 0, x = a.x + (b.x - a.x) * t + rand(-j, j), y = a.y + (b.y - a.y) * t + rand(-j, j), z = a.z + (b.z - a.z) * t + rand(-j, j); p.setXYZ(k * 4, x - w, y, z); p.setXYZ(k * 4 + 1, x + w, y, z); p.setXYZ(k * 4 + 2, x, y - w, z); p.setXYZ(k * 4 + 3, x, y + w, z); } p.needsUpdate = true; q.l = q.t = life; q.m.material.color.copy(colr(c)).multiplyScalar(2.2); q.m.visible = true; }
export function telegraph(x, y, z, r, time, c = '#ff3a2e') { const q = tele.find(q => q.l <= 0) || tele[0]; q.l = q.t = time; q.m.position.set(x, y + 0.12, z); q.m.scale.setScalar(r); q.m.material.uniforms.c.value.copy(colr(c)); q.m.visible = true; return q; }

const AMB = { pollen: { c: ['#ffe88a', '#fff6c8'], t: 'dot', size: 0.16, vy: 0.25, sp: 0.4, life: 5 }, spore: { c: ['#8affdc', '#c88aff'], t: 'dot', size: 0.2, vy: 0.4, sp: 0.35, life: 5, b: 1.8 }, petal: { c: ['#ffb0cc', '#ffe0ec', '#ff8fb5'], t: 'petal', size: 0.24, vy: -0.9, vx: 1.2, sp: 0.5, life: 6, b: 1 }, spark: { c: ['#c98bff', '#8affea', '#fff'], t: 'star', size: 0.35, vy: 0.2, sp: 0.2, life: 3, b: 1.7 }, snow: { c: ['#ffffff'], t: 'dot', size: 0.17, vy: -1.8, vx: 0.7, sp: 0.5, life: 6, b: 1.1 }, ember: { c: ['#ff8a2e', '#ffd04a', '#ff4a1f'], t: 'dot', size: 0.17, vy: 1.4, vx: 0.4, sp: 0.7, life: 4, b: 2.4 }, fire: { c: ['#c8ff7a', '#7affd0'], t: 'dot', size: 0.22, vy: 0.1, sp: 0.6, life: 5, b: 2.2 }, star: { c: ['#ffe88a', '#8affea', '#ff8af0'], t: 'star', size: 0.42, vy: 0.12, sp: 0.2, life: 4, b: 2 } };
let acc = 0, wacc = 0;
export function updateFx(dt) {
  const P = G.player.pos, q = G.gfx.parts;
  acc += dt * 26 * q; const A = AMB[G.zone?.amb || 'pollen'], ng = G.night > 0.6 && G.zone && !G.zone.cave && !G.zone.sky && G.zone.id !== 'buz' && G.zone.id !== 'volkan';
  while (acc > 1) { acc--; const x = P.x + rand(-24, 24), z = P.z + rand(-24, 24); const o = ng && Math.random() < 0.5 ? AMB.fire : A; part(x, P.y + (o.vy < -0.5 ? rand(4, 13) : rand(0.3, 6)), z, { ...o, g: 0, drag: 0, tw: 1, a: 0.85 }); }
  const w = G.weather; if (w?.rain && !(G.amb.cave > 0.5) && P.x < 700) { wacc += dt * 420 * w.rain * q; const sn = w.snow || G.zone?.id === 'buz'; while (wacc > 1) { wacc--; part(P.x + rand(-20, 20), P.y + rand(7, 15), P.z + rand(-20, 20), sn ? { ...AMB.snow, size: w.snow ? 0.34 : 0.17, vy: -6, drag: 0, life: 2 } : { c: w.honey ? '#ffc83a' : '#a8d8ff', t: 'streak', size: 0.75, vy: -26, vx: 3, sp: 0.2, life: 0.55, drag: 0, a: 0.55, b: 1 }); } }
  for (let i = 0; i < N; i++) {
    const d = D[i]; if (d.l <= 0) { if (siz[i * 2]) siz[i * 2] = 0; continue; } d.l -= dt; const k = Math.exp(-d.dr * dt); d.vx *= k; d.vy = d.vy * k - d.g * dt; d.vz *= k;
    if (d.home) { const f = 1 - d.l / d.m, h = d.home; d.vx += (h.x - d.x) * f * dt * 60; d.vy += (h.y + 1.2 - d.y) * f * dt * 60; d.vz += (h.z - d.z) * f * dt * 60; }
    if (d.tw) { d.vx += Math.sin(G.time * 2 + i) * dt * 0.8; d.vz += Math.cos(G.time * 1.7 + i) * dt * 0.8; }
    d.x += d.vx * dt; d.y += d.vy * dt; d.z += d.vz * dt; const f = clamp(d.l / d.m); pos[i * 3] = d.x; pos[i * 3 + 1] = d.y; pos[i * 3 + 2] = d.z; col[i * 4 + 3] = d.a * Math.min(1, f * 3, (1 - f) * 8 + (d.tw ? 0 : 1)); siz[i * 2] = d.l <= 0 ? 0 : d.s * (d.gr ? 1 + (1 - f) * d.gr : 0.4 + 0.6 * f);
  }
  const at = pts.geometry.attributes; at.position.needsUpdate = at.col.needsUpdate = at.siz.needsUpdate = true;
  for (const r of rings) if (r.l > 0) { r.l -= dt; const f = 1 - r.l / r.t; r.m.scale.setScalar(Math.max(0.01, r.r * (1 - (1 - f) ** 3))); r.m.material.opacity = 1 - f; if (r.l <= 0) r.m.visible = false; }
  for (const b of bolts) if (b.l > 0) { b.l -= dt; b.m.material.opacity = (b.l / b.t) * (Math.random() * 0.4 + 0.6); if (b.l <= 0) b.m.visible = false; }
  for (const b of tele) if (b.l > 0) { b.l -= dt; b.m.material.uniforms.k.value = 1 - b.l / b.t; if (b.l <= 0) b.m.visible = false; }
}
