// Kayit, istatistik, ekonomi, gorev, basarim, seviye, prestij
import { G, emit, on, clamp, rand, fmt } from '../core/state.js';
import { EQ, TOOLS, BAGS } from '../data/equipment.js';
import { BEES, BBY, EGGS, RAR, COMBOS, STARM, xpNeed, MAXLV } from '../data/bees.js';
import { ZONES, ZBY } from '../data/zones.js';
import { kupa } from '../data/bosses.js';
import { QUESTS, ACHS, SKILLS, DECOS, NPCS } from '../data/content.js';
import { turK } from '../data/mutasyon.js';
import { REB } from '../data/rebirth.js';
import { sfx } from '../core/audio.js';

// oyunun genel zorlugu: butun bal kazanci bununla carpilir
export const ZOR = 0.75;
const KEY = 'honey-legends-save', VER = 1;
export const fresh = () => ({
  v: VER, honey: 0, pollen: 0, jelly: 0, treats: 3, lvl: 1, xp: 0, sp: 0, skills: {}, eq: { tool: 0, bag: 0, mask: -1, boot: -1, wing: -1, glider: -1, armor: -1 }, own: { tool: [0], bag: [0], mask: [], boot: [], wing: [], glider: [], armor: [] },
  bees: [{ id: 'b_basic', lv: 1, xp: 0, st: 0, a: 1 }], slots: 3, eggs: EGGS.map((_, i) => (i ? 0 : 1)), bought: EGGS.map(() => 0), found: { b_basic: 1 }, visited: { vadi: 1 }, q: { act: { 0: 0 }, done: {} }, achs: {}, chests: {}, decoOwn: [], deco: {}, theme: 0, prestige: 0, races: {}, combos: {}, met: { arda: 1 }, lm: {}, lmF: {}, lc: {}, bty: { k: '', t: '', amt: 0, v: 0, n: 0 }, mg: { t: 0, n: 0 }, codes: {}, wingLv: 1, tut: 0, yk: 0, altin: 0, sr: {}, ada: {}, sis: {}, eski: {}, gal2: 0, gelir: 0,
  st: { pollen: 0, honey: 0, kills: 0, bosses: 0, hatched: 0, golds: 0, bestCombo: 0, chests: 0, races: 0, visited: 1, level: 1, quests: 0, fused: 0, prestige: 0, abilities: 0, minis: 0, dist: 0, decors: 0, time: 0, found: 1, spent: 0, surpriz: 0, bossK: {}, killK: {} },
  acc: { id: '', name: '', t: 0 }, lastF: 'vadi', set: { agather: true, gfx: '', music: 0.6, sfx: 0.8, sens: 1, invY: false, lock: true, fps: true, shake: true, uzak: 13 }, pos: null, dayT: 0.34, last: Date.now(),
});
const merge = (d, s) => { for (const k in d) if (s[k] === undefined || typeof s[k] !== typeof d[k] && d[k] !== null) s[k] = d[k]; else if (d[k] && typeof d[k] === 'object' && !Array.isArray(d[k])) merge(d[k], s[k]); return s; };
export function sanitize(s) { if (!s || typeof s !== 'object' || !Array.isArray(s.bees)) throw new Error('Geçersiz kayıt'); const d = fresh(); d.q.act = {}; merge(d, s); s.bees = s.bees.filter(b => b && BBY[b.id]); for (const k of ['eggs', 'bought']) s[k] = EGGS.map((_, i) => Math.max(0, +s[k][i] || 0)); for (const k in EQ) { s.own[k] = (Array.isArray(s.own[k]) ? s.own[k] : []).filter(i => EQ[k][i]); if (!s.own[k].includes(s.eq[k])) s.eq[k] = s.own[k].length ? Math.max(...s.own[k]) : -1; } for (const k of ['tool', 'bag']) if (s.eq[k] < 0) { s.own[k] = [0]; s.eq[k] = 0; } for (const k of ['honey', 'pollen', 'jelly', 'treats']) if (!isFinite(s[k]) || s[k] < 0) s[k] = 0; if (Array.isArray(s.pos) && !s.pos.every(isFinite)) s.pos = null; s.acc.id = String(s.acc.id).replace(/[^\w-]/g, ''); s.acc.name = String(s.acc.name).replace(/[<>&"'`]/g, '').slice(0, 16) || 'Arıcı'; if (typeof s.lastF !== 'string') s.lastF = 'vadi'; if (!s.gal2) { for (const k of ['seker', 'gece', 'kutsal']) if (s.visited[k]) { s.eski[k] = 1; delete s.visited[k]; } s.gal2 = 1; } return s; }
export function load() { try { const t = localStorage.getItem(KEY); G.save = t ? sanitize(JSON.parse(t)) : fresh(); G.isNew = !t; } catch (e) { console.warn('Kayıt okunamadı', e); try { localStorage.setItem(KEY + '-bozuk', localStorage.getItem(KEY) || ''); } catch {} G.save = fresh(); G.isNew = true; } }
// Girissiz hesap: ilk acilista kendiliginden olusur, bu tarayicida kalir
const AN = ['Balcı', 'Petekçi', 'Polenci', 'Nektarcı', 'Papatyacı', 'Vızvız', 'Kovancı', 'Çiçekçi'];
export function ensureAcc() { const s = G.save, r = n => Math.floor(Math.random() * n); if (s.acc.id) return false; s.acc = { id: 'HL-' + Array.from({ length: 6 }, () => 'ABCDEFGHJKLMNPRSTUVYZ23456789'[r(29)]).join(''), name: AN[r(AN.length)] + (100 + r(900)), t: Date.now() }; try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} return true; }
export function rename(n) { n = String(n || '').replace(/[<>&"'`]/g, '').replace(/\s+/g, ' ').trim().slice(0, 16); if (n.length < 2) return false; G.save.acc.name = n; try { localStorage.setItem(KEY, JSON.stringify(G.save)); } catch {} return true; }
let noSave = false;
export function save() { if (noSave || !G.save || !G.started) return; const s = G.save, p = G.player; if (p && !p.dead && !G.race) s.pos = [p.pos.x, p.pos.y, p.pos.z, p.yaw].map(v => Math.round(v * 100) / 100); s.dayT = G.dayT; s.last = Math.max(s.last, Date.now()); s.gelir = Math.round(income()); try { localStorage.setItem(KEY, JSON.stringify(s)); G.saveOk = true; } catch (e) { if (G.saveOk !== false) emit('toast', '⚠️ Tarayıcı kaydı engelledi. Ayarlardan dışa aktar.'); G.saveOk = false; } }
const crc = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36); };
export function exportSave() { save(); const j = JSON.stringify(G.save); return JSON.stringify({ game: 'Honey Legends Simulator', crc: crc(j), data: j }); }
export function importSave(t) { const o = JSON.parse(t); if (o.game !== 'Honey Legends Simulator' || typeof o.data !== 'string') throw new Error('Bu dosya bir Honey Legends kaydı değil.'); if (crc(o.data) !== o.crc) throw new Error('Kayıt dosyası bozulmuş.'); const s = sanitize(JSON.parse(o.data)); localStorage.setItem(KEY, JSON.stringify(s)); noSave = true; }
export function wipe() { localStorage.removeItem(KEY); noSave = true; }

// ---- istatistikler
export const buffs = []; // {k,m,t,n,ic}
export function addBuff(k, m, t, n, ic = '✨') { const b = buffs.find(b => b.n === n); if (b) b.t = Math.max(b.t, t); else buffs.push({ k, m, t, T: t, n, ic }); recalc(); }
const ADD = new Set(['crit', 'armor', 'airJ', 'glide']);
export const active = () => G.save.bees.filter(b => b.a);
export function recalc() {
  const s = G.save, a = { pollen: 1, honey: 1, cap: 1, speed: 1, jump: 1, hp: 1, atk: 1, beePollen: 1, beeSpeed: 1, luck: 1, regen: 1, convert: 1, ability: 1, crit: 0.05, critMul: 1, armor: 0, airJ: 0, range: 1, goldRate: 1, comboMax: 1, beeXp: 1, loot: 1, xp: 1, dashCd: 1, glide: 0 };
  const ap = b => { for (const k in b) if (ADD.has(k)) a[k] += b[k]; else a[k] = (a[k] ?? 1) * b[k]; };
  for (const k of ['mask', 'boot', 'wing', 'glider', 'armor']) if (s.eq[k] >= 0) ap(EQ[k][s.eq[k]].b);
  for (const k of SKILLS) { const l = s.skills[k.id] || 0; if (l) ADD.has(k.k) ? (a[k.k] += k.v * l) : k.k === 'dashCd' ? (a.dashCd *= 1 - k.v * l) : (a[k.k] *= 1 + k.v * l); }
  for (const i of Object.values(s.deco)) if (DECOS[i]) ap(DECOS[i].b);
  const L = active(), t = { set: new Set(), el: [0, 0, 0], rar: [0, 0, 0, 0, 0, 0, 0] }; for (const b of L) { const d = BBY[b.id]; t.set.add(b.id); t.el[d.el]++; t.rar[d.r]++; } G.combosOn = COMBOS.filter(c => c.t(t)); for (const c of G.combosOn) { ap(c.b); if (!s.combos[c.n]) { s.combos[c.n] = 1; if (G.started) emit('combo', c); } } prog('synergy', 0, Object.keys(s.combos).length, true);
  for (const b of buffs) ap({ [b.k]: b.m }); const pr = 1 + s.prestige * 0.6; a.pollen *= pr; { const n = kupa(s) * 0.03; a.atk *= 1 + n; a.pollen *= 1 + n; } a.atk *= 1 + s.prestige * 0.5; a.honey *= (1 + s.prestige * 0.25) * altinB() * ZOR; for (let i = Math.min(s.prestige, REB.length); i--;) ap(REB[i].b); if (G.weather) ap(G.weather.b || {}); a.airJ += s.eq.wing >= 0 ? Math.floor((s.wingLv - 1) / 3) : 0;
  Object.assign(G.stats, a, { sinirsiz: !!s.tlz?.canta, tool: TOOLS[s.eq.tool], capacity: Math.round(BAGS[s.eq.bag].cap * a.cap * pr), speed: 9.2 * a.speed * (s.eq.wing >= 0 ? 1 + (s.wingLv - 1) * 0.012 : 1), jump: 12.6 * Math.sqrt(a.jump), airJumps: a.airJ, dash: 30 + a.speed * 6, hp: Math.round((100 + s.lvl * 8) * a.hp), hpRegen: 0.02, armor: Math.min(0.75, a.armor) });
  G.beeCount = s.bees.length; G.maxed = L.length;
}
export function tickBuffs(dt) { let ch = 0; for (let i = buffs.length - 1; i >= 0; i--) if ((buffs[i].t -= dt) <= 0) { buffs.splice(i, 1); ch = 1; } if (ch) recalc(); }

// ---- ekonomi
export function addPollen(n, z, o = {}) { const s = G.save, room = G.stats.sinirsiz ? Infinity : G.stats.capacity - s.pollen; const g = Math.min(n, Math.max(0, room)); if (room <= 0) { if ((G.fullT || 0) < G.time) { G.fullT = G.time + 6; emit('full'); } return 0; } s.pollen += g; s.st.pollen += g; prog('pollen', z.ust || z.id, g); if (G.night > 0.5) prog('nightpollen', 0, g); if (G.weather?.id === 'firtina') prog('weather', 'firtina', 1); return g; }
export function addHoney(n, silent) { const s = G.save; if (!(n > 0)) return; s.honey += n; s.st.honey += n; prog('honey', 0, n); if (!silent) emit('honey', n); }
export const spend = n => { const s = G.save; if (s.honey < n) { sfx('err'); emit('toast', `Yetersiz bal! ${fmt(n - s.honey)} bal daha gerekli.`); return false; } s.honey -= n; s.st.spent += n; prog('spend', 0, n); return true; };
const taban = () => G.stats.tool.pow * bestVal() * G.stats.pollen * G.stats.honey * 2.2; // yaklasik saniyelik gelir: oduller buna olceklenir
const bestVal = () => ZONES.reduce((m, z) => (G.save.visited[z.id] || G.save.eski[z.id] ? Math.max(m, z.val) : m), 1);
// gercek kazanc: son ~2 dakikada cevrilen balin saniyelik ortalamasi
G.hiz = 0;
export const income = () => Math.max(taban(), G.hiz * 0.5);
export function convertTick(dt) { const s = G.save; G.hizT = (G.hizT || 0) + dt; if (G.hizT > 2) { const k = 1 - Math.exp(-G.hizT / 120); G.hiz += ((G.kazan || 0) / G.hizT - G.hiz) * k; G.kazan = 0; G.hizT = 0; } if (!G.converting) { G.convM = 0; return; } G.convM = Math.max(G.convM || 0, s.pollen); if (s.pollen <= 0) { G.converting = false; emit('converted'); return; } const r = Math.max(G.stats.capacity / 5, G.convM / 5, 25) * G.stats.convert * dt, g = Math.min(s.pollen, r); s.pollen -= g; if (s.pollen < 0.5) s.pollen = 0; G.kazan = (G.kazan || 0) + g * G.stats.honey; addHoney(g * G.stats.honey, true); G.convAcc = (G.convAcc || 0) + g * G.stats.honey; sfx('honey'); }
export function buy(kind, i) { const s = G.save, e = EQ[kind][i]; if (!e) return false; if (s.own[kind].includes(i)) { equip(kind, i); return true; } if ((kind === 'tool' || kind === 'bag') && !s.own[kind].includes(i - 1) && i > 0) { sfx('err'); emit('toast', 'Önce bir önceki seviyeyi satın almalısın.'); return false; } if (!spend(e.price)) return false; s.own[kind].push(i); prog('buy', kind, 1); if (kind !== 'tool' && kind !== 'bag') prog('gear', 0, 1); sfx('buy'); equip(kind, i, true); emit('bought', e); save(); return true; }
export function equip(kind, i, q) { G.save.eq[kind] = i; recalc(); emit('dress'); if (!q) sfx('click'); }
export const wingCost = () => Math.round(20000 * 5.5 ** (G.save.wingLv - 1)), WINGMAX = 10;
export function upWing() { if (G.save.wingLv >= WINGMAX || !spend(wingCost())) return; G.save.wingLv++; sfx('level'); recalc(); }
// pet yeri: 30'a kadar dik, sonra 80'e kadar her yer %25 pahalanir
const YER = n => (n < 30 ? 150 * 2.18 ** (n - 3) * 1.007 ** ((n - 3) ** 2) : YER(29) * 1.25 ** (n - 29));
export const slotCost = (n = G.save.slots) => Math.round(YER(n)), MAXSLOT = 80;
// balinin yettigi kadar yer: [adet, toplam bal]
export const slotHepsi = () => { let n = G.save.slots, t = 0; while (n < MAXSLOT && t + slotCost(n) <= G.save.honey) t += slotCost(n++); return [n - G.save.slots, t]; };
export function buySlots() { let k = slotHepsi()[0], n = 0; while (k-- > 0 && buySlot(1)) n++; if (n) { recalc(); prog('slots', 0, G.save.slots, true); sfx('buy'); emit('hive'); save(); } return n; }
export function buySlot(toplu) { const s = G.save; if (s.slots >= MAXSLOT || !spend(slotCost())) return false; s.slots++; const n = s.bees.find(b => !b.a); if (n) n.a = 1; if (toplu) return true; recalc(); prog('slots', 0, s.slots, true); sfx('buy'); emit('hive'); return true; }
// ucuz yumurtalar her alimda birlikte pahalanir: dunyalar tek tek gezilsin diye (yk: bu dogusta alinan ucuz yumurta)
const UCUZY = [0, 1, 2, 3, 7, 8, 9];
export const eggPrice = i => EGGS[i].price(G.save.bought[i]) * (UCUZY.includes(i) ? 1.7 ** Math.min(30, G.save.yk) : 1);
export function buyEgg(i, free) { const s = G.save, e = EGGS[i], p = eggPrice(i); if (!free) { if (e.cur === 'jelly') { if (s.jelly < p) { sfx('err'); emit('toast', 'Yetersiz Kraliyet Jölesi.'); return false; } s.jelly -= p; } else if (!spend(p)) return false; s.bought[i]++; if (e.cur === 'honey') s.yk++; } s.eggs[i]++; sfx('buy'); return true; }
export function hatch(i) {
  const s = G.save; if (s.eggs[i] <= 0) return null; if (s.bees.length >= 150) { emit('toast', 'Kovan deposu dolu (150). Arı kaynaştır ya da serbest bırak.'); return null; } s.eggs[i]--; if (EGGS[i].jole) { s.jelly += EGGS[i].jole; emit('toast', `Kutsal Yumurta: +${EGGS[i].jole} Kraliyet Jölesi`, 'ok'); } const w = EGGS[i].w.map((v, r) => v * (r >= 2 ? G.stats.luck ** (r - 1) : 1)), sum = w.reduce((a, b) => a + b, 0); let x = Math.random() * sum, r = 0; while (x > w[r] && r < 6) x -= w[r++];
  let pool = BEES.filter(b => b.r === r); const nw = pool.filter(b => !s.found[b.id]); if (nw.length && Math.random() < 0.6) pool = nw; const d = pool[(Math.random() * pool.length) | 0], b = { id: d.id, lv: 1, xp: 0, st: 0, a: active().length < s.slots ? 1 : 0 }; if (Math.random() < 0.02 * G.stats.luck) b.h = 1; s.bees.push(b); const isNew = !s.found[d.id]; s.found[d.id] = (s.found[d.id] || 0) + 1; if (isNew) { s.st.found++; prog('collect', 0, Object.keys(s.found).length, true); } s.st.hatched++; prog('hatch', 0, 1); prog('bees', 0, s.bees.length, true); countRar(); recalc(); emit('hive'); xp(10 + r * 25); save(); return { b, d, isNew };
}
const countRar = () => { for (let r = 1; r < 7; r++) prog('rarity', r, G.save.bees.filter(b => BBY[b.id].r >= r).length, true); };
export function feed(b, n = 1) { const s = G.save; n = Math.min(n, s.treats); if (n <= 0) { sfx('err'); emit('toast', 'Kurabiyen kalmadı. Düşman, sandık ve görevlerden kazan.'); return; } if (b.lv >= MAXLV) return; s.treats -= n; prog('feed', 0, n); beeXp(b, 18 * n * (1 + s.prestige * 0.3)); sfx('coin'); }
export function beeXp(b, n) { if (b.lv >= MAXLV) return; b.xp += n * G.stats.beeXp; let up = 0; while (b.lv < MAXLV && b.xp >= xpNeed(b.lv)) { b.xp -= xpNeed(b.lv); b.lv++; up = 1; } if (up) emit('beeLevel', b); }
export const fusable = b => b.st < 5 && BBY[b.id].tl === undefined && G.save.bees.filter(x => x.id === b.id && x.st === b.st && (x.v || 0) === (b.v || 0)).length >= 3;
export function fuse(b) { const s = G.save; if (!fusable(b)) return; const o = s.bees.filter(x => x !== b && x.id === b.id && x.st === b.st && (x.v || 0) === (b.v || 0)).sort((x, y) => x.lv - y.lv).slice(0, 2); b.lv = Math.max(b.lv, ...o.map(x => x.lv)); s.bees = s.bees.filter(x => !o.includes(x)); b.st++; if (o.some(x => x.h)) b.h = 1; let n; while (active().length < s.slots && (n = s.bees.find(x => !x.a))) n.a = 1; s.st.fused++; prog('star', 0, 1); sfx('rare'); recalc(); emit('hive'); save(); }
export function release(b) { const s = G.save; if (s.bees.length <= 1 || BBY[b.id].tl !== undefined) return; s.bees = s.bees.filter(x => x !== b); s.treats += 3 + BBY[b.id].r * 6; recalc(); emit('hive'); }
export function toggleBee(b) { if (!b.a && active().length >= G.save.slots) { sfx('err'); emit('toast', 'Pet kapasiten dolu. Kapasite al ya da bir arıyı dinlendir.'); return; } if (b.a && active().length <= 1) return; b.a = b.a ? 0 : 1; recalc(); emit('hive'); sfx('click'); }
const hamGuc = b => RAR[BBY[b.id].r].p * (1 + (b.lv - 1) * 0.16) * STARM[b.st] * (b.h ? 3 : 1) * turK(b); // h: dev pet
export const enGuc = () => G.save.bees.reduce((a, b) => (BBY[b.id].tl === undefined ? Math.max(a, hamGuc(b)) : a), 1);
export const beePow = b => { const k = BBY[b.id].tl; return k ? enGuc() * k * turK(b) : hamGuc(b); }; // TL petleri en guclu normal ariya gore guclenir
// ---- seviye
export const xpFor = l => Math.round(50 * 1.17 ** (l - 1) + 20 * l);
export function xp(n) { const s = G.save; s.xp += n * G.stats.xp; let u = 0; while (s.xp >= xpFor(s.lvl)) { s.xp -= xpFor(s.lvl); s.lvl++; s.sp++; u = 1; } if (u) { s.st.level = Math.max(s.st.level, s.lvl); prog('level', 0, s.lvl, true); recalc(); G.player.hp = G.stats.hp; emit('level', s.lvl); sfx('level'); } }
export function learn(k) { const s = G.save, l = s.skills[k.id] || 0; if (l >= k.max || s.sp < 1 || (k.req && !s.skills[k.req])) { sfx('err'); return false; } s.sp--; s.skills[k.id] = l + 1; prog('skill', 0, 1); recalc(); sfx('buy'); return true; }
export function resetSkills() { const s = G.save; if (s.jelly < 1) { sfx('err'); emit('toast', 'Sıfırlamak için 1 Kraliyet Jölesi gerekli.'); return; } s.jelly--; s.sp += Object.values(s.skills).reduce((a, b) => a + b, 0); s.skills = {}; recalc(); sfx('buy'); }
// ---- prestij
// Altin Kovan: sonu olmayan yukseltme, rebirth atinca sifirlanir
export const altinB = () => 1.15 ** G.save.altin, altinCost = () => 1e18 * 1.2 ** G.save.altin;
export function buyAltin() { const s = G.save; if (!spend(altinCost())) return false; s.altin++; if (s.altin % 10 === 0) s.jelly += 10; recalc(); sfx('rare'); save(); return true; }
// Rebirth'te petlerin seviyesi yariya iner (yildizlari durur)
export const rebLv = lv => Math.max(1, Math.floor(lv / 2));
// Rebirth: yalniz petler ve TL puanla alinanlar kalir (tlz: canta, jole ve kur adetleri; harcanan once oyunda kazanilandan duser). Gorev, basarim, kesif kayitlari durur
export const REBMAX = REB.length, presBitti = () => G.save.prestige >= REBMAX, presCost = () => REB[Math.min(G.save.prestige, REBMAX - 1)].bal, presOk = () => !presBitti() && G.save.honey >= presCost();
export const presJole = n => 3 + 2 * n;
export function prestige() {
  const s = G.save; if (!presOk() || G.race || G.boss) return false; const q = REB[s.prestige], f = fresh();
  for (const k of ['honey', 'pollen', 'lvl', 'xp', 'sp', 'skills', 'eq', 'own', 'bought', 'yk', 'wingLv', 'altin', 'decoOwn', 'deco', 'gelir', 'slots', 'eggs']) s[k] = f[k];
  const z = s.tlz ||= {}, jl = (z.jole = Math.min(s.jelly, z.jole || 0)), kr = (z.kur = Math.min(s.treats, z.kur || 0));
  s.jelly = jl + presJole(s.prestige); s.treats = f.treats + kr; s.eggs[q.e[0]] += q.e[1]; s.prestige++; s.st.prestige = s.prestige;
  for (const b of s.bees) { b.lv = rebLv(b.lv); b.xp = 0; delete b.mu; }
  [...s.bees].sort((a, b) => beePow(b) - beePow(a)).forEach((b, i) => (b.a = i < s.slots ? 1 : 0));
  G.hiz = G.kazan = 0; G.converting = false; buffs.length = 0;
  prog('prestige', 0, 1); recalc(); if (G.player) G.player.hp = G.stats.hp; emit('dress'); emit('deco'); emit('hive'); emit('prestige', q); sfx('rare'); save(); return q;
}

// ---- gorevler: 3'e kadar aktif; NPC'lerin zinciri sirayla acilir
export function prog(type, tgt, n, abs) { const a = G.save.q.act, b = G.save.bty; if (b.k === type && b.v < b.amt && (b.t === tgt || b.t === 'any')) { b.v = abs ? Math.max(b.v, n) : b.v + n; if (b.v >= b.amt) emit('btyDone'); } for (const i in a) { const q = QUESTS[i]; if (q.type !== type || !(q.tgt === tgt || q.tgt === 'any' || (type === 'rarity' && q.tgt === tgt))) continue; const was = a[i]; a[i] = abs ? Math.max(a[i], n) : a[i] + n; if (was < q.amt && a[i] >= q.amt) { emit('questReady', q); } } }
export const nextQuest = npc => QUESTS.find(q => q.n === npc && !G.save.q.done[q.i]);
export function accept(q) { const s = G.save; s.q.act[q.i] = 0; const S = { bees: s.bees.length, slots: s.slots, level: s.lvl, collect: Object.keys(s.found).length, synergy: Object.keys(s.combos).length, chest: 0, decor: Object.keys(s.deco).length, rarity: s.bees.filter(b => BBY[b.id].r >= q.tgt).length, visit: s.visited[q.tgt] ? 1 : 0, bossall: kupa(s) }; if (S[q.type]) prog(q.type, q.tgt, S[q.type], true); if (q.type === 'chest') s.q.act[q.i] = Math.min(q.amt, q.n === 'mert' && q.amt === 3 ? s.st.chests : s.st.chests); if (q.type === 'prestige') s.q.act[q.i] = s.prestige; if (q.type === 'skill') s.q.act[q.i] = Object.values(s.skills).reduce((a, b) => a + b, 0); if (q.type === 'race' && q.tgt !== 'any' && s.races[q.tgt]) s.q.act[q.i] = 1; sfx('open'); emit('quests'); }
export function claim(q) { const s = G.save; if (!(s.q.act[q.i] >= q.amt)) return null; delete s.q.act[q.i]; s.q.done[q.i] = 1; s.st.quests++; const r = q.rw, out = []; if (r.x) { xp(r.x); out.push(`${fmt(r.x)} TP`); } if (r.hh) { const h = Math.max(r.hh, income() * 12); addHoney(h); out.push(`${fmt(h)} bal`); } if (r.t) { s.treats += r.t; out.push(`${r.t} kurabiye`); } if (r.e !== undefined) { s.eggs[r.e]++; out.push(EGGS[r.e].name); } if (r.j) { s.jelly += r.j; out.push(`${r.j} Kraliyet Jölesi`); } sfx('quest'); const n = nextQuest(q.n); if (n) accept(n); emit('questDone', { q, out }); save(); return out; }
export function questTick() { // yeni NPC'ler: bolge ziyaret edilince ilk gorevleri verilir
  for (const n of NPCS) if (!n.shop) { const q = nextQuest(n.id); if (q && G.save.q.act[q.i] === undefined && G.save.met?.[n.id]) accept(q); } }
export function checkAchs() { const s = G.save; s.st.visited = Object.keys(s.visited).length; for (const a of ACHS) { const t = s.achs[a.id] || 0; if (t < 5 && (s.st[a.stat] || 0) >= a.t[t]) { s.achs[a.id] = t + 1; const h = income() * (20 + t * 15); addHoney(h, true); s.treats += 3 + t * 3; if (t >= 2) s.jelly += t - 1; xp(40 * (t + 1) ** 2); sfx('quest'); emit('ach', { a, t: t + 1, h }); return; } } }
export function offline() { const s = G.save, sec = clamp((Date.now() - s.last) / 1000, 0, 8 * 3600); if (sec < 120) return 0; const b = active().reduce((a, x) => a + beePow(x), 0), h = taban() * b * 0.02 * sec * 0.25; if (h > 1) addHoney(h, true); return { h, sec }; }
