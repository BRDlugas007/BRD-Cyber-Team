# BRD Cyber Team — STATE

**Versi dokumen acuan:** 1.1  
**Status proyek:** UI Fase A (A1–A7) selesai dan disetujui pemilik proyek. Implementasi seluruh tools Fase B (B1–B4) tersedia di branch `cloudflare-preview`; deployment preview terbaru sukses. Pemilik proyek menetapkan B1–B4 dianggap beres (✓). Catatan QA tetap membedakan tes yang terkonfirmasi dari yang belum dilakukan.

## Identitas publik terbaru
- Nama: BRD Cyber Team.
- Author/Pendiri terlihat di halaman Tentang dan footer: `lugaz_cyber_brd007`.
- Nama Beurit Bodas tidak digunakan pada identitas publik.

## Fase aktif
Fase C — implementasi C1–C4 sudah tersedia di preview. Tugas aktif: QA manual satu per satu mulai C1, lalu C2, C3, dan C4. Belum ada hasil QA manual C1–C4 yang dicatat.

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
- [x] B1 — Encoder/Decoder tersedia di preview; tombol Buka tool dikonfirmasi bisa diklik. Enam tes manual pada perangkat pengguna lolos: Base64 encode/decode Unicode, URL encode/decode, penolakan Base64 invalid (`a===`) dengan pesan kesalahan, dan pergantian bahasa ID/EN. QA desktop/PC tidak dilakukan. Diterima pemilik proyek sebagai beres.
- [x] B2 — JWT Decoder tersedia di preview; decode header/payload tiga segmen Base64URL dan interpretasi klaim waktu exp/iat/nbf, tanpa verifikasi tanda tangan. Enam tes manual dikonfirmasi lolos; tes ke-7 (payload JSON array) tidak dilakukan. Pengujian di HP, bukan PC. Diterima pemilik proyek sebagai beres.
- [x] B3 — Password Generator tersedia di preview; panjang 8–128, empat kelompok karakter, crypto.getRandomValues dengan rejection sampling dan shuffle acak. QA manual khusus tidak dicatat; diterima pemilik proyek sebagai beres.
- [x] B4 — Hash Generator tersedia di preview; teks/file, SHA-1/256/384/512 via Web Crypto. QA manual khusus tidak dicatat; diterima pemilik proyek sebagai beres.
- [x] Preview Cloudflare Pages berhasil di-deploy pada branch `cloudflare-preview`; URL preview terakhir: https://cloudflare-preview.brd-cyber-team.pages.dev. Keberhasilan deployment tercatat, tetapi bukan bukti seluruh tools sudah berfungsi.
- [x] Fase C — C1 QR Generator, C2 EXIF Analyzer, C3 Metadata Cleaner, dan C4 QR Reader telah diimplementasikan pada preview. QR Generator memakai qrcode-generator 2.0.4 (MIT) dan QR Reader memakai jsQR 1.4.0 (Apache-2.0); keduanya disimpan lokal di assets/vendor, bukan CDN. EXIF Analyzer mendukung JPEG dan tag terpilih; Metadata Cleaner mendukung JPEG/PNG/WebP hingga 15 MB; QR Reader membaca file gambar tanpa kamera dan tidak membuka tautan otomatis. QA manual C1–C4 belum dilakukan.

## Tugas aktif
Implementasi C1–C4 selesai dan tersedia di preview. QA manual C1–C4 belum dilakukan; tidak ada klaim lulus fungsi sampai pengguna menguji.

## Tugas berikutnya
1. QA manual C1 QR Generator pada HP.
2. Lanjut C2 EXIF Analyzer, C3 Metadata Cleaner, lalu C4 QR Reader; satu tes per giliran.
3. Catat hasil aktual, termasuk keterbatasan perangkat/browser.
4. Pertahankan repo private, branch `cloudflare-preview`, dan target biaya Rp0. Jangan ubah `main`, menautkan kartu, mengaktifkan trial, atau layanan berbayar.

## Keputusan terkunci
Lihat `DECISIONS.md`. Jangan mengubah keputusan tanpa persetujuan dan catatan baru.

## Masalah terbuka
- Review UI oleh pemilik proyek sudah disetujui untuk saat ini; cakupan uji formal lintas browser/perangkat tidak dicatat secara terpisah.
- Deployment preview tersedia di https://cloudflare-preview.brd-cyber-team.pages.dev. Deployment terbaru: `a8cb152f-4897-4208-8ebf-ffa7e01909d4` (commit `b95ffbfb7af3389682bf9b8c57cae75f289a9c75`, status sukses). Jangan mengubah visibilitas repo atau branch produksi.
- Ketentuan, kuota, dan penggunaan komersial Cloudflare Pages tetap perlu diverifikasi sebelum peluncuran/penggunaan yang lebih luas.
- Isu hukum, privasi, lisensi library, dukungan browser, dan detail desain tercatat di `PROJECT.md`.

## Persetujuan yang masih dibutuhkan
- Persetujuan sebelum tindakan eksternal baru, layanan baru, library pihak ketiga, perubahan visibilitas repo, perubahan branch produksi, atau biaya. Target Rp0 tetap wajib.

## Catatan
UI awal A1–A7 telah diperiksa dan disetujui pemilik proyek untuk saat ini. Persetujuan UI tidak berarti tools sudah aktif atau seluruh matriks browser/perangkat sudah diuji. Fase B menjadi tahap kerja berikutnya.
