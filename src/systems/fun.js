import { alevle, balonYap } from '../world/balon.js';
// Sikilmayi onleyen katman: kesif yerleri, kayip petekler, tarla olaylari, bitmeyen gorevler
import { BOSS } from '../data/bosses.js';
import * as THREE from 'three';
import { G, rand, pick, clamp, damp, emit, on, fmt } from '../core/state.js';
import { clone, geo, makeMat, MAT_TINT } from '../core/assets.js';
import { inp } from '../core/input.js';
import { SIRALI, ZONES, ZBY } from '../data/zones.js';
import { EGGS } from '../data/bees.js';
import { PLACES, PDESC, NCOMB } from '../data/places.js';
import { groundAt } from '../world/physics.js';
import { terrainY } from '../world/terrain.js';
import { fieldAt, regrow } from '../world/flowers.js';
import { part, burst, ring } from '../world/fx.js';
import { addHoney, addPollen, addBuff, income, prog, xp, save, spend } from './progress.js';
import { dropOrbs } from './world.js';
import { sfx } from '../core/audio.js';

const now = () => G.save.st.time, best = () => SIRALI.reduce((m, z) => (G.save.visited[z.id] ? z : m), ZONES[0]);
const bal = (k, min = 120) => { const h = Math.max(min, income() * k); addHoney(h, true); return `${fmt(h)} bal`; };
const treat = n => { G.save.treats += n; return `${n} kurabiye`; };
const egg = (extra = 0) => { const i = clamp(Math.floor((best().i + extra) / 3), 0, 4); G.save.eggs[i]++; return EGGS[i].name; };
const say = (x, y, z, t, c = '#ffe14a') => emit('float', { x, y, z, t, c, s: 1.6, slow: 1 });

// ---- Kesif yerleri
const PL = []; G.places = PL; const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3(), _p = new THREE.Vector3(), _c = new THREE.Color(); let combM;
const CD = { well: 100, spring: 200, titan: 240, rune: 360, tramp: 45 }, ready = o => (G.save.lm[o.i] || 0) <= now(), wait = o => (G.save.lm[o.i] = now() + CD[o.k]), left = o => Math.ceil(G.save.lm[o.i] - now());
const RC = ['#ff6a6a', '#ffd84a', '#5ad0ff', '#7be05f'];
export function buildFun() {
  PLACES.forEach(([k, n], i) => {
    const [x, y, z] = G.placePos[i], o = { i, k, n, x, y, z }; PL.push(o); if (k === 'tramp') { o.sp = 0; return; }
    if (k === 'dock') { o.b = balonYap(o.i % 7); o.b.position.set(x, y - 1.05, z); o.b.scale.setScalar(1); G.scene.add(o.b); }
    if (k === 'rune') { o.pads = RC.map((c, j) => { const a = j * Math.PI / 2 + Math.PI / 4, m = clone('lm_pad', makeMat()); m.position.set(x + Math.cos(a) * 3.9, y + 0.14, z + Math.sin(a) * 3.9); m.material.color.set(c).multiplyScalar(0.55); G.scene.add(m); return { m, c: new THREE.Color(c), g: 0 }; }); }
    G.spots.push({ x, y: k === 'dock' ? y + 0.5 : y, z, r: k === 'rune' ? 2.6 : k === 'spring' ? 4 : 4.4, id: 'lm_' + i, place: 1, label: () => label(o), fn: () => use(o) });
  });
  combM = new THREE.InstancedMesh(geo('lost_comb'), makeMat(), NCOMB); combM.frustumCulled = false; G.scene.add(combM); G.combPos.forEach((_, i) => combM.setMatrixAt(i, _m.makeScale(0, 0, 0)));
}
function label(o) {
  if (G.ride) return null; const w = !ready(o); if (o.k === 'dock') return `Balona bin: ${nextDock(o).n}`; if (o.pz) return o.pz.show ? 'Sırayı izle...' : 'Taşlara aynı sırayla bas!';
  if (w) return `${o.n}: ${left(o)} sn sonra`; return { well: `Dilek tut (${fmt(wish())} bal)`, spring: 'Bal kaplıcasında dinlen', titan: 'Titan Çiçeğine dokun', rune: 'Taş bilmecesini başlat' }[o.k];
}
const wish = () => Math.max(20, Math.round(income() * 4)), docks = () => PL.filter(o => o.k === 'dock'), nextDock = o => { const d = docks(); return d[(d.indexOf(o) + 1) % d.length]; };
function use(o) {
  const { x, y, z } = o; if (G.ride || G.race || o.pz) return; if (o.k === 'dock') return ride(o, nextDock(o)); if (!ready(o)) return sfx('err');
  if (o.k === 'well') { if (!spend(wish())) return; wait(o); const r = Math.random(), t = r < 0.42 ? bal(13) : r < 0.68 ? treat(6 + best().i) : r < 0.88 ? (addBuff('luck', 1.4, 90, 'Kuyu Şansı', '🍀'), '90 sn şans +%40') : egg(); burst(x, y + 1.2, z, 46, { c: ['#5ae0ff', '#fff', '#ffe14a'], t: 'star', sp: 3, vy: 7, g: 9, size: 0.5, life: 1.3, b: 2 }); say(x, y + 3, z, '✨ ' + t); emit('toast', `⛲ Dileğin tuttu: <b>${t}</b>`, 'gold'); sfx('magic'); }
  if (o.k === 'spring') { wait(o); G.player.hp = G.stats.hp; addBuff('pollen', 1.3, 90, 'Bal Kaplıcası', '♨️'); addBuff('speed', 1.15, 90, 'Zinde', '💨'); for (let i = 0; i < 4; i++) setTimeout(() => ring(x, y + 0.4, z, 3 + i, '#ffb52e', 0.8, 2), i * 160); burst(x, y + 0.6, z, 40, { c: ['#ffb52e', '#fff2a8'], sp: 2, vy: 4, size: 0.5, life: 1.6, b: 1.8 }); emit('toast', '♨️ Dinlendin! 90 sn polen +%30, hız +%15', 'gold'); sfx('heal'); }
  if (o.k === 'titan') { wait(o); const n = 18, v = Math.max(8, income() * 1.1); for (let i = 0; i < 6; i++) setTimeout(() => { burst(x, y + 5.4, z, 20, { c: ['#ff9ad8', '#ffe14a', '#fff'], t: 'star', sp: 5, vy: 5, g: 6, size: 0.55, life: 1.4, b: 2 }); dropOrbs(x, y + 5, z, n / 6, v, '#ff9ad8'); sfx('collect'); }, i * 170); addPollen(G.stats.capacity * 0.5, best()); emit('toast', '🌺 Titan Çiçeği patladı! Çantan yarı yarıya doldu, balları topla!', 'gold'); sfx('rare'); }
  if (o.k === 'rune') { o.pz = { q: Array.from({ length: 4 }, () => (Math.random() * 4) | 0), i: 0, show: 1, t: 1, k: 0, on: -1, T: 40 }; for (let j = 1; j < 4; j++) if (o.pz.q[j] === o.pz.q[j - 1]) o.pz.q[j] = (o.pz.q[j] + 1 + ((Math.random() * 2) | 0)) % 4; emit('toast', '🗿 Işıkların sırasını izle, sonra taşlara bas!'); sfx('open'); }
}
const glow = (o, j) => { o.pads[j].g = 1; const m = o.pads[j].m.position; ring(m.x, m.y + 0.2, m.z, 2, RC[j], 0.5, 2.2); sfx(['collect', 'ring', 'coin', 'magic'][j]); };
function runes(o, dt, P) {
  for (const p of o.pads) { p.g = Math.max(0, p.g - dt * 1.7); p.m.material.color.copy(p.c).multiplyScalar(0.5 + p.g * 1.5); } const S = o.pz; if (!S) return;
  if (S.show) { if ((S.t -= dt) < 0) { if (S.k < S.q.length) { glow(o, S.q[S.k++]); S.t = 0.75; } else { S.show = 0; emit('toast', '🗿 Sıra sende!'); } } return; }
  if ((S.T -= dt) < 0 || Math.hypot(P.x - o.x, P.z - o.z) > 16) { o.pz = null; return emit('toast', '🗿 Taşlar sustu. Tekrar deneyebilirsin.'); }
  const j = o.pads.findIndex(p => Math.hypot(P.x - p.m.position.x, P.z - p.m.position.z) < 1.25 && P.y < p.m.position.y + 1.2); if (j === S.on) return; S.on = j; if (j < 0) return; glow(o, j);
  if (j !== S.q[S.i]) { o.pz = null; sfx('err'); return emit('toast', '🗿 Yanlış taş! Bilmeceyi yeniden başlat.'); }
  if (++S.i === S.q.length) { o.pz = null; wait(o); burst(o.x, o.y + 2, o.z, 70, { c: ['#7affd0', '#fff', '#ffe14a'], t: 'star', sp: 6, vy: 6, g: 6, size: 0.6, life: 1.5, b: 2.2 }); sfx('rare'); emit('reward', { t: 'Bilmece Çözüldü!', ic: 'ic_star', out: [bal(30, 400), treat(5), egg()] }); save(); }
}
// ---- Balon turu
function ride(a, b) { const d = Math.hypot(a.x - b.x, a.z - b.z); G.ride = { a, b, t: 0, T: clamp(d / 24, 6, 14) }; G.player.yaw = Math.atan2(-(b.x - a.x), -(b.z - a.z)); emit('toast', `🎈 ${b.n} yolundasın. Zıplarsan atlarsın!`); sfx('rare'); }
function rideTick(dt) {
  const R = G.ride, P = G.player.pos, { a, b } = R; if (R.p && P.distanceTo(R.p) > 7 || G.race || G.boss) { a.b.position.set(a.x, a.y - 1.05, a.z); G.ride = null; return; } R.t += dt; const k = clamp(R.t / R.T), e = k * k * (3 - 2 * k), x = a.x + (b.x - a.x) * e, z = a.z + (b.z - a.z) * e;
  const y = Math.max(a.y + (b.y - a.y) * e + Math.sin(k * Math.PI) * 48, k > 0.08 && k < 0.92 ? terrainY(x, z) + 9 : -99) + 0.55; R.y = damp(R.y ?? y, y, 6, dt); P.set(x, R.y, z); G.player.vel.set(0, 0, 0); G.player.air = 0; G.player.inv = Math.max(G.player.inv, 0.3); (R.p ||= new THREE.Vector3()).copy(P); a.b.position.set(x, R.y - 1.6, z);
  const out = R.t > 1.2 && inp.jump; if (k >= 1 || out) { a.b.position.set(a.x, a.y - 1.05, a.z); G.ride = null; if (out) { G.player.vel.y = 8; emit('toast', '🪂 Atladın! Zıplamayı basılı tut, planörle süzül.'); } else P.set(b.x, b.y + 0.7, b.z); }
}
function places(dt) {
  const P = G.player.pos, s = G.save;
  for (const o of PL) {
    const d = Math.hypot(P.x - o.x, P.z - o.z); if (o.b) alevle(o.b, o.i); if (o.b && G.ride?.a !== o) o.b.visible = d < 260; if (d > 60 || Math.abs(P.y - o.y) > 40) continue;
    if (!s.lmF[o.i] && d < 11 && Math.abs(P.y - o.y) < 8) { s.lmF[o.i] = 1; s.st.places = Object.keys(s.lmF).length; prog('place', 0, 1); xp(60 + best().i * 60); const h = bal(18, 300), t = treat(4); burst(P.x, P.y + 1.5, P.z, 50, { c: ['#ffe14a', '#fff', '#8affea'], t: 'star', sp: 5, size: 0.5, b: 2 }); sfx('rare'); emit('banner', `${PDESC[o.k][0]} ${o.n}`, `${PDESC[o.k][1]} +${h}, +${t} (${s.st.places}/${PL.length})`); save(); }
    if (o.k === 'tramp') { if (d < 2.5 && P.y < o.y + 2.7 && P.y > o.y - 1 && G.player.vel.y < 9 && G.time > o.sp) { o.sp = G.time + 0.5; P.y = Math.max(P.y, o.y + 2.2); G.player.vel.y = 40; G.player.air = 0.1; sfx('jump'); ring(o.x, o.y + 2.3, o.z, 4, '#ff8ab0', 0.5, 2); burst(o.x, o.y + 2.3, o.z, 26, { c: ['#ff8ab0', '#fff'], sp: 6, size: 0.45, b: 1.6 }); if (ready(o)) { wait(o); for (let i = 0; i < 7; i++) dropOrbs(o.x + rand(-2, 2), o.y + 6 + i * 2.4, o.z + rand(-2, 2), 1, Math.max(6, income() * 0.8), '#ff8ab0'); } } }
    if (o.k === 'rune') runes(o, dt, P); if (o.k === 'spring' && Math.random() < dt * 14) part(o.x + rand(-2.6, 2.6), o.y + 0.5, o.z + rand(-2.6, 2.6), { c: '#fff6e0', vy: 1.3, sp: 0.2, size: 1.1, life: 1.9, b: 0.9 }); if ((o.k === 'titan' || o.k === 'well') && ready(o) && Math.random() < dt * 8) part(o.x + rand(-2, 2), o.y + rand(1, 5), o.z + rand(-2, 2), { c: o.k === 'well' ? '#8ae8ff' : '#ffb0e0', t: 'star', vy: 0.8, sp: 0.3, size: 0.5, life: 1.3, b: 2 });
  }
}
// ---- Kayip petekler: patikalarin disinda kalan kirlara serpilir
let cN = 0; function combs(dt) {
  const P = G.player.pos, s = G.save; G.combNear = null; let any = 0; G.combPos.forEach((c, i) => {
    if (s.lc[i]) { if (c.on) { c.on = 0; combM.setMatrixAt(i, _m.makeScale(0, 0, 0)); any = 1; } return; } const d = Math.hypot(P.x - c[0], P.z - c[2]); if (d > 130) { if (c.on) { c.on = 0; combM.setMatrixAt(i, _m.makeScale(0, 0, 0)); any = 1; } return; }
    c.on = 1; any = 1; combM.setMatrixAt(i, _m.compose(_p.set(c[0], c[1] + 1.5 + Math.sin(G.time * 2 + i) * 0.2, c[2]), _q.setFromEuler(_e.set(0, G.time * 1.6 + i, 0)), _s.setScalar(1.25))); if (d < 60) { if (!G.combNear || d < G.combNear.d) G.combNear = { d, x: c[0], z: c[2] }; if (Math.random() < dt * 5) part(c[0] + rand(-0.4, 0.4), c[1] + rand(1, 7), c[2] + rand(-0.4, 0.4), { c: '#ffe14a', t: 'star', vy: 2.4, sp: 0.1, size: 0.55, life: 1.6, b: 2.4 }); }
    if (d < 2.1 && Math.abs(P.y - c[1]) < 4) { s.lc[i] = 1; const n = (s.st.combs = Object.keys(s.lc).length); prog('comb', 0, 1); xp(30 + best().i * 30); const out = [bal(8, 150), treat(2)]; burst(c[0], c[1] + 1.5, c[2], 40, { c: ['#ffd84a', '#fff'], t: 'star', sp: 5, size: 0.5, b: 2 }); sfx('rare'); if (n === NCOMB) { s.jelly += 10; out.push('10 Kraliyet Jölesi'); emit('reward', { t: 'Bütün Petekler Bulundu!', ic: 'lost_comb', out }); } else if (n % 5 === 0) { out.push(egg(1)); emit('reward', { t: `Kayıp Petek ${n}/${NCOMB}`, ic: 'lost_comb', out }); } else emit('toast', `🍯 Kayıp Petek ${n}/${NCOMB}: ${out.join(', ')}. ${5 - (n % 5)} tane sonra yumurta!`, 'gold'); save(); }
  }); if (any) combM.instanceMatrix.needsUpdate = true;
}
// ---- Tarla olaylari: dakikada bir kucuk surpriz
const EV = {
  fly: ['🦋 Altın Kelebek', 'Kelebeği 3 kez yakala!', 26], gift: ['🎁 Hediye Paketi', 'Paraşütle inen hediyeyi kap!', 26], twist: ['🌪️ Polen Hortumu', 'Hortumun içinde kal, çantan dolsun!', 15], queen: ['👑 Kraliçenin İzi', 'Işıklı 6 noktayı sırayla gez!', 26], rain: ['🍯 Bal Sağanağı', 'Gökten bal yağıyor, topla!', 11],
};
let last = '', evT = 40; const swarm = [];
export function startEvent(k) {
  const P = G.player.pos, F = fieldAt(P.x, P.z, P.y); if (!F || G.ev) return false; const y = F.z.sky ? F.z.y : F.list[0].y, a = rand(6.28), e = { k, F, t: EV[k][2], n: 0, a, o: [], x: F.x + Math.cos(a) * F.r * 0.5, z: F.z0 + Math.sin(a) * F.r * 0.5, y };
  const add = m => { const o = clone(m); G.scene.add(o); e.o.push(o); return o; }; if (k === 'fly') add('ev_fly').scale.setScalar(1.7); if (k === 'gift') { add('ev_gift'); add('ev_chute'); e.h = 24; } if (k === 'queen') { e.p = Array.from({ length: 6 }, (_, i) => { const b = a + i * 2.2 + rand(-0.3, 0.3), r = F.r * rand(0.35, 0.85); return [F.x + Math.cos(b) * r, F.z0 + Math.sin(b) * r]; }); add('ic_crown'); }
  G.ev = e; last = k; emit('banner', EV[k][0], EV[k][1]); sfx('magic'); return true;
}
function endEvent(ok) { const e = G.ev; if (!e) return; e.o.forEach(o => o.removeFromParent()); G.ev = null; evT = rand(38, 62); if (!ok) return emit('toast', `${EV[e.k][0]} bu kez kaçtı. Birazdan yenisi gelir!`); const s = G.save; s.st.events = (s.st.events || 0) + 1; prog('event', 0, 1); xp(12 + s.lvl * 5); const out = [bal(e.k === 'twist' ? 6 : 12)]; if (Math.random() < 0.55) out.push(treat(2 + Math.floor(best().i / 2))); if (e.k === 'gift' && Math.random() < 0.3 || Math.random() < 0.05) out.push(egg()); const P = G.player.pos; burst(P.x, P.y + 1.4, P.z, 50, { c: ['#ffe14a', '#fff', '#ff9ad8'], t: 'star', sp: 6, size: 0.55, b: 2 }); sfx('quest'); emit('toast', `${EV[e.k][0]}: <b>${out.join(', ')}</b>`, 'gold'); }
function events(dt) {
  const P = G.player.pos, e = G.ev; if (!e) { if (G.boss || G.race || G.ride || G.converting || G.player.dead) return; const F = fieldAt(P.x, P.z, P.y); if (F && G.save.st.honey > 0 && (evT -= dt) < 0) { const L = Object.keys(EV).filter(k => k !== last); startEvent(pick(L)); } return; }
  e.t -= dt; const F = e.F; if (e.t <= 0) return endEvent(e.k === 'rain' || e.k === 'twist' && e.n > 2.5); if (G.boss || G.race || G.ride || Math.hypot(P.x - F.x, P.z - F.z0) > F.r + 60) return endEvent(false); const d = () => Math.hypot(P.x - e.x, P.z - e.z), T = G.time;
  if (e.k === 'fly') { e.a += dt * 0.55; const w = Math.sin(e.a * 2.3) * 0.35 + 0.5, x = F.x + Math.cos(e.a) * F.r * w, z = F.z0 + Math.sin(e.a) * F.r * w; const o = e.o[0]; o.rotation.y = Math.atan2(x - e.x, z - e.z) + Math.PI; e.x = x; e.z = z; o.position.set(x, e.y + 1.7 + Math.sin(T * 3) * 0.35, z); o.scale.x = 1.7 * (0.35 + Math.abs(Math.sin(T * 13)) * 0.75); if (Math.random() < dt * 30) part(x, o.position.y, z, { c: '#ffe14a', t: 'star', sp: 0.4, size: 0.5, life: 0.9, b: 2.4 }); if (d() < 2.4) { e.n++; sfx('ring'); say(x, e.y + 3, z, `${e.n}/3`); burst(x, e.y + 1.7, z, 26, { c: ['#ffe14a', '#fff'], t: 'star', sp: 6, size: 0.5, b: 2 }); if (e.n >= 3) return endEvent(true); e.a += 2.4; } }
  else if (e.k === 'gift') { e.h = Math.max(0, e.h - dt * 4.5); const y = e.y + e.h; e.o[0].position.set(e.x, y, e.z); e.o[1].position.set(e.x, y, e.z); e.o[1].visible = e.h > 0; e.o[0].rotation.y = T; if (Math.random() < dt * 14) part(e.x + rand(-1, 1), y + rand(0, 2), e.z + rand(-1, 1), { c: '#ff9ad8', t: 'star', vy: 1, sp: 0.3, size: 0.5, b: 2 }); if (e.h < 2 && d() < 2.4) return endEvent(true); }
  else if (e.k === 'twist') { e.a += dt * 0.42; e.x = F.x + Math.cos(e.a) * F.r * 0.5; e.z = F.z0 + Math.sin(e.a) * F.r * 0.5; const n = dt * 90 * (G.gfx?.parts ?? 1); for (let i = 0; i < n || Math.random() < n - i; i++) { if (i > 8) break; const h = rand(0, 9), a = T * 9 + h * 1.4 + rand(-0.5, 0.5), r = 0.7 + h * 0.34; part(e.x + Math.cos(a) * r, e.y + h, e.z + Math.sin(a) * r, { c: pick([...F.z.fl, '#ffe14a']), vx: -Math.sin(a) * 7, vz: Math.cos(a) * 7, vy: 2, size: 0.42, life: 0.5, b: 1.6 }); } if (d() < 4.6) { e.n += dt; if ((e.q = (e.q || 0) - dt) < 0) { e.q = 0.5; const g = addPollen(G.stats.capacity * 0.07, F.z); regrow(F, e.x, e.z, 5); if (g) say(P.x, P.y + 2.6, P.z, '+' + fmt(g) + ' 🌪️', '#8affea'); sfx('collect'); } } }
  else if (e.k === 'queen') { const q = e.p[e.n]; e.x = q[0]; e.z = q[1]; e.o[0].position.set(q[0], e.y + 2.2 + Math.sin(T * 4) * 0.2, q[1]); e.o[0].rotation.y = T * 2; if ((e.q = (e.q || 0) - dt) < 0) { e.q = 0.45; ring(q[0], e.y + 0.3, q[1], 2.6, '#ffd84a', 0.6, 2.4); } if (Math.random() < dt * 24) part(q[0] + rand(-0.5, 0.5), e.y + rand(0, 6), q[1] + rand(-0.5, 0.5), { c: '#ffe14a', t: 'star', vy: 3, sp: 0.1, size: 0.6, life: 1, b: 2.4 }); if (d() < 2.6) { e.n++; sfx('ring'); regrow(F, q[0], q[1], 6); say(q[0], e.y + 3, q[1], `${e.n}/6`); if (e.n >= 6) { addBuff('beeSpeed', 1.3, 45, 'Kraliçe Selamı', '👑'); return endEvent(true); } } }
  else { e.x = P.x; e.z = P.z; if ((e.q = (e.q || 0) - dt) < 0) { e.q = 0.55; dropOrbs(P.x + rand(-9, 9), P.y + 11, P.z + rand(-9, 9), 1, Math.max(4, income() * 0.7), '#ffb01f'); } }
  if (G.ev) G.ev.l = `${EV[e.k][0]} · ${Math.ceil(e.t)} sn`;
}
// ---- Bitmeyen gorevler: her zaman 1-3 dakikalik bir sonraki hedef
export const btyText = b => ({ pollen: `${ZBY[b.t]?.name}: ${fmt(b.amt)} polen topla`, kill: `${b.amt} düşman yen`, combo: `${b.amt} komboya ulaş`, gold: `${b.amt} Altın Çiçek topla`, event: `${b.amt} sürpriz olay kazan`, comb: `${b.amt} Kayıp Petek bul`, place: 'Yeni bir keşif yeri bul', race: '1 yarış bitir', boss: '1 boss yen', mini: '1 mini oyun oyna' }[b.k]);
function newBounty() {
  const s = G.save, z = SIRALI.filter(z => s.visited[z.id] && G.beeCount >= z.need).pop() || ZONES[0], n = s.bty.n, L = [['pollen', z.id, G.stats.capacity * 3], ['kill', 'any', 5 + Math.min(7, z.i)], ['combo', 0, pick([50, 75, 100])], ['gold', 0, 1], ['event', 0, 2], ['pollen', z.id, G.stats.capacity * 4]]; if (Object.keys(s.lc).length < NCOMB - 2) L.push(['comb', 0, 1]); if (Object.keys(s.lmF).length < PL.length) L.push(['place', 0, 1]); if (z.i > 1) L.push(['race', 'any', 1], ['boss', 'any', 1]); if (n > 3) L.push(['mini', 0, 1]);
  const [k, t, amt] = pick(L.filter(q => q[0] !== s.bty.k)); G.player.combo = Math.min(G.player.combo || 0, 20); s.bty = { k, t, amt: Math.round(amt), v: 0, n };
}
let btyR = 0, btyV = -1, btyT = 0; // 2,5 dk ilerleme yoksa gorev degisir, zincir bozulmaz
on('btyDone', () => (btyR = 1));
function bounty() { const s = G.save, b = s.bty; if (btyR) { btyR = 0; b.n++; s.st.bounties = b.n; const out = [bal(22), treat(3 + Math.floor(best().i / 3))]; xp(25 + s.lvl * 10); if (b.n % 5 === 0) out.push(egg(1)); if (b.n % 25 === 0) { s.jelly += 2; out.push('2 Kraliyet Jölesi'); } emit('banner', `Görev zinciri x${b.n}`, `+${out.join(', +')}`); sfx('quest'); newBounty(); save(); } else if (!b.k && s.q.done[4]) newBounty(); else if (b.k) { if (b.v !== btyV) { btyV = b.v; btyT = now(); } else if (now() - btyT > 150) { btyT = now(); emit('toast', '⛓️ Zincir görevin değişti, yenisi daha kolay olabilir!'); newBounty(); } } }
export function btyWay() { const s = G.save, b = s.bty, P = G.player.pos, nr = L => L.sort((a, c) => Math.hypot(a.x - P.x, a.z - P.z) - Math.hypot(c.x - P.x, c.z - P.z))[0], z = ZBY[b.t] || best(); let w = null;
  if (b.k === 'comb') w = nr(G.combPos.filter((_, i) => !s.lc[i]).map(c => ({ x: c[0], y: c[1] + 3, z: c[2], l: 'Kayıp Petek' }))); else if (b.k === 'place') w = nr(PL.filter(o => !s.lmF[o.i]).map(o => ({ x: o.x, y: o.y + 3, z: o.z, l: 'Keşif yeri' }))); else if (b.k === 'race' || b.k === 'boss') { const q = nr(G.spots.filter(q => q[b.k] && G.beeCount >= (q.race?.need ?? (BOSS[q.boss]?.son ? 99 : BOSS[q.boss]?.need) ?? 0)).map(q => ({ x: q.x, y: q.y + 3, z: q.z, l: b.k === 'race' ? 'Yarış' : 'Boss' }))); w = q; } else if (b.k === 'mini') return G._menu.A.menu('fun', ''); else w = { x: z.field.x, y: z.y + 4, z: z.field.z, l: z.name };
  if (w) { G.way = { ...w, q: -1 }; emit('toast', `📍 İşaretçi: ${w.l}`); } }
export function updateFun(dt) { if (!G.started) return; if (G.ride) rideTick(dt); if (G.uiOpen) return; places(dt); combs(dt); events(dt); if ((cN -= dt) < 0) { cN = 0.4; bounty(); } }
