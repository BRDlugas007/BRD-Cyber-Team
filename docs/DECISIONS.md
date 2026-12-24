# BRD Cyber Team — Log Keputusan

Log ini merangkum keputusan terkunci Dokumen Induk v1.1. Perubahan harus dicatat sebagai entri baru; jangan menghapus riwayat lama.

| ID | Topik | Keputusan |
|---|---|---|
| D-01 | Nama dan maskot | BRD Cyber Team. Maskot: hantu putih lucu dan baik hati, desain orisinal. |
| D-02 | Stack | HTML, CSS, JavaScript biasa; tanpa framework, build step, npm, backend, database, dan login pada versi awal. |
| D-03 | Hosting | Rencana sumber: GitHub repo publik + Cloudflare Pages dan subdomain bawaan setelah validasi. Target Rp0. Repo yang dibuat pemilik saat ini private; visibilitas perlu diputuskan sebelum integrasi. |
| D-04 | Gaya | Gelap, minimalis, aksen mint; ikuti palet Dokumen Induk. |
| D-05 | Bahasa | Indonesia dan Inggris dengan tombol ganti; teks UI melalui satu file terjemahan. |
| D-06 | Navigasi | Tab bar bawah di HP; sidebar kiri pada layar 768px ke atas. |
| D-07 | Halaman belum aktif | Community, Services, Members terkunci atau ditandai belum tersedia. |
| D-08 | Home | Hero dengan maskot hantu BRD dan tools unggulan. |
| D-09 | Katalog | Kartu grid; kategori Gambar dan Metadata, Encoding dan Kripto, Analisis Ancaman, Jaringan (Segera hadir). |
| D-10 | Efek | maskot melayang pelan, efek ketik judul hero, transisi halus; tanpa partikel; hormati prefers-reduced-motion. |
| D-11 | Kontak/donasi | Kontak berupa tautan, bukan formulir. Tombol donasi placeholder sampai platform dan biaya diperiksa. |
| D-12 | Monetisasi | Google AdSense dibatalkan. Urutan kajian: donasi, pengiklan langsung, fitur unlock; tidak aktif pada versi awal. |
| D-13 | Urutan kerja | Kerangka UI setelah gerbang Fase 0; satu modul diselesaikan sebelum pindah. |
| D-14 | Pembeda | Ghost-meter, lencana privasi, kartu laporan, hubungan antartools; hanya diterapkan jika aman dan realistis. |
| D-15 | Pembuat kode | ChatGPT membantu sesuai aturan; pemilik proyek menyetujui tindakan eksternal dan menguji di perangkat. |
| D-16 | Arah produk | Portal gabungan tools, edukasi, analisis, komunitas, dan layanan; visi jangka panjang, bukan peluncuran serentak. |
| D-17 | Fokus awal | Website sederhana dan sedikit tools yang layak serta berfungsi; edukasi dan analisis bertahap; komunitas dan layanan ditunda. |
| D-18 | Target pengguna | Semua kalangan, pemula sampai praktisi; penjelasan bertingkat tanpa menggandakan sistem. |
| D-19 | Akses publik | Tools dan konten publik tanpa login; akun dan premium ditunda. |
| D-20 | Otomatisasi | ChatGPT membantu riset, dokumentasi, perencanaan, desain, kode, dan review. Pembuatan akun/repo, perubahan layanan, publikasi, atau tindakan berbiaya memerlukan persetujuan pemilik. |
| D-21 | Identitas publik | Nama publik BRD Cyber Team; motto **STAY ALERT. STAY GHOSTED.**; identitas bidang/lokasi **Tim Keamanan Digital Indonesia · Keamanan Digital & Bantuan**; author/pendiri `lugaz_cyber_brd007` harus terlihat pada halaman. Nama Beurit Bodas tidak digunakan pada identitas publik. |

## Keputusan tambahan
- **D-22 — Koreksi identitas publik (2026-12-11):** Untuk versi website saat ini, tampilkan hanya nama **BRD Cyber Team** dan author `lugaz_cyber_brd007`. Jangan menambahkan motto, tagline, atau deskripsi identitas lain yang tidak ada pada desain awal. Keputusan ini menggantikan bagian motto dan identitas bidang/lokasi pada D-21; nama Beurit Bodas tetap tidak digunakan pada identitas publik.

- **D-23 — Batas biaya dan library lokal (2026-12-11):** Target biaya proyek tetap Rp0. Tidak boleh mengaktifkan layanan/API/hosting/library berbayar, kartu pembayaran, trial berbayar, auto-upgrade, atau overage. Jika opsi gratis habis/tidak layak, hentikan atau tunda fitur. Monetisasi dan fitur premium baru dibahas setelah proyek final dan dengan persetujuan pemilik. Pemilik proyek memberi keleluasaan memilih cara teknis terbaik selama tidak menimbulkan biaya; library open-source gratis boleh digunakan dengan lisensi yang sesuai dan disimpan lokal di repo. C1 memakai qrcode-generator 2.0.4 (MIT) dan C4 memakai jsQR 1.4.0 (Apache-2.0), dengan teks lisensi di assets/vendor/THIRD_PARTY_NOTICES.md; tidak dimuat dari CDN.

- **D-24 — BRD Image Intelligence: local-first dan pengendalian memori (2026-12-11):** Jika modul ini masuk implementasi, file gambar diproses di perangkat secara default dan tidak diunggah ke server. Satu unggahan boleh memicu beberapa analisis, tetapi pipeline wajib bertahap dan berurutan, bukan menjalankan semua modul berat bersamaan. Tahap awal memprioritaskan pemeriksaan file/dimensi, metadata, fingerprint ringan, dan ringkasan; OCR, ELA, serta analisis berat lain bersifat opsional/lazy dan dapat dibatalkan. Analisis banyak gambar dilakukan satu per satu atau dengan konkurensi sangat rendah. Terapkan batas ukuran file, dimensi/pixel, jumlah gambar, pembatalan proses, penanganan kehabisan memori, pelepasan ImageBitmap/canvas/object URL/buffer setelah dipakai, dan hindari salinan buffer yang tidak perlu. Web Worker dapat dipakai untuk pekerjaan CPU berat agar UI responsif, tetapi bukan solusi penghematan RAM dengan sendirinya. Jangan mengklaim browser dapat mengetahui RAM bebas perangkat secara andal; gunakan batas konservatif dan fallback yang diuji. Library tambahan harus gratis, berlisensi sesuai, ukurannya diperiksa, disetujui, dipatok versinya, dan disimpan lokal tanpa CDN. Fitur reverse-image-search hanya membuat tautan; tidak mengunggah gambar otomatis. Jika pengguna memilih layanan eksternal, tampilkan peringatan dan minta tindakan eksplisit. Hasil forensik adalah indikasi, bukan bukti pasti. Keputusan ini adalah arsitektur rencana, bukan klaim modul telah dibuat atau diuji.

## Riwayat tambahan
- 2026-12-11: Dokumen kerja v1.1 menetapkan D-16 sampai D-20 dan menggantikan v1.0 sebagai acuan kerja; v1.0 tetap arsip.
- 2026-12-11: Repository `BRD-Cyber-Team` dibuat private oleh pemilik. Ini berbeda dari rencana repo publik pada D-03 dan perlu keputusan sebelum hosting.
- 2026-12-11: Identitas publik diperbarui dengan motto **STAY ALERT. STAY GHOSTED.** dan author `lugaz_cyber_brd007`; nama Beurit Bodas tidak digunakan pada website publik.

- **D-25 — Larangan mutlak biaya dan pembayaran (2026-12-13):** Target seluruh proyek BRD adalah **Rp0**. Dilarang keras memasukkan, meminta, menyimpan, atau mengirim informasi pembayaran/billing; menambahkan/menautkan kartu atau metode pembayaran; membeli, mengaktifkan, mencoba, atau menggunakan layanan/paket/API/plugin/tool/hosting/domain/kredit berbayar; memakai trial yang meminta pembayaran; mengaktifkan Workers Paid, pay-as-you-go, metered billing, overage, auto-upgrade, auto-reload, atau top-up. Larangan berlaku untuk seluruh fase, semua kontributor, dan semua tindakan otomatis maupun manual. Sebelum tindakan eksternal atau penggunaan kuota, verifikasi paket, harga, batas gratis, dan penggunaan aktual. Jika biaya Rp0 tidak dapat dipastikan, **BERHENTI** dan jangan jalankan tindakan/commit/deploy yang dapat memicu biaya. Jika kuota gratis habis/tidak cukup/tidak jelas, tunda atau hentikan fitur; jangan beralih ke layanan berbayar. D-25 memperketat dan mengesampingkan setiap kalimat lama yang dapat ditafsirkan sebagai izin memakai layanan berbayar setelah persetujuan, termasuk D-20 dan D-23. Pemeriksaan dashboard pemilik pada 2026-12-13 menunjukkan Workers Free aktif dan tidak ada metode pembayaran tersimpan; status ini bukan jaminan bahwa semua produk Cloudflare atau seluruh akun tidak memiliki penggunaan/tagihan lain.


- **D-26 — Batas branch dan status repository (2026-12-24):** Repository `BRDlugas007/BRD-Cyber-Team` tetap private. Pekerjaan dan perbaikan preview hanya dilakukan pada branch `cloudflare-preview`; branch `main` adalah branch default/produksi dan tidak boleh diubah tanpa persetujuan eksplisit pemilik proyek. Rencana repo publik pada D-03 adalah catatan historis dan tidak mengubah status private saat ini. Setiap deployment tetap tunduk pada gerbang biaya mutlak D-25.


## D-27 — A8a visual foundation
- BRD visual palette is restricted to: background #0A0E0C, card #0F1512, line #1D2A23, text #D7E4DC, muted #7F9488, green #4ADE80, amber #FFB020, and danger #FF5C6C.
- Typography uses device/system fonts; headings and interface labels use ui-monospace. No external fonts, icon packs, or image dependencies are introduced.
- Motion and detailed logo placement remain separate A8 tasks; this decision does not authorize replacing existing artwork with the uploaded mask images.


## D-28 — A8d identitas BRD
Nama resmi yang ditampilkan adalah BRD Cyber Team; nickname tampilan adalah lugaz_cyber_brd007. Aset brand aktif tetap bodas.svg yang sudah digunakan pada sidebar, header, dan favicon. Manifest serta metadata aplikasi menggunakan aset lokal dan palet A8a. Kandidat gambar mask yang pernah diunggah tidak dipakai karena arah desain sebelumnya membatalkan mask mascot. Tidak ada aset pengguna yang dihapus.


- **D-29 — Penggantian aset maskot dengan logo (2026-12-24):** Atas instruksi pengguna, `bodas.svg` dihapus dari branch `cloudflare-preview`. Header desktop/mobile, favicon, hero visual, halaman Tentang, dan manifest menggunakan aset logo PNG yang sudah diunggah (`logo64.png` untuk ikon kecil dan `logo.png` untuk visual utama). Keputusan ini menggantikan D-28 mengenai aset Bodas sebagai brand aktif. Aset unggahan lain tidak dihapus.
