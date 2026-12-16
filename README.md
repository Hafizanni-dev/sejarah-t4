# Drag & Drop Sejarah Tingkatan 4

Kuiz seret-dan-letak, Galeri Sejarah interaktif dan slaid pengajaran untuk Sejarah Tingkatan 4 (KSSM).
Dibina dengan Vue 3, TypeScript dan Vite.

**▶ Buka aplikasi: https://hafizanni-dev.github.io/sejarah-t4/**

Bab yang tersedia: **Bab 1 Warisan Negara Bangsa**: 50 soalan (termasuk Gaya SPM Kertas 1 dan 2), 6 aktiviti galeri bersuara,
[slaid pengajaran](https://hafizanni-dev.github.io/sejarah-t4/slaid/bab1.html) dan
[pek ulang kaji](https://hafizanni-dev.github.io/sejarah-t4/slaid/bab1-ulangkaji.html).

Halaman buku teks, Modul PBD dan jawapan modul tidak disertakan kerana hak cipta penerbit.

## Untuk pembangun

Perlu Node.js 22.18 atau lebih baharu.

| Arahan | Fungsi |
|---|---|
| `npm install` | Sekali sahaja |
| `npm run dev` | Buka aplikasi; perubahan kod terus kelihatan |
| `npm run semak` | Semak soalan dan jenis TypeScript |
| `npm run build:awam` | Bina `docs` untuk laman awam (tanpa halaman modul) |
| `npm run build` | Bina `dist` untuk kegunaan sendiri (dengan halaman modul, jika ada `public/pdf`) |

Dalam PowerShell, jika `npm` disekat oleh "running scripts is disabled", taip `npm.cmd` sebagai ganti.

| Folder | Isi |
|---|---|
| `src/data` | Soalan, cerita suara, senarai bab |
| `src/components` | Antara muka (Vue) |
| `src/composables` | Keadaan kuiz (`useKuiz`) dan suara (`useSuara`) |
| `src/css` | Gaya; warna, huruf dan rupa aplikasi ditukar dalam `moden.css` |
| `src/galeri` | Aktiviti galeri (lukisan SVG) |
| `src/lib` | Kit galeri dan utiliti |
| `public/slaid` | Slaid |

**Tambah bab:** cipta `src/data/babN.ts` (contoh: `bab1.ts`), `ceritaN.ts` dan fail galeri, kemudian daftarkan dalam
`src/data/index.ts`, `src/data/meta.ts` dan `src/galeri/index.ts`. Slaid: `public/slaid/babN.html`.
