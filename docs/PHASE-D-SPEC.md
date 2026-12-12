# Fase D — Spesifikasi Teknis dan Validasi

**Status:** implementasi D1–D5 tersedia di branch `cloudflare-preview`; pemeriksaan sintaks dan statis awal lulus. QA manual Android/desktop belum dimulai dan tetap menunggu pengujian bersama pemilik proyek.  
**Target:** Rp0, pemrosesan lokal, HTML/CSS/JavaScript biasa, tanpa API, CDN, backend, atau pengiriman input ke luar perangkat.

## Prinsip bersama

- Input dianggap tidak tepercaya. Tampilkan hasil dengan `textContent`/node teks, bukan `innerHTML`.
- Tidak ada `fetch`, XHR, WebSocket, DNS lookup, reputasi URL eksternal, atau pembukaan otomatis.
- Batasi panjang input dan jumlah hasil agar perangkat HP tidak terbebani.
- Hasil adalah indikator/ekstraksi, bukan vonis keamanan.
- Semua teks UI berada di `assets/i18n/strings.js` untuk ID dan EN.
- Tidak menambah library. Fungsi memakai Web Platform APIs dan regex yang dapat diperiksa.
- Semua modul punya tombol bersihkan, status aksesibel, contoh/batasan, dan penanganan input kosong/tidak valid.

## D1 — Anatomi URL & Ghost-meter

### Masukan
Satu URL absolut dalam teks. Batas awal implementasi: 8.192 karakter. URL tanpa scheme tidak otomatis diberi asumsi; tampilkan kesalahan yang meminta URL lengkap.

### Cara kerja yang tervalidasi
Gunakan konstruktor `URL` untuk parsing dan normalisasi; gunakan properti `protocol`, `username`, `password`, `hostname`, `port`, `pathname`, `search`, `hash`, dan `URLSearchParams`. Parsing tidak mengunjungi URL dan tidak memverifikasi DNS, sertifikat, redirect, konten, atau reputasi domain.

### Keluaran
- Komponen URL yang sudah diparse.
- Daftar parameter query sebagai pasangan nama/nilai.
- Indikator struktur yang dapat dijelaskan.
- Ghost-meter berupa **skor perhatian heuristik**, bukan probabilitas atau skor reputasi.

### Aturan indikator awal
- Scheme bukan HTTPS: +10 perhatian; bukan bukti phishing.
- Username/password tertanam di URL: +25.
- Host berupa alamat IPv4 literal: +15.
- Port eksplisit non-default: +10.
- Host mengandung label IDN/punycode `xn--`: +15; perlu pemeriksaan manusia, bukan otomatis berbahaya.
- Host memakai pola nama yang sering dipakai layanan pemendek URL: +10; hanya indikator kategori dan daftar statis harus transparan.
- Skor dijumlahkan dan dibatasi 100. Kategori: 0–19 rendah, 20–39 perlu perhatian, 40–69 tinggi, 70–100 sangat tinggi. Angka ini hanya ringkasan jumlah indikator internal; bukan peluang ancaman. Jika tidak ada indikator, hasil tetap tidak berarti aman.

Tidak membuat deteksi “domain palsu” berbasis tebakan substring atau klaim brand impersonation.

### Test vector
- `https://example.com/path?a=1&a=2#top`: parse sukses; dua nilai parameter; tidak ada temuan dari indikator di atas.
- `http://example.com/`: indikator HTTP +10.
- `https://user:pass@example.com/`: indikator kredensial tertanam +25.
- `https://example.com:8443/`: port eksplisit +10.
- `not a url`: ditolak dengan pesan format.
- String kosong dan URL lebih dari 8.192 karakter: ditolak.
- Input seperti `javascript:alert(1)`: skema non-HTTP ditampilkan sebagai skema tidak didukung/berisiko; tidak pernah dijalankan atau ditautkan.

## D2 — Scam Text Analyzer

### Masukan
Teks biasa maksimal 20.000 karakter. Tidak meminta akses clipboard atau akun pesan.

### Cara kerja
Pemeriksaan lokal berbasis pola bahasa Indonesia dan Inggris. Pola mengidentifikasi sinyal yang dapat dijelaskan: urgensi/ancaman, permintaan OTP/PIN/password, instruksi transfer/pembayaran, hadiah/undian tak terduga, penyamaran institusi, dan keberadaan tautan. Setiap pola menghasilkan alasan dan potongan teks yang cocok.

### Keluaran
Daftar indikator yang ditemukan, alasan, potongan teks, dan ringkasan tingkat perhatian berdasarkan jumlah/jenis indikator. Tidak menggunakan model AI, daftar reputasi, atau klaim bahwa pesan pasti penipuan.

### Test vector
- `Akun Anda diblokir. Kirim OTP sekarang untuk menghindari penutupan.`: sinyal urgensi dan permintaan OTP.
- `Selamat, Anda memenangkan hadiah. Transfer biaya admin.`: sinyal hadiah dan transfer.
- `Besok rapat pukul 10.00. Terima kasih.`: tidak harus menghasilkan temuan.
- Teks kosong, teks hanya emoji, teks panjang di atas batas: status yang sesuai.
- Teks berisi HTML/script: tampil sebagai teks biasa; tidak dieksekusi.

### Batasan
Pola dapat melewatkan modus baru atau menandai pesan sah. Tidak menghubungi nomor, domain, atau pengirim.

## D3 — Email Header Analyzer

### Masukan
Header mentah email yang disalin pengguna, bukan body email. Maksimal 50.000 karakter.

### Cara kerja
- Pisahkan header dan body pada baris kosong pertama; jika tidak ada, proses seluruh input sebagai header.
- Unfold baris lanjutan yang diawali spasi/tab sesuai mekanisme folding RFC 5322.
- Parse field sebagai nama sebelum titik dua dan nilai sesudahnya; pertahankan field duplikat.
- Sorot From, Sender, Reply-To, Return-Path, Date, Message-ID, Received, dan Authentication-Results.
- Tampilkan Received sesuai urutan input tanpa mengklaim urutan waktu yang telah diverifikasi.
- Pada Authentication-Results, hanya tampilkan nilai/status yang tertulis (mis. spf=pass, dkim=fail, dmarc=pass) sebagai klaim header.

### Keluaran
Ringkasan field, daftar Received, field duplikat, dan klaim autentikasi yang tertulis. Tampilkan peringatan bahwa Authentication-Results hanya dapat dipercaya jika berasal dari sistem tepercaya dalam trust boundary penerima.

### Test vector
- Header dengan From, To, Subject, Date, Message-ID: field ditampilkan.
- Received multiline: baris terlipat digabung tanpa kehilangan isi.
- Dua Received dan dua Authentication-Results: semua kemunculan dipertahankan.
- Authentication-Results: `spf=pass; dkim=fail; dmarc=pass`: tampil sebagai klaim yang dicantumkan, bukan hasil verifikasi BRD.
- Baris tanpa titik dua, nama field invalid, input kosong, input melebihi batas: ditandai/ditolak tanpa crash.

### Batasan
Tidak memvalidasi tanda tangan DKIM, menjalankan SPF, memeriksa DNS DMARC, mengautentikasi server, atau membuktikan keaslian header. Header dapat dimodifikasi/dipalsukan.

## D4 — IOC Extractor & Defang

### Masukan
Teks biasa maksimal 50.000 karakter. Dapat berisi URL/domain/IP/hash yang sudah di-defang.

### Cara kerja
- Ekstrak URL HTTP(S) dan bentuk defanged yang dikenali (`hxxp(s)`, `[.]`, `(.)`, `[:]`).
- Ekstrak kandidat IPv4 lalu validasi tiap oktet 0–255.
- Ekstrak kandidat domain dengan validasi label dasar; jangan mengklaim validasi DNS/TLD secara online.
- Ekstrak kandidat hash heksadesimal dengan panjang 32/40/64/128 karakter sebagai kemungkinan MD5/SHA-1/SHA-256/SHA-512; panjang saja tidak membuktikan algoritma.
- Deduplicate tanpa mengubah urutan kemunculan pertama.
- Mode defang mengubah URL/domain/IP menjadi bentuk non-klik seperti `hxxps://example[.]com`; tidak membuka atau menyalin ke navigasi.

### Keluaran
Daftar indikator, jenis kandidat, jumlah kemunculan, teks aman/defanged, dan tombol salin. Defang dan refang hanya transformasi teks; refang tidak pernah membuka alamat.

### Test vector
- `hxxps://example[.]com/login`: dikenali sebagai URL defanged.
- `192.0.2.10`: kandidat IPv4 valid (alamat dokumentasi).
- `999.1.1.1`: bukan IPv4 valid.
- String 64 karakter hex: kandidat SHA-256, bukan kepastian.
- Teks tanpa IOC: hasil kosong yang eksplisit.
- IOC duplikat: satu entri dengan jumlah kemunculan.
- Teks HTML/script: tampil sebagai teks biasa.

### Batasan
Tidak melakukan DNS, WHOIS, ping, HTTP request, reputasi, enrichment, atau pemindaian target. Ekstraksi regex bukan parser universal untuk semua format IOC.

## D5 — QR Reader → Anatomi URL

### Masukan
Teks yang sudah dibaca oleh QR Reader yang ada.

### Cara kerja
- Tambahkan tindakan eksplisit “Analisis di Anatomi URL”.
- Aktif hanya jika hasil QR dapat diparse sebagai URL HTTP(S) absolut.
- Klik tindakan mengisi input D1 dan menjalankan parsing lokal.
- Untuk QR yang berisi teks biasa, email, Wi-Fi config, atau skema lain, jangan ubah menjadi tautan atau buka otomatis; tampilkan bahwa hasil bukan URL HTTP(S) yang didukung.

### Test vector
- QR berisi `https://example.com/path`: tombol integrasi mengisi D1 dan menjalankan analisis.
- QR berisi `hello world`: tidak ada navigasi; integrasi tidak aktif.
- QR berisi `javascript:...` atau `file:...`: tidak diteruskan sebagai URL yang dapat dijalankan.
- Hasil QR kosong: tombol nonaktif.
- Menghapus QR Reader membersihkan status integrasi.

## Status implementasi saat ini

- D1: panel Anatomi URL & Ghost-meter tersedia; parsing lokal via `URL`, skor heuristik yang dapat dijelaskan.
- D2: panel Scam Text Analyzer tersedia; aturan pola ID/EN dengan kutipan frasa yang cocok.
- D3: panel Email Header Analyzer tersedia; parsing field, unfolding baris terlipat, Received, duplikasi, dan klaim Authentication-Results.
- D4: panel IOC Extractor & Defang tersedia; kandidat URL/domain/IPv4/hash, deduplikasi, urutan kemunculan, dan output defanged.
- D5: tombol eksplisit dari QR Reader ke D1 tersedia untuk URL HTTP(S) saja; tidak membuka tautan.
- UI ID/EN lengkap untuk seluruh key yang dipakai; tidak ditemukan ID HTML duplikat.
- Pemeriksaan kompilasi sintaks JavaScript untuk `app.js` dan `strings.js` lulus. Pemeriksaan statis awal tidak menemukan primitive jaringan di blok Fase D.
- Pemeriksaan tersebut bukan pengujian runtime. Jangan tandai QA manual lulus sebelum pengguna menguji satu per satu.

## Referensi teknis yang menjadi dasar

- MDN URL API: https://developer.mozilla.org/en-US/docs/Web/API/URL
- RFC 5322 — Internet Message Format (header fields, folding, trace fields): https://www.rfc-editor.org/rfc/rfc5322
- RFC 8601 — Authentication-Results dan trust boundary: https://www.rfc-editor.org/rfc/rfc8601
- NIST TN 1945 — gambaran SPF, DKIM, DMARC: https://doi.org/10.6028/NIST.TN.1945

Referensi tersebut mendukung parsing dan batas protokol. Aturan heuristik D1/D2 dan ekstraksi D4 adalah kebijakan implementasi BRD, bukan standar yang mengukur tingkat ancaman secara universal.
