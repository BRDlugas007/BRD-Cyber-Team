# BRD Cyber Team

Portal keamanan digital berbasis web: tools lokal, edukasi, analisis indikasi ancaman, dan workspace digital footprint.

**Author / Pendiri:** `lugaz_cyber_brd007`  
**Repository:** public — `BRDlugas007/BRD-Cyber-Team`  
**Branch kerja:** `cloudflare-preview`  
**Target biaya:** **Rp0 mutlak**

## Status saat ini

- Fase A — fondasi UI: selesai.
- Fase B — tools dasar B1–B4: implementasi tersedia dan diterima pemilik proyek; cakupan QA tiap tool tercatat di roadmap.
- Fase C — QR dan gambar/metadata C1–C4: implementasi tersedia; QA yang dikonfirmasi dicatat di roadmap.
- Fase D — analisis D1–D5: implementasi tersedia; QA Engine statis tersedia. Jangan menyamakan audit statis dengan hasil uji runtime.
- Fase E — Belajar: 13 tutorial tools dan enam panduan keamanan ID/EN tersedia.
- Fase I — Digital Footprint Workspace v1: empat input identitas, pencarian eksternal yang dipicu pengguna, ledger bukti manual, dan laporan TXT lokal tersedia. Bukan mesin pencarian otomatis.
- Perbaikan katalog Tools 24 Desember 2026: heading dan navigasi kategori sudah diperbaiki; pemilik proyek telah memeriksa hasilnya.

Status rinci dan batas QA ada di [STATE](docs/STATE.md), [Roadmap](docs/ROADMAP.md), dan dokumen QA terkait.

## Struktur repository

Struktur berikut diverifikasi dari Git tree branch `cloudflare-preview` pada 29 Desember 2026.

```text
/
├── index.html
├── 404.html
├── manifest.webmanifest
├── _headers
├── assets/
│   ├── css/base.css
│   ├── styles/
│   │   ├── brd-dark.css
│   │   └── threat-intel.css
│   ├── i18n/strings.js
│   ├── img/ (logo dan aset gambar)
│   ├── js/app.js
│   └── vendor/
│       ├── jsQR-1.4.0.js
│       ├── qrcode-generator-2.0.4.js
│       └── THIRD_PARTY_NOTICES.md
├── modules/
│   ├── identity.js
│   ├── evidence-relations.js
│   ├── threat-intel.js
│   ├── sensitive-gate.js
│   └── oauth-url-inspector.js
├── qa/ (QA Engine statis)
├── mobile/wireless-auditor/ (proyek Android terpisah)
└── docs/
    ├── PROJECT.md
    ├── ROADMAP.md
    ├── RULES.md
    ├── STATE.md
    ├── DECISIONS.md
    ├── PHASE-D-SPEC.md
    ├── PENTEST-TOOLS-MASTER-SPEC.md
    ├── DIGITAL-FOOTPRINT-SPEC.md
    ├── SOCMINT-MASTER-SPEC.md
    ├── WIRELESS-AUDITOR-SPEC.md
    ├── WIRELESS-AUDITOR-ROADMAP.md
    ├── FOOTPRINT-SOURCE-RESEARCH.md
    ├── FOOTPRINT-WORKSPACE-QA.md
    └── archive/README.md
```


## Teknologi dan privasi

- HTML, CSS, dan JavaScript biasa; tanpa framework atau build step.
- Tidak ada backend, database, login, analytics, atau API aplikasi pada implementasi statis saat ini.
- Library QR disimpan lokal dan lisensinya dicatat di `assets/vendor/THIRD_PARTY_NOTICES.md`.
- Pemrosesan tool lokal tidak boleh mengirim input ke pihak lain tanpa tindakan dan peringatan yang jelas.
- Tautan pencarian Footprint membuka penyedia eksternal hanya setelah tindakan pengguna; penyedia menerima query yang dipilih pengguna.
- Hasil analisis adalah indikasi, bukan kepastian.

## Aturan biaya dan kontribusi

Biaya proyek wajib **Rp0**. Dilarang menambahkan metode pembayaran, billing, layanan berbayar, API berbayar, trial berbayar, overage, auto-upgrade, atau top-up. Jika biaya/kuota tidak dapat dipastikan, hentikan pekerjaan terkait.

- Kerjakan hanya di branch `cloudflare-preview`; jangan ubah `main` tanpa persetujuan eksplisit.
- Ikuti [Aturan Pengerjaan](docs/RULES.md).
- Catat perubahan status di [STATE](docs/STATE.md) dan checklist di [Roadmap](docs/ROADMAP.md).
- Jangan klaim QA perangkat/browser atau kemampuan yang belum benar-benar diperiksa.

## Dokumentasi utama

- [Dokumen Induk Proyek](docs/PROJECT.md)
- [Roadmap](docs/ROADMAP.md)
- [Status proyek](docs/STATE.md)
- [Aturan Pengerjaan](docs/RULES.md)
- [Log Keputusan](docs/DECISIONS.md)
- [Spesifikasi Fase D](docs/PHASE-D-SPEC.md)
- [Spesifikasi Digital Footprint](docs/DIGITAL-FOOTPRINT-SPEC.md)
- [Riset sumber Footprint](docs/FOOTPRINT-SOURCE-RESEARCH.md)
- [Catatan QA Footprint](docs/FOOTPRINT-WORKSPACE-QA.md)

**Catatan:** deployment preview yang berhasil tidak otomatis membuktikan semua fitur lolos QA. `README.md`, `STATE.md`, dan `ROADMAP.md` pada branch ini adalah catatan kerja aktif; branch `main` belum disinkronkan. Repository ini **public** (terverifikasi melalui metadata GitHub). Pekerjaan dan dokumentasi aktif berada di `cloudflare-preview`; `main` sengaja tidak diubah dan dapat tertinggal sampai ada persetujuan eksplisit untuk sinkronisasi.

## Companion Android

Proyek APK native terpisah berada di `mobile/wireless-auditor/`. Tahap awal Wireless Auditor mengumpulkan metadata access point melalui API Android; belum ada APK terbangun atau uji perangkat. Spesifikasi dan tahapan: [Wireless Auditor Spec](docs/WIRELESS-AUDITOR-SPEC.md) dan [Roadmap](docs/WIRELESS-AUDITOR-ROADMAP.md).

Status tambahan Wireless Auditor: discovery Android dan ekspor JSON lokal dengan konfirmasi privasi sudah ditulis; build APK, uji perangkat, dan importer web masih terbuka.
