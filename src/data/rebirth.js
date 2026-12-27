// Rebirth: 20 basamak. bal: gereken bal, e: [yumurta no, adet], b: kalici guc (recalc icindeki carpanlar), d: aciklama
// Her basamak ayrica polen ve kapasite +%60, bal +%25, saldiri +%50 verir (progress.js recalc).
// Gelir son aletten sonra yavas arttigi icin gereken bal da sona dogru yavas artar: her tur bir oncekinden biraz uzun surer.
const r = (bal, e, b, d) => ({ bal, e, b, d });
export const REB = [
  r(1e8, [3, 1], { speed: 1.08 }, 'Hız +%8'), r(8e9, [3, 1], { convert: 1.25 }, 'Bala çevirme +%25'), r(3e11, [3, 2], { luck: 1.1 }, 'Şans +%10'), r(1e13, [3, 2], { xp: 1.5 }, 'Tecrübe +%50'), r(2e14, [4, 1], { beePollen: 1.25 }, 'Pet gücü +%25'),
  r(3e15, [4, 1], { airJ: 1 }, 'Havada +1 zıplama'), r(2e16, [4, 2], { beeSpeed: 1.15 }, 'Pet hızı +%15'), r(1e17, [4, 2], { luck: 1.1 }, 'Şans +%10'), r(3.5e17, [4, 3], { convert: 1.5 }, 'Bala çevirme +%50'), r(9e17, [12, 1], { beePollen: 1.5 }, 'Pet gücü +%50'),
  r(2e18, [10, 1], { goldRate: 1.25 }, 'Altın Çiçek sıklığı +%25'), r(3.5e18, [10, 1], { speed: 1.08 }, 'Hız +%8'), r(5.5e18, [10, 2], { ability: 1.25 }, 'Pet yetenekleri +%25 sık'), r(8e18, [10, 2], { crit: 0.05 }, 'Kritik şansı +%5'), r(1.1e19, [6, 1], { beePollen: 1.5 }, 'Pet gücü +%50'),
  r(1.5e19, [6, 1], { xp: 2 }, 'Tecrübe 2 kat'), r(2e19, [6, 2], { luck: 1.15 }, 'Şans +%15'), r(2.7e19, [6, 2], { convert: 2 }, 'Bala çevirme 2 kat'), r(3.6e19, [6, 3], { beeSpeed: 1.2 }, 'Pet hızı +%20'), r(5e19, [12, 3], { beePollen: 2 }, 'Pet gücü 2 kat'),
];
