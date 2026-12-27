// Pet cesitleri (altin, gokkusagi) ve hava olaylarindan gelen mutasyonlar. Kayitta: pet.v = 1 | 2, pet.mu = MUT anahtari
export const TUR = [null, { n: 'Altın', k: 1.5, c: '#ffc21a' }, { n: 'Gökkuşağı', k: 2.5, c: '#ff6ad8' }];
const m = (n, ic, k, c) => ({ n, ic, k, c });
// anahtar = hava olayi (systems/world.js WEATHER)
export const MUT = {
  yagmur: m('Islak', '💧', 1.1, '#6ac8ff'), ruzgar: m('Esintili', '🍃', 1.1, '#a8f0b8'), polen: m('Polenli', '🌼', 1.15, '#ffe14a'), bal: m('Ballı', '🍯', 1.2, '#ffa51f'), kar: m('Buzlu', '❄️', 1.25, '#b8ecff'),
  firtina: m('Şimşekli', '⚡', 1.3, '#fff04a'), yildiz: m('Yıldızlı', '🌠', 1.35, '#8affea'), kanliay: m('Kanlı Ay', '🌕', 1.45, '#ff4a5a'), gokkusagi: m('Prizma', '🌈', 1.6, '#ff8af0'),
};
export const turK = b => (TUR[b.v]?.k || 1) * (MUT[b.mu]?.k || 1);
export const turAd = b => `${MUT[b.mu] ? MUT[b.mu].n + ' ' : ''}${b.h ? 'Dev ' : ''}${TUR[b.v] ? TUR[b.v].n + ' ' : ''}`;
