// Roblox aliskanliklari: AFK farm, kodlar, oynama suresi hediyeleri
import { G, emit, fmt, rand } from '../core/state.js';
import { EGGS } from '../data/bees.js';
import { ZONES, ZBY } from '../data/zones.js';
import { addHoney, addBuff, income, save } from './progress.js';
import { teleport } from '../entities/player.js';
import { sfx } from '../core/audio.js';

// ---- AFK: tarlada kendi gezer, canta dolunca kovana gider, bosalinca doner
let ang = 0, back = null, topT = 0;
// sinirsiz canta dolmaz: AFK 90 saniyede bir ya da on canta dolusu toplayinca kovana ugrar
const dolu = () => { const s = G.save, c = G.stats.capacity; return G.stats.sinirsiz ? s.pollen >= c * 10 || s.pollen >= 1 && topT > 90 : s.pollen >= c * 0.985; };
const field = () => { const id = G.save.lastF, z = ZBY[id] || ZONES[0]; return { z, F: G.fields[z.id] }; };
let last = null; // AFK'nin biraktigi yer: oyuncu isinlanir, yarisa ya da balona girerse AFK kapanir
const hop = (x, z, y) => { teleport(x, z, y); G.camSnap = true; last = null; };
const toField = () => { const { z, F } = field(); hop(F.x, F.z0, z.sky ? z.y : undefined); };
export function setAfk(on) { if (on === !!G.afk) return; if (on && (G.race || G.boss || G.ride)) return; G.afk = on; back = null; sfx('click'); emit('toast', on ? '🤖 AFK farm açık. Yürüyünce kapanır.' : 'AFK farm kapandı.'); if (on) { G.save.set.agather = true; toField(); } }
// player.js hareket girdisini okuduktan sonra cagirir
G.autoMove = (inp, cx, cz) => {
  if (!G.afk) return; if (inp.mx || inp.my || inp.jumpEdge) return setAfk(false); if (G.race || G.ride) return setAfk(false); if (G.player.dead) { last = null; return; } const Q = G.player.pos, moved = last && Math.hypot(Q.x - last.x, Q.z - last.z) > 12; (last ||= { x: 0, z: 0 }).x = Q.x; last.z = Q.z; if (moved) return setAfk(false); if (G.uiOpen || G.boss) return;
  const s = G.save, P = G.player.pos, { F } = field();
  topT = back ? 0 : topT + G.dt; if (!back && dolu()) { back = 1; topT = 0; hop(G.padPos.x, G.padPos.z, G.padPos.y); return; }
  if (back) { if (s.pollen < 1 && !G.converting) { back = null; toField(); } return; }
  ang += G.dt * 0.3; const dx = F.x + Math.cos(ang) * F.r * 0.6 - P.x, dz = F.z0 + Math.sin(ang) * F.r * 0.6 - P.z, d = Math.hypot(dx, dz); if (d > F.r * 2.5) return toField(); if (d < 1) return;
  inp.my = (cx * dx + cz * dz) / d; inp.mx = (cx * dz - cz * dx) / d;
};
// ---- Kodlar
const bal = (k, min) => addHoney(Math.max(min, income() * k), true);
export const CODES = {
  HASANCICEK: ['Gümüş Yumurta + 10 kurabiye', s => { s.eggs[1]++; s.treats += 10; }],
  BALKOVANI: ['Bol bal', () => bal(120, 1500)],
  ARIGUCU: ['10 dk polen x1.5', () => addBuff('pollen', 1.5, 600, 'Kod: Arı Gücü', '🐝')],
  SANSLIPET: ['10 dk şans x1.5', () => addBuff('luck', 1.5, 600, 'Kod: Şanslı Pet', '🍀')],
};
export function redeem(t) {
  const k = String(t || '').trim().toLocaleUpperCase('tr').replace(/İ/g, 'I').replace(/Ç/g, 'C').replace(/Ü/g, 'U').replace(/Ş/g, 'S').replace(/\s/g, ''), c = CODES[k], s = G.save;
  if (!c || !Object.hasOwn(CODES, k)) return 'Böyle bir kod yok.'; if (s.codes[k]) return 'Bu kodu zaten kullandın.'; s.codes[k] = 1; c[1](s); sfx('chest'); save(); return `🎁 ${c[0]} kazandın!`;
}
// ---- Oynama suresi hediyeleri (dakika)
export const GIFT_MIN = [2, 5, 10, 15, 25, 40];
const GIFT = [s => ((s.treats += 8), '8 kurabiye'), s => (s.eggs[1]++, EGGS[1].name), () => (bal(90, 1000), 'bol bal'), s => ((s.treats += 25), '25 kurabiye'), s => (s.eggs[2]++, EGGS[2].name), s => ((s.jelly += 2), '2 Kraliyet Jölesi')];
let played = 0, next = 0;
export const giftLeft = () => (next < GIFT_MIN.length ? Math.ceil(GIFT_MIN[next] * 60 - played) : 0);
export function updateRoblox(dt) { if (!G.started || next >= GIFT_MIN.length) return; played += dt; if (played < GIFT_MIN[next] * 60) return; const t = GIFT[next++](G.save); sfx('rare'); emit('banner', '🎁 Süre hediyesi!', t); save(); }
