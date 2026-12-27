// Oyun modellerinden calisma aninda ikon uretir (tek kaynak: Blender modelleri)
import * as THREE from 'three';
import { G } from '../core/state.js';
import { clone, models } from '../core/assets.js';
// Rebirth simgesi cizimdir: bal damlasinin cevresinde donen iki ok
const OK = '<path d="M20 60A44 44 0 0 1 92 30l10-10 4 38-38-4 11-11A27 27 0 0 0 38 62z"/>', REBSVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><g fill="#4cc23f" stroke="#3b2410" stroke-width="7" stroke-linejoin="round">${OK}<g transform="rotate(180 64 64)">${OK}</g></g><path d="M64 42c9 12 13 18 13 25a13 13 0 0 1-26 0c0-7 4-13 13-25z" fill="#ffb01f" stroke="#3b2410" stroke-width="5"/></svg>`;
const S = 144, cache = { ic_reb: 'data:image/svg+xml,' + encodeURIComponent(REBSVG) }; let sc, cam, rt, cv, cx, buf;
export const ic = (n, c = '') => (cache[n] ? `<img class="${c}" src="${cache[n]}" alt="" draggable="false">` : `<img class="${c}" data-ic="${n}" alt="" draggable="false">`);
function setup() {
  sc = new THREE.Scene(); cam = new THREE.PerspectiveCamera(24, 1, 0.05, 200); const a = new THREE.DirectionalLight('#fff4dc', 2.9), b = new THREE.DirectionalLight('#9ac8ff', 1.3); a.position.set(-2, 4, 4); b.position.set(3, 1, -3); sc.add(a, b, new THREE.HemisphereLight('#ffffff', '#c8a878', 1.7));
  rt = new THREE.WebGLRenderTarget(S, S, { type: THREE.HalfFloatType, samples: 4 }); cv = document.createElement('canvas'); cv.width = cv.height = S; cx = cv.getContext('2d'); buf = new Uint16Array(S * S * 4);
}
function build(n) {
  if (models[n + '_wing']) { const g = new THREE.Group(), w = clone(n + '_wing'), p = w.position.clone(), L = new THREE.Group(), R = new THREE.Group(), w2 = w.clone(); w.position.set(0, 0, 0); w2.position.set(0, 0, 0); L.add(w); L.position.copy(p); L.rotation.z = 0.35; R.add(w2); R.position.set(-p.x, p.y, p.z); R.scale.x = -1; R.rotation.z = -0.35; g.add(clone(n), L, R); return g; }
  if (n === 'chest_base') { const g = new THREE.Group(), l = clone('chest_lid'); l.rotation.x = -0.7; g.add(clone(n), l); return g; }
  if (/^wing_/.test(n)) { const g = new THREE.Group(), r = new THREE.Group(), a = clone(n), b = clone(n); a.position.set(0.1, 0, 0); b.position.set(0.1, 0, 0); r.add(b); r.scale.x = -1; g.add(a, r); return g; }
  if (/^boot_/.test(n)) { const g = new THREE.Group(), a = clone(n), b = clone(n); a.position.set(0.3, 0, 0); b.position.set(-0.3, 0, 0); g.add(a, b); return g; }
  if (/^armor_\d$/.test(n)) { const g = new THREE.Group(), t = clone(n + '_t'), a = clone(n + '_s'), b = clone(n + '_s'); t.position.set(0, 0, 0); a.position.set(0.63, 0.74, 0); b.position.set(-0.63, 0.74, 0); b.rotation.y = Math.PI; g.add(t, a, b); return g; }
  const o = clone(n); o.position.set(0, 0, 0); return o;
}
export function render(n, size) {
  if (!sc) setup(); const o = build(n), g = new THREE.Group(); g.add(o); if (/^tool_/.test(n)) { o.rotation.set(0, 0, -0.7); }
  sc.add(g); g.updateMatrixWorld(true); const bx = new THREE.Box3().setFromObject(g, true), c = bx.getCenter(new THREE.Vector3()), r = bx.getSize(new THREE.Vector3()).length() / 2 || 1; const back = /^bag_/.test(n), d = back ? new THREE.Vector3(-0.55, 0.4, -1) : /^(ic_|flag|tool_)/.test(n) ? new THREE.Vector3(0.28, 0.2, 1) : new THREE.Vector3(0.5, 0.36, 1); d.normalize();
  const dist = (r / Math.sin((cam.fov * Math.PI) / 360)) * 0.86; cam.position.copy(c).addScaledVector(d, dist); cam.lookAt(c); cam.near = dist * 0.1; cam.far = dist * 4; cam.updateProjectionMatrix();
  const R = G.renderer, tm = R.toneMapping, sh = R.shadowMap.autoUpdate, ca = R.getClearAlpha(), cc = R.getClearColor(new THREE.Color()); R.toneMapping = THREE.NoToneMapping; R.setRenderTarget(rt); R.setClearColor(0, 0); R.clear(); R.render(sc, cam); R.readRenderTargetPixels(rt, 0, 0, S, S, buf); R.setRenderTarget(null); R.toneMapping = tm; R.setClearColor(cc, ca); sc.remove(g);
  const im = cx.createImageData(S, S), D = im.data, F = THREE.DataUtils.fromHalfFloat; let x0 = S, x1 = 0, y0 = S, y1 = 0; for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const i = ((S - 1 - y) * S + x) * 4, j = (y * S + x) * 4, a = Math.min(1, F(buf[i + 3])); if (a < 0.004) continue; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; for (let k = 0; k < 3; k++) { let v = F(buf[i + k]) / a; v = v > 0.8 ? 0.8 + (1 - Math.exp(-(v - 0.8) * 2)) * 0.2 : v; D[j + k] = 255 * (v < 0.0031 ? v * 12.92 : 1.055 * v ** 0.4167 - 0.055); } D[j + 3] = a * 255; }
  cx.putImageData(im, 0, 0); const w = Math.max(x1 - x0, y1 - y0) + 4, o2 = document.createElement('canvas'); o2.width = o2.height = 128; o2.getContext('2d').drawImage(cv, (x0 + x1) / 2 - w / 2, (y0 + y1) / 2 - w / 2, w, w, 2, 2, 124, 124); return o2.toDataURL();
}
export function tickIcons(max = 2) { const L = document.querySelectorAll('img[data-ic]'); let n = 0; for (const e of L) { const k = e.dataset.ic; if (!cache[k]) { if (n >= max) continue; n++; try { cache[k] = render(k); } catch (err) { console.error('ikon', k, err); cache[k] = 'data:,'; } } e.src = cache[k]; e.removeAttribute('data-ic'); } return n; }
export const iconCache = cache;
