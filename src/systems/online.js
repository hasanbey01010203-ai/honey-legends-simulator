// Birlikte oynama: site kokundeki /online.js oda sistemini kullanir. Herkes kendi oyununu oynar, arkadaslar ayni dunyada gorunur.
import { Vector3 } from 'three';
import { G, clamp, damp, angDamp, on } from '../core/state.js';
import { yabanci, dress } from '../entities/player.js';
import { TOOLS } from '../data/equipment.js';
import { inp } from '../core/input.js';
import { takasOlay, takasIste, takasGitti } from './takas.js';
let S; const v = new Vector3(), n2 = x => Math.round(x * 100) / 100, EK = ['tool', 'bag', 'mask', 'boot', 'armor', 'wing', 'glider'];
const temizEk = e => { const o = {}; EK.forEach((k, i) => { const x = Array.isArray(e) ? e[i] : 0; o[k] = Number.isInteger(x) && (x >= -1 && x < TOOLS.length || k === 'bag' && x === 99) ? x : k === 'tool' || k === 'bag' ? 0 : -1; }); return o; };
export function buildOnline() {
  if (!window.KryzeOnline) return; S = window.KryzeOnline.kur({
    oyun: 'honey', ad: () => G.save.acc.name, yer: 'left:calc(14px + var(--sl));top:calc(236px + var(--st))',
    sozler: ['Selam!', 'Gel buraya!', 'Polen toplayalım', 'Boss’a gidelim', 'Beni takip et', 'Bekle', 'Teşekkürler!', 'Süper!', 'Görüşürüz'],
    gorunus: () => EK.map(k => (k === 'bag' && G.save.tlz?.canta ? 99 : G.save.eq[k])), once: () => { for (const k of ['mx', 'my']) inp[k] = 0; G.uiOpen = true; }, sonra: () => { const m = document.getElementById('modal'), o = document.getElementById('over'); G.uiOpen = !m.hidden || !o.hidden; },
    durum: () => { const p = G.player, s = p.st; return !G.started || p.dead ? null : [n2(p.pos.x), n2(p.pos.y), n2(p.pos.z), n2(p.face), n2(s.speed || 0), s.air ? 1 : 0, n2(s.vy || 0), s.collect > 0 ? 1 : 0, s.glide ? 1 : 0, s.swim ? 1 : 0]; },
    ciz(k, dt, yas) {
      const [x, y, z, a, hiz, hv, vy, top, gl, yuz] = k.s; if (!k.p) { k.p = yabanci(temizEk(k.g)); G.scene.add(k.p.rig.g); k.p.rig.g.position.set(x, y, z); k.yz = a; } else if (k.yeni) dress(k.p, temizEk(k.g));
      const p = k.p, g = p.rig.g, P = g.position, h = clamp(hiz, 0, 4), il = h > 0.05 ? Math.min(yas, 0.25) * h * 9 : 0, tx = x + Math.sin(a) * il, tz = z + Math.cos(a) * il; if (Math.hypot(tx - P.x, y - P.y, tz - P.z) > 14) P.set(x, y, z); else { P.x = damp(P.x, tx, 12, dt); P.y = damp(P.y, y, 12, dt); P.z = damp(P.z, tz, 12, dt); }
      k.yz = angDamp(k.yz, a, 12, dt); g.rotation.y = k.yz; k.sw = top ? (k.sw > 0 ? k.sw - dt * 2.5 : 1) : 0; Object.assign(p.st, { speed: h, air: !!hv, vy, collect: Math.max(0, k.sw), glide: !!gl, swim: !!yuz, lean: 0 }); p.rig.anim(dt, p.st); p.glider.visible = !!gl; const w = Math.sin(G.time * 2.4) * 0.12; p.wL.rotation.y = 0.42 - w * 0.7; p.wR.rotation.y = -0.42 + w * 0.7; g.visible = P.distanceTo(G.camera.position) < 260;
    },
    olay: (k, o) => takasOlay(k, o), eylem: ['Takas yap', k => takasIste(k)],
    sil(k) { takasGitti(k); if (!k.p) return; k.p.rig.g.removeFromParent(); k.p.mat.dispose(); k.p = null; },
    ekran(k) { if (!k.p?.rig.g.visible) return null; v.copy(k.p.rig.g.position); v.y += 3; const d = v.distanceTo(G.camera.position); v.project(G.camera); return v.z > 1 || d > 120 || G.uiOpen ? null : [(v.x + 1) / 2 * innerWidth, (1 - v.y) / 2 * innerHeight]; },
  }); S.goster(false); on('start', () => { S.goster(true); if (window.KRYZE_C?.mod === 'cok') { const a = Math.random() * 6.283, p = G.player.pos; p.x += Math.sin(a) * 2.4; p.z += Math.cos(a) * 2.4; } }); G.online = S;
}
export const updateOnline = dt => S?.kare(dt);
