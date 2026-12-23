# Folder Foto & Logo Mr. Bean Laundry Pare

Taruh file foto asli usaha Anda di dalam folder ini (`public/images/`), lalu isi namanya di file `src/data/mediaConfig.ts`:

| Slot | Nama file yang disarankan | Ukuran ideal | Rasio |
| --- | --- | --- | --- |
| Logo usaha | `logo.png` | 512 × 512 px | 1:1 (persegi) |
| Tampak depan rumah / plang | `tampak-depan.jpg` | 1200 × 900 px | 4:3 |
| Hasil lipatan / rak cucian | `hasil-cucian.jpg` | 1200 × 900 px | 4:3 |
| Area terima / timbangan | `area-terima.jpg` | 1200 × 900 px | 4:3 |

## Cara Aktifkan
1. Upload/taruh file di folder `public/images/` ini.
2. Buka `src/data/mediaConfig.ts`, lalu isi misalnya:
   ```ts
   export const DEFAULT_MEDIA_CONFIG = {
     logoUrl: '/images/logo.png',
     fotoDepanUrl: '/images/tampak-depan.jpg',
     fotoHasilUrl: '/images/hasil-cucian.jpg',
     fotoAreaUrl: '/images/area-terima.jpg',
   };
   ```
3. Atau, isi kolom `logoUrl`, `fotoDepanUrl`, `fotoHasilUrl`, `fotoAreaUrl` langsung di tab **`InfoUsaha`** pada Google Sheets dengan link gambar (`https://...`).

Tips: Gunakan foto siang hari agar terang, dan kompres ukuran file di bawah 500 KB supaya web tetap cepat dibuka di HP.
