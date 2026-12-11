# BRD Cyber Team

**BRD = Beurit Bodas**  
Portal keamanan digital yang direncanakan untuk menggabungkan tools, edukasi, analisis indikasi ancaman, komunitas, dan layanan bantuan digital.

> **Status: Perencanaan — belum ada implementasi yang dinyatakan selesai atau teruji.**

## Arah proyek

BRD dibangun bertahap. Versi awal berfokus pada website sederhana yang nyaman digunakan dari HP dan desktop, dengan sejumlah kecil tools yang benar-benar berfungsi dan diuji.

### Prinsip utama
- Target biaya awal: **Rp0**. Tidak ada VPS, domain berbayar, API berbayar, langganan, kartu pembayaran, atau upgrade otomatis.
- Tools dan konten publik dapat digunakan tanpa login.
- Utamakan pemrosesan langsung di perangkat pengguna; jangan mengirim input tool lokal ke pihak lain.
- Hasil analisis adalah **indikasi, bukan kepastian**.
- Sedikit fitur yang selesai dan teruji lebih penting daripada banyak fitur pajangan.
- Semua penggunaan tools keamanan harus sah dan berizin.

## Rencana teknologi awal
HTML, CSS, dan JavaScript biasa. Tanpa framework, build step, npm, TypeScript, backend, database, login, cookie, analytics, skrip iklan, API berbayar, CDN font/ikon, atau gambar eksternal pada versi awal.

Rencana hosting: GitHub repository dan Cloudflare Pages dengan subdomain bawaan, setelah alur dari HP, ketentuan layanan, kuota, dan biaya diverifikasi. Target Rp0 bukan jaminan layanan gratis akan selalu tersedia.

## Prioritas awal
1. Fase 0: validasi alur kerja dari HP, akun, hosting, biaya, dan ketentuan.
2. Fase A: kerangka UI responsif, Home, katalog, halaman informasi, ID/EN.
3. Fase B: Encoder/Decoder, JWT Decoder, Password Generator, Hash.
4. Fase C: QR dan tools gambar/metadata.
5. Fase D: tools analisis indikasi ancaman.
6. Fase E: edukasi.
7. Community, Services, Members, akun, admin, pembayaran, dan premium ditunda.

## Dokumentasi
- [Dokumen proyek](docs/PROJECT.md)
- [Roadmap](docs/ROADMAP.md)
- [Aturan pengerjaan](docs/RULES.md)
- [Status proyek](docs/STATE.md)
- [Log keputusan](docs/DECISIONS.md)

Dokumen induk kerja saat ini: **v1.1 — 11 Desember 2026**. Versi 1.0 tetap menjadi arsip dan tidak boleh ditimpa.

## Status
Belum ada kode aplikasi. Jangan menganggap fitur, hosting, atau pengujian sudah aktif sebelum benar-benar dilakukan dan dicatat.
