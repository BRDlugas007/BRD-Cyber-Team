# BRD Cyber Team — STATE

**Versi dokumen acuan:** 1.1  
**Status proyek:** UI Fase A (A1–A7) selesai dan disetujui pemilik proyek. Implementasi seluruh tools Fase B (B1–B4) tersedia di branch `cloudflare-preview`; deployment preview terakhir berhasil. Pemilik proyek menetapkan B1–B4 dianggap beres (✓). Catatan QA tetap membedakan tes yang terkonfirmasi dari yang belum dilakukan.

## Identitas publik terbaru
- Nama: BRD Cyber Team.
- Author/Pendiri terlihat di halaman Tentang dan footer: `lugaz_cyber_brd007`.
- Nama Beurit Bodas tidak digunakan pada identitas publik.

## Fase aktif
Fase C — implementasi C1–C4 tersedia di preview. C1/C2 memiliki hasil uji pengguna terbatas; C2 GPS belum terkonfirmasi. C3 Metadata Cleaner diterima pemilik proyek setelah berhasil membuat ulang gambar dan menampilkan pratinjau hasil. C4 QR Reader sedang menunggu QA manual pengguna setelah pengerasan validasi/decode.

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
- [x] Fase C — C1 QR Generator, C2 EXIF Analyzer, C3 Metadata Cleaner, dan C4 QR Reader telah diimplementasikan pada preview. QR Generator memakai qrcode-generator 2.0.4 (MIT) dan QR Reader memakai jsQR 1.4.0 (Apache-2.0); keduanya disimpan lokal di assets/vendor, bukan CDN. EXIF Analyzer mendukung JPEG dan tag terpilih; Metadata Cleaner mendukung JPEG/PNG/WebP hingga 15 MB; QR Reader membaca file gambar tanpa kamera dan tidak membuka tautan otomatis. Implementasi tersedia; status QA dirinci di bagian fase aktif.

## Tugas aktif
QA manual Fase C pada preview. C3 telah diterima pemilik proyek; tugas aktif sekarang C4 QR Reader.

## Tugas berikutnya
1. QA manual C4 QR Reader pada Android Chrome.
2. Catat hasil aktual, termasuk keterbatasan perangkat/browser.
4. Pertahankan repo private, branch `cloudflare-preview`, dan target biaya Rp0. Jangan ubah `main`, menautkan kartu, mengaktifkan trial, atau layanan berbayar.

## Rencana masa depan yang baru dicatat
- BRD Image Intelligence disetujui sebagai arah perencanaan, bukan implementasi.
- Keputusan D-24: local-first; analisis bertahap/berurutan; OCR/ELA dan modul berat opsional; multi-image diproses dengan konkurensi rendah; batas file/pixel/jumlah; bisa dibatalkan; buffer, bitmap, canvas, dan object URL dilepas; Worker untuk responsivitas bukan klaim penghematan RAM; tidak mengandalkan deteksi RAM bebas; library gratis dan lokal setelah validasi; reverse search tidak mengunggah otomatis.
- Fase H ditambahkan ke roadmap setelah fase yang sudah ada. Tidak dimulai sebelum gerbang Fase C dan QA aktif selesai.
- Belum ada kode, library, halaman, atau deployment BRD Image Intelligence yang dibuat.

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
UI awal A1–A7 telah diperiksa dan disetujui pemilik proyek untuk saat ini. Persetujuan UI tidak berarti tools sudah aktif atau seluruh matriks browser/perangkat sudah diuji. Fase C masih dalam QA manual pengguna.

### Catatan perbaikan QA C3 — 12 Desember 2026
- Pengguna melaporkan Metadata Cleaner menolak gambar dengan pesan format/ukuran umum. File gambar yang dikirim melalui chat terdeteksi sebagai WebP walau nama unggahannya berakhiran .jpg; ini tidak membuktikan MIME file asli di galeri.
- Perbaikan pada `assets/js/app.js`: validasi format C3 kini membaca signature byte JPEG, PNG, atau WebP, bukan hanya mengandalkan `File.type`. Ini menangani kasus MIME kosong/tidak standar dan ekstensi yang tidak sesuai, sambil tetap membatasi ukuran 15 MB.
- Status: perbaikan sudah di-commit ke `cloudflare-preview`; belum diuji ulang pada HP pengguna dan belum di-deploy diverifikasi. C3 tetap berstatus menunggu QA manual.

### Catatan QA C3 — diagnostik kegagalan
- Pengguna menguji ulang setelah perbaikan signature detection dan masih menerima pesan gagal generik.
- Perubahan terbaru memisahkan error validasi, ukuran, signature, decode gambar, pembuatan/penggambaran Canvas, dan ekspor Canvas. Pesan UI menunjukkan tahap gagal; kode teknis dicatat di console browser.
- Status: menunggu tes ulang Android. Belum menyatakan C3 lulus.


### Perbaikan C3 — fallback WebP dengan profil ICC
- `assets/js/app.js`: jika decode WebP asli gagal, C3 memeriksa struktur RIFF/chunk, membuang chunk ICCP, membersihkan flag ICCP pada VP8X, memperbarui ukuran RIFF, lalu mencoba decode ulang secara lokal.
- Fallback hanya dijalankan untuk WebP yang memiliki chunk ICCP; JPEG/PNG dan WebP lain tetap melalui jalur awal. URL sementara dilepas setelah pemrosesan.
- `assets/i18n/strings.js`: pesan gagal decode diperjelas dalam ID/EN.
- Status: perubahan kode belum diuji pada Android Chrome pengguna. File contoh berhasil didekode secara lokal dengan Pillow; itu bukan pengganti QA browser.


### C3 — jalur decode lintas browser
- `assets/js/app.js`: decode sekarang mencoba `createImageBitmap(file)` lebih dulu, kemudian `Image` sebagai fallback. Untuk WebP dengan ICCP yang gagal, C3 mencoba ulang pada blob WebP yang ICCP-nya dibuang.
- Objek ImageBitmap ditutup setelah digambar ke Canvas; object URL tidak lagi dipertahankan selama decode.
- Status: deploy otomatis dipantau; belum dinyatakan lulus QA Android sampai pengguna menguji file yang sama.


### Penerimaan C3 dan pengerasan C4 — 12 Desember 2026
- C3 Metadata Cleaner: pemilik proyek menerima tool sebagai beres setelah browser berhasil membuat ulang gambar dan menampilkan pratinjau hasil. Status penerimaan ini mengikuti keputusan pemilik; pengunduhan dan pemeriksaan metadata hasil secara terpisah tidak diklaim telah diuji.
- C4 QR Reader: pemeriksaan kode menemukan validasi yang bergantung pada `File.type` dan decode yang hanya memakai `Image`. `assets/js/app.js` diperbarui agar mengenali JPEG/PNG/WebP dari signature byte, menggunakan helper decode yang mencoba `createImageBitmap` dan fallback `Image`/WebP ICC, serta membersihkan bitmap dan canvas setelah proses.
- Commit kode: `db68e20d61a572ddd2e1b03811d0805c90eb8d59` pada branch `cloudflare-preview`. Deployment dan QA manual Android belum diverifikasi.
