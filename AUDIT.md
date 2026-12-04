# Audit Repository — Hasan HuZn Portfolio

## Commit dan cakupan

Perbaikan terbatas dilakukan hanya pada branch `feature/dark-editorial-portfolio`. `main` tidak diubah dan Pull Request #1 tidak di-merge.

SHA commit perbaikan yang diuji dan dipush: `4b2d060fae45ba4e6f925a46e9dc3585958e4608`.

Audit visual sebelumnya menguji commit `1785f87c71fec910534cab53b03398de3d6b807d`, yang saat itu sama dengan commit terbaru pada GitHub. File `index.html`, `styles.css`, dan `script.js` juga telah dicocokkan dengan blob GitHub pada commit tersebut.

## Temuan audit dan perbaikan

### Navigasi `#exploration`

Temuan sebelumnya: section `id="exploration"` tersedia, tetapi navigasi utama hanya memiliki `#about`, `#work`, `#experience`, dan `#contact`.

Perbaikan: tautan `Eksplorasi` menuju `#exploration` ditambahkan ke navigasi utama. Tautan yang sama tampil pada desktop dan menu mobile karena keduanya menggunakan elemen `.site-nav` yang sama.

### Reduced motion

Temuan sebelumnya: JavaScript sudah melewati reveal observer ketika `prefers-reduced-motion: reduce` aktif, tetapi CSS masih selalu menggunakan `scroll-behavior: smooth`.

Perbaikan: CSS kini memiliki blok `@media (prefers-reduced-motion: reduce)` yang mengatur `scroll-behavior: auto` dan mengurangi durasi animasi, iterasi animasi, transisi, serta smooth scrolling pada seluruh elemen. Navigasi dan menu tetap menggunakan perilaku fungsional yang sama.

## Pengujian yang sudah dilakukan

- `node --check script.js`.
- `git diff --check`.
- Pemeriksaan navigasi utama untuk `#about`, `#work`, `#experience`, `#exploration`, dan `#contact`.
- Pemeriksaan menu mobile: tertutup, terbuka, lalu tertutup kembali.
- Pengujian Chromium/Playwright pada viewport `390 × 844`.
- Pengujian Chromium/Playwright pada viewport `1440 × 900`.
- Pengujian mode motion normal dengan `prefers-reduced-motion: no-preference`.
- Pengujian mode reduced motion dengan `prefers-reduced-motion: reduce`.
- Verifikasi `scroll-behavior` berubah dari `smooth` ke `auto` pada mode reduced motion.
- Verifikasi animasi/reveal tidak berjalan secara esensial pada mode reduced motion.
- Pemeriksaan horizontal overflow pada kedua viewport.
- Smoke test HTTP lokal untuk HTML, CSS, dan JavaScript.
- Screenshot terbaru disimpan di folder `visual-audit/` setelah pengujian final.

Hasil aktual pengujian final: semua pemeriksaan di atas berhasil. Pada mode normal, `scroll-behavior` bernilai `smooth` dan durasi reveal `0.8s`. Pada mode reduced motion, `scroll-behavior` bernilai `auto` dan durasi animasi tereduksi menjadi `0.01ms` secara efektif. Pada kedua viewport, `document.scrollWidth` sama dengan lebar viewport dan tidak ada elemen overflow.

Menu mobile diuji dengan urutan tertutup → terbuka → klik `Eksplorasi` → tertutup otomatis → buka kembali → tutup kembali, pada mode normal dan reduced motion. Seluruh urutan berhasil. Tautan desktop `Eksplorasi` juga menghasilkan hash `#exploration` dengan target section yang tersedia.

Satu pesan console `404` muncul secara intermiten pada sebagian capture normal mobile, tetapi `requestfailed` tetap kosong dan pemeriksaan request terpisah tidak menemukan response HTTP `400+`. Tidak ada kegagalan yang dapat diatribusikan ke asset aplikasi; temuan ini dicatat sebagai keterbatasan/ketidakstabilan harness lokal.

## Pengujian yang belum dilakukan

Pengujian pada perangkat Android/iOS fisik, Safari iOS, variasi font rendering perangkat, dan pengujian jaringan produksi GitHub Pages belum dilakukan. Pengujian browser yang dilakukan menggunakan Chromium headless melalui Playwright pada server HTTP lokal.

## Artefak screenshot

- `visual-audit/homepage-mobile-390x844.png`
- `visual-audit/homepage-desktop-1440x900.png`
- `visual-audit/homepage-mobile-menu-open-390x844.png`
- `visual-audit/homepage-mobile-full.png`
- `visual-audit/homepage-desktop-full.png`
- `visual-audit/visual-audit-results.json`

## Status GitHub

Branch kerja: `feature/dark-editorial-portfolio`. PR #1 tetap terbuka. Tidak ada merge ke `main`. AUDIT.md mencatat commit kode yang diaudit; perubahan dokumentasi tidak mengubah kode aplikasi.
