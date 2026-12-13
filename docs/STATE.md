# BRD Cyber Team — STATE

**Versi dokumen acuan:** 1.1  
**Status proyek:** UI Fase A (A1–A7) selesai dan disetujui. Tools Fase B (B1–B4) diterima pemilik proyek. Fase C (C1–C4) telah diimplementasikan dan QA pengguna yang dikonfirmasi selesai; C2 GPS belum terkonfirmasi dan tetap menjadi keterbatasan pengujian, bukan klaim dukungan GPS menyeluruh.

## Identitas publik terbaru
- Nama: BRD Cyber Team.
- Author/Pendiri terlihat di halaman Tentang dan footer: `lugaz_cyber_brd007`.
- Nama Beurit Bodas tidak digunakan pada identitas publik.

## Fase aktif
Fase D — Analisis. Implementasi D1–D5 tersedia di preview. QA Engine sementara telah diaudit secara statis untuk penggunaan same-origin dengan data dummy; pengujian runtime browser masih pending. Jalankan tujuh skenario satu per satu dan catat hasil aktual.

## Selesai
- [x] Repository `BRDlugas007/BRD-Cyber-Team` dibuat dan tetap private.
- [x] Dokumentasi awal v1.1 dimasukkan ke repo.
- [x] Arsip sumber v1.0 dicatat di `docs/archive/README.md`; PDF asli `Tab 1.pdf` tetap utuh di ChatGPT Library, belum tersalin sebagai PDF biner ke repo.
- [x] A1 — struktur HTML dan sistem CSS dasar.
- [x] A2 — navigasi desktop/mobile dan terjemahan ID/EN.
- [x] A3 — Home dengan hero maskot hantu BRD dan identitas BRD Cyber Team; motto/tagline dan deskripsi identitas tambahan tidak digunakan.
- [x] A4 — katalog empat tool rencana dengan filter kategori yang berfungsi; seluruh tool tetap berstatus Segera hadir.
- [x] A5 — halaman Tentang, Privasi, Kontak, dan Dukung BRD. Kanal kontak/donasi dinyatakan belum dibuka; Community/Services/Members tetap ditunda.
- [x] A6 — halaman 404 statis dan kondisi kosong.
- [x] Header keamanan dasar untuk Cloudflare Pages disiapkan di `_headers`.
- [x] Pemeriksaan statis: seluruh 98 atribut terjemahan pada HTML memiliki key ID/EN; sembilan halaman memiliki route; aset lokal ditemukan; tidak ada skrip/CSS eksternal atau inline script.
- [x] Sintaks JavaScript aplikasi diperiksa dengan `node --check`.
- [x] A7 — pemilik proyek telah memeriksa UI preview terakhir dan menyatakan hasilnya oke untuk saat ini. Persetujuan ini menutup review UI awal; jangan mengubah desain lagi kecuali ada permintaan atau kebutuhan teknis nyata.
- [x] B1 — Encoder/Decoder tersedia di preview; enam tes manual pada perangkat pengguna lolos: Base64 encode/decode Unicode, URL encode/decode, penolakan Base64 invalid (`a===`) dengan pesan kesalahan, dan pergantian bahasa ID/EN. QA desktop/PC tidak dilakukan. Diterima pemilik proyek sebagai beres.
- [x] B2 — JWT Decoder tersedia di preview; decode header/payload tiga segmen Base64URL dan interpretasi klaim waktu exp/iat/nbf, tanpa verifikasi tanda tangan. Enam tes manual dikonfirmasi lolos; tes ke-7 (payload JSON array) tidak dilakukan. Pengujian di HP, bukan PC. Diterima pemilik proyek sebagai beres.
- [x] B3 — Password Generator tersedia di preview; panjang 8–128, empat kelompok karakter, crypto.getRandomValues dengan rejection sampling dan shuffle acak. QA manual khusus tidak dicatat; diterima pemilik proyek sebagai beres.
- [x] B4 — Hash Generator tersedia di preview; teks/file, SHA-1/256/384/512 via Web Crypto. QA manual khusus tidak dicatat; diterima pemilik proyek sebagai beres.
- [x] Preview Cloudflare Pages berhasil di-deploy pada branch `cloudflare-preview`; URL preview terakhir: https://cloudflare-preview.brd-cyber-team.pages.dev. Keberhasilan deployment bukan bukti seluruh tools sudah berfungsi.
- [x] C1 — QR Generator membuat QR dari teks/URL dan mengunduh PNG; library lokal qrcode-generator 2.0.4 (MIT). Pengguna mengonfirmasi hasil QR dapat dibaca kembali sebagai teks `BRD Cyber Team QR Test 🌏`.
- [x] C2 — EXIF Analyzer membaca tag EXIF terpilih dari JPEG. Pengguna mengonfirmasi Make, Model, DateTime, DateTimeOriginal, DateTimeDigitized, Software, dan Orientation tampil dari foto TECNO. GPS tidak terkonfirmasi pada file uji; jangan klaim GPS sudah teruji.
- [x] C3 — Metadata Cleaner menggambar ulang JPEG/PNG/WebP melalui Canvas, batas 15 MB. Pengguna menerima tool setelah browser berhasil membuat ulang gambar dan menampilkan pratinjau. Kualitas/profil/format dapat berubah; jangan menjanjikan penghapusan seluruh metadata pada semua browser/format.
- [x] C4 — QR Reader membaca QR dari file JPEG/PNG/WebP melalui jsQR 1.4.0 (Apache-2.0); hanya unggah gambar, tanpa kamera dan tanpa membuka tautan otomatis. Pengguna mengonfirmasi QA manual: “QR udh ok”.
- [x] Fase C — implementasi C1–C4 tersedia di preview dan QA pengguna yang dikonfirmasi selesai. Pengujian yang tidak disebutkan (termasuk desktop dan GPS C2) tidak dianggap telah dilakukan.

## Tugas aktif
Implementasi D1–D5 tersedia. QA Engine sementara di `/qa/` telah lolos audit statis awal (aset lokal, same-origin, dummy data, tanpa primitive jaringan atau pembacaan clipboard). Belum ada bukti tes runtime browser; jangan klaim lulus sampai tujuh skenario benar-benar dijalankan dan hasilnya dicatat.

## Tugas berikutnya
1. Buka QA Engine sementara di `https://cloudflare-preview.brd-cyber-team.pages.dev/qa/`, hubungkan tab preview same-origin, lalu jalankan tujuh skenario; gunakan data dummy saja dan catat hasil aktual. Jika pop-up diblokir, izinkan hanya untuk host preview BRD.
2. Perbaiki bug yang ditemukan tanpa mengubah scope fase lain.
3. Uji desktop secara terpisah jika perangkat tersedia; jangan menganggap QA HP mewakili desktop.
4. Pertahankan repo private, branch `cloudflare-preview`, dan target biaya Rp0. Jangan ubah `main`, menautkan kartu, mengaktifkan trial, atau layanan berbayar.

## Rencana masa depan yang baru dicatat
- BRD Image Intelligence disetujui sebagai arah perencanaan, bukan implementasi.
- Keputusan D-24: local-first; analisis bertahap/berurutan; OCR/ELA dan modul berat opsional; multi-image diproses dengan konkurensi rendah; batas file/pixel/jumlah; bisa dibatalkan; buffer, bitmap, canvas, dan object URL dilepas; Worker untuk responsivitas bukan klaim penghematan RAM; tidak mengandalkan deteksi RAM bebas; library gratis dan lokal setelah validasi; reverse search tidak mengunggah otomatis.
- Fase H ditambahkan ke roadmap setelah fase yang sudah ada. Belum ada kode, library, halaman, atau deployment BRD Image Intelligence yang dibuat.

## Keputusan terkunci
Lihat `DECISIONS.md`. Jangan mengubah keputusan tanpa persetujuan dan catatan baru.

## Masalah terbuka
- Review UI oleh pemilik proyek sudah disetujui untuk saat ini; cakupan uji formal lintas browser/perangkat tidak dicatat secara terpisah.
- Preview Cloudflare Pages tersedia di https://cloudflare-preview.brd-cyber-team.pages.dev; proyek terhubung ke GitHub dan membuat deployment preview otomatis dari push branch `cloudflare-preview`. Jangan mengubah visibilitas repo atau branch produksi.
- Ketentuan, kuota, dan penggunaan komersial Cloudflare Pages tetap perlu diverifikasi sebelum peluncuran/penggunaan yang lebih luas.
- Isu hukum, privasi, lisensi library, dukungan browser, dan detail desain tercatat di `PROJECT.md`.

## Persetujuan yang masih dibutuhkan
- Persetujuan sebelum tindakan eksternal baru, layanan baru, library pihak ketiga, perubahan visibilitas repo, perubahan branch produksi, atau biaya. Target Rp0 tetap wajib.

## Catatan
Penerimaan pengguna hanya berlaku pada pengujian yang benar-benar dikonfirmasi. Jangan mengklaim QA desktop/PC atau seluruh variasi file/browser jika belum dilakukan.

### Riwayat QA dan perbaikan C3/C4 — 12 Desember 2026
- C3 pernah mengalami kegagalan decode WebP yang dikirim pengguna. Perbaikan meliputi deteksi signature JPEG/PNG/WebP, pesan diagnostik per tahap, fallback WebP yang membuang chunk ICCP bila diperlukan, percobaan `createImageBitmap()` lalu fallback `Image`, dan pembersihan resource sementara.
- C3 diterima pengguna setelah browser berhasil membuat ulang gambar dan menampilkan pratinjau. Pengunduhan dan pemeriksaan metadata hasil secara terpisah tidak diklaim telah diuji.
- C4 diperkeras agar validasi format memakai signature byte, decode mencoba `createImageBitmap` dan fallback `Image`/WebP ICC, serta bitmap/canvas dibersihkan setelah proses.
- Commit kode C4: `db68e20d61a572ddd2e1b03811d0805c90eb8d59` pada branch `cloudflare-preview`.
- Pengguna kini mengonfirmasi QR Reader berfungsi (“QR udh ok”); C4 ditandai lulus QA manual pengguna. Cakupan uji yang lebih luas tidak diasumsikan.
