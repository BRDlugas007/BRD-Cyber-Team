# BRD Cyber Team — Aturan Pengerjaan

Aturan ini berasal dari Dokumen Induk v1.1 dan berlaku untuk kontribusi manusia maupun bantuan AI.

## Stack dan batasan
- HTML, CSS, JavaScript biasa.
- Dilarang pada versi awal: framework, build step, npm, TypeScript, backend, database, login, cookie, analytics, skrip iklan, API berbayar, CDN font/ikon, dan gambar eksternal.
- Hosting rencana: GitHub + Cloudflare Pages setelah validasi. Jangan simpan rahasia di repo.
- Hash SHA melalui Web Crypto.
- Acak untuk keamanan melalui `crypto.getRandomValues`; `Math.random` dilarang untuk kebutuhan keamanan.
- Library pihak ketiga harus diajukan (nama, versi, lisensi, ukuran, alasan) dan menunggu persetujuan. Simpan versi tetap di `/vendor`, tanpa CDN.

## Aturan kerja
1. Satu tugas per giliran. Kerjakan hanya yang diminta; jangan menambah fitur atau refactor yang tidak diminta.
2. Sebelum kode, tulis rencana maksimal lima baris berisi file yang disentuh dan perubahan.
3. Maksimal tiga file per tugas. Berikan file lengkap untuk file yang berubah, dengan path persis.
4. Jangan ubah file, nama fungsi, atau struktur lain yang tidak diminta.
5. Jangan mengarang API, fitur browser, atau library. Jika belum yakin, tulis belum bisa dipastikan dan jelaskan cara memeriksanya.
6. Jangan klaim sudah menguji kode/perangkat jika belum dijalankan. Berikan checklist uji manual Android Chrome dan desktop.
7. Input pengguna tidak tepercaya: render dengan `textContent`/node teks, bukan `innerHTML`. Pengecualian terbatas hanya untuk fragmen markup statis dari kamus terjemahan internal melalui `data-i18n-html`; jangan pernah memasukkan input, hasil parsing, atau konten eksternal ke jalur HTML tersebut. Jangan mengirim data keluar atau menyimpan data selain yang telah disetujui.
8. Semua teks tampilan hanya di `/assets/i18n/strings.js` (ID dan EN).
9. Ikuti palet dan gaya Dokumen Induk. Jangan menambah warna tanpa keputusan baru.
10. Responsif: tab bar HP, sidebar pada 768px ke atas; gunakan CSS untuk layout responsif.
11. Setiap tool wajib menampilkan fungsi, batas kemampuan, dan peringatan. Hasil analisis adalah indikasi, bukan kepastian.
12. Yang belum jadi wajib berlabel **Segera hadir** atau terkunci. Jangan berpura-pura berfungsi.
13. Jika ragu atau ada pertentangan dengan dokumen, berhenti dan ajukan satu pertanyaan. Jangan menebak.
14. Jangan membuat akun/repo, menghubungkan layanan, menerbitkan situs, mengubah pengaturan, atau menimbulkan biaya tanpa persetujuan eksplisit pemilik proyek.

## Keamanan dan etika
- Semua penggunaan tools keamanan harus sah dan berizin.
- Tidak memfasilitasi akses tanpa izin atau pengintaian.
- Jangan mengklaim suatu file, tautan, pesan, atau sistem aman hanya dari pemeriksaan terbatas.
- Jangan menambahkan pengiriman data ke layanan eksternal tanpa persetujuan dan penjelasan nyata.

## Template tugas
```text
TUGAS: <ID roadmap>
Tujuan: <satu kalimat>
File yang boleh disentuh: <maksimal 3>
Dilarang: menyentuh file lain, menambah library, mengubah struktur
Selesai jika: <kriteria yang dapat diperiksa>
Keluaran: rencana maksimal 5 baris, file lengkap, checklist uji, STATE baru
```

## Protokol anti-lupa
Mulai chat baru untuk tiap tugas besar. Sertakan aturan ini dan blok STATE terbaru. Di awal tugas, nyatakan tujuan, tugas aktif, dan hal yang tidak dikerjakan.

Akhir tugas: perbarui STATE. Jika AI melenceng, gunakan instruksi **RESET** untuk membaca ulang aturan dan STATE. Pecah tugas yang lebih dari 150 baris kode atau lebih dari tiga file.
