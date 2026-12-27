import * as THREE from 'three';
import { G, clamp, lerp, damp, angDamp, rand, emit, smooth } from '../core/state.js';
import { clone, models, MAT, makeMat, U } from '../core/assets.js';
import { inp, readMove } from '../core/input.js';
import { groundAt, collide, blocked, inCave } from '../world/physics.js';
import { terrainY, LAVA, DENIZ } from '../world/terrain.js';
import { UPDRAFTS, ZONES, ZBY } from '../data/zones.js';
import { part, burst, ring } from '../world/fx.js';
import { sfx } from '../core/audio.js';
import { TOOLS } from '../data/equipment.js';

export const HIP = 0.86, NK = 1.74, SHX = 0.63, SHY = 1.6;
export class Rig { // eklemli blok karakter (oyuncu + NPC)
  constructor(id, mat) {
    this.g = new THREE.Group(); this.b = new THREE.Group(); this.g.add(this.b); const s = clone(id, mat), p = {}; for (const c of [...s.children]) { p[c.name.replace(id + '_', '')] = c; }
    this.t = p.torso; this.h = p.head; this.aL = p.armL; this.aR = p.armR; this.lL = p.legL; this.lR = p.legR; this.b.add(this.t, this.h, this.aL, this.aR, this.lL, this.lR); this.ph = Math.random() * 6; this.sw = 0;
  }
  // st: speed(0..1.6), air, vy, collect(0..1), glide, swim
  anim(dt, st) {
    const v = st.speed || 0, run = smooth(0.7, 1.2, v); this.ph += dt * (6 + v * 7.5) * (v > 0.05 ? 1 : 0); const s = Math.sin(this.ph), am = lerp(0.62, 1.15, run) * Math.min(1, v * 1.8), k = 14, i = Math.sin(G.time * 2 + this.g.id);
    let lL = s * am, lR = -s * am, aL = -s * am * 0.95, aR = s * am * 0.95, aLz = 0.06 + run * 0.12, aRz = -aLz, by = Math.abs(Math.cos(this.ph)) * 0.09 * Math.min(1, v * 1.4) + (v < 0.05 ? i * 0.018 : 0), tx = run * 0.2, hx = -run * 0.12 + (v < 0.05 ? i * 0.02 : 0), bz = s * 0.04 * Math.min(1, v);
    if (st.air) { const u = st.vy > 0; lL = u ? 0.5 : 0.3; lR = u ? -0.35 : -0.5; aL = u ? -2.5 : -1.1 + s * 0.1; aR = u ? -2.3 : -1.1; aLz = u ? 0.2 : 0.9; aRz = -aLz; tx = u ? -0.08 : 0.1; by = 0; }
    if (st.glide) { aL = aR = -Math.PI * 0.94; aLz = -0.12; aRz = 0.12; lL = 0.35 + i * 0.08; lR = 0.2 - i * 0.08; tx = 0.32; hx = -0.25; }
    if (st.swim) { aL = Math.sin(G.time * 5) * 1.1 - 1.4; aR = -Math.sin(G.time * 5) * 1.1 - 1.4; lL = Math.sin(G.time * 8) * 0.5; lR = -lL; tx = 0.35 * Math.min(1, v * 2); }
    if (st.collect > 0) { const c = 1 - st.collect, w = c < 0.35 ? c / 0.35 : 1 - (c - 0.35) / 0.65; this.sw = 1; aR = lerp(-2.7, -0.35, c < 0.3 ? 0 : smooth(0.3, 0.62, c)); aRz = lerp(-0.45, 0.4, smooth(0.25, 0.7, c)); tx += lerp(-0.12, 0.3, smooth(0.28, 0.6, c)) * w; hx += 0.12; this.t.rotation.y = damp(this.t.rotation.y, lerp(-0.35, 0.35, smooth(0.2, 0.7, c)), 24, dt); } else this.t.rotation.y = damp(this.t.rotation.y, bz * 1.5, 12, dt);
    if (st.wave) { aR = -2.7; aRz = -0.35 + Math.sin(G.time * 9) * 0.35; }
    const R = (o, x, z = 0, q = k) => { o.rotation.x = damp(o.rotation.x, x, q, dt); o.rotation.z = damp(o.rotation.z, z, q, dt); };
    R(this.lL, lL); R(this.lR, lR); R(this.aL, aL, aLz); R(this.aR, aR, aRz, st.collect > 0 ? 34 : k); R(this.t, tx * 0.6, 0); R(this.h, hx, 0); this.b.rotation.x = damp(this.b.rotation.x, tx * 0.5, 10, dt); this.b.rotation.z = damp(this.b.rotation.z, st.lean || 0, 8, dt); this.b.position.y = damp(this.b.position.y, by, 20, dt);
  }
}
export function buildPlayer() {
  const mat = makeMat(); const r = new Rig('player', mat); G.scene.add(r.g); r.g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  const sp = ZONES[0].spawn, s = G.save.pos; const p = { rig: r, mat, pos: new THREE.Vector3(sp[0], 6, sp[1]), vel: new THREE.Vector3(), yaw: 0, face: Math.PI, pitch: 0.36, dist: 13, cd: 13, air: 0, jumps: 0, swing: 0, hp: 100, st: {}, inv: 0, eq: {}, dash: 0, coy: 0 };
  if (s && isFinite(s[0] + s[1] + s[2])) p.pos.set(s[0], s[1] + 0.3, s[2]); if (s && s[3] !== undefined) p.yaw = s[3];
  p.glider = new THREE.Group(); p.glider.position.y = 2.75; p.glider.visible = false; r.g.add(p.glider); kanatYeri(p); G.player = p; U.playerPos.value = p.pos; dress(); return p;
}
const kanatYeri = p => { p.wL = new THREE.Group(); p.wR = new THREE.Group(); p.wR.scale.x = -1; for (const w of [p.wL, p.wR]) { w.position.set(w === p.wL ? 0.12 : -0.12, 0.62, -0.34); p.rig.t.add(w); } };
// Online arkadas: ayni karakter, kendi ekipmaniyla
export function yabanci(e) { const mat = makeMat(), r = new Rig('player', mat), p = { rig: r, mat, eq: {}, st: {}, glider: new THREE.Group() }; p.glider.position.y = 2.75; p.glider.visible = false; r.g.add(p.glider); kanatYeri(p); r.g.traverse(o => { if (o.isMesh) o.castShadow = true; }); dress(p, e); return p; }
// Ekipman gorunumu
export function dress(p = G.player, e = G.save.eq) {
  const r = p.rig, bag = e === G.save.eq && G.save.tlz?.canta ? 99 : e.bag, set = (k, n, par, f) => { if (p.eq[k]?.n === n) return; p.eq[k]?.o.forEach(o => o.removeFromParent()); p.eq[k] = { n, o: [] }; if (!n) return; for (const [m, q, fn] of par) { const o = clone(m, k === 'wing' ? undefined : p.mat); o.position.set(0, 0, 0); fn?.(o); q.add(o); p.eq[k].o.push(o); } };
  set('tool', 'tool_' + e.tool, [['tool_' + e.tool, r.aR, o => { o.position.set(0, -0.72, 0.08); o.rotation.x = Math.PI / 2 - 0.25; }]]);
  set('bag', 'bag_' + bag, [['bag_' + bag, r.t, o => o.position.set(0, 0.44, -0.24)]]);
  set('mask', e.mask >= 0 ? 'mask_' + e.mask : '', [['mask_' + e.mask, r.h]]);
  set('boot', e.boot >= 0 ? 'boot_' + e.boot : '', [['boot_' + e.boot, r.lL], ['boot_' + e.boot, r.lR]]);
  set('armor', e.armor >= 0 ? 'armor_' + e.armor : '', [[`armor_${e.armor}_t`, r.t], [`armor_${e.armor}_s`, r.aL], [`armor_${e.armor}_s`, r.aR, o => (o.rotation.y = Math.PI)]]);
  set('wing', e.wing >= 0 ? 'wing_' + e.wing : '', [['wing_' + e.wing, p.wL], ['wing_' + e.wing, p.wR]]);
  set('glider', e.glider >= 0 ? 'glider_' + e.glider : '', [['glider_' + e.glider, p.glider]]);
}
const v3 = new THREE.Vector3(), q3 = { x: 0, y: 0, z: 0 };
export function teleport(x, z, y) { const p = G.player; p.gs = p.gs2 = null; p.pos.set(x, (y ?? groundAt(x, z, 60, 200)) + 0.4, z); if (y === undefined) p.pos.y = Math.max(terrainY(x, z), 0) + 0.4; p.vel.set(0, 0, 0); burst(p.pos.x, p.pos.y + 1, p.pos.z, 40, { c: ['#8affea', '#ffe14a', '#fff'], t: 'star', sp: 4, size: 0.5, b: 2 }); ring(p.pos.x, p.pos.y, p.pos.z, 5, '#8affea', 0.6, 2); sfx('warp'); G.camSnap = true; emit('teleport'); }
export function toZone(z) { teleport(z.spawn[0], z.spawn[1], z.sky ? z.spawn[2] : undefined); G.player.yaw = Math.atan2(-(z.field.x - z.spawn[0]), -(z.field.z - z.spawn[1])); }
export function damage(n, from, kb = 9) { const p = G.player; if (p.inv > 0 || p.dead) return; n = Math.max(1, n * 1.15 * (1 - (G.stats.armor || 0))); p.hp -= n; p.inv = 0.6; if (G.boss) G.boss.hits++; G.hurt = 0.85; G.shake = Math.max(G.shake || 0, 0.35); sfx('hurt'); emit('float', { x: p.pos.x, y: p.pos.y + 2.8, z: p.pos.z, t: '-' + Math.ceil(n), c: '#ff5a5a' }); if (from) { v3.set(p.pos.x - from.x, 0, p.pos.z - from.z).normalize(); p.vel.x += v3.x * kb; p.vel.z += v3.z * kb; p.vel.y = Math.max(p.vel.y, 5); } if (p.hp <= 0) { p.dead = 2; emit('death'); } }

export function updatePlayer(dt) {
  const p = G.player, S = G.stats, v = p.vel, P = p.pos; readMove(); G.autoMove?.(inp, -Math.sin(p.yaw), -Math.cos(p.yaw)); if (G.uiOpen || p.dead || !G.started) { inp.mx = inp.my = 0; inp.jumpEdge = false; }
  if (p.dead) { p.dead -= dt; p.rig.b.rotation.x = damp(p.rig.b.rotation.x, -1.5, 8, dt); if (p.dead <= 0) { p.dead = 0; p.hp = S.hp; p.inv = 2; const z = G.zone || ZONES[0]; toZone(z.need <= G.beeCount ? z : ZONES[0]); emit('respawn'); } G.camera && camera(dt); return; }
  p.inv = Math.max(0, p.inv - dt); G.hurt = Math.max(0, (G.hurt || 0) - dt * 2); p.hurtT = (p.hurtT || 0) + dt; p.hp = Math.min(S.hp, p.hp + dt * S.hpRegen * S.hp); p.mat.userData.hit.value = p.inv > 0.35 ? 0.5 : 0;
  const cx = -Math.sin(p.yaw), cz = -Math.cos(p.yaw), dx = cx * inp.my - cz * inp.mx, dz = cz * inp.my + cx * inp.mx, mv = Math.min(1, Math.hypot(dx, dz));
  const gy0 = groundAt(P.x, P.z, P.y), swim = gy0 < -1.1 && P.y < -0.55 && P.x < 700; const run = inp.running ? 1.62 : 1; let sp = S.speed * run * (swim ? 0.62 : 1) * (p.st.glide ? 1.25 : 1);
  if (p.slow > 0) { p.slow -= dt; sp *= 0.45; }
  const acc = p.air > 0.05 ? 4.5 : 13; v.x = damp(v.x, dx * sp, acc, dt); v.z = damp(v.z, dz * sp, acc, dt);
  if (mv > 0.1) p.face = angDamp(p.face, Math.atan2(dx, dz), 13, dt); else if (p.swing > 0 && !inp.touch) p.face = angDamp(p.face, Math.atan2(cx, cz), 9, dt);
  // atilma (Q)
  p.dashCd = Math.max(0, (p.dashCd || 0) - dt); if (p.dash > 0) { p.dash -= dt; const f = S.dash; v.x = Math.sin(p.face) * f; v.z = Math.cos(p.face) * f; v.y = Math.max(v.y, 0); part(P.x, P.y + 1, P.z, { c: ['#ffe14a', '#fff'], t: 'dot', size: 0.7, sp: 0.8, life: 0.4 }); }
  // ziplama, cift ziplama (kanat), planor
  const ground = p.air < 0.12 || swim; if (inp.jumpEdge) { if (ground && !p.jl) { v.y = S.jump; p.air = 1; p.jl = 0.18; p.jumps = 0; sfx('jump'); burst(P.x, P.y, P.z, 8, { c: '#fff', sp: 2, size: 0.35, life: 0.4, fy: 0.3, b: 0.9 }); emit('jump'); } else if (p.jumps < S.airJumps) { p.jumps++; v.y = S.jump * 0.95; sfx('flap'); p.flap = 0.4; burst(P.x, P.y + 0.6, P.z, 16, { c: ['#fff', '#ffe88a', '#8ae8ff'], t: 'star', sp: 3, size: 0.4, b: 1.8 }); } inp.jumpEdge = false; }
  p.jl = Math.max(0, (p.jl || 0) - dt); if (p.flap > 0) p.flap -= dt;
  const glide = inp.jump && v.y < 1 && p.air > 0.28 && G.save.eq.glider >= 0 && !swim; if (glide && !p.st.glide) sfx('flap'); p.st.glide = glide;
  v.y -= (glide ? 9 : v.y > 0 ? 30 : 37) * dt; if (glide) v.y = Math.max(v.y, -2.6); v.y = Math.max(v.y, -48);
  for (const q of UPDRAFTS) if (Math.hypot(P.x - q.x, P.z - q.z) < q.r && P.y < q.top) { if (G.beeCount < q.need) { if (q.ada && !(G.akT > G.time)) { G.akT = G.time + 4; emit('toast', `Bu hava akımı ${q.need} arı istiyor (sende ${G.beeCount})`); } continue; }  v.y = damp(v.y, 26, 5, dt); p.air = 1; p.inv = Math.max(p.inv, 0.1); if (Math.random() < dt * 30) part(P.x + rand(-2, 2), P.y, P.z + rand(-2, 2), { c: '#c8f0ff', t: 'streak', size: 1, vy: 14, life: 0.6 }); }
  if (swim) { v.y = damp(v.y, (-1.05 - P.y) * 5, 9, dt); if (p.jl > 0) v.y = S.jump; p.air = 0; if (mv > 0.1 && Math.random() < dt * 9) ring(P.x, -0.1, P.z, 1.6, '#e8fbff', 0.9, 1); }
  // hareket + carpisma (alt adimlar)
  const steps = Math.max(1, Math.ceil(Math.hypot(v.x, v.y, v.z) * dt / 0.4)), h = dt / steps; let gy = gy0; const wasAir = p.air > 0.2, vy0 = v.y;
  for (let i = 0; i < steps; i++) {
    const ox = P.x, oz = P.z; q3.x = P.x + v.x * h; q3.z = P.z + v.z * h; q3.y = P.y;
    const ty = terrainY(q3.x, q3.z), l = Math.hypot(q3.x - ox, q3.z - oz); if (ty > P.y + 0.05 && l > 1e-5) { const e = 0.5, ax = q3.x + (v.x / (l / h)) * e, az = q3.z + (v.z / (l / h)) * e, sl = (terrainY(ax, az) - terrainY(ox, oz)) / (l + e); if (sl > 1.35 && ty > P.y + 0.02) { const gx = terrainY(ox + 0.5, oz) - terrainY(ox - 0.5, oz), gz = terrainY(ox, oz + 0.5) - terrainY(ox, oz - 0.5), gl = Math.hypot(gx, gz) || 1, d = (v.x * gx + v.z * gz) / gl; if (d > 0) { q3.x -= ((gx / gl) * d) * h * 1.05; q3.z -= ((gz / gl) * d) * h * 1.05; } if (terrainY(q3.x, q3.z) > P.y + 0.35) { q3.x = ox; q3.z = oz; } } }
    collide(q3, 0.48, 2.3); P.x = q3.x; P.z = q3.z; P.y += v.y * h; gy = groundAt(P.x, P.z, P.y - v.y * h, v.y > 0 ? 0.3 : 0.75);
    if (P.y <= gy) { P.y = gy; if (v.y < 0) v.y = 0; } else if (!swim && p.air < 0.1 && v.y <= 0 && P.y - gy < 0.55) P.y = gy;
  }
  const on = P.y - gy < 0.06; if (on) { if (wasAir && vy0 < -9) { sfx('land'); burst(P.x, P.y, P.z, 10, { c: '#fff8e0', sp: 2.6, size: 0.4, life: 0.45, fy: 0.2, b: 0.9 }); if (vy0 < -30) G.shake = 0.2; } p.air = 0; p.jumps = 0; } else if (!swim) p.air += dt;
  if (P.x > 700) { if (on && P.y > DENIZ + 0.4 && !p.dead && !((p.gst = (p.gst || 0) - dt) > 0)) { p.gst = 0.8; p.gs = [p.gs2 || [P.x, P.y, P.z], p.gs2 = [P.x, P.y, P.z]][0]; } if (P.y < DENIZ - 1.4) { const q = p.gs || ZBY.galaksi.spawn.slice(0, 1).concat(100, 1062); burst(P.x, DENIZ, P.z, 30, { c: ['#8affea', '#c08aff'], t: 'star', sp: 4, vy: 6, g: 9, size: 0.5, b: 2 }); teleport(q[0], q[2], q[1]); emit('toast', 'Yıldız denizine düştün, kıyıya alındın.'); } }
  else if (P.y < -30) { toZone(ZONES[0]); emit('toast', 'Boşluğa düştün, güvenli noktaya alındın.'); }
  for (const L of LAVA) if (P.y < (L[3] ?? 27.1) + 0.25 && Math.hypot(P.x - L[0], P.z - L[1]) < L[2]) { damage(12, { x: L[0], z: L[1] }, -14); v.y = 11; p.air = 1; }
  // animasyon
  const hs = Math.hypot(v.x, v.z); p.swing = Math.max(0, p.swing - dt / Math.max(0.12, p.swingT || 0.4)); p.moving = hs; const st = p.st; st.speed = hs / 9; st.air = p.air > 0.12 && !swim; st.vy = v.y; st.collect = p.swing; st.swim = swim; st.lean = 0;
  p.rig.anim(dt, st); p.rig.g.position.copy(P); p.rig.g.rotation.y = p.face; p.glider.visible = !!glide; if (glide) p.glider.rotation.z = Math.sin(G.time * 2) * 0.06;
  const w = p.flap > 0 ? Math.sin(p.flap * 32) * 0.9 : Math.sin(G.time * 2.4) * 0.12 + (st.air ? 0.25 : 0); p.wL.rotation.y = 0.42 - w * 0.7; p.wR.rotation.y = -0.42 + w * 0.7;
  if (hs > 3 && on && (p.step = (p.step || 0) + hs * dt) > 3) { p.step = 0; if (hs > 11) part(P.x, P.y + 0.1, P.z, { c: '#f4e4c0', size: 0.5, sp: 0.6, life: 0.5, vy: 0.8, b: 0.8, a: 0.6 }); sfx('step'); }
  camera(dt);
}
const head = new THREE.Vector3(), dirv = new THREE.Vector3();
export function camera(dt) {
  const p = G.player, c = G.camera, s = G.save.set.sens * 0.0042; if (!G.uiOpen) { p.yaw -= inp.dx * s; p.pitch = clamp(p.pitch + inp.dy * s * (G.save.set.invY ? -1 : 1), -0.55, 1.42); if (inp.zoom) G.save.set.uzak = clamp((G.save.set.uzak || 13) + inp.zoom * 1.4, 3.2, 26); } p.dist = clamp(+G.save.set.uzak || 13, 3.2, 26); inp.dx = inp.dy = inp.zoom = 0;
  head.set(p.pos.x, p.pos.y + 2.15 - (p.st.swim ? 0.4 : 0), p.pos.z); const cp = Math.cos(p.pitch); dirv.set(Math.sin(p.yaw) * cp, Math.sin(p.pitch), Math.cos(p.yaw) * cp);
  let d = p.dist; const cave = inCave(p.pos.x, p.pos.y, p.pos.z), n = 26; for (let i = 1; i <= n; i++) { const t = (i / n) * p.dist; if (t > 0.6 && blocked(head.x + dirv.x * t, head.y + dirv.y * t, head.z + dirv.z * t, cave)) { d = Math.max(0.35, t - 0.45 - p.dist / n); break; } }
  p.cd = d < p.cd ? damp(p.cd, d, 28, dt) : damp(p.cd, d, 5, dt); if (G.camSnap) { p.cd = d; G.camSnap = false; } if (p.cd > d + 0.6) p.cd = d + 0.6;
  c.position.copy(head).addScaledVector(dirv, p.cd); c.position.y = Math.max(c.position.y, terrainY(c.position.x, c.position.z) + 0.3, p.st.swim ? 0.3 : -1e3);
  if (G.shake > 0) { G.shake = Math.max(0, G.shake - dt); const k = G.shake * 0.5; c.position.x += rand(-k, k); c.position.y += rand(-k, k); } c.lookAt(head);
  p.rig.g.visible = p.cd > 1.5; const fov = (c.aspect < 1 ? 74 : 66) + clamp(p.moving - 12, 0, 14) * 0.5; if (Math.abs(c.fov - fov) > 0.05) { c.fov = damp(c.fov, fov, 5, dt); c.updateProjectionMatrix(); }
}
