# BRD Wireless Auditor — Spesifikasi awal

## Tujuan
Membangun companion APK Android terpisah untuk mengumpulkan bukti teknis Wi-Fi yang memang diekspos oleh Android. Website BRD tetap statis; pertukaran data direncanakan melalui file JSON lokal, tanpa backend.

## Alur sasaran
1. APK melakukan discovery Wi-Fi.
2. Pengguna memilih jaringan milik sendiri atau jaringan yang pengguna berwenang menguji.
3. APK mengumpulkan data yang didukung OS/perangkat.
4. Data diekspor sebagai JSON lokal.
5. Website BRD mengimpor JSON, menjalankan rule audit, menyusun bukti dan laporan.
6. Pengguna menerapkan rekomendasi pada router miliknya/yang diizinkan.
7. Scan ulang dibandingkan sebagai retest.

## Cakupan APK tahap awal
- SSID (jika disiarkan), BSSID, frekuensi, channel turunan, RSSI, channel width, dan capabilities string.
- Status izin, Wi-Fi, layanan lokasi, permintaan scan, dan hasil pembaruan scan.
- Penolakan scan/throttling harus ditampilkan sebagai kegagalan; hasil lama tidak boleh dilabeli sebagai scan baru.
- Ekspor JSON memakai Android document picker setelah konfirmasi; tidak meminta izin penyimpanan luas dan tidak mengirim data ke server.
- Skema awal: `brd-wireless-scan` v1, status `android_scan_results_updated`, timestamp, model perangkat, API Android, dan daftar SSID/BSSID/capabilities/frekuensi/channel/RSSI/channel width/timestamp scan.
- Android dapat mengirim broadcast pembaruan scan dari proses scan sistem/aplikasi lain; status paket menyatakan hasil diperbarui oleh Android, bukan mengklaim eksklusivitas pemicu scan.
- Tidak ada pengiriman jaringan, backend, analytics, akun, atau penyimpanan jarak jauh.

## Batas interpretasi
- Capabilities adalah informasi keamanan yang diiklankan access point; bukan bukti konfigurasi router lengkap atau jaminan keamanan.
- BSSID/OUI tidak cukup untuk menyimpulkan model atau firmware router.
- Hasil scan standar Android tidak membuktikan PMF efektif, tidak menyediakan monitor mode atau packet injection.
- Model/firmware router harus diperoleh dari informasi yang diberikan pemilik atau sumber resmi yang dapat diverifikasi.
- Tidak ada brute force, cracking password, deauthentication, spoofing, atau pengujian terhadap jaringan tanpa otorisasi.

## Arsitektur biaya
- Source Android native dan web lokal.
- Tidak ada layanan/API berbayar, server tambahan, atau billing.
- Integrasi awal memakai ekspor/impor file lokal.

## Verifikasi wajib
- Build APK debug.
- Uji izin dan hasil scan pada perangkat fisik, termasuk TECNO KJ5n.
- Uji Wi-Fi mati, lokasi mati, izin ditolak, scan ditolak/throttled, hasil kosong, SSID tersembunyi, dan beberapa band.
- Cocokkan data hasil scan dengan pengaturan router milik sendiri.
- Jangan menandai dukungan fitur sebagai lulus sebelum bukti perangkat tersedia.
