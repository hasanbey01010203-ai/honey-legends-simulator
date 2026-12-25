# Honey Legends Simulator

Tarayıcıda çalışan, üçüncü şahıs 3D arıcılık simülatörü. Polen topla, balı kovanda işle, 62 farklı pet arı topla, 11 bölgeyi keşfet, 6 boss'u yen. Modellerin tamamı Blender Python ile bu proje için üretildi, sesler kodla sentezlenir.

![Oyun](docs/oyun.jpg)

**Bu oyun Hasan Çiçek tarafından yapıldı.**

Oyuna ilk girişte hesabın kendiliğinden açılır. Giriş ya da şifre yoktur, hesap o tarayıcıda saklanır.

## Sıkılmaya vakit yok

- **18 keşif yeri:** zıplama mantarları, dilek kuyuları, bal kaplıcaları, Titan Çiçekleri, taş bilmeceleri ve balon turu
- **40 kayıp petek:** haritanın kırlarına saklı, her 5 petekte bir yumurta
- **Sürpriz olaylar:** Altın Kelebek, Hediye Paketi, Polen Hortumu, Kraliçenin İzi, Bal Sağanağı
- **Bitmeyen zincir görevleri:** her zaman kısa bir sonraki hedef var

## Hemen oyna

| Yol | Ne yapmalı |
|---|---|
| Kurulumsuz | `release/oyna.html` dosyasını indir, çift tıkla. Tek dosyadır, internet gerekmez. |
| Windows | Projeyi indir, `BASLAT.bat` dosyasına çift tıkla. |
| macOS / Linux | `./baslat.sh` |
| Netlify | `release/honey-legends-netlify.zip` dosyasını aç, çıkan klasörü [app.netlify.com/drop](https://app.netlify.com/drop) sayfasına sürükle. |

Kayıt tarayıcıda tutulur. Tarayıcı verisini silersen ya da oyunu başka adresten açarsan kayıt gelmez. **Ayarlar > Dışa aktar** ile yedek alıp istediğin yere taşıyabilirsin.

## Kontroller

| Tuş | İşlev |
|---|---|
| WASD, Shift, Space | Yürü, koş, zıpla (havada Space: süzül) |
| Q | Atıl |
| Sağ tık + sürükle, tekerlek | Kamera, yakınlaştırma |
| (kendiliğinden) | Tarlada gezerken polen toplanır; sol tıkla da toplayıp saldırabilirsin |
| E | Etkileşim |
| B H J M, Tab | Mağaza, petler, görevler, harita, menü |

Telefonda ekran çubuğu ve düğmeler kendiliğinden çıkar.

## Geliştirme

```bash
npm install
npm run dev      # geliştirme sunucusu
npm run build    # dist/
npm run pack     # release/oyna.html ve Netlify ZIP
```

Modelleri yeniden üretmek için (Python ve `pip install bpy`, ya da `blender -b -P`):

```bash
python blender/make_bees.py
python blender/make_character.py
python blender/make_equipment.py
python blender/make_enemies.py
python blender/make_world.py nature   # build ve icons için de çalıştır
python blender/make_textures.py
```

## Klasörler

- `blender/` model ve doku betikleri
- `public/models`, `public/textures` üretilen GLB ve PNG dosyaları
- `src/core` çizim, girdi, ses; `src/world` arazi, su, çim, gökyüzü; `src/entities` oyuncu, arılar, düşmanlar
- `src/systems` ilerleme, kayıt, dünya sistemleri; `src/ui` arayüz; `src/data` denge ve içerik
- `tools/pack.mjs` paketleyici

## Kullanılanlar

[three.js](https://threejs.org) (MIT), [Vite](https://vite.dev) (MIT), Baloo 2 yazı tipi (SIL OFL, `public/fonts/LICENSE-Baloo2.txt`).
