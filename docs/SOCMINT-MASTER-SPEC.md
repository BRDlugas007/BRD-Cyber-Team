# BRD SOCMINT — Social Media Intelligence Specification

**Fokus utama:** informasi publik TikTok, Instagram, dan Facebook.
**Status:** spesifikasi/roadmap; bukan klaim bahwa collector live sudah tersedia.
**Biaya:** Rp0 mutlak. Semua pekerjaan tetap di branch `cloudflare-preview`; `main` tidak disentuh.

## 1. Tujuan produk
Membangun workspace SOCMINT yang menghasilkan temuan nyata dari konten publik atau data yang pengguna berhak akses. Bukan sekadar kumpulan tautan Google dan bukan alat untuk memata-matai akun privat. Setiap temuan harus punya sumber, URL, waktu pemeriksaan, metode, kutipan/konteks secukupnya, status verifikasi, dan tingkat keyakinan.

## 2. Fokus platform

### TikTok
Modul yang direncanakan:
- Profil publik: handle, nama tampilan, bio, URL profil, dan metrik publik yang terlihat saat pemeriksaan.
- Konten publik: URL video, caption, hashtag, tanggal/waktu yang ditampilkan, metrik publik yang terlihat, dan teks yang tersedia.
- Pencarian topik/hashtag dan kumpulan video publik yang ditemukan melalui sumber yang diizinkan.
- Analisis konten: ekstraksi indikator scam, impersonation signals, CTA/tautan, nomor kontak yang dipublikasikan, pola promosi, dan perubahan narasi.
- Bukti: simpan URL langsung, waktu cek, kutipan singkat, dan catatan analis; jangan mengunduh ulang atau menyimpan media secara massal.

Batas: tidak melihat akun privat, DM, daftar pengikut tersembunyi, data login, draft, lokasi live, atau data internal TikTok. Tidak mengakali login, CAPTCHA, rate limit, atau kontrol platform. API/Research Tools tidak diasumsikan tersedia untuk umum atau gratis.

### Instagram
Modul yang direncanakan:
- Profil publik dan bio yang terlihat.
- Post/Reel publik yang dapat diakses, caption, hashtag, tanggal yang ditampilkan, URL dan metrik publik.
- Pencarian mention/hashtag dan hubungan antar-post berdasarkan bukti publik.
- Analisis bio/link-in-bio, indikasi impersonation/scam, promosi, dan konsistensi identitas publik.
- Catat perubahan hanya bila dua snapshot publik yang sah benar-benar tersedia.

Batas: tidak mengakses akun privat, Close Friends, DM, daftar kontak, data login, atau konten yang memerlukan bypass. Tidak mengklaim dapat melihat siapa yang mengunjungi profil.

### Facebook
Modul yang direncanakan:
- Halaman publik, profil publik yang memang dapat diakses, posting publik, grup publik yang dapat diakses secara sah, dan event publik.
- Ekstraksi URL, tanggal yang ditampilkan, teks, hashtag, CTA, kontak yang dipublikasikan, serta indikator scam/impersonation.
- Analisis Page transparency dan informasi publik yang ditampilkan platform.
- Hubungkan halaman/post hanya bila ada bukti eksplisit seperti tautan silang, nama/handle yang sama disertai konteks, atau pernyataan resmi.

Batas: tidak mengakses profil/grup privat, konten teman saja, Messenger/DM, daftar anggota tersembunyi, atau data internal. Tidak menggunakan akun palsu atau bypass pembatasan.

## 3. Mesin analisis lintas platform
- Normalisasi URL, handle, nama tampilan, hashtag, timestamp, dan domain.
- Dedup berdasarkan URL/ID konten yang benar-benar terlihat; jangan menganggap dua akun dengan nama mirip sebagai orang yang sama.
- Analisis teks lokal: scam language, urgency, payment/OTP request, impersonation claims, suspicious CTA, contact/URL extraction, repeated promotional patterns.
- Relasi akun/konten hanya dibuat bila ada bukti publik yang dapat dirujuk. Setiap edge memiliki evidence reference dan confidence rationale.
- Pisahkan observed fact, platform-displayed claim, analyst inference, dan unverified hypothesis.
- Tidak ada face recognition, deanonymization, private identity matching, atau inferensi atribut sensitif.

## 4. Output wajib setiap case
1. Platform dan target URL/handle yang diperiksa.
2. Scope dan alasan otorisasi/penggunaan.
3. Waktu cek, metode, status run (completed/partial/blocked/not available).
4. Temuan per item: ID, jenis, URL sumber, waktu, kutipan/konteks, bukti, status review.
5. Confidence dengan alasan; bukan skor identitas otomatis.
6. Relasi antar-akun/post hanya dengan evidence links.
7. Log aktivitas yang tidak menyimpan token, cookie, password, DM, atau data privat.
8. Rekomendasi dan tindak lanjut.
9. Ekspor laporan lokal JSON/HTML/TXT; data dibersihkan saat case di-reset.

## 5. Kelas temuan
- Public profile observed
- Public post/video observed
- Public mention/hashtag observed
- Public contact/link exposed by account
- Scam/phishing indicator
- Possible impersonation indicator
- Cross-link explicitly observed
- Change between verified snapshots
- Not checked / inaccessible / platform blocked
- Analyst hypothesis (never presented as fact)

"Not found" hanya berlaku pada sumber yang benar-benar diperiksa; tidak berarti konten tidak ada di platform.

## 6. Cara memperoleh data dan batas teknis
- Tahap awal website statis: input URL/handle, parse konten yang pengguna masukkan atau file ekspor yang sah, catat bukti manual, analisis teks lokal, dan buat laporan.
- Link pencarian eksternal hanya sebagai opsi transparan, tidak dihitung sebagai hasil scan. Pengguna harus klik sendiri dan mengetahui query yang dikirim ke penyedia pencarian.
- Jangan mengandalkan scraping otomatis dari website statis. CORS, login wall, anti-bot, rate limits, dan perubahan DOM dapat menghalangi akses.
- Integrasi API resmi hanya setelah akses, eligibility, ketentuan, kuota, biaya, dan privasi diverifikasi. Jika tidak bisa dipastikan Rp0, jangan integrasikan.
- Tidak ada browser automation massal, scraping massal, rotasi proxy, CAPTCHA bypass, atau pengumpulan data pribadi skala besar.
- Jangan mengklaim monitoring real-time atau pemantauan otomatis berkelanjutan dari website statis. Snapshot/monitor hanya jika sumber dan metode pengambilan benar-benar tersedia dan diizinkan.

## 7. SEToolkit / social-engineering comparison
SEToolkit adalah toolkit simulasi/ujian social engineering, bukan mesin pencari informasi publik. BRD tidak akan menyalin fitur credential harvesting, phishing pages, payload delivery, atau penyamaran untuk mengambil akses.
Yang dapat dipertimbangkan secara aman adalah **Security Awareness Lab** terpisah: halaman simulasi lokal dengan akun dummy, tanpa pengiriman pesan ke korban, tanpa mengumpulkan password sungguhan, tanpa domain tiruan, dan dengan laporan edukasi untuk peserta yang menyetujui simulasi.

## 8. Prioritas implementasi
- S0: SOCMINT Case & Evidence Engine reusable (case, sumber, timestamp, status, confidence, log, report, reset).
- S1: TikTok Public Content Analyzer.
- S2: Instagram Public Footprint Analyzer.
- S3: Facebook Public Page/Post Analyzer.
- S4: Cross-platform correlation berbasis bukti.
- S5: Change comparison dari snapshot yang sah.
- S6: Security Awareness Lab lokal dengan data dummy (opsional, terpisah dari footprint).

## 9. Definition of Done
Setiap modul wajib diuji dengan fixture/data publik yang sah; menampilkan URL sumber dan waktu; membedakan fakta dan inferensi; menangani konten privat/blocked sebagai unavailable; tidak mengirim data tanpa tindakan eksplisit; menghasilkan laporan; dapat di-reset; dan tetap Rp0. Fitur yang tidak dapat dibuktikan harus diberi status planned/unavailable, bukan dibuat seolah-olah aktif.
