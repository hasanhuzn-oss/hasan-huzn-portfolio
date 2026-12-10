# HASAN HuZn — Sanity Studio

Sanity Studio dashboard terpisah di folder `/studio`. Kerangka ini hanya menyiapkan schema CMS; website HTML/CSS/JavaScript utama belum terhubung ke Sanity. Konfigurasi menggunakan project `d3wxofxl` dan dataset `production`.

## Persyaratan

- Node.js versi LTS yang masih didukung Sanity dan npm.
- Akun Sanity dengan akses ke project `d3wxofxl` dan dataset `production` untuk membaca/menulis konten.
- Untuk deployment Studio, akses deploy pada project tersebut. Deployment tidak dilakukan sebagai bagian dari penambahan kerangka ini.

## Instalasi dan menjalankan lokal

Dari terminal, masuk ke folder Studio:

```sh
cd studio
npm install
npm run dev
```

Buka alamat lokal yang ditampilkan CLI (umumnya `http://localhost:3333`). Untuk memeriksa tipe TypeScript dan membangun bundle lokal:

```sh
npm run typecheck
npm run build
```

Login ke Sanity diminta oleh CLI/browser bila diperlukan. Jangan menaruh token di source code, file konfigurasi, atau commit. Autentikasi dilakukan melalui alur resmi Sanity.

## Deploy Studio (langkah manual, tidak dijalankan saat membuat kerangka)

Setelah schema dan project ditinjau, dari folder `studio` jalankan:

```sh
npm run deploy
```

Ikuti autentikasi dan konfirmasi CLI Sanity. Periksa project/dataset yang dituju sebelum menyetujui deployment. `sanity deploy` hanya mempublikasikan dashboard Studio; kerangka ini tidak menghubungkan website utama, mengubah GitHub Pages, atau menambahkan checkout/pembayaran.

## Panduan aman untuk pengguna Android

Pilihan yang disarankan adalah lingkungan development berbasis browser seperti GitHub Codespaces, dibuka lewat browser Android (mode desktop dapat membantu). Buka repo dan branch kerja yang benar, mulai Codespace, lalu pada terminal Codespaces jalankan `cd studio`, `npm install`, dan `npm run dev`. Buka port 3333 melalui panel Ports/Codespaces. Untuk deployment yang memang telah disetujui, jalankan `npm run deploy` di terminal lingkungan tersebut dan selesaikan login melalui flow resmi. Jangan menyimpan token Sanity di repo, chat, atau catatan yang dibagikan; gunakan hanya autentikasi resmi dan keluar dari sesi bersama setelah selesai.

Jika memakai Termux secara langsung, instal Node.js/npm dari sumber tepercaya, clone repository, checkout branch yang benar, lalu jalankan perintah instalasi dan lokal di atas. Gunakan hanya perangkat pribadi yang diperbarui dan jangan memasukkan kredensial ke perintah shell yang tersimpan di history. Deployment tetap manual dan memerlukan autentikasi project.

## Konten awal

- **Portfolio project**: title, slug, category, short/full description, cover image, gallery, status, featured, dan sort order.
- **Product**: name, slug, short/full description, main image, gallery, optional price, sizes, availability, optional WhatsApp link, featured, dan sort order.

Gambar utama/cover memerlukan teks alternatif. Deskripsi, slug, kategori/status, dan urutan memiliki validasi. Harga bersifat opsional dan tidak menetapkan mata uang.
