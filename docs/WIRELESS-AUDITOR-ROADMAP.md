# BRD Wireless Auditor — Roadmap

Semua pekerjaan tetap wajib Rp0. Jika build, distribusi, API, atau infrastruktur membutuhkan biaya yang tidak dapat dipastikan nol, hentikan.

## W0 — Fondasi APK
- [x] Struktur Gradle native Android terpisah.
- [x] Manifest izin Wi-Fi dan layar discovery awal.
- [x] Implementasi pembacaan ScanResult dengan penanganan izin dan scan gagal.
- [x] Ekspor JSON lokal melalui Android document picker, dengan konfirmasi sebelum mengekspor SSID/BSSID sekitar.
- [ ] Build APK debug.
- [ ] Uji fisik pada TECNO KJ5n.
- [ ] Audit permission UX dan kompatibilitas Android.

## W1 — Paket bukti lokal
- [ ] Ekspor JSON lokal dengan timestamp, versi aplikasi, status scan, dan daftar access point.
- [ ] Validasi skema dan redaksi data sebelum ekspor.
- [ ] Tidak mengirim data ke jaringan.

## W2 — Web Findings Engine
- [ ] Import JSON lokal ke website.
- [ ] Rule audit yang hanya menggunakan bukti tersedia.
- [ ] Severity, confidence, sumber bukti, keterbatasan, dan rekomendasi.
- [ ] Laporan lokal yang dapat dibagikan pengguna.

## W3 — Router & firmware intelligence
- [ ] Input model dan versi firmware dari pemilik.
- [ ] Korelasi advisory/CVE dari sumber publik yang dapat diverifikasi.
- [ ] Jangan infer model/firmware dari OUI saja.

## W4 — Retest
- [ ] Bandingkan bukti sebelum/sesudah.
- [ ] Status perbaikan: fixed, unresolved, changed, inconclusive.
- [ ] Catat waktu dan metode retest.

## W5 — Kapabilitas perangkat lanjutan
- [ ] Riset terpisah untuk monitor mode/raw frames berdasarkan chipset, kernel, dan adapter.
- [ ] Jangan menjanjikan dukungan universal.
- [ ] Hanya pengujian lab atau jaringan dengan izin eksplisit.
