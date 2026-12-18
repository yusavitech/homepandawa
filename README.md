# Home Pandawa

Situs katalog Home Pandawa: furnitur jati daur ulang dan wastafel batu buatan pesanan dari workshop di Kudus, Jawa Tengah.

## Stack

- React 18, TypeScript, React Router 7, i18next (Inggris dan Indonesia)
- Vite 6 dan Tailwind CSS 4
- Setiap halaman di-prerender menjadi HTML statis saat build (`scripts/prerender.mjs`), lalu di-hydrate di browser.
- Gambar responsif (AVIF/WebP) dibuat otomatis oleh `sharp` dari foto sumber.

## Menjalankan lokal

Butuh Node.js 22 (lihat `.nvmrc`).

```bash
npm ci
npm run dev        # server pengembangan
npm run typecheck  # pemeriksaan TypeScript
npm run build      # build produksi ke dist/
npm run preview    # melihat hasil build
```

## Struktur

```
assets/photos/        foto sumber besar (tidak di-deploy); versi responsif dibuat ke public/photos/responsive/
public/               file statis yang di-deploy apa adanya (bendera, dll)
scripts/              pembuat gambar responsif dan prerender HTML
src/app/pages/        halaman
src/app/components/   komponen bersama
src/app/data/         data produk
src/i18n/locales/     teks Inggris dan Indonesia
```

Setiap pull request menjalankan CI (`.github/workflows/ci.yml`): instalasi bersih, `npm audit`, typecheck, dan build. Build gagal jika halaman prerender kehilangan H1, link WhatsApp, atau gambar responsifnya.

## Bahasa dan URL

Inggris ada di root (`/products`), Indonesia di bawah `/id` (`/id/products`). Bahasa ditentukan oleh URL, sehingga setiap halaman di-prerender dua kali dengan `hreflang`, canonical, Open Graph, dan JSON-LD. Pengunjung tidak pernah dialihkan otomatis: `LanguageSuggestion` membaca negara dari `/cdn-cgi/trace` milik Cloudflare dan hanya menawarkan bahasa lain lewat banner. Pilihan bahasa disimpan di cookie `lang`.

Teks antarmuka ada di `src/i18n/locales`, teks produk (deskripsi, bahan) di `src/app/data/products.ts` dengan kolom `en` dan `id`, dan judul/deskripsi halaman di `src/app/metadata.ts`.

## Deploy (Cloudflare)

`wrangler.jsonc` menyajikan `dist/` sebagai Workers static assets. `public/_headers` berisi header keamanan dan cache. Build menghasilkan `sitemap.xml` dan `robots.txt` untuk `https://homepandawa.com`.

## Analitik

Set variabel build `VITE_GA_ID` (ID Google Analytics 4) untuk mengaktifkan GA4. Setiap klik WhatsApp atau email (`data-cta`) dicatat sebagai event `generate_lead`. Tanpa variabel ini tidak ada script analitik yang dimuat. Cloudflare Web Analytics bisa diaktifkan langsung dari dasbor Cloudflare tanpa perubahan kode.

## Ketentuan pemesanan (MOQ, lead time, harga)

Nilainya diisi di `src/app/business.ts` (`ORDER_TERMS`). Selama masih `null`, halaman produk menampilkan teks netral yang mengarahkan pembeli ke WhatsApp.
