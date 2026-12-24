# BRD Cyber Team — Dokumen Induk Proyek

**Versi kerja:** 1.1  
**Tanggal dokumen sumber:** 11 Desember 2026  
**Status:** Dokumen induk v1.1 tetap menjadi dasar keputusan. Implementasi aktual telah berkembang hingga Fase E dan Fase I Footprint Workspace v1 pada branch `cloudflare-preview`. Rincian status implementasi dan QA terbaru mengikuti `docs/STATE.md` serta `docs/ROADMAP.md`.  
**Nama:** BRD Cyber Team (BRD = Beurit Bodas)  
**Identitas visual:** logo BRD Cyber Team dari aset PNG yang diunggah pengguna; maskot Bodas tidak digunakan.

## 0. Tata kelola dokumen

Dokumen ini menjadi acuan proyek. Jika pesan lama atau jawaban AI bertentangan dengan keputusan yang tercatat, keputusan di dokumen kerja terbaru menjadi acuan. Usulan, asumsi, dan hal yang belum diverifikasi tidak boleh dianggap sebagai keputusan terkunci.

Versi 1.1 adalah dokumen kerja terbaru. Versi 1.0 harus tetap diarsipkan dan tidak diubah. Perubahan keputusan dicatat di `DECISIONS.md`.

## 1. Ringkasan dan tujuan

BRD adalah portal web keamanan digital dengan arah jangka panjang yang menggabungkan:
- Tools keamanan digital.
- Edukasi dan panduan.
- Analisis indikasi ancaman, penipuan, tautan, email, metadata, dan indikator ancaman.
- Komunitas.
- Layanan bantuan digital.

Visi tersebut bukan target peluncuran serentak. Pengembangan dilakukan bertahap berdasarkan manfaat, kelayakan teknis, biaya, privasi, dan kemampuan pemeliharaan.

Tujuan:
- Menawarkan tools yang benar-benar berfungsi dan diuji.
- Menyediakan edukasi untuk pemula dan pengguna berpengalaman.
- Menyajikan analisis dengan batas kemampuan yang jelas.
- Membuat portal modular yang dapat dikembangkan tanpa membangun ulang fondasi.
- Menjaga target biaya operasional awal Rp0.

## 2. Target versi awal

- Website dapat digunakan dari HP dan desktop.
- Sejumlah kecil tools prioritas berfungsi.
- Tools dan konten publik dapat digunakan tanpa login.
- Tidak menggunakan API berbayar, server khusus, atau penyimpanan data pengguna.
- Fitur yang belum selesai diberi label **Segera hadir** atau dikunci.

Target pengguna adalah semua kalangan, dari pemula sampai praktisi. Penjelasan dibuat bertingkat tanpa membuat dua sistem terpisah.

## 3. Prinsip dan batasan

### Biaya — aturan mutlak Rp0
Biaya BRD wajib **Rp0**. Aturan ini bukan preferensi dan tidak dapat dilonggarkan oleh asumsi teknis, keterbatasan kuota, atau keputusan otomatis.

Larangan keras:
- Dilarang memasukkan, meminta, menyimpan, atau mengirim informasi pembayaran/billing apa pun.
- Dilarang menambahkan atau menautkan kartu, rekening, PayPal, dompet pembayaran, atau metode pembayaran lain ke layanan apa pun.
- Dilarang membeli, mengaktifkan, mencoba, atau menggunakan layanan, paket, plugin, API, hosting, domain, tool, kredit, atau langganan berbayar.
- Dilarang mengaktifkan free trial yang meminta metode pembayaran, Workers Paid, fitur pay-as-you-go, metered billing, overage, auto-upgrade, auto-reload, atau top-up.
- Dilarang menjalankan tindakan yang berpotensi menimbulkan tagihan, meskipun nominalnya kecil atau diklaim akan dibayar belakangan.

Sebelum memakai layanan atau menjalankan tindakan yang dapat memakai kuota, periksa paket, ketentuan harga, batas gratis, dan penggunaan aktual. Jika biaya Rp0 tidak dapat dipastikan, **BERHENTI**: jangan aktifkan, jangan jalankan, jangan commit/deploy bila tindakan itu dapat memicu penggunaan berbayar. Jangan meminta pemilik proyek memasukkan detail pembayaran sebagai jalan keluar.

Jika batas gratis habis, tidak jelas, berubah, atau tidak cukup, hentikan/kurangi pekerjaan atau tunda fitur. Jangan pindah paket, mencari kartu, atau mengaktifkan layanan pengganti berbayar. Target Rp0 berlaku untuk seluruh fase dan seluruh kontributor.

### Privasi
Utamakan pemrosesan di perangkat pengguna. Tool lokal tidak boleh mengunggah atau mengirim input ke pihak lain. Versi awal tidak menggunakan login, cookie, analytics, atau skrip pihak ketiga. Fitur eksternal harus menjelaskan data yang dikirim sebelum digunakan. Jangan tampilkan label “Diproses di perangkatmu” jika data sebenarnya keluar dari perangkat.

### Akses
Tools dan konten publik tanpa login. Akun, keanggotaan, dan premium ditunda sampai ada kebutuhan nyata serta evaluasi biaya, privasi, hukum, dan persetujuan pemilik proyek.

### Kejujuran hasil
Hasil analisis adalah indikasi, bukan kepastian. Setiap tool menjelaskan fungsi, batas kemampuan, dan peringatan. Jangan menyebut file, pesan, atau tautan “aman” berdasarkan pemeriksaan terbatas.

### Fokus
Untuk Fase B, implementasikan seluruh B1–B4 terlebih dahulu, lalu lakukan QA manual satu per satu mulai B1 sampai B4. Untuk fase berikutnya, selesaikan modul dan checklist sesuai gerbang roadmap sebelum melanjutkan.

## 4. Struktur situs yang direncanakan

- Home.
- Tools: katalog dan halaman masing-masing tool.
- Belajar (Knowledge): artikel, tutorial, dan panduan.
- Analisis (Intelligence): alat analisis lokal.
- Lainnya: Community, Services, Members, Tentang BRD, Kebijakan Privasi, Kontak, Dukung/Donasi.

Versi awal berfokus pada Home, katalog Tools, halaman tool yang aktif, dan informasi dasar. Belajar menyusul setelah tools prioritas stabil. Analisis berkembang setelah fondasi tools tersedia. Community, Services, Members, panel admin, dan akun ditunda. Panel admin tidak dibuat pada tahap awal; konten dikelola melalui repo setelah alur HP terbukti.

## 5. Pengalaman dan desain

- Gaya gelap, minimalis, aksen mint.
- Mobile-first, tetap nyaman di desktop.
- Font bawaan perangkat; ikon SVG inline.
- Bahasa Indonesia dan Inggris; teks UI dipusatkan pada satu file terjemahan.
- HP di bawah 768px: tab bar bawah lima slot (Home, Tools, Belajar, Analisis, Lainnya), kartu dua kolom, target sentuh minimal 44px.
- Layar 768px ke atas: sidebar kiri.
- Layar 1100px ke atas: konten maksimal 1100px; kartu 3–4 kolom.
- Halaman tool di layar lebar: input kiri dan hasil kanan; di HP ditumpuk.
- Fokus keyboard terlihat dan hormati `prefers-reduced-motion`.

Palet dari dokumen sumber:
- Latar `#0B0F14`
- Kartu `#121821`
- Garis `#1E2733`
- Teks `#E6EDF3`
- Teks redup `#8B98A5`
- Mint `#3DDC97`
- Bodas `#A78BFA`
- Waspada `#FFB020`
- Bahaya `#FF5C6C`

Kontras palet belum diukur dan wajib diuji. Jangan menambah warna tanpa keputusan baru.

## 6. Kandidat tools dan batasnya

Daftar ini adalah kandidat/spesifikasi awal, bukan janji semua fitur masuk rilis pertama.

| Tool | Fungsi rencana | Batas/peringatan |
|---|---|---|
| Encoder/Decoder | Base64 dan URL encode/decode; Unicode | Base64 bukan enkripsi |
| JWT Decoder | Membaca header, payload, exp/iat/nbf | Tidak memverifikasi tanda tangan; jangan tempel token produksi |
| Password Generator | Panjang 8–128, opsi karakter | Gunakan `crypto.getRandomValues`; tidak menyimpan password |
| Hash | SHA-1/256/384/512 untuk teks dan file melalui Web Crypto | Tidak ada MD5/streaming di Web Crypto; file besar dapat membebani memori HP |
| QR Generator | Membuat QR PNG dari teks/URL secara lokal; UTF-8 | Jangan encode rahasia; teks panjang dapat membuat QR padat; cek hasil scan |
| QR Reader | Membaca QR dari unggahan JPEG/PNG/WebP menggunakan jsQR; tanpa kamera | Batas file 15 MB; hasil tidak dibuka otomatis; keberhasilan bergantung kualitas/resolusi gambar |
| EXIF Analyzer | Membaca tag EXIF terpilih dari JPEG, termasuk GPS jika tersedia | Bukan pembaca semua tag; GPS sensitif; file dibatasi 15 MB |
| Pembersih metadata foto | Gambar ulang JPEG/PNG/WebP melalui Canvas dan unduh hasil; batas 15 MB | Format/kualitas/profil warna dapat berubah; periksa hasil; tidak mendukung HEIC/GIF/animasi |
| Anatomi URL | Mengurai URL dan menandai indikator | Tidak membuka URL; hasil hanya indikasi |
| Scam Text Analyzer | Aturan indikasi urgensi, OTP/PIN, transfer, hadiah, penyamaran, tautan | Bisa salah positif/negatif; bukan kepastian |
| Email Header Analyzer | Membaca Received dan informasi header | Header dapat dipalsukan |
| Ekstraktor IOC & defang | Ekstrak indikator dan defang agar tidak aktif | Validasi format; jangan mengakses indikator otomatis |
| DNS Lookup | Pertimbangkan kemudian | Kuota, CORS, privasi, dan ketentuan penyedia harus diverifikasi |

Pembeda yang direncanakan:
- Ghost-meter menunjukkan tingkat perhatian dan alasan, bukan jaminan aman.
- Lencana “Diproses di perangkatmu” hanya jika tidak ada pengiriman data keluar.
- Kartu laporan dengan Salin dan, jika layak, Unduh.
- Hasil QR dapat diteruskan ke Anatomi URL tanpa membuka tautan otomatis.

Semua pembeda harus dibuktikan melalui implementasi dan pengujian sebelum diklaim aktif.

## 7. Arsitektur teknis rencana dan implementasi aktual

Stack awal: HTML, CSS, JavaScript biasa. Tidak ada framework, build step, npm, TypeScript, backend, database, login, cookie, analytics, skrip iklan, API berbayar, CDN font/ikon, atau gambar eksternal.

Struktur awal pada dokumen v1.1 adalah rancangan. Struktur aktual repository saat ini lebih sederhana dan menggunakan satu aplikasi statis utama; daftar aktual ada di `README.md`. Jangan membuat folder `tools/<nama>` atau `pages/` hanya untuk mencocokkan rancangan lama.

```text
/
├── index.html
├── assets/
│   ├── css/base.css
│   ├── js/app.js
│   ├── i18n/strings.js
│   └── img/
├── tools/<nama>/
│   ├── index.html
│   └── tool.js
├── pages/
├── vendor/
└── docs/
    ├── PROJECT.md
    ├── ROADMAP.md
    ├── RULES.md
    ├── STATE.md
    └── DECISIONS.md
```

Aturan teknis:
- Tidak ada request jaringan saat tool lokal digunakan, kecuali fitur eksternal yang diberi label dan disetujui.
- Input pengguna tidak tepercaya: gunakan `textContent`, bukan `innerHTML`; tanpa `eval` atau `new Function`.
- File diproses di memori dan tidak disimpan; lepaskan object URL setelah dipakai.
- Hash menggunakan Web Crypto.
- Acak untuk keamanan memakai `crypto.getRandomValues`; `Math.random` dilarang untuk kebutuhan keamanan.
- Library pihak ketiga harus diajukan (nama, versi, lisensi, ukuran, alasan), disetujui, lalu disimpan versi tetap di `/vendor`; tanpa CDN. Pengecualian yang disetujui untuk Fase C: qrcode-generator 2.0.4 (MIT) dan jsQR 1.4.0 (Apache-2.0), keduanya disimpan lokal di `assets/vendor` dengan teks lisensi.
- CSP diterapkan melalui file `_headers` untuk static Pages. Style dan script inline tidak digunakan; `img-src` mengizinkan `blob:` hanya untuk pratinjau lokal berbasis object URL. Setiap perubahan CSP wajib diperiksa terhadap kebutuhan fitur dan prinsip least privilege.

## 8. Hosting dan batas biaya

Hosting preview yang digunakan: GitHub repository **private** dan Cloudflare Pages dengan subdomain bawaan. Branch kerja adalah `cloudflare-preview`; branch default/produksi `main` tidak boleh diubah tanpa persetujuan eksplisit. Keputusan D-26 menetapkan repo tetap private; catatan lama pada D-03 tentang rencana repo publik adalah historis dan tidak lagi menunggu keputusan. Penggunaan tetap wajib Rp0; jangan mengaktifkan Workers Paid, Pages Functions berbayar, atau produk tambahan. Status paket dan pemakaian akun harus diverifikasi sebelum tindakan yang dapat mengubah biaya/kuota.

Cloudflare dashboard yang diperiksa pemilik pada 13 Desember 2026 menunjukkan **Workers Free — Active** dan **No payment method on file**. Ini hanya bukti status Workers yang terlihat saat pemeriksaan, bukan bukti bahwa seluruh produk/akun bebas tagihan. Proyek Pages saat ini berupa situs statis tanpa Functions; dokumentasi Cloudflare menyebut aset statis Pages gratis dan batas Free mencakup 500 build per bulan. Setiap perubahan layanan/arsitektur harus diperiksa ulang sebelum dilakukan. Jika pemakaian/batas/biaya tidak jelas atau kuota gratis habis, hentikan pekerjaan dan jangan upgrade, jangan aktifkan overage, dan jangan menambahkan metode pembayaran.

## 9. Hukum, etika, dan keamanan

Semua penggunaan tools keamanan harus sah dan berizin. BRD tidak boleh memfasilitasi akses tanpa izin, pengintaian, atau klaim kepastian yang tidak didukung.

Hal berikut belum dipastikan dan perlu kajian sebelum peluncuran yang relevan:
- Kewajiban PSE lingkup privat untuk bentuk layanan yang benar-benar dijalankan.
- Aturan perlindungan data pribadi yang berlaku.
- Ketentuan hosting dan penggunaan komersial.
- Dukungan browser dan format file.
- Lisensi, versi, ukuran, dan keamanan library eksternal.

## 10. Monetisasi

Google AdSense dibatalkan dalam keputusan versi 1.0. Monetisasi bukan prioritas versi awal:
1. Donasi: opsi pertama untuk dikaji; platform belum dipilih.
2. Pengiklan langsung: hanya setelah ada pengunjung nyata dan sponsor diberi label jelas. Hindari skrip pihak ketiga pada halaman tool yang menerima token/foto.
3. Fitur unlock/premium: ditunda karena memerlukan login, pembayaran, backend, dan pemeriksaan izin hosting.

Tidak menjual data pengguna, tidak menyembunyikan biaya, tidak memaksa pembayaran, dan tools inti tetap gratis. Tidak ada monetisasi tanpa persetujuan pemilik proyek.

## 11. QA dan definisi selesai

Perangkat utama: Android Chrome; desktop Chrome dan Firefox. iOS Safari diuji jika perangkat tersedia; jika belum, nyatakan belum diuji.

Setiap tugas:
- Smoke test Home, katalog, dan tools yang telah aktif.
- Uji input normal, kosong, panjang, Unicode, dan skenario khusus.
- Pastikan tidak ada request jaringan tanpa izin.
- Uji keyboard, fokus, kontras, label, target sentuh, dan `prefers-reduced-motion`.
- Catat performa setelah pengukuran; jangan mengarang target angka.
- Prioritas bug: P0 data keluar tanpa sengaja; P1 fungsi utama rusak; P2 tampilan; P3 kosmetik.

Tool selesai jika fungsi utama dan skenario uji lolos, batas/peringatan tersedia dalam ID/EN, tidak ada request tak disetujui, katalog dan STATE diperbarui, serta halaman tidak merusak halaman lain.

## 12. Hal yang belum pasti

1. Kenyamanan alur GitHub dan Cloudflare sepenuhnya dari HP.
2. Ketentuan, kuota, dan penggunaan komersial Cloudflare Pages.
3. Lisensi/versi/ukuran/keamanan library tambahan; qrcode-generator 2.0.4 (MIT) dan jsQR 1.4.0 (Apache-2.0) telah dipatok dan disimpan lokal. Parser EXIF dibuat tanpa library tambahan.
4. Dukungan HEIC dan format gambar untuk pembersih metadata.
5. DNS over HTTPS: kuota, CORS, privasi, dan ketentuan penyedia.
6. Kewajiban PSE lingkup privat dan aturan data pribadi.
7. Platform donasi, biaya, dan ketentuannya.
8. Penempatan maskot, persistensi bahasa, dan kontras palet.
9. Target performa dan pemasangan CSP.
10. Dukungan iOS Safari/browser lain yang belum diuji.
11. Validasi kebutuhan pengguna melalui penggunaan nyata.

## 13. Sumber awal dari dokumen induk

Daftar berikut dipertahankan sebagai titik awal, bukan bukti bahwa informasi telah diperiksa ulang:
- Cloudflare Pages limits: https://developers.cloudflare.com/pages/platform/limits/
- Cloudflare Workers limits: https://developers.cloudflare.com/workers/platform/limits/
- Supabase pricing: https://supabase.com/pricing
- GitHub Pages limits: https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
- Web Crypto digest: https://developer.mozilla.org/docs/Web/API/SubtleCrypto/digest
- BarcodeDetector support: https://caniuse.com/mdn-api-barcodedetector-barcodedetector
- Cloudflare DNS over HTTPS: https://developers.cloudflare.com/1.1.1.1/encryption/dns-over-https/make-api-requests/dns-json/
- Google publisher policies: https://support.google.com/publisherpolicies/answer/10502938
- Informasi PSE yang dicantumkan sumber: https://www.antaranews.com/berita/5745187/kemkomdigi-minta-25-pse-penuhi-kewajiban-pendaftaran

**Catatan:** verifikasi ulang sumber resmi dan catat tanggal pemeriksaan sebelum keputusan teknis, hukum, atau biaya dibuat.


## 14. Catatan implementasi aktual — 24 Desember 2026

Bagian ini membedakan rancangan dokumen induk dari kondisi repository saat ini. Untuk status per item, lihat `docs/STATE.md` dan `docs/ROADMAP.md`.

- Aplikasi utama berada di `index.html`, dengan CSS di `assets/css/base.css`, logika di `assets/js/app.js`, dan teks ID/EN di `assets/i18n/strings.js`.
- Library QR yang digunakan disimpan lokal di `assets/vendor/`; rincian lisensi ada di `assets/vendor/THIRD_PARTY_NOTICES.md`.
- QA Engine internal ada di `qa/`. Halaman ini memakai data dummy, tidak memiliki autentikasi, dan `noindex` bukan mekanisme kontrol akses. Jangan masukkan data pribadi/rahasia.
- Tools B1–B4, C1–C4, D1–D5, halaman Belajar, dan Footprint Workspace v1 sudah memiliki implementasi di aplikasi. Batas kemampuan masing-masing tetap mengikuti UI dan spesifikasi; keberadaan implementasi tidak berarti seluruh kombinasi input/perangkat sudah diuji.
- Footprint Workspace v1 menyediakan validasi lokal, tautan pencarian yang dibuka atas tindakan pengguna, pencatatan bukti manual, dan laporan TXT lokal. Fitur ini tidak melakukan pencarian otomatis atau atribusi identitas.
- Perbaikan heading dan routing kategori katalog Tools tanggal 24 Desember 2026 telah diperiksa pemilik proyek.
- Target biaya Rp0 mutlak dan larangan billing/pembayaran pada D-25 mengesampingkan setiap teks lama yang tampak memberi izin menggunakan layanan berbayar.
- Branch `main` tidak termasuk target audit/perubahan ini. Perubahan hanya dilakukan pada `cloudflare-preview`.


## 15. Koreksi konsistensi dokumentasi — 24 Desember 2026
- Keputusan D-26 menutup ketidakjelasan visibilitas repository: repo tetap private, branch kerja `cloudflare-preview`, dan `main` tidak disentuh tanpa izin.
- Fase I Footprint adalah workstream yang sudah diimplementasikan; bagian riset awal yang menyatakan “belum dimulai” adalah snapshot historis.
- Aturan keamanan mengizinkan `innerHTML` hanya untuk markup statis tepercaya dari kamus ID/EN melalui `data-i18n-html`. Data pengguna dan sumber eksternal tetap wajib dirender sebagai teks.
- CSP aktual dicatat di `_headers`; detail status perbaikan mengikuti `docs/STATE.md` dan `docs/ROADMAP.md`.


## Arah Pentest Tools — spesifikasi terbaru
BRD mengutamakan pemeriksaan teknis nyata, bukti, log tersanitasi, laporan, rekomendasi, dan retest. Website statis tidak boleh berpura-pura memiliki kemampuan native scanning. Lihat docs/PENTEST-TOOLS-MASTER-SPEC.md. Pengujian hanya pada aset milik pengguna/yang diotorisasi; biaya tetap Rp0.
