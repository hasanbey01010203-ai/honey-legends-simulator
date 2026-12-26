// 62 ari. el: 0 gunes, 1 ciy, 2 koz. ab: [tur, parametreler]. fly: ucus karakteri
export const RAR = [
  { n: 'Sıradan', en: 'Common', c: '#b8c4cc', p: 1 }, { n: 'Nadir', en: 'Rare', c: '#4ab0ff', p: 1.7 }, { n: 'Destansı', en: 'Epic', c: '#c06bff', p: 2.9 }, { n: 'Efsanevi', en: 'Legendary', c: '#ffb52e', p: 5 }, { n: 'Mitik', en: 'Mythic', c: '#ff4a6a', p: 9 }, { n: 'Göksel', en: 'Celestial', c: '#6affea', p: 16 }, { n: 'Gizli', en: 'Secret', c: '#ff7af0', p: 28 },
];
export const ELN = ['Güneş', 'Çiy', 'Köz'], ELI = ['☀️', '💧', '🔥'], ELC = ['#ffd84a', '#5ac8ff', '#ff6a4a'];
const b = (id, name, r, el, atk, spd, ab, an, ad, fly, tr, lore) => ({ id: 'b_' + id, name, r, el, atk, spd, ab, an, ad, fly, tr, lore });
export const BEES = [
  b('basic', 'Bal Arısı', 0, 0, 1, 1, ['burst', 2.2, 1], 'Polen Patlaması', 'Çevresindeki çiçeklerden polen toplar.', 'hover', '#ffd84a', 'Her büyük kovan onunla başlar.'),
  b('honey', 'Damla Arı', 0, 0, 0.8, 0.95, ['honey', 1], 'Bal Damlası', 'Anında bir miktar bal üretir.', 'bob', '#ffa51f', 'Sırtındaki bal hiç bitmez.'),
  b('clover', 'Yonca Arı', 0, 1, 0.8, 1, ['luck', 1.25, 12], 'Dört Yaprak', '12 sn şansı artırır.', 'hover', '#8fe05a', 'Dört yapraklı yonca bulana kadar durmaz.'),
  b('daisy', 'Papatya Arı', 0, 0, 0.8, 1.05, ['regrow', 5], 'Taze Yapraklar', 'Yakındaki çiçekleri yeniden büyütür.', 'swirl', '#ffffff', 'Seviyor, sevmiyor, seviyor...'),
  b('farmer', 'Çiftçi Arı', 0, 0, 1, 0.9, ['boost', 'pollen', 1.2, 10], 'Hasat Zamanı', '10 sn polen +%20.', 'bob', '#e8c078', 'Şapkasını asla çıkarmaz.'),
  b('scout', 'Kâşif Arı', 0, 1, 0.9, 1.35, ['boost', 'speed', 1.2, 10], 'Rüzgâr İzi', '10 sn hareket hızı +%20.', 'zig', '#8fd8ff', 'Haritanın dışını bile gördüğünü söyler.'),
  b('sprout', 'Filiz Arı', 0, 1, 0.7, 1, ['regrow', 6.5], 'Yeşerme', 'Geniş alanda çiçek büyütür.', 'hover', '#a4ec6a', 'Başındaki filiz her bahar açar.'),
  b('brick', 'Tuğla Arı', 0, 2, 1.8, 0.75, ['slam', 3.5, 2], 'Tuğla Düşüşü', 'Yere çarpıp düşmanlara hasar verir.', 'heavy', '#e07a55', 'Ağır ama güvenilir.'),
  b('sleepy', 'Uykucu Arı', 0, 1, 0.6, 0.7, ['convert', 0.12], 'Tatlı Rüyalar', 'Çantanın bir kısmını bala çevirir.', 'sleepy', '#c8b0ff', 'Beş dakika daha...'),
  b('berry', 'Çilek Arı', 0, 2, 1.1, 1, ['heal', 0.2], 'Çilek Suyu', 'Canını yeniler.', 'bob', '#ff7a9a', 'Reçel kokar.'),
  b('frost', 'Buz Arısı', 1, 1, 1.4, 1, ['freeze', 3, 2.5], 'Don Nefesi', 'Düşmanları dondurur.', 'glide', '#a8ecff', 'Kanat çırptığında kar yağar.'),
  b('ember', 'Kor Arı', 1, 2, 1.8, 1.1, ['burn', 5, 1.2], 'Kıvılcım', 'Düşmanı tutuşturur.', 'zig', '#ff8a2e', 'Kış gecelerinin en iyi dostu.'),
  b('aqua', 'Dalga Arı', 1, 1, 1.1, 1.05, ['wave', 7, 1.2], 'Gelgit', 'Halka dalga ile polen toplar.', 'glide', '#5ae0e8', 'Yüzgeci var, sebebini kimse bilmiyor.'),
  b('ninja', 'Ninja Arı', 1, 2, 2.4, 1.6, ['dash', 5, 1.6], 'Gölge Kesik', 'Art arda hedeflere atılır.', 'dash', '#ff5a5a', 'Görmediysen zaten geçmiştir.'),
  b('mush', 'Mantar Arı', 1, 2, 1, 0.9, ['spores', 6], 'Spor Bulutu', 'Sporlar bir süre polen toplar.', 'bob', '#ff8a7a', 'Yağmurdan sonra daha neşeli.'),
  b('music', 'Müzik Arı', 1, 0, 0.9, 1.1, ['boost', 'beeSpeed', 1.35, 12], 'Vızıltı Ritmi', 'Tüm arıları hızlandırır.', 'dance', '#ff9ad8', 'Kulaklığında hep aynı şarkı.'),
  b('cactus', 'Kaktüs Arı', 1, 1, 1.9, 0.95, ['thorns', 9, 1], 'Diken Yağmuru', 'Etrafa dikenler fırlatır.', 'hover', '#8fe07a', 'Sarılmak riskli.'),
  b('pirate', 'Korsan Arı', 1, 0, 1.6, 1.05, ['tokens', 4], 'Hazine Sandığı', 'Bal küreleri saçar.', 'zig', '#ffd84a', 'X işareti hep kovandadır.'),
  b('bubble', 'Köpük Arı', 1, 1, 0.9, 1, ['bubbles', 6, 0.8], 'Köpük Patlaması', 'Patlayan köpükler polen verir.', 'swirl', '#c4f0ff', 'Bir tıkla: pop!'),
  b('thunder', 'Şimşek Arı', 2, 0, 2.6, 1.5, ['chain', 7, 2], 'Zincir Yıldırım', 'Yıldırım çiçekten çiçeğe sıçrar.', 'zig', '#fff04a', 'Fırtınanın göbeğinde doğdu.'),
  b('crystal', 'Kristal Arı', 2, 1, 1.8, 1, ['shards', 8, 1.6], 'Kristal Yağmuru', 'Kristal parçalar polen koparır.', 'glide', '#d8a0ff', 'Işığı yedi renge böler.'),
  b('sakura', 'Sakura Arı', 2, 0, 1.4, 1.1, ['petals', 8, 1.5], 'Hanami', 'Yaprak fırtınası polen ve can verir.', 'swirl', '#ffb0cc', 'Bir hafta açar, bir ömür hatırlanır.'),
  b('robot', 'Robot Arı', 2, 0, 2.2, 1.15, ['laser', 6, 2.2], 'Polen Lazeri', 'Düz hat boyunca toplar.', 'mech', '#4affd2', 'BZZT. SELAM. BZZT.'),
  b('vampire', 'Vampir Arı', 2, 2, 2.8, 1.2, ['drain', 3], 'Kan Bağı', 'Düşmandan can çalar.', 'glide', '#ff3a5a', 'Yalnızca nektar içer. Çoğunlukla.'),
  b('chef', 'Aşçı Arı', 2, 0, 1.2, 1, ['convert', 0.3], 'Bal Şerbeti', 'Çantanın %30\'unu bala pişirir.', 'bob', '#ffe0b0', 'Gizli malzeme: daha çok bal.'),
  b('panda', 'Panda Arı', 2, 1, 1.8, 0.85, ['boost', 'cap', 1.35, 20], 'Bambu Molası', '20 sn çanta kapasitesi +%35.', 'sleepy', '#ffffff', 'Yuvarlanarak uçar.'),
  b('ghost', 'Hayalet Arı', 2, 1, 1.5, 1.25, ['magnet', 14], 'Fısıltı', 'Tüm küreleri kendine çeker.', 'ghost', '#d0e0ff', 'Duvarlar onun için öneridir.'),
  b('inferno', 'Cehennem Arısı', 3, 2, 4.5, 1.3, ['meteor', 5, 3], 'Alev Yağmuru', 'Gökten ateş topları yağar.', 'zig', '#ff5a1f', 'Volkanın kalbinde kıvrılıp uyur.'),
  b('solar', 'Güneş Arısı', 3, 0, 2.6, 1.2, ['sunbeam', 8, 3], 'Güneş Işını', 'Işın sütunu alanı hasat eder.', 'orbit', '#ffe14a', 'Sabahı o getirir.'),
  b('shadow', 'Gölge Arı', 3, 2, 5, 1.6, ['dash', 9, 2.4], 'Karanlık Akın', 'Gölgeler arasında saldırır.', 'dash', '#a86bff', 'Işık söndüğünde vızıldar.'),
  b('knight', 'Şövalye Arı', 3, 0, 4, 1, ['shield', 8], 'Kutsal Kalkan', '8 sn hasar almazsın.', 'mech', '#eef6ff', 'Kraliçesi için yemin etti.'),
  b('dragon', 'Ejder Arı', 3, 2, 4.8, 1.15, ['breath', 9, 2.6], 'Ejder Nefesi', 'Koni şeklinde alev püskürtür.', 'glide', '#ff8a4a', 'Küçük kanatlar, büyük kükreme.'),
  b('queen', 'Kraliçe Arı', 3, 0, 2.4, 1, ['royal', 1.5, 15], 'Kraliyet Emri', 'Tüm arılar 15 sn %50 güçlenir.', 'royal', '#ffc93c', 'Herkes sırasını bilir.'),
  b('galaxy', 'Galaksi Arısı', 4, 1, 5, 1.4, ['hole', 9, 4], 'Kara Delik', 'Alandaki poleni merkeze çeker.', 'orbit', '#c08aff', 'Gözlerinde yıldız kümeleri var.'),
  b('rainbow', 'Gökkuşağı Arısı', 4, 0, 4, 1.5, ['prism', 8, 3.5], 'Prizma Halkaları', 'Yedi renkli halkalar hasat eder.', 'dance', '#ff9adf', 'Yağmurun ödülü.'),
  b('phoenix', 'Anka Arısı', 4, 2, 7, 1.4, ['phoenix', 8, 4], 'Yeniden Doğuş', 'Alev dalgası; canı tamamen yeniler.', 'glide', '#ffb52e', 'Külleri polen kokar.'),
  b('storm', 'Fırtına Arısı', 4, 1, 6.5, 1.5, ['chain', 14, 3.5], 'Gök Gürültüsü', 'On dört kez sıçrayan yıldırım.', 'zig', '#8ac0ff', 'Bulutunu yanında taşır.'),
  b('kraken', 'Kraken Arı', 4, 1, 7.5, 1.1, ['wave', 12, 4], 'Derinlik Çağrısı', 'Dev girdap dalgası.', 'heavy', '#4ae0d0', 'Tek gözü her şeyi görür.'),
  b('angel', 'Melek Arı', 5, 0, 7, 1.5, ['sunbeam', 12, 6], 'İlahi Işık', 'Kutsal ışık alanı arındırır.', 'royal', '#fff2b0', 'Halesi gece lambası olur.'),
  b('moon', 'Ay Arısı', 5, 1, 8, 1.3, ['moonfall', 12, 6], 'Hilal Düşüşü', 'Ay parçaları; gece iki kat güçlü.', 'sleepy', '#d4deff', 'Yalnızca geceleri rüya görmez.'),
  b('nebula', 'Nebula Arısı', 5, 2, 9, 1.5, ['hole', 13, 6], 'Yıldız Rahmi', 'Nebula girdabı her şeyi toplar.', 'orbit', '#ff8ae0', 'İçinde yeni güneşler doğar.'),
  b('chrono', 'Zaman Arısı', 5, 0, 7, 1.4, ['time', 10], 'Zaman Bükümü', 'Çiçekler anında dolar, yetenekler tazelenir.', 'mech', '#ffe0a0', 'Dün, yarın gelecekti.'),
  b('ancient', 'Kadim Arı', 6, 1, 14, 1.3, ['totem', 14, 8], 'Kadim Mühür', 'Tapınak mührü alanı sürekli hasat eder.', 'royal', '#7affd0', 'Tapınak ondan önce yoktu.'),
  b('glitch', 'Hata Arısı', 6, 0, 16, 2, ['glitch', 12, 8], 'NULL_POLEN', 'Rastgele her yerde belirir ve toplar.', 'glitch', '#00ffa8', 'tanımsız davranış'),
  b('void', 'Hiçlik Arısı', 6, 2, 18, 1.5, ['hole', 16, 10], 'Olay Ufku', 'Tarlayı tek hamlede yutar.', 'orbit', '#ff7ae0', 'Sana bakıyor.'),
  b('legend', 'Efsane Arı', 6, 0, 16, 1.6, ['legend', 14, 9], 'Bal Efsanesi', 'Altın çiçek açtırır, tüm alanı hasat eder.', 'royal', '#ffe88a', 'Oyunun adı ondan gelir.'),
  // hayvan petler
  b('duck', 'Ördek Arı', 0, 1, 0.9, 1, ['burst', 2.6, 1.1], 'Vak Vak', 'Su sıçratıp polen toplar.', 'bob', '#ffe45a', 'Yağmuru en çok o sever.'),
  b('frog', 'Kurbağa Arı', 0, 1, 1.2, 1.1, ['slam', 3.8, 1.8], 'Hop!', 'Zıplayıp yere iner, polen toplar.', 'heavy', '#8fe05a', 'Sinek yemez, söz verdi.'),
  b('bunny', 'Tavşan Arı', 0, 0, 0.8, 1.4, ['boost', 'speed', 1.25, 10], 'Hoplaya Zıplaya', '10 sn hareket hızı +%25.', 'zig', '#ffd0dc', 'Havucu polene batırıp yer.'),
  b('dog', 'Köpek Arı', 0, 2, 1.4, 1.1, ['magnet', 10], 'Getir!', 'Yerdeki küreleri sana getirir.', 'dance', '#e8b078', 'Kovanın en sadık bekçisi.'),
  b('cat', 'Kedi Arı', 1, 2, 1.8, 1.25, ['dash', 4, 1.5], 'Pati Darbesi', 'Hedeflere art arda atılır.', 'dash', '#ffb05a', 'Kutu görürse içine girer.'),
  b('penguin', 'Penguen Arı', 1, 1, 1.4, 0.95, ['freeze', 3.5, 2.8], 'Buz Kayması', 'Düşmanları dondurur.', 'glide', '#a8d8ff', 'Atkısını büyükannesi ördü.'),
  b('fox', 'Tilki Arı', 1, 2, 1.7, 1.35, ['tokens', 5], 'Kurnaz Plan', 'Sakladığı bal kürelerini saçar.', 'zig', '#ff9a4a', 'Planın planı bile var.'),
  b('koala', 'Koala Arı', 1, 1, 1, 0.8, ['convert', 0.22], 'Okaliptüs Uykusu', 'Çantanın %22\'sini bala çevirir.', 'sleepy', '#c0ccd8', 'Günde 20 saat uyur, 4 saat esner.'),
  b('lion', 'Aslan Arı', 2, 2, 2.9, 1.15, ['wave', 8, 1.8], 'Kükreme', 'Ses dalgası polen toplar, düşman vurur.', 'royal', '#ffc05a', 'Yelesini her sabah tarar.'),
  b('bear', 'Ayı Arı', 2, 0, 2.2, 0.85, ['honey', 2.5], 'Bal Kavanozu', 'Anında bol bal üretir.', 'heavy', '#ffb52e', 'Arı mı ayı mı, kendisi de emin değil.'),
  b('astro', 'Astronot Arı', 2, 1, 1.8, 1.4, ['laser', 7, 2.3], 'Roket Hattı', 'Düz hat boyunca polen toplar.', 'mech', '#8ac8ff', 'Kovandan Ay\'a ilk uçan arı.'),
  b('unicorn', 'Tek Boynuz Arı', 3, 0, 2.8, 1.35, ['prism', 6, 2.6], 'Gökkuşağı Tozu', 'Renkli halkalar hasat eder.', 'dance', '#ffb0f0', 'Gerçek olduğunu kanıtladı.'),
  b('dino', 'Dino Arı', 3, 2, 4.9, 1.05, ['meteor', 6, 2.8], 'Göktaşı Anısı', 'Gökten taşlar yağdırır.', 'heavy', '#6ae0b8', 'Göktaşlarını hiç sevmez ama çağırır.'),
  b('tiger', 'Kar Kaplanı', 4, 1, 7.2, 1.5, ['shards', 14, 3.8], 'Buz Pençesi', 'Keskin buz parçaları savurur.', 'dash', '#a8ecff', 'Ayak izi bırakmaz.'),
  b('whale', 'Yıldız Balinası', 4, 1, 5, 1.1, ['bubbles', 12, 4], 'Kozmik Köpük', 'Dev köpükler polen patlatır.', 'glide', '#8ad8ff', 'Şarkısı galaksiden duyulur.'),
  b('cicek', 'Çiçek Hükümdarı', 5, 0, 8, 1.5, ['petals', 14, 6.5], 'Bin Bir Çiçek', 'Dev yaprak fırtınası tüm alanı hasat eder.', 'royal', '#ff9ad0', 'Bastığı yerde bahar başlar.'),
].sort((a, b) => a.r - b.r);
// yalniz TL puanla alinan petler: yumurtadan cikmaz, arı defterinde sayilmaz. tl: en guclu normal arinin kac kati guclu (0: destansi ari gibi)
export const TLBEES = [
  { ...b('seker', 'Şeker Arı', 2, 1, 1.3, 1.15, ['honey', 2.5], 'Şeker Yağmuru', 'Anında bol bal üretir.', 'dance', '#ff8ad0', 'Uçtuğu yer pamuk şeker kokar.'), tl: 0 },
  { ...b('neon', 'Neon Arı', 3, 1, 1.9, 1.35, ['boost', 'speed', 1.25, 12], 'Neon Hız', '12 sn hız +%25.', 'glide', '#5ff5ff', 'Gece onu kimse kaçıramaz.'), tl: 1 },
  { ...b('altin', 'Altın Kraliçe', 5, 0, 2.6, 1.3, ['boost', 'pollen', 1.6, 12], 'Altın Emir', '12 sn polen +%60.', 'royal', '#ffd84a', 'Bütün kovanlar önünde eğilir.'), tl: 1.4 },
  { ...b('kryze', 'Kryze Ejderi', 6, 2, 3.6, 1.45, ['meteor', 9, 3], 'Kryze Yağmuru', 'Gökten mor alevli meteorlar yağdırır.', 'glide', '#b06aff', 'Kryze’nin efsane peti. Yumurtadan çıkmaz.'), tl: 2 },
];
export const BBY = Object.fromEntries([...BEES, ...TLBEES].map((x, i) => ((x.i = i), [x.id, x])));
// Ayni ucuz yumurtayi yiginla alip bolge atlamayi pahalilastirir
const FARM = n => 1.35 ** Math.max(0, n - 6);
export const EGGS = [
  { id: 0, name: 'Sade Yumurta', m: 'egg_0', w: [82, 16.5, 1.5, 0, 0, 0, 0], price: n => 0.85 * 60 * 1.42 ** n * FARM(n), cur: 'honey' },
  { id: 1, name: 'Gümüş Yumurta', m: 'egg_1', w: [30, 55, 13.5, 1.5, 0, 0, 0], price: n => 0.85 * 1500 * 1.4 ** n * FARM(n), cur: 'honey' },
  { id: 2, name: 'Altın Yumurta', m: 'egg_2', w: [0, 48, 42, 9.4, 0.6, 0, 0], price: n => 0.85 * 90000 * 1.42 ** n * FARM(n), cur: 'honey' },
  { id: 3, name: 'Kristal Yumurta', m: 'egg_3', w: [0, 10, 58, 28, 3.8, 0.2, 0], price: n => 0.85 * 1.2e7 * 1.45 ** n * FARM(n), cur: 'honey' },
  { id: 4, name: 'Yıldız Yumurtası', m: 'egg_4', w: [0, 0, 30, 54, 14, 1.9, 0.1], price: n => 0.85 * 4e9 * 1.5 ** n, cur: 'honey' },
  { id: 5, name: 'Kraliyet Yumurtası', m: 'egg_5', w: [0, 0, 0, 50, 38, 11, 1], price: () => 3, cur: 'jelly' },
  // icinden ariyla birlikte 10 Kraliyet Jolesi cikar
  { id: 6, name: 'Kutsal Yumurta', m: 'egg_6', w: [0, 0, 0, 14, 50, 30, 6], price: n => 6e10 * 1.65 ** n, cur: 'honey', jole: 10 },
  { id: 7, name: 'Papatya Yumurtası', m: 'egg_7', w: [10, 58, 28, 3.8, 0.2, 0, 0], price: n => 0.85 * 13000 * 1.41 ** n * FARM(n), cur: 'honey' },
  { id: 8, name: 'Bal Damlası Yumurtası', m: 'egg_8', w: [0, 28, 52, 18, 1.9, 0.1, 0], price: n => 0.85 * 1.1e6 * 1.43 ** n * FARM(n), cur: 'honey' },
  { id: 9, name: 'Şeker Yumurtası', m: 'egg_9', w: [0, 0, 47, 43, 9, 1, 0], price: n => 0.85 * 2.4e8 * 1.47 ** n * FARM(n), cur: 'honey' },
  { id: 10, name: 'Gece Yumurtası', m: 'egg_10', w: [0, 0, 8, 52, 34, 5.6, 0.4], price: n => 1.8e10 * 1.55 ** n, cur: 'honey' },
  { id: 11, name: 'Elmas Yumurta', m: 'egg_11', w: [0, 0, 0, 0, 48, 43, 9], price: () => 10, cur: 'jelly' },
  { id: 12, name: 'Sonsuzluk Yumurtası', m: 'egg_12', w: [0, 0, 0, 0, 33, 52, 15], price: n => 2e12 * 1.7 ** n, cur: 'honey' },
];
// magazadaki sira (kayitlar numaraya bagli oldugu icin numaralar degismez)
export const EGGSIRA = [0, 1, 7, 2, 8, 3, 9, 4, 10, 6, 12, 5, 11];
export const MAXLV = 25, xpNeed = l => Math.round(20 * 1.42 ** (l - 1));
export const STARM = [1, 1.6, 2.5, 4, 6.5, 10];
// Ari kombinasyonlari (takim bonuslari)
const has = (...n) => t => n.every(k => t.set.has('b_' + k)), el = (e, n) => t => t.el[e] >= n, rr = (r, n) => t => t.rar.slice(r).reduce((a, b) => a + b, 0) >= n;
export const COMBOS = [
  { n: 'Kryze Ailesi', d: 'Şeker + Neon + Altın Kraliçe + Kryze Ejderi', t: has('seker', 'neon', 'altin', 'kryze'), b: { pollen: 1.25 }, bt: 'Polen +%25' },
  { n: 'Güneş Korosu', d: '4 Güneş arısı', t: el(0, 4), b: { pollen: 1.15 }, bt: 'Polen +%15' }, { n: 'Sabah Çiyi', d: '4 Çiy arısı', t: el(1, 4), b: { convert: 1.3 }, bt: 'Dönüşüm +%30' }, { n: 'Kor Birliği', d: '4 Köz arısı', t: el(2, 4), b: { atk: 1.3 }, bt: 'Saldırı +%30' },
  { n: 'Üç Öge', d: 'Her ögeden 3 arı', t: t => t.el.every(x => x >= 3), b: { pollen: 1.12, atk: 1.12, honey: 1.12 }, bt: 'Polen, saldırı, bal +%12' }, { n: 'Kahvaltı Sofrası', d: 'Damla + Çilek + Aşçı', t: has('honey', 'berry', 'chef'), b: { honey: 1.25 }, bt: 'Bal +%25' },
  { n: 'Bahçıvanlar', d: 'Yonca + Papatya + Filiz', t: has('clover', 'daisy', 'sprout'), b: { regen: 1.5 }, bt: 'Çiçek büyümesi +%50' }, { n: 'Ateş ve Buz', d: 'Kor + Buz', t: has('ember', 'frost'), b: { atk: 1.25, crit: 0.05 }, bt: 'Saldırı +%25, kritik +%5' },
  { n: 'Gece Çetesi', d: 'Ninja + Vampir + Hayalet', t: has('ninja', 'vampire', 'ghost'), b: { speed: 1.12, atk: 1.2 }, bt: 'Hız +%12, saldırı +%20' }, { n: 'Kusursuz Fırtına', d: 'Şimşek + Fırtına + Dalga', t: has('thunder', 'storm', 'aqua'), b: { ability: 1.35 }, bt: 'Yetenek sıklığı +%35' },
  { n: 'Kraliyet Muhafızı', d: 'Kraliçe + Şövalye', t: has('queen', 'knight'), b: { pollen: 1.2, hp: 1.3 }, bt: 'Polen +%20, can +%30' }, { n: 'Ejder Yuvası', d: 'Ejder + Cehennem + Anka', t: has('dragon', 'inferno', 'phoenix'), b: { atk: 1.6 }, bt: 'Saldırı +%60' },
  { n: 'Yıldız Haritası', d: 'Galaksi + Nebula + Ay', t: has('galaxy', 'nebula', 'moon'), b: { pollen: 1.5, honey: 1.2 }, bt: 'Polen +%50, bal +%20' }, { n: 'Çiftlik Dostları', d: 'Köpek + Ördek + Tavşan', t: has('dog', 'duck', 'bunny'), b: { pollen: 1.15, speed: 1.05 }, bt: 'Polen +%15, hız +%5' }, { n: 'Orman Çetesi', d: 'Tilki + Ayı + Koala', t: has('fox', 'bear', 'koala'), b: { honey: 1.2, convert: 1.2 }, bt: 'Bal ve dönüşüm +%20' }, { n: 'Kediler Kulübü', d: 'Kedi + Aslan + Kar Kaplanı', t: has('cat', 'lion', 'tiger'), b: { atk: 1.4, crit: 0.05 }, bt: 'Saldırı +%40, kritik +%5' }, { n: 'Efsaneler Meclisi', d: '6 Efsanevi veya üstü arı', t: rr(3, 6), b: { pollen: 1.3, luck: 1.3 }, bt: 'Polen ve şans +%30' }, { n: 'Kayıt Dışı', d: '2 Gizli arı', t: rr(6, 2), b: { pollen: 1.8, honey: 1.5 }, bt: 'Polen +%80, bal +%50' },
];
