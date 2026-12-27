// Takas: yalniz online odada. Iki taraf da onaylayinca 5 saniye beklenir, sonra degisim iki tarafta birden yapilir.
// Mesajlar: { tk: iste|kabul|red|mesgul|teklif|onay|iptal|hazir, k: alici, no: takas no, ... }
import { G, emit } from '../core/state.js';
import { BBY, RAR, ELI, MAXLV } from '../data/bees.js';
import { recalc, save, beePow } from './progress.js';
import { TUR, MUT, turAd } from '../data/mutasyon.js';
import { ic } from '../ui/icons.js';
import { sfx } from '../core/audio.js';
import { uiAc, uiKapa } from './dukkan.js';
const SURE = 5, ENCOK = 6; let T = null, d, sonIstek = 0; const biten = new Map();
const yolla = (k, tk, x) => G.online?.olay({ tk, k, no: T?.no, ...x });
const esc = s => String(s).replace(/[<>&"'`]/g, ''), tam = (x, u) => (Number.isInteger(x) && x >= 0 && x <= u ? x : 0);
const kisa = b => [b.id, b.lv, Math.round(b.xp) || 0, b.st, b.h ? 1 : 0, b.v || 0, b.mu || 0];
// karsidan gelen teklife guvenilmez: yalniz bilinen, TL ile alinmamis petler ve gecerli sayilar alinir
const oku = o => { if (!o || !Array.isArray(o.p)) return null; const p = []; for (const q of o.p.slice(0, ENCOK)) { if (!Array.isArray(q) || typeof q[0] !== 'string' || !Object.hasOwn(BBY, q[0]) || BBY[q[0]].tl !== undefined) return null; const lv = tam(q[1], MAXLV); if (!lv || !Number.isInteger(q[3]) || q[3] < 0 || q[3] > 5) return null; p.push({ id: q[0], lv, xp: tam(q[2], 1e12), st: q[3], a: 0, ...(q[4] ? { h: 1 } : {}), ...(TUR[q[5]] ? { v: q[5] } : {}), ...(typeof q[6] === 'string' && Object.hasOwn(MUT, q[6]) ? { mu: q[6] } : {}) }); } return { p, j: tam(o.j, 1e6), t: tam(o.t, 1e7), v: tam(o.v, 1e9) }; };
const yeni = (k, no) => ({ k: k.id, ad: esc(k.ad), no, ben: { p: [], j: 0, t: 0, v: 0 }, o: { p: [], j: 0, t: 0, v: 0 }, benOk: 0, oOk: 0, son: 0, kilit: 0, oHazir: 0 });
const bos = q => !q.p.length && !q.j && !q.t;
function pencere() { if (d) return d; d = document.createElement('dialog'); d.id = 'tks'; for (const t of ['keydown', 'keyup', 'keypress', 'pointerdown', 'mousedown', 'touchstart', 'wheel']) d.addEventListener(t, e => e.stopPropagation()); d.addEventListener('click', tik); d.addEventListener('change', degis); d.addEventListener('cancel', e => { e.preventDefault(); kapat(); }); d.addEventListener('close', uiKapa); document.body.append(d); return d; }
function ac() { pencere(); document.exitPointerLock?.(); document.getElementById('kop')?.close(); G._menu?.close(); if (!d.open) d.showModal(); uiAc(); ciz(); }
function bitir(mesaj, tur) { clearInterval(T?.z); clearInterval(T?.hz); T = null; if (d?.open) d.close(); if (mesaj) emit('toast', mesaj, tur); }
function kapat() { if (!T) return d?.close(); if (T.kilit) return; if (T.k) yolla(T.k, T.gelen ? 'red' : 'iptal'); bitir('Takas iptal edildi.'); }
export function takasListe() { const L = [...(G.online?.kisiler.values() || [])]; if (!L.length) { emit('toast', G.online?.acik ? 'Odada başka oyuncu yok.' : 'Takas için önce Online düğmesinden bir odaya gir.'); return; } if (L.length === 1) return takasIste(L[0]); G.online.pencere(); }
export function takasIste(k) {
  if (!G.online?.acik || !G.started) return; if (T) return ac(); if (Date.now() - sonIstek < 3000) { emit('toast', 'Biraz bekle, sonra yeniden sor.'); return; } sonIstek = Date.now();
  T = { ...yeni(k, Math.random().toString(36).slice(2, 12)), bekle: 1 }; yolla(k.id, 'iste'); const no = T.no; setTimeout(() => { if (T?.no === no && T.bekle) { yolla(T.k, 'iptal'); bitir(`${T.ad} yanıt vermedi.`); } }, 30000); ac();
}
export function takasGitti(k) { if (T?.k === k.id && !G.online?.kisiler.has(k.id)) { if (!T.kilit) bitir(`${T.ad} odadan çıktı. Takas yapılmadı.`); } }
export function takasOlay(k, m) {
  if (!m || typeof m.tk !== 'string' || m.k !== G.online?.ben || typeof m.no !== 'string') return; const no = m.no.slice(0, 12);
  if (m.tk === 'iste') { if (T || !G.started || G.boss) { G.online.olay({ tk: 'mesgul', k: k.id, no }); return; } T = { ...yeni(k, no), gelen: 1 }; sfx('quest'); setTimeout(() => { if (T?.no === no && T.gelen) { yolla(T.k, 'red'); bitir(); } }, 28000); return ac(); }
  if (m.tk === 'hazir' && biten.get(no)?.k === k.id) { const z = biten.get(no); if (!m.c) G.online.olay({ tk: 'hazir', k: k.id, no, c: 1, a: z.a, b: z.b }); return; } // ben bitirdim, o hala bekliyor
  if (!T || T.k !== k.id || T.no !== no) return;
  if (m.tk === 'mesgul') return bitir(`${T.ad} şu an meşgul.`); if (m.tk === 'red') return bitir(`${T.ad} takası istemedi.`); if (m.tk === 'iptal') { if (!T.kilit) bitir(`${T.ad} takası iptal etti.`); return; }
  if (m.tk === 'kabul' && T.bekle) { T.bekle = 0; sfx('coin'); return ciz(); } if (T.bekle || T.gelen) return;
  if (m.tk === 'teklif') { if (T.kilit) return; const o = oku(m.o); if (!o) return; T.o = o; sifirla(); sfx('click'); return ciz(); }
  if (m.tk === 'onay') { if (T.kilit) return; T.oOk = m.ok && m.a === T.o.v && m.b === T.ben.v ? 1 : 0; say(); return ciz(); }
  if (m.tk === 'hazir' && m.a === T.o.v && m.b === T.ben.v) { T.oHazir = 1; if (T.kilit) uygula(); }
}
function sifirla() { T.benOk = T.oOk = T.oHazir = 0; T.not = ''; T.son = 0; clearInterval(T.z); }
const degisti = () => { T.ben.v++; sifirla(); const q = T.ben; yolla(T.k, 'teklif', { o: { p: q.p.map(kisa), j: q.j, t: q.t, v: q.v } }); ciz(); };
function say() { clearInterval(T.z); T.son = 0; if (!T.benOk || !T.oOk) return; T.son = performance.now() + SURE * 1000; sfx('magic'); const n = T; T.z = setInterval(() => { if (T !== n) return clearInterval(n.z); const kl = Math.ceil((T.son - performance.now()) / 1000); const e = d.querySelector('.sy b'); if (e) e.textContent = Math.max(0, kl); if (kl <= 0) { clearInterval(T.z); kilitle(); } }, 100); }
// sorun varsa metin doner
function engel() { const s = G.save, q = T.ben; if (q.p.some(b => !s.bees.includes(b)) || q.j > s.jelly || q.t > s.treats) return 'Teklifindeki bir şey artık sende yok.'; if (s.bees.length - q.p.length + T.o.p.length > 150) return 'Kovan deposunda yer yok.'; if (s.bees.length - q.p.length < 1) return 'En az bir petin sende kalmalı.'; return ''; }
function kilitle() { const e = engel(); if (e) { yolla(T.k, 'iptal'); return bitir(e); } T.kilit = 1; const n = T, at = () => yolla(n.k, 'hazir', { a: n.ben.v, b: n.o.v }); at(); let i = 0; T.hz = setInterval(() => { if (T !== n) return clearInterval(n.hz); if (++i > 40) return bitir('Bağlantı kesildi. Takas yapılmadı.'); at(); }, 500); ciz(); if (T?.oHazir) uygula(); }
function uygula() {
  const s = G.save, q = T.ben, o = T.o, ad = T.ad; biten.set(T.no, { k: T.k, a: q.v, b: o.v }); s.bees = s.bees.filter(b => !q.p.includes(b)); const yer = s.slots - s.bees.filter(b => b.a).length; o.p.forEach((b, i) => { b.a = i < yer ? 1 : 0; s.bees.push(b); s.found[b.id] = (s.found[b.id] || 0) + 1; }); if (!s.bees.some(b => b.a)) s.bees[0].a = 1;
  s.jelly += o.j - q.j; s.treats += o.t - q.t; yolla(T.k, 'hazir', { a: q.v, b: o.v }); recalc(); save(); emit('hive'); sfx('rare'); bitir(`Takas tamam! ${ad} ile değiş tokuş yaptın.`, 'gold');
}
const kart = (b, x) => { const t = BBY[b.id], r = RAR[t.r]; return `<button type="button" class="tp${b.v ? ` v${b.v}` : ''}" style="--r:${r.c}" ${x}>${ic(b.id)}<b>${turAd(b)}${t.name}</b><small>Sv ${b.lv} ${ELI[t.el]} ${'★'.repeat(b.st)}</small></button>`; };
const dg = (t, y, c = '', x = '') => `<button type="button" class="btn ${c}" data-t="${t}" ${x}>${y}</button>`;
const taraf = (ad, q, ok, ben) => `<section class="${ok ? 'ok' : ''}"><h3>${ad}<span>${ok ? 'Onayladı ✓' : 'Hazır değil'}</span></h3><div class="tl">${q.p.map((b, i) => kart(b, ben ? `data-t="cikar:${i}" title="Geri al"` : 'disabled')).join('') || '<p>Henüz pet yok</p>'}</div>${ben ? `<div class="sy2"><label>${ic('ic_jelly')}Jöle<input type="number" inputmode="numeric" min="0" max="${G.save.jelly}" data-s="j" value="${q.j}"></label><label>${ic('ic_treat')}Kurabiye<input type="number" inputmode="numeric" min="0" max="${G.save.treats}" data-s="t" value="${q.t}"></label></div>` : `<div class="sy2"><span>${ic('ic_jelly')}${G.fmt(q.j)} jöle</span><span>${ic('ic_treat')}${G.fmt(q.t)} kurabiye</span></div>`}</section>`;
function ciz() {
  if (!d || !T) return; const kay = d.querySelector('.th')?.scrollTop || 0;
  if (T.bekle) d.innerHTML = `<h2>Takas</h2><p class="or">${T.ad} bekleniyor…</p><div class="al">${dg('kapat', 'Vazgeç', 'red')}</div>`;
  else if (T.gelen) d.innerHTML = `<h2>Takas isteği</h2><p class="or"><b>${T.ad}</b> seninle takas yapmak istiyor.</p><div class="al">${dg('kabul', 'Kabul et', 'green')}${dg('kapat', 'Reddet', 'red')}</div>`;
  else { const L = G.save.bees.filter(b => !T.ben.p.includes(b) && BBY[b.id].tl === undefined).sort((a, b) => beePow(b) - beePow(a)), kl = T.son ? Math.max(0, Math.ceil((T.son - performance.now()) / 1000)) : 0, bs = bos(T.ben) && bos(T.o), tek = bos(T.ben) !== bos(T.o);
    d.innerHTML = `<h2>${T.ad} ile takas</h2><div class="ta">${taraf('Sen veriyorsun', T.ben, T.benOk, 1)}${taraf(`${T.ad} veriyor`, T.o, T.oOk)}</div>${T.kilit ? '<p class="sy">Takas yapılıyor…</p>' : T.son ? `<p class="sy">Takas <b>${kl}</b> saniye sonra yapılacak</p>` : `<p class="nt">${T.not ? T.not : tek ? (bos(T.o) ? 'Dikkat: karşılığında hiçbir şey almıyorsun!' : 'Karşılıksız alıyorsun.') : 'Dokunduğun pet teklifine eklenir. TL puanla alınan petler takas edilemez.'}</p>`}<div class="th">${T.son || T.kilit ? '' : L.map(b => kart(b, `data-t="ekle:${G.save.bees.indexOf(b)}"`)).join('') || '<p>Verebileceğin pet yok.</p>'}</div><div class="al">${T.kilit ? '' : dg('onay', T.benOk ? 'Onayı geri al' : 'Onayla', T.benOk ? 'amber' : 'green', bs ? 'disabled' : '') + dg('kapat', 'İptal et', 'red')}</div>`; const h = d.querySelector('.th'); if (h) h.scrollTop = kay; }
}
const uyar = t => { T.not = t; ciz(); };
function tik(e) {
  const b = e.target.closest('[data-t]'); if (!b || b.disabled || !T) return; const [a, i] = b.dataset.t.split(':'); if (a === 'kapat') return kapat(); if (a === 'kabul' && T.gelen) { T.gelen = 0; yolla(T.k, 'kabul'); sfx('coin'); return ciz(); } if (T.kilit) return;
  if (a === 'ekle') { const x = G.save.bees[+i]; if (!x || T.ben.p.includes(x)) return; if (T.ben.p.length >= ENCOK) { sfx('err'); return uyar(`En fazla ${ENCOK} pet koyabilirsin.`); } if (G.save.bees.length - T.ben.p.length <= 1) { sfx('err'); return uyar('En az bir petin sende kalmalı.'); } T.ben.p.push(x); sfx('click'); degisti(); }
  else if (a === 'cikar') { T.ben.p.splice(+i, 1); sfx('click'); degisti(); }
  else if (a === 'onay') { const e2 = !T.benOk && engel(); if (e2) { sfx('err'); return uyar(e2); } T.benOk = T.benOk ? 0 : 1; yolla(T.k, 'onay', { ok: T.benOk, a: T.ben.v, b: T.o.v }); sfx('click'); say(); ciz(); }
}
function degis(e) { const k = e.target.dataset?.s; if (!k || !T || T.kilit) return; T.ben[k] = Math.max(0, Math.min(k === 'j' ? G.save.jelly : G.save.treats, Math.floor(+e.target.value) || 0)); degisti(); }
