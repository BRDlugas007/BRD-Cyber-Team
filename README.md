# BRD Cyber Team

Portal keamanan digital dan bantuan yang dikembangkan bertahap: tools, edukasi, dan analisis indikasi ancaman dengan prinsip privasi dan kejujuran hasil.

**Motto:** STAY ALERT. STAY GHOSTED.  
**Identitas:** Tim keamanan digital Indonesia — Keamanan Digital & Bantuan.  \n**Author / Pendiri:** `lugaz_cyber_brd007`

> **Status:** Fondasi antarmuka Fase A dan halaman informasi sudah diimplementasikan di repository. Pemeriksaan statis selesai; preview publik dan QA perangkat nyata belum dilakukan.

## Fondasi website saat ini

- Home, katalog Tools dengan filter kategori aktif, Belajar, Analisis, Tentang BRD, Kebijakan Privasi, Kontak, dan Dukung BRD.
- Navigasi sidebar desktop dan tab bar bawah untuk layar ponsel.
- Bahasa Indonesia dan Inggris.
- Identitas visual maskot hantu BRD menggunakan aset SVG lokal.
- Tampilan responsif, fokus keyboard, target sentuh, dan dukungan reduced motion.
- Tidak ada framework, build step, npm, backend, database, login, cookie, analytics, font/CDN, gambar eksternal, atau API.
- Halaman 404 statis dan header keamanan dasar disediakan melalui `404.html` dan `_headers` untuk Cloudflare Pages.

## Prinsip utama

- Target biaya awal: **Rp0**. Tidak ada VPS, domain berbayar, API berbayar, langganan, kartu pembayaran, atau upgrade otomatis.
- Tools dan konten publik direncanakan tanpa login.
- Utamakan pemrosesan langsung di perangkat pengguna; jangan mengirim input tool lokal ke pihak lain.
- Hasil analisis adalah **indikasi, bukan kepastian**.
- Sedikit fitur yang selesai dan teruji lebih penting daripada banyak fitur pajangan.
- Semua penggunaan tools keamanan harus sah dan berizin.

## Teknologi

HTML, CSS, dan JavaScript biasa. Tidak ada framework atau proses build. Hosting yang direncanakan adalah Cloudflare Pages dengan subdomain bawaan, tetapi integrasi dan publikasi menunggu keputusan visibilitas repository serta persetujuan pemilik. Repository saat ini tetap **private**.

## Tahapan

1. Fase 0: validasi alur kerja HP, akun, hosting, biaya, dan ketentuan.
2. Fase A: fondasi UI responsif — implementasi awal sudah masuk repo; pengujian perangkat dan preview hosting masih tertunda.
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


## Identitas visual BRD
- Tiga aset logo terpisah tersedia di `assets/img/brd-primary.svg`, `assets/img/brd-emblem.svg`, dan `assets/img/brd-wordmark.svg`.
- Diterapkan pada identitas sidebar/header, hero, halaman Tentang, dan footer.
- Nama publik tetap BRD Cyber Team; tulisan Beurit Bodas tidak digunakan pada identitas publik.
- Motto: STAY ALERT. STAY GHOSTED. Author: `lugaz_cyber_brd007`.
