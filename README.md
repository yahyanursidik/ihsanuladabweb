# Yayasan Pendidikan Ihsanul Adab

Situs Yayasan Pendidikan Ihsanul Adab, dibangun dengan Astro 7. Semua halaman
tersedia dalam bahasa Indonesia (`/`), Inggris (`/en/`), dan Arab (`/ar/`). Halaman
program, tentang kami, dan karir versi Inggris dan Arab berupa ringkasan.

## Perintah

Butuh Node.js 22.23.4 atau lebih baru.

```bash
npm install
npm run dev
npm run build
npm run preview
npm run check
npm run test:ui
```

`check` memeriksa tipe. `test:ui` memeriksa hasil `build` di browser, jadi jalankan
`npm run build` lebih dulu.

## Struktur utama

- `src/i18n/home.ts` - teks beranda dalam tiga bahasa. Ubah ketiganya bersamaan.
- `src/i18n/programs.ts` - ringkasan program dalam bahasa Inggris dan Arab. Sesuaikan
  saat halaman program berbahasa Indonesia berubah.
- `src/i18n/site.ts` - teks bersama, serta halaman tentang kami dan karir dalam
  bahasa Inggris dan Arab.
- `src/i18n/routes.ts` - alamat setiap halaman dalam tiga bahasa.
- `src/data/foundation.ts` - data legalitas dan kontak yayasan.
- `src/data/programs.ts` - data program untuk katalog.
- `src/components/program/ProgramsPage.astro` - halaman `/program/` berisi semua program,
  dengan pencarian dan pilihan kebutuhan.
- `src/components/home/HomePage.astro` - susunan beranda untuk semua bahasa.
- `src/components/site/` - header, footer, menu bawah, dan legalitas untuk semua halaman.
- `src/components/illustrations/` - semua ilustrasi, dalam SVG: `Room` (ruang program),
  `HeroScene` dan `scenes/` (gambar besar di atas halaman), `Emblem` (tanda kecil program).
- `src/components/site/LogoMark.astro` dan `public/favicon.svg` - logo dalam SVG.
- `src/components/SiteHead.astro` - metadata, hreflang, font, dan data terstruktur.
- `src/styles/shell.css` - gaya bersama untuk semua halaman.
- `src/styles/hero-scene.css` - tata letak gambar besar di atas halaman.
- `src/styles/home.css` - gaya beranda dan halaman Inggris dan Arab. Halaman lain memakai
  berkas `*-redesign.css`.
- `tokens.css` - warna, ukuran, dan font.
- `public/images/og-{id,en,ar}.png` - gambar pratinjau saat tautan dibagikan.
- `design.md` - panduan desain dan isi.

## Data legalitas

Jangan menaruh salinan akta, SK, NIB, atau NPWP di repo ini. Dokumennya memuat NIK
pengurus. Situs hanya menampilkan nomor yang bisa dicocokkan di situs pemerintah.

## StudioCMS

Saat dicek pada 2026-07-01, `studiocms@0.4.4` masih mensyaratkan `astro:^5.12.9`,
jadi belum dipasang. Catatannya ada di `docs/studiocms-astro7-notes.md`.
