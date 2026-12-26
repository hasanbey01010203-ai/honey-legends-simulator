// Sicak hava balonlari: dilimli zarf, hasir sepet, yanan alev; gokyuzunde agir agir suzulurler
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { G } from '../core/state.js';
import { models } from '../core/assets.js';
const TEMA = [['#e8352e', '#fff4e0', '#ffc83a'], ['#2a6ad8', '#ffffff', '#7ad0ff'], ['#ff8a2e', '#fff0c0', '#ffc21f'], ['#8a3ad0', '#ff9ad8', '#ffe07a'], ['#1fa88a', '#f4fff0', '#ffd84a'], ['#ff5a9a', '#ffffff', '#8ad8ff'], ['#ffc21f', '#3a2a20', '#ffe88a']];
const C = new THREE.Color(), hizli = [];
const renk = (g, f) => { const p = g.attributes.position, c = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { C.set(typeof f === 'string' ? f : f(p.getX(i), p.getY(i), p.getZ(i), i)); c.set([C.r, C.g, C.b], i * 3); } g.setAttribute('color', new THREE.BufferAttribute(c, 3)); return g; };
function zarf([a, b, d]) {
  const N = 16, S = 6, U = N * S, eg = new THREE.CatmullRomCurve3([[0.82, 4.7], [1.05, 5.25], [2.05, 6.5], [3.25, 8], [4.05, 9.7], [4.25, 11.2], [3.85, 12.6], [2.75, 13.75], [1.35, 14.4], [0.02, 14.6]].map(([x, y]) => new THREE.Vector3(x, y, 0))).getPoints(36), V = [], K = [], I = [];
  // her dilim kendi koselerini tasir: renk sinirlari keskin kalir
  for (let n = 0; n < N; n++) { const o = V.length / 3; eg.forEach((q, j) => { for (let i = 0; i <= S; i++) { const u = i / S, t = ((n + u) / N) * Math.PI * 2, w = Math.sin(u * Math.PI), r = q.x * (1 + 0.045 * w); V.push(Math.cos(t) * r, q.y, Math.sin(t) * r); } });
    for (let j = 0; j < eg.length - 1; j++) for (let i = 0; i < S; i++) { const x = o + j * (S + 1) + i, y = x + S + 1; I.push(x, y, x + 1, x + 1, y, y + 1); }
    eg.forEach((q, j) => { for (let i = 0; i <= S; i++) { const kus = q.y > 10.1 && q.y < 11.5, tepe = q.y > 14 || q.y < 5.3; C.set(kus || tepe ? d : n % 2 ? b : a); if (kus && n % 2) C.lerp(new THREE.Color(b), 0.35); const g = 1 - 0.12 * (i === 0 || i === S); K.push(C.r * g, C.g * g, C.b * g); } }); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(V, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(K, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
}
function sepet() {
  const L = [], ek = (g, c, x = 0, y = 0, z = 0) => { g.translate(x, y, z); L.push(renk(g.index ? g.toNonIndexed() : g, c)); };
  const or = (x, y, z) => ((Math.floor(y * 9) + Math.floor((x + z + 9) * 5)) % 2 ? '#b8803e' : '#d9a865');
  for (const [x, z, w, d] of [[0, 0.86, 1.8, 0.12], [0, -0.86, 1.8, 0.12], [0.86, 0, 0.12, 1.6], [-0.86, 0, 0.12, 1.6]]) ek(new THREE.BoxGeometry(w, 1.15, d, 9, 9, 9), or, x, 2.17, z);
  ek(new THREE.BoxGeometry(1.8, 0.14, 1.8), '#8a5a2e', 0, 1.6, 0);
  for (const [x, z, w, d] of [[0, 0.88, 2, 0.2], [0, -0.88, 2, 0.2], [0.88, 0, 0.2, 2], [-0.88, 0, 0.2, 2]]) ek(new THREE.BoxGeometry(w, 0.18, d), '#6a3a1e', x, 2.8, z);
  for (const x of [-1, 1]) for (const z of [-1, 1]) { const g = new THREE.TubeGeometry(new THREE.LineCurve3(new THREE.Vector3(x * 0.86, 2.8, z * 0.86), new THREE.Vector3(x * 0.6, 4.8, z * 0.6)), 1, 0.035, 5); ek(g, '#5a4030'); const k = new THREE.SphereGeometry(0.2, 8, 6); k.scale(1, 1.5, 1); ek(k, '#c8a878', x * 1.05, 2.2, z * 1.05); }
  ek(new THREE.CylinderGeometry(0.16, 0.22, 0.4, 10), '#9aa4b0', 0, 3.75, 0); ek(new THREE.TorusGeometry(0.62, 0.04, 6, 20).rotateX(Math.PI / 2), '#8a94a0', 0, 3.6, 0); return mergeGeometries(L);
}
let sepG, alevG;
export function balonYap(t = 0) {
  const o = new THREE.Group(), z = new THREE.Mesh(zarf(TEMA[t % TEMA.length]), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, side: THREE.DoubleSide, emissive: '#ff9a3a', emissiveIntensity: 0.04 })), s = new THREE.Mesh((sepG ||= sepet()), (sepet.m ||= new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 })));
  const a = new THREE.Mesh((alevG ||= new THREE.ConeGeometry(0.2, 1.1, 10).translate(0, 0.55, 0)), new THREE.MeshBasicMaterial({ color: '#ffb84a', toneMapped: false })); a.material.color.multiplyScalar(2); a.position.y = 3.95; a.name = 'alev'; z.name = 'zarf'; z.castShadow = s.castShadow = true; o.add(z, s, a); return o;
}
// merkez x, z, dolasma yaricapi, yukseklik, tema, boy
const YER = [[-30, 70, 26, 36, 0, 1.15], [70, -34, 30, 44, 1, 1.25], [-72, -48, 24, 48, 3, 1], [120, 66, 30, 40, 2, 1.2], [-150, 70, 26, 38, 4, 1.05], [232, 60, 34, 42, 5, 1.2], [14, -96, 28, 50, 6, 1]];
export function buildBalon() { models.balloon = balonYap(0); YER.forEach(([x, z, r, y, t, s], i) => { const o = balonYap(t); o.scale.setScalar(s); G.scene.add(o); hizli.push({ o, x, z, r, y, i, a: i * 1.9 }); }); G.balonlar = hizli; }
export const alevle = (o, i = 0) => { const T = G.time, yan = Math.sin(T * 0.7 + i * 2.1) > 0.35, a = o.children[2], z = o.children[0]; a.visible = yan; if (yan) a.scale.set(1, 0.8 + Math.abs(Math.sin(T * 23 + i)) * 0.6, 1); const g = z.material, h = (yan ? 0.16 : 0.03) + (G.night || 0) * (yan ? 0.5 : 0.22); g.emissiveIntensity += (h - g.emissiveIntensity) * 0.1; };
export function updateBalon(dt) {
  const P = G.player.pos; for (const b of hizli) { b.a += dt * 0.6 / b.r; const T = G.time + b.i * 9, x = b.x + Math.cos(b.a) * b.r, z = b.z + Math.sin(b.a) * b.r * 0.7; b.o.position.set(x, b.y + Math.sin(T * 0.22) * 2.6, z); b.o.rotation.set(Math.sin(T * 0.5) * 0.025, b.a * 0.4 + b.i, Math.cos(T * 0.42) * 0.03); b.o.visible = P.x < 700; if (b.o.visible) alevle(b.o, b.i); }
}
