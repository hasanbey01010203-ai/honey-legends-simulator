// Makineler: birlestirme (ayni nadirlikten petler -> bir ust nadirlik), altin ve gokkusagi (ayni petler -> guclu cesit). Bir de havadan gelen mutasyonlar.
import { G, emit, rand } from '../core/state.js';
import { BEES, BBY } from '../data/bees.js';
import { TUR, MUT } from '../data/mutasyon.js';
import { beePow, spend, recalc, save, prog, active, xp } from './progress.js';
import { sfx } from '../core/audio.js';
import { burst } from '../world/fx.js';

const tlDegil = b => BBY[b.id].tl === undefined, zayif = (a, b) => beePow(a) - beePow(b);
export const SANS_BIR = { 3: 0.5, 4: 0.7, 5: 0.85, 6: 1 }, SANS_TUR = { 2: 0.35, 3: 0.65, 4: 1 };
export const birFiyat = r => 2000 * 25 ** r, turFiyat = (r, v) => 5000 * 25 ** r * (v === 2 ? 10 : 1);
export const birOlur = b => tlDegil(b) && BBY[b.id].r < 6;
const ozel = b => b.v || b.h || b.mu || b.st;
// degerli (altin, dev, mutasyonlu, yildizli) petlere dokunmadan en zayif nadirlikten secer
export function birOneri() { for (let r = 0; r < 6; r++) { const L = G.save.bees.filter(b => birOlur(b) && BBY[b.id].r === r && !ozel(b)).sort(zayif); if (L.length >= 3) return L.slice(0, 6); } return []; }
function bitir() { const s = G.save; let n; while (active().length < s.slots && (n = s.bees.find(x => !x.a))) n.a = 1; recalc(); emit('hive'); save(); }
export function birlestir(L) {
  const s = G.save, n = L.length, r = L.length ? BBY[L[0].id].r : 9; if (!SANS_BIR[n] || new Set(L).size !== n || L.some(b => !s.bees.includes(b) || !birOlur(b) || BBY[b.id].r !== r) || !spend(birFiyat(r))) return null;
  const ust = Math.random() < SANS_BIR[n], P = BEES.filter(d => d.r === r + (ust ? 1 : 0)), d = P[(Math.random() * P.length) | 0], b = { id: d.id, lv: Math.max(1, Math.round(L.reduce((t, x) => t + x.lv, 0) / n)), xp: 0, st: 0, a: 0 };
  if (L.some(x => x.h)) b.h = 1; s.bees = s.bees.filter(x => !L.includes(x)); s.bees.push(b); const isNew = !s.found[d.id]; s.found[d.id] = (s.found[d.id] || 0) + 1; if (isNew) { s.st.found++; prog('collect', 0, Object.keys(s.found).length, true); }
  for (let q = 1; q < 7; q++) prog('rarity', q, s.bees.filter(x => BBY[x.id].r >= q).length, true); xp(10 + d.r * 25); bitir(); return { b, d, isNew, ust };
}
// v: hedef cesit (1 altin, 2 gokkusagi). Kaynak: ayni petin bir alt cesidi, gucluden zayifa
export const turKaynak = (id, v) => G.save.bees.filter(b => b.id === id && (b.v || 0) === v - 1).sort((a, b) => zayif(b, a));
export const turListe = v => [...new Set(G.save.bees.filter(b => tlDegil(b) && (b.v || 0) === v - 1).map(b => b.id))].map(id => ({ id, L: turKaynak(id, v) })).sort((a, b) => b.L.length - a.L.length || BBY[b.id].r - BBY[a.id].r);
export function turYap(id, v, n) {
  const s = G.save; if (!BBY[id] || BBY[id].tl !== undefined || !TUR[v] || !SANS_TUR[n]) return null; const L = turKaynak(id, v); if (L.length < n || !spend(turFiyat(BBY[id].r, v))) return null;
  const b = L[0], git = L.slice(-(n - 1)), ok = Math.random() < SANS_TUR[n]; s.bees = s.bees.filter(x => !git.includes(x)); if (ok) { b.v = v; for (const x of git) if (x.h) b.h = 1; } sfx(ok ? 'rare' : 'err'); bitir(); return { b, ok };
}
// ---- mutasyon: hava olayi surerken arada bir, gorevdeki bir pet o havanin mutasyonunu kapar. Guclu mutasyon zayifin yerine gecer.
let sayac = 14;
export function mutla(w = G.weather.id) {
  const m = MUT[w]; if (!m) return null; const L = active().filter(b => (MUT[b.mu]?.k || 1) < m.k); if (!L.length) return null; const b = L[(Math.random() * L.length) | 0]; b.mu = w; recalc(); emit('hive'); emit('mutasyon', b);
  const e = G.beesE?.find(q => q.d === b); if (e) { const p = e.g.position; burst(p.x, p.y, p.z, 26, { c: [m.c, '#fff'], t: 'star', sp: 4, size: 0.5, b: 2.2 }); } sfx('magic'); return b;
}
export function updMutasyon(dt) { if (!MUT[G.weather?.id] || G.uiOpen || !G.started) return; if ((sayac -= dt) > 0) return; sayac = rand(18, 28); if (Math.random() < 0.6) mutla(); }
