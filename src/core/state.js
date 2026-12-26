// Paylasilan oyun durumu, olay yolu ve kucuk yardimcilar
export const G = { time: 0, dt: 0, scene: null, camera: null, renderer: null, save: null, stats: {}, paused: false, started: false };
if (typeof window !== 'undefined') window.__G = G;

const subs = {};
export const on = (e, f) => ((subs[e] ||= []).push(f), f);
export const emit = (e, a, b) => { const l = subs[e]; if (l) for (const f of l) f(a, b); };

export const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
export const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
export const angDamp = (a, b, k, dt) => { let d = (b - a) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return a + d * (1 - Math.exp(-k * dt)); };
export const rand = (a = 1, b) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a));
export const pick = a => a[(Math.random() * a.length) | 0];
export const dist2 = (ax, az, bx, bz) => (ax - bx) ** 2 + (az - bz) ** 2;
export function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// 2B deger gurultusu
const P = new Uint8Array(512); { const r = rng(42), p = [...Array(256).keys()]; for (let i = 255; i > 0; i--) { const j = (r() * (i + 1)) | 0; [p[i], p[j]] = [p[j], p[i]]; } for (let i = 0; i < 512; i++) P[i] = p[i & 255]; }
export function noise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf), X = xi & 255, Y = yi & 255;
  const a = P[P[X] + Y], b = P[P[X + 1] + Y], c = P[P[X] + Y + 1], d = P[P[X + 1] + Y + 1];
  return (lerp(lerp(a, b, u), lerp(c, d, u), v) / 255) * 2 - 1;
}
export const fbm = (x, y, o = 4) => { let s = 0, a = 0.5; for (let i = 0; i < o; i++) { s += noise(x, y) * a; x = x * 2.03 + 17; y = y * 2.03 + 5; a *= 0.5; } return s; };

const SUF = ['', 'B', 'M', 'Mr', 'T', 'Kt', 'Kn', 'Sk', 'Sp', 'O', 'N'];
export function fmt(n) {
  if (!isFinite(n)) return '∞';
  if (n < 0) return '-' + fmt(-n);
  if (n < 1000) return n < 10 && n % 1 ? n.toFixed(1).replace('.', ',') : Math.floor(n).toString();
  if (n >= 1e3 ** SUF.length) { const u = Math.floor(Math.log10(n)); return (n / 10 ** u).toFixed(2).replace('.', ',') + 'e' + u; } // kisaltmalar bitince: 1,25e40
  const e = Math.min(SUF.length - 1, Math.floor(Math.log10(n) / 3)), v = n / 10 ** (e * 3);
  return (v < 10 ? v.toFixed(2) : v < 100 ? v.toFixed(1) : Math.floor(v).toString()).replace('.', ',') + SUF[e];
}
export const fmtTime = s => { s = Math.max(0, Math.ceil(s)); return s >= 60 ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` : s + ' sn'; };
