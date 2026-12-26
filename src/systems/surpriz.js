// Gizli surprizler (Easter egg): dunyaya saklanmis esyalar ve gizli hareketler. Bulunanlar kayitta s.sr icinde durur.
import * as THREE from 'three';
import { G, emit, on, rand, fmt } from '../core/state.js';
import { clone, makeMat } from '../core/assets.js';
import { terrainY, slopeAt, VOLC } from '../world/terrain.js';
import { groundAt } from '../world/physics.js';
import { part, burst, ring } from '../world/fx.js';
import { addHoney, addBuff, income, prog, xp, save } from './progress.js';
import { sfx } from '../core/audio.js';

// [ad, bulununca okunan yazi]
const YAZI = {
  cuce: ['Kaçak Bahçe Cücesi', 'Kırmızı şapkası biraz yanmış. "Manzara için geldim" diyor.'], kardan: ['Erimeyen Kardan Adam', 'Lavın yanında duruyor. Terliyor ama gururundan söylemiyor.'], ayari: ['Gece Bekçisi Arı', 'Yalnız geceleri kuyunun üstünde uçar. Gündüz ne yaptığını kimse bilmiyor.'], motor: ['Paslı Motosiklet', 'Selesinde bir çiçek çıkartması var. Çiçek Moto’dan kaçıp gelmiş olmalı.'],
  ayna: ['Kırık Ayna', 'Aynada senin arkanda biri daha var. Döndün, kimse yok. Kırığın köşesinde "Blood Mirror" yazıyor.'], ucak: ['Kâğıttan Uçak', 'Kanadında bir kalkış izni: "Uçak Atölyesi, 1 kişilik."'], sah: ['Kayıp Şah', 'Satranç tahtasından kaçmış. "Mat olmaktansa çiçek koklarım" demiş.'], cay: ['Racon Çayı', 'Demi tam kıvamında, iki şekerli. Bardağın altında "Hırt’a selam" yazıyor.'],
  taht: ['Boş Yıldız Tahtı', 'Galaksinin kralı bal almaya çıkmış, dönmemiş. Oturdun; biraz soğuk.'], yildiz: ['Yıldız Peteği', 'Piramidin tepesinde duran bu petek, dünyadaki bütün peteklerden eski.'], logo: ['Meraklı Parmaklar', 'Oyun adına yedi kez dokundun. Arılar bunu fark etti.'], konami: ['Eski Usul Hile', 'Yukarı, yukarı, aşağı, aşağı... Ama burada hile yok, yalnızca alkış var.'],
};
export const SR = Object.keys(YAZI), SRN = SR.length;
export function bul(k) {
  const s = G.save; if (!YAZI[k] || s.sr[k]) return; s.sr[k] = 1; const n = s.st.surpriz = Object.keys(s.sr).length, h = Math.max(3000, income() * 60); addHoney(h, true); s.jelly += 2; s.treats += 15; xp(200 + s.lvl * 30); addBuff('luck', 1.2, 120, 'Sürpriz Şansı', '🥚'); sfx('rare');
  const p = G.player.pos; burst(p.x, p.y + 2, p.z, 60, { c: ['#ffe14a', '#ff8af0', '#8affea', '#fff'], t: 'star', sp: 6, vy: 5, g: 6, size: 0.55, life: 1.4, b: 2 });
  emit('reward', { t: `🥚 ${YAZI[k][0]}`, ic: 'ev_gift', out: [YAZI[k][1], `${fmt(h)} bal, 2 Kraliyet Jölesi, 15 kurabiye`, `Sürpriz ${n} / ${SRN}`] });
  if (n === SRN) { s.jelly += 50; s.eggs[6] += 3; emit('reward', { t: 'Bütün sürprizleri buldun!', ic: 'egg_5', out: ['Bu oyunda senden saklanacak bir şey kalmadı.', '50 Kraliyet Jölesi', '3 Kutsal Yumurta'] }); } save();
}
const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.55, ...o }), mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; return o; }, tur = (p, m) => mesh(new THREE.LatheGeometry(p.map(q => new THREE.Vector2(...q)), 24), m);
const YAP = {
  motor() { const g = new THREE.Group(), l = M('#26221f', { roughness: 0.9 }), k = M('#a4402c', { roughness: 0.8 }), c = M('#8a8f96', { metalness: 0.7, roughness: 0.45 }); for (const x of [-0.95, 0.95]) g.add(mesh(new THREE.TorusGeometry(0.42, 0.13, 10, 24), l, x, 0.55), mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.2, 10).rotateX(Math.PI / 2), c, x, 0.55)); const d = mesh(new THREE.SphereGeometry(0.36, 16, 12), k, 0.25, 1.12); d.scale.set(1.25, 0.72, 0.75); const s = mesh(new THREE.BoxGeometry(0.95, 0.14, 0.34), l, -0.55, 1.1), ç = mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.05, 8), c, 0.8, 1.02); ç.rotation.z = 0.32; const gd = mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.9, 8).rotateX(Math.PI / 2), c, 0.62, 1.52), eg = mesh(new THREE.CylinderGeometry(0.08, 0.1, 1.3, 10).rotateZ(Math.PI / 2), c, -0.35, 0.4, 0.28); g.add(d, s, ç, gd, eg, mesh(new THREE.BoxGeometry(0.6, 0.5, 0.36), c, 0, 0.72), mesh(new THREE.SphereGeometry(0.15, 12, 10), M('#fff4c8', { emissive: '#ffe9a0', emissiveIntensity: 0.4 }), 0.88, 1.28)); g.rotation.x = -0.16; return g; },
  ayna() { const g = new THREE.Group(), t = M('#3a2116', { roughness: 0.7 }), a = M('#b9c6d2', { metalness: 1, roughness: 0.06, envMapIntensity: 2.4 }); g.add(mesh(new THREE.BoxGeometry(1.5, 2.6, 0.12), t, 0, 1.35), mesh(new THREE.BoxGeometry(1.22, 2.3, 0.04), a, 0, 1.35, 0.06)); for (let i = 0; i < 6; i++) { const q = mesh(new THREE.BoxGeometry(0.02, 0.7 + i * 0.12, 0.02), M('#1a0d0d'), 0.1, 1.5, 0.09); q.rotation.z = i * 1.05; g.add(q); } g.add(mesh(new THREE.BoxGeometry(0.05, 0.6, 0.02), M('#7a0f12', { roughness: 0.3 }), -0.3, 1.1, 0.09)); g.rotation.x = -0.12; return g; },
  ucak() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 1.3, -1, 0.12, -0.9, -0.12, 0, -0.9, 0, 0, 1.3, 0.12, 0, -0.9, 1, 0.12, -0.9, 0, 0, 1.3, -0.12, 0, -0.9, 0, -0.42, -0.8, 0, 0, 1.3, 0, -0.42, -0.8, 0.12, 0, -0.9], 3)); g.computeVertexNormals(); const o = new THREE.Group(); o.add(mesh(g, M('#fdfcf6', { side: 2, roughness: 0.9 }), 0, 1.5)); return o; },
  sah() { const m = M('#f2e4c8', { roughness: 0.35 }), g = tur([[0, 0], [0.72, 0], [0.72, 0.16], [0.56, 0.3], [0.36, 0.5], [0.27, 1.3], [0.4, 1.5], [0.28, 1.6], [0.44, 2.15], [0.3, 2.3], [0, 2.4]], m); g.add(mesh(new THREE.BoxGeometry(0.12, 0.5, 0.1), m, 0, 2.6), mesh(new THREE.BoxGeometry(0.34, 0.12, 0.1), m, 0, 2.66)); const o = new THREE.Group(); o.add(g); for (let i = 0; i < 9; i++) o.add(mesh(new THREE.BoxGeometry(0.8, 0.08, 0.8), M(i % 2 ? '#f1ddc7' : '#7c2f3c'), (i % 3 - 1) * 0.8, 0, ((i / 3 | 0) - 1) * 0.8)); return o; },
  cay() { const g = new THREE.Group(), c = tur([[0.2, 0.1], [0.24, 0.16], [0.17, 0.42], [0.26, 0.78]], new THREE.MeshPhysicalMaterial({ color: '#ffffff', transparent: true, opacity: 0.35, roughness: 0.05, side: 2 })), s = tur([[0, 0.12], [0.2, 0.13], [0.15, 0.42], [0.22, 0.68], [0, 0.68]], M('#a8320e', { roughness: 0.15, emissive: '#6a1a04', emissiveIntensity: 0.5 })); g.add(tur([[0, 0.06], [0.42, 0.06], [0.52, 0.12], [0.5, 0.14], [0, 0.1]], M('#fbf7ef')), c, s, mesh(new THREE.BoxGeometry(0.11, 0.09, 0.11), M('#fff'), 0.36, 0.18, 0.1), mesh(new THREE.CylinderGeometry(0.5, 0.6, 0.1, 6), M('#8a5a34'))); g.scale.setScalar(1.25); return g; },
};
// yakinda duz ve kuru bir yer bul
function yer(x, z, R = 14) { let b = [x, terrainY(x, z), z], k = 1e9; for (let r = 0; r <= R; r += 2) for (let a = 0; a < 6.28; a += r ? 2.4 / r : 7) { const u = x + Math.cos(a) * r, w = z + Math.sin(a) * r, y = terrainY(u, w); if (y < 1.4 || Math.abs(groundAt(u, w, y + 9, 9) - y) > 0.05) continue; const q = slopeAt(u, w) + r * 0.012; if (q < k) { k = q; b = [u, y, w]; } } return b; }
const L = []; let ay;
function koy(k, o, [x, y, z], ry = 0, sc = 1, r = 3.2) { const g = new THREE.Group(); g.add(o); g.position.set(x, y, z); g.rotation.y = ry; g.scale.setScalar(sc); G.scene.add(g); L.push({ k, g, x, y, z }); G.spots.push({ x, y, z, r, id: 'sr_' + k, place: 1, label: () => (G.save.sr[k] || !g.visible ? null : 'Bu da ne? Yakından bak'), fn: () => bul(k) }); return g; }
export function buildSurpriz() {
  const m = n => { const o = clone(n, makeMat()); o.traverse(q => { if (q.isMesh) q.castShadow = true; }); return o; };
  { const a = 0.9, r = VOLC.cr + 7; let b = null; for (let i = 0; i < 40; i++) { const t = a + i * 0.157, x = VOLC.x + Math.cos(t) * r, z = VOLC.z + Math.sin(t) * r, q = slopeAt(x, z); if (!b || q < b[3]) b = [x, terrainY(x, z), z, q]; } koy('cuce', m('d_gnome'), b, 2.4, 0.8); }
  koy('kardan', m('snowman'), yer(92, -240, 10), 0.9, 0.9); koy('motor', YAP.motor(), yer(286, -120, 18), 1.1, 1.15); koy('ayna', YAP.ayna(), yer(-150, -60, 16), 2.2); koy('sah', YAP.sah(), yer(210, -60, 16), 0.4, 0.9); koy('cay', YAP.cay(), yer(-52, 160, 14), 0, 1);
  koy('ucak', YAP.ucak(), [-206, 112, 142], 2.2, 1); koy('taht', m('d_throne'), G.tahtYer, Math.atan2(1000 - G.tahtYer[0], 1000 - G.tahtYer[2]), 1.15); koy('yildiz', m('lost_comb'), G.piramit, 0, 1.6);
  const h = terrainY(-8, 38); ay = koy('ayari', m('b_ghost'), [-8, h, 38], 0, 0.9, 3.4);
  // ana ekrandaki oyun adina yedi dokunus
  let n = 0; document.getElementById('logo')?.addEventListener('click', () => { if (++n === 7) { G.logo7 = 1; document.getElementById('logo').animate([{ transform: 'rotate(0)' }, { transform: 'rotate(360deg)' }], 700); } }); on('start', () => G.logo7 && setTimeout(() => bul('logo'), 1500));
  // yukari yukari asagi asagi sol sag sol sag B A; telefonda seviye rozetine on dokunus
  const K = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA']; let i = 0, t = 0, d = 0; addEventListener('keydown', e => { if (!G.started || e.repeat) return; i = e.code === K[i] ? i + 1 : e.code === K[0] ? (i === 2 ? 2 : 1) : 0; if (i === K.length) { i = 0; bul('konami'); } });
addEventListener('pointerdown', e => { if (!G.started) return; const b = document.getElementById('lvl').getBoundingClientRect(); if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) return; const q = e.timeStamp; d = q - t < 1300 ? d + 1 : 1; t = q; if (d === 10) bul('konami'); }, true); // menu acilip ustunu ortse de sayar
}
let sn = 0;
export function updateSurpriz(dt) {
  if (ay) { const v = G.night > 0.6; ay.visible = v; ay.position.y = L.at(-1).y + 4.6 + Math.sin(G.time * 1.6) * 0.3; ay.position.x = -8 + Math.cos(G.time * 0.7) * 1.4; ay.position.z = 38 + Math.sin(G.time * 0.7) * 1.4; ay.rotation.y = -G.time * 0.7; }
  if ((sn -= dt) > 0) return; sn = 0.16; const P = G.player.pos; for (const q of L) { const d = Math.hypot(P.x - q.x, P.y - q.y, P.z - q.z); if (q.g !== ay) q.g.visible = d < 170; if (d < 22 && !G.save.sr[q.k] && q.g.visible && Math.random() < 0.35) part(q.x + rand(-1, 1), q.y + rand(0.4, 2.2), q.z + rand(-1, 1), { c: ['#ff8af0', '#8affea'], t: 'star', vy: 0.7, sp: 0.2, size: 0.32, b: 2 }); }
}
