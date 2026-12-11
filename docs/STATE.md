# BRD Cyber Team — STATE

**Versi dokumen acuan:** 1.1  
**Status proyek:** UI Fase A (A1–A7) selesai dan disetujui pemilik proyek. Implementasi seluruh tools Fase B (B1–B4) tersedia di branch `cloudflare-preview`; deployment preview terbaru sukses. QA manual B1 pada perangkat pengguna lolos untuk enam tes fungsi; QA desktop dan B2–B4 masih menunggu.

## Identitas publik terbaru
- Nama: BRD Cyber Team.
- Author/Pendiri terlihat di halaman Tentang dan footer: `lugaz_cyber_brd007`.
- Nama Beurit Bodas tidak digunakan pada identitas publik.

## Fase aktif
Fase B — implementasi B1–B4 selesai tersedia di preview. Tugas aktif berikutnya: QA manual berurutan mulai B1, lalu B2, B3, dan B4.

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
- [x] B1 — Encoder/Decoder tersedia di preview; tombol Buka tool dikonfirmasi bisa diklik. Enam tes manual pada perangkat pengguna lolos: Base64 encode/decode Unicode, URL encode/decode, penolakan Base64 invalid (`a===`) dengan pesan kesalahan, dan pergantian bahasa ID/EN. QA desktop belum dilakukan; B1 belum dinyatakan lulus penuh sampai pemeriksaan desktop sesuai gerbang roadmap.
- [x] B2 — JWT Decoder tersedia di preview; decode header/payload tiga segmen Base64URL, interpretasi klaim waktu exp/iat/nbf, tanpa verifikasi tanda tangan.
- [x] B3 — Password Generator tersedia di preview; panjang 8–128, empat kelompok karakter, crypto.getRandomValues dengan rejection sampling dan shuffle acak.
- [x] B4 — Hash Generator tersedia di preview; teks/file, SHA-1/256/384/512 via Web Crypto.
- [x] Preview Cloudflare Pages berhasil di-deploy pada branch `cloudflare-preview`; URL preview terakhir: https://cloudflare-preview.brd-cyber-team.pages.dev. Keberhasilan deployment tercatat, tetapi bukan bukti seluruh tools sudah berfungsi.

## Tugas aktif
QA manual Fase B secara berurutan. Pengujian fungsi B1 pada perangkat pengguna telah lolos untuk enam skenario, tetapi QA desktop belum dilakukan sehingga B1 belum lulus penuh menurut gerbang roadmap. Berikutnya selesaikan pemeriksaan desktop B1 sebelum lanjut QA B2, lalu B3 dan B4.

## Tugas berikutnya
1. QA desktop B1 Encoder/Decoder; enam tes fungsi pada perangkat pengguna sudah lolos.
2. Setelah gerbang B1 lengkap, QA B2 JWT Decoder, lalu B3 Password Generator, dan B4 Hash Generator.
3. Catat hasil tiap tool dan perbarui roadmap/STATE; jangan klaim lolos sebelum uji benar-benar selesai.
4. Pertahankan repo private, branch `cloudflare-preview`, dan target biaya Rp0. Jangan ubah `main` atau pengaturan layanan tanpa persetujuan.

## Keputusan terkunci
Lihat `DECISIONS.md`. Jangan mengubah keputusan tanpa persetujuan dan catatan baru.

## Masalah terbuka
- Review UI oleh pemilik proyek sudah disetujui untuk saat ini; cakupan uji formal lintas browser/perangkat tidak dicatat secara terpisah.
- Deployment preview tersedia di https://cloudflare-preview.brd-cyber-team.pages.dev. Deployment terbaru: `29ee7050-750c-425c-b9b3-9b93c320cdf7` (commit `8dc291ee39bc7c52e1d515fd91567e9fa3164607`, status sukses). Jangan mengubah visibilitas repo atau branch produksi.
- Ketentuan, kuota, dan penggunaan komersial Cloudflare Pages tetap perlu diverifikasi sebelum peluncuran/penggunaan yang lebih luas.
- Isu hukum, privasi, lisensi library, dukungan browser, dan detail desain tercatat di `PROJECT.md`.

## Persetujuan yang masih dibutuhkan
- Persetujuan sebelum tindakan eksternal baru, layanan baru, library pihak ketiga, perubahan visibilitas repo, perubahan branch produksi, atau biaya. Target Rp0 tetap wajib.

## Catatan
UI awal A1–A7 telah diperiksa dan disetujui pemilik proyek untuk saat ini. Persetujuan UI tidak berarti tools sudah aktif atau seluruh matriks browser/perangkat sudah diuji. Fase B menjadi tahap kerja berikutnya.
