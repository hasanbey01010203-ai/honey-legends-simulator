// Patronlar. zone: hangi bolgede, altar: sunak yeri [x, z] (yoksa bolgenin kendi sunagi), i: guc sirasi (yoksa bolgeninki), R: dovus alaninin yaricapi
// en: buyutulmus dusman modeli, sc: olcek, tac: basindaki sus, tint: renk
import { ZBY } from './zones.js';
export const BOSS = {
  ugur: { n: 'Uğur Böceği Ana', c: '#ff5a4a', r: 2.2, h: 4.6, hp: 1, en: 'ladybug', sc: 3.4, tac: 'mask_4', atk: ['charge', 'pools', 'leap'], zone: 'vadi', altar: [-10, 29], R: 14 },
  tirtil: { n: 'Obur Tırtıl', c: '#a8ff5a', r: 2.3, h: 4.4, hp: 1.1, en: 'worm', sc: 3.3, tac: 'mask_0', atk: ['web', 'cross', 'charge', 'pools'], zone: 'papatya', altar: [24, -72] },
  wasp: { n: 'Dev Eşek Arısı', c: '#ffc21f', r: 2.2, h: 5, hp: 1, fly: 1, atk: ['charge', 'fan', 'rain', 'spiral'], zone: 'aycicek' },
  spider: { n: 'Dev Örümcek', c: '#b8ff4a', r: 2.4, h: 4, hp: 1.1, atk: ['leap', 'web', 'pools', 'cross', 'charge'], zone: 'mantar' },
  yengec: { n: 'Kıskaç Kral', c: '#ff8ab8', r: 2.7, h: 4.6, hp: 1.3, en: 'crab', sc: 3.5, tac: 'mask_6', atk: ['sweep', 'charge', 'rain', 'pound', 'cross'], zone: 'sakura', altar: [282, 118], R: 15 },
  beetle: { n: 'Kristal Böceği', c: '#8affea', r: 2.6, h: 4, hp: 1.3, atk: ['spikes', 'nova', 'charge', 'rain', 'cross'], zone: 'kristal' },
  golem: { n: 'Buz Golemi', c: '#a8ecff', r: 2.5, h: 6, hp: 1.6, atk: ['pound', 'boulder', 'pools', 'cross', 'pound'], zone: 'buz' },
  scorpion: { n: 'Volkan Akrebi', c: '#ff7a1f', r: 2.6, h: 5, hp: 1.6, atk: ['tail', 'sweep', 'rain', 'spikes', 'spiral'], zone: 'volkan' },
  firtina: { n: 'Fırtına Lordu', c: '#9ac8ff', r: 2.6, h: 5, hp: 1.7, fly: 0.6, en: 'cloud', sc: 3.4, tac: 'mask_6', tint: '#8a96c8', atk: ['rain', 'spiral', 'nova', 'fan', 'spikes'], zone: 'gok', altar: [-159, 158], R: 9 },
  muhafiz: { n: 'Kadim Muhafız', c: '#7affd0', r: 2.8, h: 6, hp: 2, en: 'guard', sc: 3.3, atk: ['pound', 'boulder', 'cross', 'sweep', 'nova'], zone: 'tapinak', altar: [45, -315], R: 12 },
  gozcu: { n: 'Kozmik Göz', c: '#c08aff', r: 2.6, h: 5, hp: 2.1, fly: 0.7, en: 'alien', sc: 3.4, tac: 'mask_6', atk: ['spiral', 'fan', 'cross', 'nova', 'rain'], zone: 'galaksi', altar: [987, 999], R: 11 },
  dragon: { n: 'Galaksi Ejderhası', c: '#ff8af0', r: 3.4, h: 8, hp: 2.6, fly: 0.4, atk: ['breath', 'rain', 'nova', 'spiral', 'leap'], zone: 'galaksi' },
  cekirge: { n: 'Zıpzıp Çekirge', c: '#8aff5a', r: 2.2, h: 4.8, hp: 1, en: 'hopper', sc: 3.3, tac: 'mask_9', atk: ['leap', 'charge', 'leap', 'fan'], zone: 'vadi', yer: 'lavanta', i: 1 },
  balcanavari: { n: 'Bal Canavarı', c: '#ffb52e', r: 2.5, h: 4.6, hp: 1.2, en: 'slime', sc: 3.6, tac: 'mask_4', tint: '#ffb52e', atk: ['pools', 'leap', 'spiral', 'nova'], zone: 'papatya', yer: 'gelincik', i: 2 },
  mantarbaba: { n: 'Mantar Baba', c: '#ff6a5a', r: 2.6, h: 5.2, hp: 1.2, en: 'shroom', sc: 3.6, atk: ['rain', 'pound', 'pools', 'cross'], zone: 'mantar', yer: 'sumbul', i: 4 },
  kordev: { n: 'Kor Devi', c: '#ff5a1f', r: 2.6, h: 6.2, hp: 1.6, md: 'golem', sc: 1.1, tint: '#ff7a4a', atk: ['boulder', 'pound', 'spikes', 'rain', 'cross'], zone: 'volkan', yer: 'kor', i: 7.4 },
  jole: { n: 'Jöle Kral', c: '#ff8ad8', r: 2.9, h: 5.4, hp: 2, en: 'slime', sc: 4.2, tac: 'mask_6', tint: [1, 0.5, 26], atk: ['leap', 'spiral', 'pools', 'nova', 'leap'], zone: 'seker', altar: [1131, 1000], R: 12, i: 10.5 },
  yarasa: { n: 'Gece Kanadı', c: '#8ab0ff', r: 2.8, h: 5.6, hp: 2.1, fly: 0.9, en: 'bat', sc: 4, tac: 'mask_12', tint: '#9ab4ff', atk: ['charge', 'fan', 'spiral', 'rain', 'cross'], zone: 'gece', altar: [1131, 1074], R: 12, i: 11 },
  kutsal: { n: 'Kutsal Kraliçe', c: '#ffe88a', r: 3, h: 7, hp: 2.4, fly: 1, md: 'wasp', sc: 1.45, tac: 'mask_14', tint: '#ffe9a0', atk: ['spiral', 'cross', 'fan', 'nova', 'charge', 'rain'], zone: 'kutsal', altar: [1084, 1074], R: 12, i: 11.5 },
  karanlik: { n: 'Karanlık Kraliçe', c: '#b04aff', r: 3.2, h: 7.5, hp: 4, fly: 1, md: 'wasp', sc: 1.5, tac: 'mask_6', tint: '#6a3a9a', atk: ['spiral', 'charge', 'cross', 'rain', 'nova', 'leap', 'fan', 'spikes'], zone: 'vadi', altar: [-47, 19], i: 11, R: 14, son: 1 },
};
for (const k in BOSS) { const b = BOSS[k], z = ZBY[b.zone]; b.id = k; const t = b.yer && ZBY[b.yer]; b.altar ||= t ? [t.x + 12, t.z] : z.altar; b.i ??= z.i; b.R ||= t ? 14 : 19; b.need = t ? t.need : z.need; }
export const BOSSES = Object.values(BOSS);
// Son patronun muhru: otekilerin hepsi yenilince acilir
export const kupa = s => BOSSES.filter(b => s.st.bossK?.[b.id]).length;
export const muhur = s => BOSSES.filter(b => !b.son && b.i <= 10 && !s.st.bossK?.[b.id]).length;
// Gunun patronu: her gun degisir, ilk yenilgide odulu iki kat
export const gunNo = () => { const d = new Date(); return Math.floor((d - d.getTimezoneOffset() * 6e4) / 864e5); };
export const gununki = n => { const L = BOSSES.filter(b => !b.son && n >= b.need); return L[(gunNo() * 7) % L.length]; };
