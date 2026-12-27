// Bolgeler. field: cicek tarlasi. need: gereken ari sayisi. pal: yer/cim/sis renkleri
export const ZONES = [
  { id: 'vadi', name: 'Başlangıç Vadisi', x: 0, z: 40, r: 56, y: 4, need: 0, val: 1, icon: '🏡', field: { x: 28, z: 14, r: 15 }, fl: ['#ffffff', '#8fd0ff', '#ff9dbb'], enemy: 'ladybug', g1: '#4f9f33', g2: '#8fd04a', fog: '#bfe3f7', amb: 'pollen', spawn: [0, 62] },
  { id: 'papatya', name: 'Papatya Tarlası', x: 0, z: -55, r: 38, y: 6, need: 2, val: 1.6, icon: '🌼', field: { x: 0, z: -58, r: 23 }, fl: ['#ffffff', '#c4d8ff', '#ffc4d8'], enemy: 'worm', g1: '#5aa838', g2: '#a8dc58', fog: '#c8e8f8', amb: 'pollen', spawn: [0, -30] },
  { id: 'aycicek', name: 'Ayçiçeği Bahçesi', x: 108, z: 8, r: 42, y: 8, need: 5, val: 3.2, icon: '🌻', field: { x: 110, z: 2, r: 24 }, fl: ['#ffd024', '#fff0a0', '#ff8a2e'], enemy: 'hopper', boss: 'wasp', altar: [132, 32], g1: '#8a9a30', g2: '#d8c84a', fog: '#f8e8c0', amb: 'pollen', spawn: [76, 14] },
  { id: 'mantar', name: 'Mantar Ormanı', x: -110, z: 0, r: 44, y: 5, need: 8, val: 6.5, icon: '🍄', field: { x: -112, z: 2, r: 23 }, fl: ['#ff5a5a', '#5ad0c8', '#b070ff'], enemy: 'shroom', boss: 'spider', altar: [-138, 26], g1: '#2f6a4a', g2: '#5aa860', fog: '#a8c8d0', amb: 'spore', spawn: [-76, 12] },
  { id: 'sakura', name: 'Sakura Adası', x: 262, z: 92, r: 47, y: 5, need: 11, val: 13, icon: '🌸', field: { x: 266, z: 98, r: 23 }, fl: ['#ffb0cc', '#fff0f6', '#ff6a9a'], enemy: 'crab', g1: '#6aa04a', g2: '#e8b8c8', fog: '#fbdce8', amb: 'petal', spawn: [226, 80] },
  { id: 'kristal', name: 'Kristal Mağarası', x: -215, z: -95, r: 37, y: 2, need: 14, val: 27, icon: '💎', field: { x: -217, z: -95, r: 21 }, fl: ['#c98bff', '#7fd8ff', '#ff8ad8'], enemy: 'bat', boss: 'beetle', altar: [-228, -70], g1: '#3a3468', g2: '#6a5ab0', fog: '#5a4a90', amb: 'spark', cave: true, spawn: [-184, -90] },
  { id: 'buz', name: 'Buz Dağı', x: -75, z: -222, r: 50, y: 46, need: 17, val: 55, icon: '❄️', field: { x: -78, z: -226, r: 24 }, fl: ['#e8fbff', '#7ac8ff', '#b8b0ff'], enemy: 'snow', boss: 'golem', altar: [-108, -200], g1: '#b4cade', g2: '#dce8f2', fog: '#dcecf8', amb: 'snow', spawn: [-66, -178] },
  { id: 'volkan', name: 'Volkan Bölgesi', x: 130, z: -205, r: 50, y: 28, need: 20, val: 110, icon: '🌋', field: { x: 124, z: -204, r: 23 }, fl: ['#ffb52e', '#ff7a5a', '#ff3a2e'], enemy: 'slime', boss: 'scorpion', altar: [160, -186], g1: '#33262a', g2: '#5a423c', fog: '#c88a70', amb: 'ember', spawn: [112, -162] },
  { id: 'gok', name: 'Gökyüzü Adaları', x: -150, z: 160, r: 74, y: 95, need: 23, val: 230, icon: '☁️', field: { x: -150, z: 160, r: 19 }, fl: ['#ffffff', '#a8d8ff', '#ffc4ee'], enemy: 'cloud', g1: '#5aa838', g2: '#a8dc58', fog: '#d4ecff', amb: 'spark', sky: true, spawn: [-105, 128, 90] },
  { id: 'tapinak', name: 'Gizli Antik Tapınak', x: 25, z: -302, r: 34, y: 6, need: 25, val: 420, icon: '🗿', field: { x: 25, z: -290, r: 17 }, fl: ['#ffe07a', '#7affd0', '#ffa0c8'], enemy: 'guard', g1: '#2f6a4a', g2: '#6ab88a', fog: '#a8d8c8', amb: 'fire', secret: true, spawn: [25, -268] },
  { id: 'galaksi', name: 'Galaksi Dünyası', x: 1000, z: 1000, r: 130, y: 100, need: 28, val: 850, icon: '🌌', field: { x: 1000, z: 1000, r: 20 }, fl: ['#ffe88a', '#8affea', '#ff8af0'], enemy: 'alien', boss: 'dragon', altar: [1070, 1000], g1: '#4a2ab8', g2: '#8a5af0', fog: '#2a1a5a', amb: 'star', sky: true, spawn: [1000, 1062, 100] },
  { id: 'seker', name: 'Şeker Diyarı', x: 1335, z: 835, r: 34, y: 170, need: 31, val: 1700, gi: 10.5, icon: '🍭', field: { x: 1337, z: 835, r: 18 }, fl: ['#ff9ad8', '#8affd8', '#ffe07a'], flm: 'sakura', enemy: 'slime', ren: [1, 0.5, 26], g1: '#e88ac0', g2: '#ffc0e0', fog: '#5a2a6a', amb: 'petal', sky: true, gizli: 1, spawn: [1315, 843, 170] },
  { id: 'gece', name: 'Ay Bahçesi', x: 1445, z: 1238, r: 34, y: 150, need: 34, val: 3400, gi: 11, icon: '🌙', field: { x: 1447, z: 1240, r: 18 }, fl: ['#c8d8ff', '#8a9aff', '#f0f4ff'], flm: 'buz', enemy: 'bat', ren: '#8ab0ff', g1: '#3a4a9a', g2: '#7a8ae0', fog: '#1a2050', amb: 'star', sky: true, gizli: 1, spawn: [1438, 1218, 150] },
  { id: 'kutsal', name: 'Kutsal Bahçe', x: 962, z: 1222, r: 34, y: 232, need: 38, val: 7000, gi: 11.5, icon: '✨', field: { x: 960, z: 1224, r: 18 }, fl: ['#ffe88a', '#ffffff', '#ffb0e0'], flm: 'tapinak', enemy: 'guard', ren: '#ffe08a', g1: '#8ab84a', g2: '#e8e08a', fog: '#5a4a6a', amb: 'spark', sky: true, gizli: 1, spawn: [982, 1214, 232] },
  // Guney kitasi: i elle verilir ki oteki bolgelerin sirasi (dusman ve boss gucu) degismesin
  { id: 'col', name: 'Altın Çöl', x: 122, z: 322, r: 48, y: 7, need: 6, val: 4.6, i: 2.5, icon: '🏜️', field: { x: 112, z: 310, r: 20 }, fl: ['#ffe07a', '#ff9a4a', '#ff6a8a'], flm: 'aycicek', enemy: 'hopper', ren: '#ffcf70', g1: '#cfa050', g2: '#efd090', fog: '#f8e4b8', amb: 'pollen', kum: 1, spawn: [80, 304] },
  { id: 'mercan', name: 'Mercan Sahili', x: -196, z: 328, r: 44, y: 4, need: 12, val: 18, i: 4.5, icon: '🏖️', field: { x: -194, z: 326, r: 21 }, fl: ['#ff8a9a', '#7affea', '#ffd07a'], flm: 'gok', enemy: 'crab', ren: '#ff9a7a', g1: '#e0c080', g2: '#f8e8b8', fog: '#c8f0f8', amb: 'pollen', kum: 1, spawn: [-158, 318] },
  { id: 'guz', name: 'Sonbahar Ormanı', x: -30, z: 398, r: 46, y: 9, need: 18, val: 74, i: 6.5, icon: '🍁', field: { x: -30, z: 402, r: 21 }, fl: ['#ffb02e', '#ff6a2e', '#d83a4a'], flm: 'mantar', enemy: 'shroom', ren: '#ffb070', g1: '#a8742a', g2: '#e0a840', fog: '#f4d8b0', amb: 'petal', spawn: [-26, 356] },
];
// Ek tarlalar: yeryuzunde bolgelerin arasina dagilmis, yaninda kendi bossu olan yerler
export const TARLA = [
  { id: 'lavanta', name: 'Lavanta Tarlası', ust: 'vadi', x: -64, z: 108, y: 5, need: 2, val: 1.4, fl: ['#a07aff', '#d0b0ff', '#ff9ae0'], flm: 'kristal' },
  { id: 'gelincik', name: 'Gelincik Tarlası', ust: 'papatya', x: -88, z: -88, y: 8, need: 4, val: 2.4, fl: ['#ff3a2e', '#ff7a4a', '#ffd0c0'], flm: 'sakura' },
  { id: 'sumbul', name: 'Sümbül Tarlası', ust: 'mantar', x: -124, z: 84, y: 4, need: 9, val: 9, fl: ['#5a8aff', '#8ad0ff', '#c8a0ff'], flm: 'aycicek' },
  { id: 'kor', name: 'Kor Çiçeği Tarlası', ust: 'volkan', x: 184, z: -142, y: 14, need: 21, val: 140, fl: ['#ff9a2e', '#ff5a3a', '#ffe07a'], flm: 'volkan' },
];
// Arenalar: bosslar arka arkaya gelir. i: guc, hk: can carpani
export const ARENA = [
  { id: 'caylak', name: 'Çaylak Arenası', x: -34, z: 138, y: 5, need: 3, i: 1, hk: 0.3, L: ['ugur', 'tirtil', 'cekirge'], egg: 1, j: 3 },
  { id: 'usta', name: 'Usta Arenası', x: 104, z: -96, y: 15, need: 13, i: 5, hk: 0.3, L: ['spider', 'yengec', 'beetle', 'mantarbaba'], egg: 3, j: 6 },
  { id: 'efsane', name: 'Efsane Arenası', x: 1132, z: 716, y: 146, need: 32, i: 10.5, hk: 0.3, L: ['golem', 'scorpion', 'muhafiz', 'gozcu', 'dragon'], egg: 6, j: 10, sky: true, gizli: 1 },
];
export const DUZ = [...TARLA.map(t => ({ ...t, r: 20 })), ...ARENA.filter(a => !a.sky).map(a => ({ ...a, r: 17, arena: 1 }))];
ZONES.forEach((z, i) => (z.i ??= i));
export const SIRALI = [...ZONES].sort((a, b) => a.need - b.need); // acilis sirasi
export const ZBY = Object.fromEntries(ZONES.map(z => [z.id, z]));
TARLA.forEach(t => Object.assign(t, { i: ZBY[t.ust].i, r: 20, field: { x: t.x - 7, z: t.z, r: 13 }, spawn: [t.x + 2, t.z + 14], icon: '🌾', tarla: 1 }));
for (const t of TARLA) ZBY[t.id] = t;

// Yollar: [x,z,y?] noktalar; y yoksa araziyi izler
export const PATHS = [
  { w: 4.5, p: [[0, 62, 4], [0, 20, 4], [-2, -8, 4.6], [0, -30, 6]] },
  { w: 4, p: [[0, 34, 4], [30, 32, 4], [52, 24, 4.4], [76, 14, 8]] },
  { w: 4, p: [[0, 30, 4], [-34, 26, 4], [-58, 18, 4.6], [-76, 12, 5]] },
  { w: 4, p: [[128, 24, 8], [152, 40, 7], [178, 54, 5], [198, 64, 4]] },
  { w: 4, p: [[-140, -22, 5], [-160, -44, 5], [-168, -76, 3.2], [-164, -90, 2.4], [-176, -95, 2], [-200, -95, 2]] },
  { w: 4.5, p: [[-14, -84, 6], [-34, -108, 11], [-70, -122, 19], [-96, -142, 27], [-88, -164, 36], [-66, -178, 46]] },
  { w: 4.5, p: [[24, -76, 6], [46, -100, 7], [78, -118, 12], [104, -138, 20], [112, -162, 28]] },
  { w: 4, p: [[-34, 26, 4], [-58, 58, 5], [-80, 88, 6], [-92, 104, 6]] },
  { w: 3.6, p: [[25, -232, 1], [25, -250, 2.5], [25, -272, 6]] },
  { w: 3.5, p: [[0, 62, 4], [14, 88, 4], [22, 112, 3], [24, 132, 1.6]] },
  // guney kitasina giden kara koprusu ve oradaki yollar
  { w: 6, p: [[14, 88, 4], [2, 116, 4.6], [-4, 142, 5], [-10, 168, 4.4], [-16, 196, 4], [-20, 226, 5], [-22, 254, 6]] },
  { w: 4.5, p: [[-22, 254, 6], [14, 276, 6.4], [50, 292, 7], [80, 304, 7]] },
  { w: 4.5, p: [[-22, 254, 6], [-66, 278, 5.6], [-112, 302, 5], [-158, 318, 4]] },
  { w: 4.5, p: [[-22, 254, 6], [-30, 292, 7], [-22, 326, 8], [-26, 356, 9]] },
];
// Nehir merkez cizgisi (su seviyesi 0)
export const RIVER = [[25, -226, 11], [30, -190, 6], [44, -150, 6], [58, -108, 6], [56, -60, 6.5], [54, -10, 6.5], [54, 30, 7], [62, 70, 8], [60, 110, 11], [70, 160, 18], [80, 230, 30]];
export const BRIDGES = [
  { a: [43, 27, 4.6], b: [65, 19, 5.4], m: 'bridge' }, { a: [43, -98.8, 7.1], b: [69, -113, 9.6], m: 'bridge' },
  { a: [198, 64, 4.4], b: [222, 77, 5.2], m: 'bridge_red' },
];
// Gokyuzu ve galaksi adalari [x,y,z,boy]
export const ISLANDS = [
  { x: -150, y: 95, z: 160, s: 'l' }, { x: -105, y: 90, z: 128, s: 'm' }, { x: -196, y: 101, z: 184, s: 'm' }, { x: -152, y: 110, z: 214, s: 'm' }, { x: -92, y: 97, z: 176, s: 's' }, { x: -178, y: 104, z: 128, s: 's' }, { x: -206, y: 112, z: 142, s: 's' }, { x: -120, y: 116, z: 226, s: 's' },
  { x: 1335, y: 170, z: 835, s: 'l', g: 1, ada: 'seker', b: 'isl_', t: ['d_candy', 'tree_sakura', 'd_candy', 'tree_sakura2', 'shroom_red'] }, { x: 1445, y: 150, z: 1238, s: 'l', g: 1, ada: 'gece', t: ['tree_snow', 'crystal_b', 'stone_lamp', 'tree_galaxy', 'crystal_ice'] }, { x: 962, y: 232, z: 1222, s: 'l', g: 1, ada: 'kutsal', b: 'isl_', t: ['tree_sakura', 'stone_lamp', 'tree_cloud', 'column', 'tree_birch'] }, { x: 1132, y: 146, z: 716, s: 'l', g: 1, ada: 'efsane', t: ['column', 'crystal_p', 'column', 'flag', 'column_b'] },
];
export const ISL_R = { s: 5, m: 11, l: 25 };
export const SKYBR = [
  { a: [-129.8, 94.9, 145.4], b: [-114, 89.9, 134.4], m: 'bridge_sky' }, { a: [-172, 94.9, 171.5], b: [-186.6, 100.9, 178.8], m: 'bridge_sky' }, { a: [-150.8, 94.9, 184.6], b: [-151.6, 109.9, 203.6], m: 'bridge_sky' },
];
// Yukari hava akimlari. ada: hangi gizli adaya cikar; tabani arazi yuksekligidir
export const UPDRAFTS = [
  { x: -92, z: 106, r: 3.4, top: 104, need: 23 },
  { x: 1306, z: 835, r: 3.4, top: 180, need: 31, ada: 'seker' }, { x: 1416, z: 1238, r: 3.4, top: 160, need: 34, ada: 'gece' }, { x: 991, z: 1222, r: 3.4, top: 242, need: 38, ada: 'kutsal' }, { x: 1103, z: 716, r: 3.4, top: 156, need: 32, ada: 'efsane' },
];
export const UPDRAFT = UPDRAFTS[0];
// Gizli adalar: bulunana kadar haritada ve uzaktan gorunmez; heykeller yerlerini bilmeceyle anlatir
export const ADALAR = [
  { id: 'seker', ad: 'Şeker Diyarı', x: 1335, y: 170, z: 835 }, { id: 'gece', ad: 'Ay Bahçesi', x: 1445, y: 150, z: 1238 }, { id: 'kutsal', ad: 'Kutsal Bahçe', x: 962, y: 232, z: 1222 }, { id: 'efsane', ad: 'Efsane Arenası', x: 1132, y: 146, z: 716 },
];
export const HEYKEL = [
  { x: 1021, z: 1047, y: 100, ada: 'efsane', s: ['Yerin yarıldığı yerde aşağı in.', 'Kılıç sesleri yarığın en dibinden yükselir.'] },
  { x: 1176, z: 1078, ada: 'seker', s: ['Sivri dağlar el ele tutuşmuş, ortalarında tatlı bir koku saklıyor.', 'Kapıları sana değil, denize bakar.'] },
  { x: 1236, z: 1178, ada: 'gece', s: ['Kara bittiğinde yürümeyi bırakma.', 'Yıldız denizinde ince bir yol var; acele eden suya düşer.'] },
  { x: 898, z: 1016, ada: 'kutsal', s: ['Güneydeki yüksek dağın karnı boştur.', 'Döne döne çık. Tepeye değil, içine bak.'] },
];
export const adaVar = (s, id) => !!(s.ada[id] || s.visited[id]); // bulundu mu
export const GALM = { x: 760, z: 620, boy: 760 }; // galaksi haritasinin kosesi ve boyu
