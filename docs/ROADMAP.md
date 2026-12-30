# BRD Cyber Team — Roadmap

Roadmap mengikuti Dokumen Induk v1.1 dan keputusan biaya mutlak D-25. Jangan memulai fase berikutnya sebelum gerbang fase sebelumnya terpenuhi. **Semua tahap wajib Rp0; larangan pembayaran dan layanan berbayar berlaku tanpa pengecualian.**

## Gerbang biaya wajib — berlaku untuk SEMUA fase
- [ ] Sebelum tindakan eksternal, pastikan paket aktif, harga, batas gratis, dan pemakaian yang relevan.
- [ ] Jangan memasukkan atau meminta detail pembayaran/billing; jangan menautkan kartu atau metode pembayaran apa pun.
- [ ] Jangan membeli/mengaktifkan/menggunakan paket atau layanan berbayar, trial berbayar, kredit berbayar, API berbayar, pay-as-you-go, metered billing, overage, auto-upgrade, auto-reload, atau top-up.
- [ ] Jika biaya Rp0 tidak bisa dipastikan, hentikan tindakan. Jangan commit/deploy jika pemicunya berisiko memakai layanan berbayar.
- [ ] Jika kuota gratis habis/tidak cukup/tidak jelas, hentikan atau tunda fitur. Jangan mencari jalan pintas berbayar.
- [ ] Catat pemeriksaan biaya dan tanggalnya sebelum setiap integrasi, perubahan arsitektur, atau deployment yang berpotensi mengubah pemakaian.

**Gerbang gagal = pekerjaan berhenti.** Persetujuan teknis atau keinginan mempercepat pekerjaan tidak membatalkan aturan Rp0.

## Fase 0 — Persiapan dan pembuktian alur HP
- [ ] 0.1 Pastikan akun GitHub dan Cloudflare berada pada paket gratis; jangan memasukkan detail pembayaran atau menautkan metode pembayaran.
- [ ] 0.2 Siapkan repo dan dokumentasi setelah persetujuan pemilik proyek. (Repo sudah dibuat; dokumentasi awal sedang ditempatkan.)
- [ ] 0.3 Gunakan Cloudflare Pages hanya pada konfigurasi statis gratis yang diverifikasi; tolak upgrade, Functions berbayar, dan produk tambahan.
- [ ] 0.4 Terbitkan halaman Hello sederhana dan cek di HP serta desktop.
- [ ] 0.5 Uji alur edit dari HP sampai perubahan tayang; catat hambatan.

**Gerbang Fase 0:** halaman Hello tampil di HP dan desktop; alur edit/deploy dari HP terbukti; paket dan batas gratis diverifikasi; tidak ada metode pembayaran; biaya tetap Rp0. Jika tidak lolos atau tidak dapat dipastikan, berhenti dan tunda.

## Fase A — Kerangka UI
- [x] A1 Buat `base.css` dan `index.html` dasar.
- [x] A2 Navigasi responsif dan sistem terjemahan ID/EN.
- [x] A3 Home dengan hero Bodas dan tools unggulan.
- [x] A4 Katalog tools dengan kategori dan placeholder “Segera hadir”.
- [x] A5 Halaman Tentang, Privasi, Kontak, dan Dukung/Donasi (informasi status; kanal belum dibuka); Community/Services/Members tetap terkunci.
- [x] A6 Halaman 404 dan kondisi kosong.
- [x] A7 Review UI oleh pemilik proyek: versi preview terakhir sudah diperiksa dan disetujui untuk saat ini. QA lintas browser/perangkat yang tidak secara khusus dikonfirmasi tetap dicatat sebagai belum terverifikasi.

**Gerbang Fase A:** UI preview sudah diperiksa dan disetujui pemilik proyek. Katalog kini berisi tools aktif dari Fase B, C, dan D; pernyataan lama bahwa seluruh tools masih placeholder sudah tidak berlaku. QA lintas browser/perangkat yang belum dilakukan tetap tidak boleh diklaim.

## Fase B — Tools dasar
Urutan implementasi dan QA B1–B4 telah dijalankan. Pemilik proyek menetapkan B1–B4 dianggap beres (✓) untuk penutupan fase saat ini. Catatan ini merekam keputusan penerimaan pemilik proyek, bukan klaim bahwa semua skenario QA telah dijalankan.
- [x] B1 Encoder/Decoder — implementasi tersedia; enam tes fungsi manual pada perangkat pengguna lolos. QA desktop/PC tidak dilakukan.
- [x] B2 JWT Decoder — implementasi tersedia; enam tes manual dikonfirmasi lolos. Tes payload JSON array tidak dilakukan; pengujian di HP, bukan PC.
- [x] B3 Password Generator — implementasi tersedia di preview; diterima pemilik proyek, tetapi QA manual khusus tidak dicatat.
- [x] B4 Hash Generator — implementasi tersedia di preview; diterima pemilik proyek, tetapi QA manual khusus tidak dicatat.

**Status gerbang:** Fase B ditutup berdasarkan keputusan penerimaan pemilik proyek. Ini tidak mengubah catatan bahwa QA desktop/PC belum dilakukan dan pengujian manual B3–B4 belum tercatat. Kebijakan Privasi dan kewajiban PSE tetap ditinjau sebelum promosi publik luas.

## Fase C — Gambar dan QR
Implementasi C1–C4 tersedia di preview. QA manual pengguna yang dikonfirmasi telah selesai untuk alur yang dilaporkan; pengujian yang tidak dikonfirmasi tetap tidak boleh diklaim.
- [x] C1 QR Generator — membuat QR dari teks/URL dan mengunduh PNG; library lokal qrcode-generator 2.0.4 (MIT). Pengguna mengonfirmasi hasil QR dapat dibaca kembali sebagai teks `BRD Cyber Team QR Test 🌏`.
- [x] C2 EXIF Analyzer — membaca tag EXIF terpilih dari JPEG. Make, Model, DateTime, DateTimeOriginal, DateTimeDigitized, Software, dan Orientation terkonfirmasi tampil. GPS belum terkonfirmasi pada file uji.
- [x] C3 Metadata Cleaner — menggambar ulang JPEG, PNG, dan WebP melalui Canvas; batas file 15 MB; kualitas/format dapat berubah. Diterima pengguna setelah browser membuat ulang gambar dan menampilkan pratinjau.
- [x] C4 QR Reader — membaca QR dari file JPEG/PNG/WebP melalui jsQR 1.4.0 (Apache-2.0); unggah file saja, tanpa kamera dan tanpa membuka tautan otomatis. Pengguna mengonfirmasi QA manual: “QR udh ok”.

**Gerbang Fase C:** Implementasi C1–C4 tersedia di preview dan pengguna telah menyatakan C4 berfungsi; C3 juga telah diterima. Fase C ditutup berdasarkan QA dan penerimaan yang dikonfirmasi. GPS C2 belum terkonfirmasi, serta QA desktop/PC dan variasi browser/file yang tidak disebutkan tetap belum diuji.

## Fase D — Analisis
Implementasi seluruh D1–D5 tersedia di branch `cloudflare-preview`. Fungsi utama D1–D5 telah diuji melalui Chromium lokal pada 30 Desember 2026; edge case, desktop/perangkat nyata, dan browser lain tetap terbuka.
- [x] D1 Anatomi URL dan Ghost-meter — parsing URL lokal dan skor perhatian heuristik.
- [x] D2 Scam Text Analyzer — pencocokan pola lokal, menampilkan alasan dan kutipan.
- [x] D3 Email Header Analyzer — parsing header, Received, field berulang, dan klaim Authentication-Results; tidak memverifikasi SPF/DKIM/DMARC.
- [x] D4 Ekstraktor IOC dan defang — kandidat URL/domain/IPv4/hash dengan deduplikasi dan bentuk defanged.
- [x] D5 Integrasi QR Reader ke Anatomi URL — hanya URL HTTP(S), tindakan eksplisit, tanpa navigasi.

**Pemeriksaan statis awal:** sintaks JavaScript `app.js` dan `strings.js` sebelumnya lulus; audit ulang struktur QA Engine menemukan semua 18 elemen target D1–D5 tersedia, tujuh skenario tes terdaftar, tidak ada aset eksternal, tidak ada primitive jaringan, tidak ada `eval`/form submit/storage, dan tidak ada pembacaan clipboard. QA Engine hanya menulis laporan ke clipboard setelah klik eksplisit. Konfigurasi Pages saat diperiksa: `uses_functions: false`, build command kosong, sehingga QA Engine berupa aset statis tanpa Pages Functions.

**QA Engine sementara:** halaman `/qa/` hanya untuk pengujian internal preview, tidak ditautkan di navigasi, memakai data dummy dan tab same-origin. Halaman tidak memiliki autentikasi; `noindex` bukan kontrol akses. Jangan masukkan data pribadi/rahasia. Hapus QA Engine setelah hasil QA diterima dan laporan akhir disimpan di luar engine.

**QA runtime fungsi utama:** Chromium lokal telah menguji D1 valid, D2, D3, D4, dan D5 bridge. D5 bridge mengisi URL Analyzer dari hasil QR HTTP(S) tanpa membuka tautan. Skenario invalid/edge case dan QA Android/desktop tetap terbuka. Spesifikasi dan test vector: `docs/PHASE-D-SPEC.md`.

## Fase E — Edukasi
- [x] E1 Kerangka halaman Belajar — halaman Belajar aktif di navigasi yang sudah ada, dengan pengantar, bagian tutorial, bagian panduan keamanan, dan tautan ke katalog/analisis.
- [x] E2 Tutorial per tool dalam dua bahasa — 13 panduan untuk B1–B4, C1–C4, dan D1–D5 tersedia dalam Bahasa Indonesia dan Inggris. Setiap panduan menjelaskan alur penggunaan dan batas penting tool.
- [x] E3 Panduan keamanan dasar — enam materi: pengamanan akun, pesan manipulatif, pemeriksaan tautan, keamanan perangkat/jaringan, privasi data/foto, dan langkah awal saat insiden.

**Pemeriksaan statis Fase E:** sintaks JavaScript aplikasi dan terjemahan valid; 268 atribut terjemahan HTML memiliki pasangan ID/EN; tidak ada ID HTML duplikat; 13 tutorial tool dan enam panduan dasar tersedia; tidak ditemukan skrip eksternal. Ini bukan pengujian runtime browser.

**Gerbang Fase E:** implementasi konten selesai. QA tampilan dan navigasi di Android Chrome serta desktop masih perlu dikonfirmasi terpisah. QA runtime Fase D juga tetap pending dan tidak dianggap selesai hanya karena halaman edukasi sudah dibuat.

## Fase F — Backlog penyempurnaan (belum dimulai; bukan penghalang audit)
- [ ] F1 Pencarian cepat Ctrl+K jika sederhana.
- [ ] F2 PWA/offline hanya jika terbukti sederhana dan tidak menambah risiko/biaya.
- [ ] F3 DNS Lookup setelah kuota, CORS, privasi, dan ketentuan penyedia diverifikasi.
- [ ] F4 Kajian platform donasi; tidak boleh mengaktifkan kanal atau pembayaran tanpa keputusan baru dan tetap tunduk pada D-25.

Item F1–F4 sengaja ditunda. Jangan mulai sebelum audit dan perbaikan proyek yang sedang berjalan ditutup.

## Fase G — Ditunda
Login, komunitas, layanan, panel admin, pembayaran, dan fitur premium tetap ditunda. Tidak boleh menambahkan payment gateway, metode pembayaran, atau layanan berbayar. Tidak ada fase yang boleh melanggar gerbang biaya mutlak D-25.

## Fase H — BRD Image Intelligence (rencana, belum diimplementasikan)
- [ ] H1 Spesifikasi batas file, pixel, jumlah gambar, pembatalan, dan fallback perangkat.
- [ ] H2 Pipeline satu unggahan: validasi file → metadata → fingerprint ringan → ringkasan; satu tahap selesai sebelum tahap berikutnya.
- [ ] H3 Analisis opsional: OCR, ELA/heatmap, geometri, blur/resampling, dan pembacaan struktur file; validasi library/ukuran/lisensi sebelum memilih.
- [ ] H4 Korelasi multi-gambar secara berurutan: exact/near duplicate, perbandingan fingerprint, metadata yang tersedia, dan catatan relasi.
- [ ] H5 Laporan bukti lokal dengan sumber data, waktu pencatatan, metode, keterbatasan, dan tingkat keyakinan; jangan menyamakan waktu unggah/rekam pengguna dengan waktu pertama di internet.
- [ ] H6 Reverse-search link builder tanpa upload otomatis; layanan eksternal hanya dibuka atas tindakan eksplisit pengguna setelah peringatan privasi.
- [ ] H7 Uji Android Chrome pada perangkat target, termasuk gambar besar, banyak gambar, pembatalan, tab latar, dan kondisi memori rendah; desktop diuji terpisah.

**Gerbang Fase H:** tetap ditunda sampai prioritas audit, perbaikan, dan QA modul yang sudah diimplementasikan selesai. Implementasi wajib local-first, bertahap, konkurensi rendah, dapat dibatalkan, dan tidak mengklaim deteksi RAM bebas secara andal. Jika analisis tertentu terlalu berat di HP atau butuh layanan berbayar, fitur tersebut ditunda atau dijadikan opsional—bukan dipaksakan.

## Definisi selesai
- Tool berjalan untuk input normal, kosong, sangat panjang, dan Unicode sesuai karakteristiknya.
- Lolos checklist khusus Android Chrome dan desktop; browser lain dinyatakan belum diuji bila belum diuji.
- Tidak ada request jaringan yang tidak disetujui.
- Fungsi, batas, dan peringatan tersedia dalam dua bahasa.
- Katalog dan STATE diperbarui.
- Halaman benar di HP/desktop, akses keyboard memadai, dan tidak merusak halaman lain.


## Fase I — BRD Digital Footprint Intelligence (Workspace v1 implemented; runtime QA pending; workstream terpisah)
- [x] I0 Tetapkan konsep empat identitas: nomor HP, email, username, dan nama/alias.
- [x] I0 Tetapkan prinsip Rp0 mutlak, local-first, tanpa server/database/login, tanpa auto-upload, dan tanpa enumerasi akun.
- [x] I0 Validasi awal HIBP, Maigret, Sherlock, WhatsMyName, Google Search, dan Common Crawl; catat batas biaya, lisensi, maintenance, dan runtime.
- [x] I0 Susun model bukti, confidence, laporan lokal, dan arah UI mobile-first.
- [x] I1a Riset awal sumber publik untuk phone, email, username, dan nama; catat lisensi, akses, dan batas biaya.
- [ ] I1b Verifikasi lanjutan ketentuan tiap platform, alur live AduanNomor, dan ukuran/runtime library sebelum integrasi.
- [x] I2 Implementasi workspace statis empat identitas, input lokal, ledger bukti manual, dan export lokal pada preview branch.
- [ ] I3 Validasi direktori tautan profil/sumber publik; seluruh pencarian eksternal harus klik eksplisit dan didahului peringatan data.
- [ ] I4 Evaluasi Maigret/Sherlock sebagai engine lokal terpisah; jangan embed atau jalankan dari BRD tanpa pembuktian privasi, kompatibilitas perangkat, dan Rp0.
- [x] I5a Static QA: syntax, translation coverage, duplicate IDs, local-only behavior, no persistent storage, and helper validation cases.
- [ ] I5b Runtime QA Android Chrome dan desktop: responsive UI, external-link confirmation, evidence entry, report download, reset, and keyboard/accessibility behavior.

**Keputusan awal Fase I:** HIBP breach-search API tidak digunakan karena akses API akun membutuhkan autentikasi dan subscription tier. Pwned Passwords gratis tetapi memeriksa password, bukan riwayat breach email. Maigret dan Sherlock hanya kandidat engine lokal terpisah, bukan integrasi static-site. WhatsMyName upstream diarsipkan pada November 2026 sehingga tidak dipilih sebagai engine utama. Workspace v1 telah diimplementasikan dan dipublikasikan ke preview branch. Tidak ada API, backend, integrasi otomatis, atau deployment production.

Dokumen spesifikasi: `docs/DIGITAL-FOOTPRINT-SPEC.md`.
Riset sumber: `docs/FOOTPRINT-SOURCE-RESEARCH.md`.
QA: `docs/FOOTPRINT-WORKSPACE-QA.md`.


## Perbaikan bug katalog tools — 2026-12-24
- [x] Perbaiki heading Tools yang menampilkan tag `<em>` sebagai teks literal dengan atribut terjemahan HTML yang sudah tersedia.
- [x] Perbaiki routing lima anchor kategori agar tidak dialihkan ke Beranda; kategori aktif disinkronkan dengan hash dan halaman menggulir ke grup yang dipilih.
- [x] Pemilik proyek memeriksa hasil perbaikan pada web: heading tampil terformat dan navigasi kategori berfungsi.
- [x] Perubahan kode dan dokumentasi tercatat pada branch `cloudflare-preview`; deployment preview untuk perubahan heading tercatat sukses. Pemeriksaan deployment untuk seluruh commit audit tetap mengikuti status aktual masing-masing.


## Audit dan perapihan repository — 2026-12-24
- [x] Periksa metadata repo, branch kerja, dan tree repository.
- [x] Perbarui README agar mencerminkan fitur yang benar-benar tersedia, struktur folder, batas privasi, dan aturan kontribusi.
- [x] Sinkronkan ringkasan STATE dengan fase yang sudah diimplementasikan serta item QA/riset yang masih terbuka.
- [x] Periksa struktur HTML: 149 ID unik, tidak ada ID duplikat, 277 referensi terjemahan memiliki key ID/EN, dan tidak ada script/style eksternal.
- [x] Periksa aplikasi utama untuk primitive jaringan umum; tidak ditemukan fetch/XHR/WebSocket/sendBeacon/EventSource di app.js.
- [x] Perbaiki konflik CSP: pindahkan inline style Footprint dan 54 atribut style HTML ke stylesheet lokal agar sesuai dengan `style-src 'self'`.
- [x] Verifikasi ulang: 0 inline style block, 0 inline style attribute, 0 inline script.
- [x] Sesuaikan `img-src` CSP untuk Blob URL yang dipakai pratinjau gambar lokal Metadata Cleaner; tidak membuka koneksi jaringan tambahan.
- [x] Periksa seluruh tautan relatif Markdown pada dokumen repository; tidak ditemukan target lokal yang hilang.
- [x] Periksa referensi DOM JavaScript: 114 ID unik yang dirujuk tersedia di HTML; tidak ada referensi hilang.
- [x] Audit pola source untuk eval/kode dinamis, primitive jaringan, storage persisten, dan Math.random; tidak ditemukan.
- [x] Periksa alur input dan output D1–D4 serta Footprint: batas input, output teks, validasi HTTPS evidence, dan konfirmasi pencarian eksternal.
- [x] Rapikan konflik catatan historis Footprint, hosting private, CSP, dan aturan penggunaan innerHTML tepercaya tanpa menghapus riwayat.
- [x] Periksa 12 dokumen Markdown dan tautan relatif lokal; tidak ditemukan tautan rusak.
- [ ] Audit lanjutan detail pelepasan resource, seluruh test vector, aksesibilitas status, dan QA runtime di Android Chrome/desktop.
- [ ] Cocokkan seluruh tutorial dan label UI ID/EN dengan implementasi aktual secara menyeluruh.
- [ ] Verifikasi tampilan dan fungsi setelah perubahan CSP/style pada browser target serta konfirmasi deployment preview; jangan mengubah `main`.

**Batas audit:** checklist ini tidak menandai QA runtime D1–D5, Footprint, desktop, atau browser lain sebagai lulus tanpa catatan pengujian masing-masing.


## Catatan urutan kerja — 24 Desember 2026
Fase I adalah workstream terpisah yang sudah memiliki Workspace v1; posisinya di bawah Fase H pada dokumen ini tidak berarti implementasinya menunggu Fase H. Fase F dan H tetap backlog. Fokus aktif adalah menuntaskan audit dan perbaikan pada fitur yang sudah ada, kemudian menyelesaikan QA yang memang masih terbuka. Fitur baru tidak dimulai sebelum pekerjaan ini ditutup.


## Companion Android — BRD Wireless Auditor
- [x] Fondasi proyek APK native terpisah dan layar discovery Wi-Fi awal dibuat di `mobile/wireless-auditor/`.
- [ ] Build APK dan uji fisik belum dilakukan; ikuti `docs/WIRELESS-AUDITOR-ROADMAP.md`.
- [ ] Integrasi web melalui JSON lokal belum dimulai.
- [ ] Tidak ada backend atau layanan berbayar; semua tahap tunduk pada gerbang Rp0.


## A8 — Penyegaran antarmuka BRD
- [x] A8a — Fondasi visual: palet, tipografi, dan aturan motion.
- [x] A8b — Komponen preview run-panel statis.
- [x] A8c — Filter kategori dan penghitung katalog.
- [x] A8d — Identitas BRD, metadata, favicon, dan manifest lokal.
- [ ] QA visual/runtime akhir pada Android dan desktop.

Catatan: implementasi A8 selesai di branch `cloudflare-preview`. QA statis akhir 11/11 lolos; QA visual/runtime belum dapat dilakukan dari sesi ini karena browser pengguna tidak tersedia. Branch `main` dan production tidak disentuh.


## Arah Pentest Tools berbasis bukti
- [ ] P0 Audit/report framework: scope, authorization, run status, evidence, sanitized logs, severity/confidence, remediation, retest, local export.
- [ ] P1 Wireless Auditor: discovery pasif, evidence package, findings engine, router review, report, retest.
- [ ] P2 Host/service audit lab sendiri setelah local engine proof-of-capability.
- [ ] P3 Web application security untuk staging sendiri, non-destruktif dan berizin.
- [ ] P4 File triage dan digital forensics lokal.
- [ ] P5 Upgrade URL, IOC, email, dan scam tools menjadi evidence-driven workflows.

Gerbang: tool tidak boleh disebut scanner/pentest aktif jika hanya parsing, heuristik, atau link pencarian. Setiap modul wajib memiliki bukti run, log tersanitasi, test case, laporan, rekomendasi, dan retest. Detail: docs/PENTEST-TOOLS-MASTER-SPEC.md.

## Fokus baru — SOCMINT TikTok, Instagram, Facebook
- [ ] S0 Case & Evidence Engine: target, scope, source URL, timestamp, findings, confidence, sanitized log, local report, reset.
- [ ] S1 TikTok Public Content Analyzer: profil publik, video publik, caption, hashtag, tautan, indikator scam/impersonation.
- [ ] S2 Instagram Public Footprint Analyzer: profil/post/Reel publik, bio/link, hashtag, mention, indikator.
- [ ] S3 Facebook Public Page/Post Analyzer: halaman, post, grup/event publik yang dapat diakses secara sah.
- [ ] S4 Cross-platform correlation berbasis bukti eksplisit, bukan kemiripan nama saja.
- [ ] S5 Snapshot comparison untuk perubahan yang benar-benar dapat diambil secara sah.
- [ ] S6 Security Awareness Lab lokal dengan akun dummy; bukan credential harvesting.
Detail: `docs/SOCMINT-MASTER-SPEC.md`. Wi-Fi bukan prioritas fase aktif.


## Tahap 2 — Identity Analyzer & Evidence Relations (implementasi awal)
- [x] Modul Identity Analyzer lokal dengan validasi tipe, normalisasi, dan deduplikasi dalam tipe yang sama.
- [x] Relasi entitas eksplisit; tidak ada penggabungan otomatis lintas tipe berdasarkan nama/kemiripan.
- [x] Integrasi parent entity pada Evidence Ledger yang sudah ada; tidak membuat daftar bukti kedua.
- [x] Export JSON dan perluasan export TXT untuk entitas serta relasi.
- [x] Reset case menghapus entitas, relasi, dan bukti dari memori.
- [x] Static QA dasar: syntax empat file JavaScript, ID HTML unik, translation coverage ID/EN, urutan script, dan integrasi selector/export diperiksa.
- [ ] Uji fungsional, Android Chrome, dan desktop.
- [ ] Confidence numerik dan verifikasi manual dengan audit log.

Status: implementasi awal; belum dinyatakan final sampai QA dilakukan.


## Perbaikan audit Tahap 2 — 2026-12-25
- [x] Escape `\\n` literal pada HTML head diperbaiki menjadi newline aktual; urutan modul tetap sebelum `app.js`.
- [x] Tombol bangun entitas kini melakukan upsert/deduplikasi tanpa menghapus entitas dan relasi yang sudah ada.
- [x] Evidence `entityId` dipertahankan saat entitas dibangun ulang; tidak lagi dilepas otomatis.
- [x] Hasil penambahan entitas ditampilkan di status Evidence Ledger.
- [x] Verifikasi statis ulang: sintaks empat file JS valid, tidak ada ID HTML duplikat, script order benar, dan tidak ada escape newline literal di `index.html`.
- [ ] Runtime QA Android/desktop dan pengujian alur lengkap tetap menunggu pengujian perangkat.


## Fase J — Live Threat Intelligence
- [x] J1 CISA KEV feed client-side: fetch eksplisit, validasi schema, metadata sumber/waktu, pencarian/filter, tautan NVD, export JSON.
- [ ] J2 Runtime QA Android Chrome/desktop dan verifikasi CORS feed pada Cloudflare Pages.
- [ ] J3 Tambah feed advisori tambahan hanya setelah endpoint publik, lisensi, CORS, freshness, dan Rp0 diverifikasi.

Batas: KEV adalah katalog CVE yang diketahui dieksploitasi, bukan scanner aset. Tidak boleh menyimpulkan perangkat/situs tertentu rentan tanpa pemeriksaan versi dan konfigurasi aset yang memang berada dalam scope pengguna.


## Fase K — Sensitive Workspace Gate
- [x] K1 Kunci halaman Footprint dengan sandi; halaman umum tetap terbuka.
- [x] K2 Sesi akses tab dan tombol kunci manual.
- [ ] K3 Uji alur akses/salah sandi/lock pada Android Chrome dan desktop.
- [ ] K4 Jika perlindungan data sungguhan dibutuhkan, pindahkan kontrol akses ke lapisan server/Cloudflare Access; jangan mengandalkan gate JavaScript.


## Fase L — Account Security Audit
- [x] L1 Checklist lokal 8 area: 2FA, password unik, sesi, recovery, aplikasi pihak ketiga, passkey, recovery codes, perangkat.
- [x] L2 Skor indikatif, rekomendasi, reset, export JSON.
- [x] L3 Password gate hanya pada halaman Account Audit; Footprint tidak lagi dikunci.
- [ ] L4 Runtime QA Android Chrome/desktop.
- [ ] L5 Evaluasi Cloudflare Access/server-side authentication jika perlu pembatasan publik yang sungguh-sungguh.


## Audit konsistensi PDF Active dan repository — 2026-12-29

Bagian ini mencatat hasil pencocokan spesifikasi terhadap kode yang benar-benar ditemukan. Status **implemented** hanya berarti kode/komponen ditemukan; status tersebut tidak otomatis berarti runtime QA lulus.

| Butir spesifikasi | Bukti pada branch `cloudflare-preview` | Status yang benar |
|---|---|---|
| JWT Auditor | `index.html` dan `assets/js/app.js` menyediakan decoder header/payload dan pembacaan klaim waktu. Kode menyatakan signature tidak diverifikasi. | **Partial** — JWT Decoder tersedia; signature/issuer/audience verification bukan bagian implementasi. |
| HTTP Security Header Scanner | Tidak ditemukan modul atau UI scanner yang mengambil dan menganalisis response security headers target pada pemeriksaan ini. | **Not implemented / gap**. |
| EXIF Analyzer | UI dan parser EXIF JPEG ada di `index.html` / `assets/js/app.js`. | **Implemented**; cakupan tag terbatas dan GPS belum terkonfirmasi pada QA tercatat. |
| Metadata Scrubber | Metadata Cleaner menggambar ulang JPEG/PNG/WebP via Canvas. | **Implemented with limitations**; tidak menjamin seluruh metadata/profil/animasi terhapus atau dipertahankan. |
| Terminal logging dan progress/scan animation | Belum ada bukti runtime yang diverifikasi dalam audit repository ini untuk seluruh perilaku yang diminta PDF. | **Unverified**; jangan menandai selesai hanya dari inspeksi nama/markup. |
| Laporan perbaikan Nginx/Apache | Belum diverifikasi sebagai output yang benar-benar tersedia dan diuji pada implementasi aktif. | **Unverified / gap**. |
| QA runtime | QA Engine D1–D5 berupa aset statis; hasil browser harus dicatat dari eksekusi aktual. | **Pending sesuai hasil uji**, bukan otomatis pass. |

### Aturan pencatatan status

- `Implemented`: kode yang relevan ditemukan dan terhubung pada UI/aplikasi.
- `Partial`: hanya sebagian dari kemampuan yang diminta tersedia.
- `Unverified`: kode atau perilaku belum dibuktikan cukup; jangan klaim lulus.
- `Not implemented / gap`: implementasi yang diminta belum ditemukan.
- `QA passed`: hanya boleh dipakai setelah test case, browser/perangkat, hasil aktual, dan tanggal uji dicatat.

### Sinkronisasi branch dan dokumentasi

- Repository terverifikasi **public** pada metadata GitHub tanggal 2026-12-29.
- `cloudflare-preview` adalah branch kerja dan sumber status aktif.
- `main` tidak diubah. Perbedaan isi kedua branch dicatat secara eksplisit; sinkronisasi ke `main` memerlukan persetujuan terpisah.
- README dan STATE pada branch ini harus menyebutkan struktur serta status yang sama dengan roadmap. Perubahan status selanjutnya wajib diperbarui pada ketiga dokumen tersebut.


## Fase B — JWT Active Auditor — 2026-12-29
- [x] Kerangka UI JWT ditingkatkan dengan terminal logging, progress indicator, visualisasi Header.Payload.Signature, dan report/remediation actions.
- [x] Logika klaim tidak menghasilkan skor keamanan berdasarkan jumlah claim. `exp`, `nbf`, dan `iat` diperiksa sebagai NumericDate; `iss`, `sub`, dan `aud` dilaporkan sebagai konteks, bukan dianggap valid tanpa policy pembanding.
- [x] Web Crypto signature verification ditambahkan untuk HS256/384/512, RS256/384/512, PS256/384/512, ES256/384/512 jika pengguna menyediakan HMAC secret atau public JWK yang sesuai.
- [x] Status `not_verified` dipertahankan saat key tidak tersedia; `alg=none`, signature mismatch, claim waktu kritis, dan header kritis yang tidak didukung ditampilkan sebagai temuan.
- [x] Copy Fix memberikan contoh validasi server-side memakai `jose`, dengan placeholder issuer/audience dan algoritma yang harus disetel sesuai konfigurasi tepercaya server.
- [x] Static JavaScript syntax/parse lulus untuk modul JWT, app.js, dan kamus terjemahan; pemeriksaan ID HTML tidak menemukan duplikasi dan pemuatan modul sebelum app terverifikasi.
- [ ] Pengujian test vector positif/negatif untuk tiap keluarga algoritma, malformed token, input panjang, Unicode, serta kompatibilitas browser belum dijalankan.
- [ ] QA runtime Android Chrome dan desktop belum dijalankan. Implementasi belum boleh dinyatakan selesai/siap produksi sebelum gerbang QA tersebut lulus.
