// Baslangic vadisindeki uc makine: birlestirme, altin, gokkusagi
import * as THREE from 'three';
import { G, emit } from '../core/state.js';
export const MAKINE = [{ id: 'bir', n: 'Birleştirme', c: '#a76bf2', c2: '#5fe0ff', x: -28 }, { id: 'alt', n: 'Altın', c: '#f5a81c', c2: '#ffe27a', x: -21 }, { id: 'gok', n: 'Gökkuşağı', c: '#ff5fb0', c2: '#ffffff', x: -14 }];
export const MZ = 68, YEDI = ['#ff4a5a', '#ff9a2e', '#ffe14a', '#4cd964', '#36b8ff', '#5a6aff', '#b45aff'];
const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.45, ...o });
const tabela = (t, c) => { const v = document.createElement('canvas'); v.width = 512; v.height = 128; const x = v.getContext('2d'), tx = new THREE.CanvasTexture(v); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 4; const ciz = () => { x.fillStyle = '#3d230e'; x.beginPath(); x.roundRect(0, 0, 512, 128, 34); x.fill(); x.fillStyle = c; x.beginPath(); x.roundRect(10, 10, 492, 108, 26); x.fill(); x.font = '800 74px Baloo, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineWidth = 14; x.lineJoin = 'round'; x.strokeStyle = '#3d230e'; x.strokeText(t, 256, 68); x.fillStyle = '#fff'; x.fillText(t, 256, 68); tx.needsUpdate = true; }; ciz(); document.fonts?.load('800 74px Baloo').then(ciz, () => {}); return new THREE.MeshBasicMaterial({ map: tx, transparent: true }); };
export function buildMakine(yer) { // yer(x, z): zemini ayarlar, y dondurur
  G.makine = []; const koyu = M('#3d2a22'), metal = M('#cfd6de', { metalness: 0.6, roughness: 0.3 }), cam = new THREE.MeshPhysicalMaterial({ color: '#dff6ff', transparent: true, opacity: 0.28, roughness: 0.05, depthWrite: false });
  for (const q of MAKINE) {
    const y = yer(q.x, MZ), g = new THREE.Group(), ana = M(q.c), parlak = M(q.c2, { emissive: q.c2, emissiveIntensity: 0.7 }), ek = (ge, m, X, Y, Z, rx = 0, rz = 0) => { const o = new THREE.Mesh(ge, m); o.position.set(X, Y, Z); o.rotation.set(rx, 0, rz); o.castShadow = m !== cam; o.receiveShadow = true; g.add(o); return o; };
    ek(new THREE.CylinderGeometry(2.1, 2.3, 0.5, 28), koyu, 0, 0.1, 0); ek(new THREE.CylinderGeometry(1.95, 1.95, 0.16, 28), metal, 0, 0.42, 0); ek(new THREE.CylinderGeometry(1.35, 1.7, 1.2, 28), ana, 0, 1.05, 0); ek(new THREE.TorusGeometry(1.4, 0.13, 10, 32), metal, 0, 1.66, 0, Math.PI / 2);
    ek(new THREE.SphereGeometry(1.32, 28, 18, 0, 6.2832, 0, Math.PI / 2), cam, 0, 1.68, 0).scale.y = 1.15; const top = ek(new THREE.IcosahedronGeometry(0.5, 0), parlak, 0, 2.25, 0);
    ek(new THREE.CylinderGeometry(0.34, 0.46, 0.36, 18), metal, 0, 3.3, 0); ek(new THREE.SphereGeometry(0.26, 16, 12), parlak, 0, 3.6, 0);
    for (const s of [-1, 1]) { ek(new THREE.CylinderGeometry(0.15, 0.15, 3.9, 12), metal, s * 1.95, 1.95, 0.1); ek(new THREE.SphereGeometry(0.27, 14, 10), ana, s * 1.95, 3.95, 0.1); }
    if (q.id === 'gok') YEDI.forEach((c, i) => ek(new THREE.CylinderGeometry(1.36 + (6 - i) * 0.05, 1.41 + (6 - i) * 0.05, 0.17, 28), M(c), 0, 1.57 - i * 0.17, 0));
    const t = new THREE.Mesh(new THREE.PlaneGeometry(4.3, 1.07), tabela(q.n, q.c)), a = t.clone(); t.position.set(0, 4.6, 0.12); a.position.set(0, 4.6, 0.08); a.rotation.y = Math.PI; g.add(t, a); ek(new THREE.BoxGeometry(4.4, 0.16, 0.14), koyu, 0, 4.02, 0.1);
    g.position.set(q.x, y, MZ); g.rotation.y = Math.PI; G.scene.add(g); G.makine.push({ top, q, g });
    (G.spots ||= []).push({ x: q.x, y, z: MZ - 2.8, r: 3.1, id: 'mak_' + q.id, place: 1, mak: q.c, label: () => `${q.n} makinesini aç`, fn: () => emit('open', 'mak:' + q.id) });
  }
}
const C = new THREE.Color();
export function updMakine(dt) { if (!G.makine || Math.abs(G.player.pos.x + 21) > 90 || Math.abs(G.player.pos.z - MZ) > 90) return; for (const { top, q } of G.makine) { top.rotation.y += dt * 1.4; top.rotation.x += dt * 0.7; top.position.y = 2.25 + Math.sin(G.time * 2 + q.x) * 0.1; if (q.id === 'gok') { C.setHSL((G.time * 0.12) % 1, 0.9, 0.6); top.material.color.copy(C); top.material.emissive.copy(C); } } }
