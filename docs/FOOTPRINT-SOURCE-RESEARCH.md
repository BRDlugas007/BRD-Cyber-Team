# BRD Digital Footprint Intelligence — Riset Sumber v1

**Tanggal pemeriksaan:** 13 Desember 2026  
**Cakupan:** Nasional/global; bukan kota tertentu.  
**Status:** Riset awal sumber publik selesai dicatat. Belum ada integrasi, pemindaian otomatis, atau pengujian runtime di BRD.  
**Gerbang biaya:** Rp0 mutlak. Sumber yang meminta pembayaran, API key berbayar, kredit, billing, atau memiliki ketidakjelasan biaya tidak boleh digunakan.

## Ringkasan keputusan

BRD dapat membuat workspace empat identitas yang berguna, tetapi tidak boleh menjanjikan “scan seluruh internet” atau memastikan semua akun yang terdaftar. Untuk tahap awal yang benar-benar bisa dijaga Rp0 dan privat, gunakan:
- pemeriksaan format lokal;
- generator tautan pencarian publik yang hanya dibuka setelah klik dan peringatan;
- rujukan ke portal resmi untuk pemeriksaan laporan penipuan;
- pencatatan bukti manual dengan URL dan tanggal pemeriksaan;
- laporan lokal.

Tidak ditemukan API publik gratis yang sudah tervalidasi untuk pencarian akun/email/nomor lintas layanan. Karena itu, tidak ada integrasi API otomatis yang disetujui dari riset ini.

## 1. Nomor HP

### Sumber dan kandidat
1. **AduanNomor.id — portal pemerintah**
   - JDIH Komdigi menjelaskan layanan “Cek Nomor Seluler” untuk memeriksa apakah nomor pernah dilaporkan atas dugaan penipuan, serta layanan pelaporan.
   - Tautan: https://aduannomor.id/
   - Rujukan penjelasan resmi: https://jdih.komdigi.go.id/infografis/view/58
   - Keputusan: tautan rujukan manual boleh dimasukkan setelah alur live diperiksa; jangan scrape, jangan menganggap ada API, dan jangan klaim basis datanya lengkap.
   - Pemeriksaan halaman utama lewat browser riset hanya mengembalikan halaman kosong, sehingga alur live, API, dan ketentuan teknis belum diverifikasi.

2. **Google libphonenumber**
   - Repository resmi: https://github.com/google/libphonenumber
   - Lisensi repository: Apache-2.0.
   - Fungsi: parsing, format, dan validasi pola nomor internasional; metadata dapat memberi klasifikasi tipe nomor.
   - Penting: klasifikasi nomor tidak membuktikan nomor aktif, pemilik, lokasi, atau operator saat ini. README menyatakan carrier mapping hanya menunjukkan operator/range asal, bukan current carrier, karena number portability.
   - JavaScript upstream memiliki dependensi Closure; README menyebut wrapper browserify sekitar 420 KB. Alternatif libphonenumber-js sekitar 110 KB adalah port pihak ketiga, bukan implementasi resmi Google.
   - Keputusan: kandidat untuk evaluasi offline, belum disetujui untuk bundling sampai versi, lisensi semua berkas, ukuran terkompresi, dan tes Android diperiksa. Tahap pertama boleh memakai validasi format konservatif tanpa klaim validasi operator.

3. **CekRekening.id**
   - Portal resmi Komdigi untuk rekening bank, e-wallet, dan crypto wallet yang dilaporkan terkait dugaan tindak pidana.
   - Tautan: https://cekrekening.id/
   - Bukan pencarian nomor telepon. Dapat menjadi rujukan terpisah jika investigasi nomor HP juga melibatkan nomor rekening/e-wallet, tetapi jangan mencampur kedua jenis identitas.
   - Laporan harus berasal dari pengalaman pelapor sendiri sesuai FAQ portal; BRD tidak boleh mengirim laporan atas nama pengguna.

### Keputusan modul nomor
- Boleh: normalisasi format lokal, query pencarian publik pilihan pengguna, tautan AduanNomor, ledger bukti.
- Belum disetujui: identifikasi operator otomatis, reverse lookup, API reputasi nomor, scraping portal.
- Dilarang: subscriber lookup, data registrasi SIM, BTS aktif pelanggan, GPS/live tracking, OTP/reset enumeration, database privat.
- Tidak ada cara yang sah dan tervalidasi untuk memperoleh lokasi langsung seseorang hanya dari nomor HP melalui modul publik BRD.

## 2. Email

### Sumber dan kandidat
1. **Google Search operators**
   - Bantuan resmi: https://support.google.com/websearch/answer/2466433
   - Operator tanda kutip mendukung pencarian frasa persis; operator site: membatasi domain.
   - Keputusan: BRD boleh membuat tautan pencarian persis email dan pencarian per-domain, tetapi hanya dibuka setelah klik eksplisit. Query akan dikirim ke mesin pencari; tampilkan peringatan sebelum membuka.
   - Hasil tergantung indeks mesin pencari dan bukan daftar semua situs yang menyimpan email.

2. **Have I Been Pwned (HIBP)**
   - Dokumentasi API: https://haveibeenpwned.com/API/v3
   - API account-breach, paste, domain search, dan endpoint terkait memerlukan API key; ketersediaan bergantung subscription tier.
   - Pwned Passwords API gratis tanpa autentikasi, tetapi memeriksa apakah kata sandi pernah muncul dalam breach, bukan apakah suatu email tercatat dalam breach.
   - Halaman Pwned Passwords memakai k-anonymity: hash dibuat lokal, hanya lima karakter awal SHA-1 yang dikirim. Ini tidak mengubah fungsinya menjadi pencarian email.
   - Keputusan: jangan integrasikan account-breach API. Boleh sediakan tautan ke situs HIBP sebagai tindakan eksternal sukarela, tanpa mengisi email otomatis; pengguna memasukkan email langsung di situs HIBP. Jangan mengklaim BRD telah melakukan pemeriksaan.
   - Jangan pernah meminta pengguna memasukkan password pada modul footprint.

### Keputusan modul email
- Boleh: validasi sintaks lokal, query exact-match manual, catatan public mention, tautan HIBP yang dibuka sendiri dengan peringatan.
- Dilarang: API breach berbayar, database dump/leak curian, stealer logs, password-reset/signup enumeration, menyatakan email terdaftar pada situs hanya karena ditemukan di halaman publik.

## 3. Username / handle

### Sumber dan kandidat
1. **Maigret**
   - Repository: https://github.com/soxoj/maigret
   - Lisensi: MIT.
   - Tidak memerlukan API key untuk CLI; memerlukan Python dan memeriksa situs eksternal. Dokumentasi menyebut basis situs yang besar, tetapi cakupan dan hasil bisa berubah; situs dapat memblokir atau mengubah struktur.
   - Keputusan: kandidat engine lokal terpisah untuk penelitian lanjutan, bukan embed di halaman statis BRD. Tidak dijalankan otomatis karena akan mengirim request ke banyak situs, tidak praktis di browser HP, dan perlu penilaian ketentuan setiap situs.

2. **Sherlock**
   - Repository: https://github.com/sherlock-project/sherlock
   - Lisensi: MIT.
   - CLI Python yang memeriksa keberadaan username pada situs eksternal; bukan pustaka browser statis.
   - Keputusan: kandidat evaluasi lokal terpisah, tidak otomatis di BRD.

3. **Google Search operators**
   - Tautan bantuan: https://support.google.com/websearch/answer/2466433
   - Boleh membuat tautan pencarian exact username dan query per platform/domain.
   - Tidak membuktikan kepemilikan akun dan tidak mencakup semua situs.

### Keputusan modul username
- Boleh: normalisasi handle, daftar platform sebagai shortcut pencarian yang dipilih pengguna, bukti URL profil yang benar-benar dibuka.
- Tidak boleh: menganggap username sama berarti orang yang sama, bypass CAPTCHA/rate limit, scrape massal, mengakses akun privat, atau menggunakan engine remote tanpa izin dan penilaian biaya.

## 4. Nama dan alias

### Sumber dan kandidat
- Google Search exact phrase dan filter domain adalah metode awal yang gratis untuk digunakan secara manual.
- Common Crawl: https://www.commoncrawl.org/get-started — corpus dan index gratis diakses; index API memiliki rate limiting dan meminta klien mengurangi request serta tidak menjalankan banyak thread. Corpus sangat besar dan bukan solusi pencarian identitas instan di HP.
- Common Crawl boleh dicatat sebagai sumber riset arsip/URL lanjutan, bukan fitur scan real-time atau pencarian seluruh teks email/nomor pada tahap awal.

### Keputusan modul nama
- Boleh: pencarian frasa persis, variasi ejaan/alias yang diberikan pengguna, filter domain, pencatatan konteks sumber.
- Wajib: same-name collision ditandai possible/unverified. Nama yang sama tidak membuktikan identitas.
- Dilarang: face recognition, inferensi identitas dari foto, profiling sensitif, pengumpulan alamat/keluarga atau data privat tanpa dasar dan otorisasi.

## 5. Metode pencarian publik dan perlindungan data

- Setiap pencarian eksternal harus dipicu klik pengguna, bukan otomatis saat mengetik atau menekan “scan”.
- Sebelum membuka tautan, jelaskan nilai yang akan dikirim ke pihak pencari (nomor/email/username/nama). Beri pilihan untuk membatalkan.
- Jangan auto-submit form pada portal pihak ketiga.
- Jangan simpan query di URL halaman BRD, log, analytics, localStorage, atau IndexedDB.
- Hasil mesin pencari harus dibuka dan diperiksa oleh pengguna; BRD hanya boleh menyimpan temuan setelah sumber dan konteks diverifikasi.
- Jangan mengikis halaman atau mengumpulkan hasil pencarian otomatis tanpa ketentuan dan izin yang jelas.
- UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi mendefinisikan data pribadi sebagai informasi tentang orang yang teridentifikasi atau dapat diidentifikasi langsung/tidak langsung, dan mewajibkan dasar pemrosesan. Desain BRD harus menerapkan pembatasan tujuan, minimisasi, akurasi, dan kontrol pengguna; kajian kepatuhan hukum menyeluruh tetap diperlukan sebelum peluncuran publik.

## 6. Matriks kelayakan dan biaya

| Kemampuan | Tahap awal | Biaya eksternal | Keputusan |
|---|---|---:|---|
| Validasi format email lokal | Ya | Rp0 | Layak |
| Normalisasi nomor sederhana | Ya | Rp0 | Layak, bukan validasi operator |
| libphonenumber lokal | Evaluasi | Rp0 lisensi, ukuran/runtime belum lolos | Tunda bundling |
| Pencarian Google exact match | Tautan manual | Rp0 untuk penggunaan manual | Layak dengan peringatan |
| Shortcut pencarian username per platform | Tautan manual | Rp0 untuk penggunaan manual | Layak setelah URL diuji |
| AduanNomor | Tautan resmi manual | Tidak ada biaya BRD terverifikasi | Layak sebagai rujukan; alur live perlu diuji |
| CekRekening | Tautan resmi manual | Tidak ada biaya BRD terverifikasi | Referensi rekening saja, bukan phone lookup |
| HIBP account-breach API | Tidak | Subscription/API key | Ditolak |
| HIBP Pwned Passwords | Bukan footprint email | API gratis | Tidak masuk modul ini |
| Maigret/Sherlock di browser statis | Tidak | Kode gratis, tetapi runtime/network/maintenance belum sesuai | Riset engine lokal saja |
| Common Crawl full-text identity scan | Tidak | Data gratis, komputasi/traffic dan rate limits tidak cocok untuk HP | Tidak untuk tahap awal |
| Database broker, reverse lookup berbayar | Tidak | Berbayar/privat/tidak jelas | Dilarang |

## 7. Implementasi yang disetujui untuk tahap berikutnya

### Footprint Workspace v1
1. Satu case dengan empat input: phone, email, username, name/aliases.
2. Validasi dan normalisasi lokal saja.
3. Tombol pencarian terpisah untuk setiap identitas dan setiap sumber; tidak ada tombol “scan all”.
4. Peringatan data-sharing sebelum tautan eksternal dibuka.
5. Sumber resmi AduanNomor untuk pemeriksaan laporan nomor; CekRekening hanya untuk rekening/e-wallet.
6. Manual evidence ledger: URL, judul sumber, waktu pemeriksaan, match type, excerpt yang diminimalkan, status review.
7. Label: Exact text, Strong context, Possible, Rejected, Not found in checked source, Not checked.
8. Laporan lokal dengan ringkasan sumber yang benar-benar diperiksa; export file lokal.
9. Reset case menghapus data dari memori halaman.
10. Tidak ada API, server, akun, database, auto-upload, persistent storage, atau network call saat input dianalisis.

### Kriteria sumber sebelum integrasi
Setiap sumber baru harus memiliki catatan:
- pemilik dan URL resmi;
- lisensi/ketentuan penggunaan;
- akses tanpa pembayaran dan tanpa billing;
- apakah perlu akun/API key;
- batas kuota/rate limit;
- data yang dikirim dan disimpan;
- cara opt-out dan dampak privasi;
- maintenance dan risiko hasil palsu;
- hasil uji dari perangkat target.

Jika salah satu poin biaya atau privasi tidak jelas, sumber tidak aktif.

## 8. Referensi yang diperiksa

- HIBP API v3: https://haveibeenpwned.com/API/v3
- HIBP Pwned Passwords: https://haveibeenpwned.com/Passwords
- HIBP support, Pwned Passwords free: https://support.haveibeenpwned.com/hc/en-au/articles/15316377846671-I-wish-to-use-the-Pwned-Passwords-API-How-can-I-get-started
- Google Search operators: https://support.google.com/websearch/answer/2466433
- Maigret: https://github.com/soxoj/maigret
- Sherlock: https://github.com/sherlock-project/sherlock
- Google libphonenumber: https://github.com/google/libphonenumber
- AduanNomor explanation at JDIH Komdigi: https://jdih.komdigi.go.id/infografis/view/58
- AduanNomor portal: https://aduannomor.id/
- CekRekening: https://cekrekening.id/
- CekRekening service explanation: https://layanan.komdigi.go.id/layanan/detail/?id=54
- Common Crawl Get Started: https://www.commoncrawl.org/get-started
- Common Crawl FAQ/rate limits: https://www.commoncrawl.org/faq
- UU 27/2022 official JDIH: https://jdih.komdigi.go.id/produk_hukum/view/id/832/t/undangundang%2Bnomor%2B27%2Btahun%2B2022

**Batas riset:** halaman live AduanNomor tidak menampilkan konten yang bisa diverifikasi melalui pemeriksaan ini; API publiknya tidak ditemukan/terverifikasi. Tidak ada API gratis universal untuk mencari email, nomor, username, atau nama lintas semua situs yang disetujui. Semua kemampuan otomatis di luar validasi lokal tetap belum dibuat.
