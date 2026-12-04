
## Catatan revisi PR #1

Revisi dilakukan pada branch `feature/dark-editorial-portfolio` tanpa mengubah atau merge ke `main`.

- Alamat email yang belum diverifikasi dihapus dari halaman dan tidak ada tautan `mailto` palsu.
- Kontak kini menampilkan placeholder: **Alamat email akan ditambahkan**.
- `styles.css` diformat ulang menjadi multi-line, dikelompokkan berdasarkan komponen, dan memiliki bagian responsif/mobile yang terpisah.
- Label navigasi, metadata, status, pengalaman, eksplorasi, dan footer dirapikan ke Bahasa Indonesia profesional. Istilah teknis tetap dipertahankan bila relevan.
- Entri pengalaman `Independent practice` diganti menjadi `Riwayat profesional belum tersedia` dengan status `Menunggu materi`.
- Perlindungan `overflow-x`, target sentuh minimum 44px, dan aturan mobile untuk menu serta timeline ditambahkan tanpa mengubah arah desain.

### Pengujian revisi

- `node --check script.js` berhasil.
- `git diff --check` berhasil.
- Pemeriksaan link internal dan target anchor berhasil.
- Pemeriksaan HTML semantik berhasil: satu `h1`, landmark `nav`, `main`, dan `footer` tersedia.
- Audit email berhasil: alamat lama dan `mailto` tidak ditemukan.
- Pemeriksaan CSS multi-line, breakpoint mobile, overflow guard, dan target sentuh berhasil.
- Static HTTP smoke test untuk HTML, CSS, dan JavaScript berhasil.
- Pengujian browser interaktif tidak tersedia pada sandbox ini; perilaku menu mobile diverifikasi melalui pemeriksaan DOM/JavaScript dan CSS statis.
